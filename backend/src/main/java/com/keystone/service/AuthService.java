package com.keystone.service;

import com.keystone.dto.request.ForgotPasswordRequest;
import com.keystone.dto.request.GoogleLoginRequest;
import com.keystone.dto.request.LoginRequest;
import com.keystone.dto.request.RegisterRequest;
import com.keystone.dto.request.ResetPasswordRequest;
import com.keystone.dto.response.AuthResponse;
import com.keystone.entity.PasswordResetToken;
import com.keystone.entity.Role;
import com.keystone.entity.User;
import com.keystone.entity.UserStatus;
import com.keystone.exception.BadRequestException;
import com.keystone.mapper.UserMapper;
import com.keystone.repository.PasswordResetTokenRepository;
import com.keystone.repository.UserRepository;
import com.keystone.security.JwtTokenProvider;
import com.keystone.security.UserPrincipal;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.util.StringUtils;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

@Service
public class AuthService implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UserMapper userMapper;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final EmailService emailService;

    @Value("${app.reset-password.expiration-minutes:15}")
    private int resetTokenExpirationMinutes;

    @Value("${app.admin.initial-email:}")
    private String adminEmail;

    @Value("${app.admin.initial-password:}")
    private String adminPassword;

    @Value("${app.admin.initial-name:Keystone Executive Admin}")
    private String adminName;

    @Value("${app.admin.initial-phone:9911956274}")
    private String adminPhone;

    @Value("${app.google.client-id:518108375653-vi62hfvroinsug0bkj0rmdd04l3saug5.apps.googleusercontent.com}")
    private String googleClientId;

    public AuthService(UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtTokenProvider tokenProvider,
            UserMapper userMapper,
            PasswordResetTokenRepository passwordResetTokenRepository,
            EmailService emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.userMapper = userMapper;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.emailService = emailService;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!StringUtils.hasText(adminEmail) || !StringUtils.hasText(adminPassword)) {
            return;
        }
        String normalizedAdminEmail = adminEmail.trim().toLowerCase(Locale.ENGLISH);
        // Seed bootstrap admin only if not already present (never overwrite updated credentials on restart)
        if (userRepository.findByEmailIgnoreCase(normalizedAdminEmail).isEmpty()) {
            User admin = new User(
                    adminName,
                    normalizedAdminEmail,
                    adminPhone,
                    passwordEncoder.encode(adminPassword),
                    Role.ROLE_ADMIN,
                    UserStatus.ACTIVE);
            userRepository.save(admin);
        }
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail().trim())) {
            throw new BadRequestException("Email address is already in use.");
        }

        String phone = null;
        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            phone = request.getPhone().trim().replaceAll("[^0-9]", "");
            if (phone.length() != 10) {
                throw new BadRequestException("Contact number must be exactly 10 digits.");
            }
        }

        String name = request.getName().trim();
        if (name.length() > 40) {
            throw new BadRequestException("Name cannot exceed 40 characters.");
        }

        User user = new User(
                name,
                request.getEmail().trim().toLowerCase(),
                phone,
                passwordEncoder.encode(request.getPassword()),
                Role.ROLE_USER,
                UserStatus.ACTIVE);

        User savedUser = userRepository.save(user);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);
        return userMapper.toAuthResponse(savedUser, jwt);
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("User not found"));

        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new BadRequestException(
                    "This account has been deactivated or suspended. Please contact Keystone Advisor support.");
        }

        return userMapper.toAuthResponse(user, jwt);
    }

    @Transactional
    public void logout(Long userId) {
        if (userId == null) return;
        userRepository.findById(userId).ifPresent(user -> {
            user.incrementTokenVersion();
            userRepository.save(user);
        });
    }

    @Transactional
    public AuthResponse googleLogin(GoogleLoginRequest request) {
        if (request == null || request.getToken() == null || request.getToken().isBlank()) {
            throw new BadRequestException("Google token is required.");
        }

        if (googleClientId == null || googleClientId.isBlank()) {
            log.error("Google OAuth rejected because app.google.client-id is not configured.");
            throw new BadRequestException("Google Sign-In is currently unavailable.");
        }

        try {
            SimpleClientHttpRequestFactory rf = new SimpleClientHttpRequestFactory();
            rf.setConnectTimeout(5000);
            rf.setReadTimeout(5000);
            RestTemplate restTemplate = new RestTemplate(rf);
            String encodedToken = java.net.URLEncoder.encode(request.getToken().trim(), java.nio.charset.StandardCharsets.UTF_8);
            String url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodedToken;
            @SuppressWarnings("unchecked")
            Map<String, Object> tokenInfo = restTemplate.getForObject(url, Map.class);

            if (tokenInfo == null || !tokenInfo.containsKey("email")) {
                throw new BadRequestException("Invalid or expired Google token.");
            }

            // Verify email_verified and issuer claims strictly
            Object emailVerifiedObj = tokenInfo.get("email_verified");
            if (!"true".equalsIgnoreCase(String.valueOf(emailVerifiedObj))) {
                throw new BadRequestException("Google account email is not verified.");
            }

            String iss = String.valueOf(tokenInfo.get("iss"));
            if (!"https://accounts.google.com".equals(iss) && !"accounts.google.com".equals(iss)) {
                throw new BadRequestException("Invalid Google token issuer.");
            }

            // Verify audience strictly (must match our Google OAuth client ID)
            String aud = (String) tokenInfo.get("aud");
            if (!googleClientId.equals(aud)) {
                log.warn("Google token audience mismatch.");
                throw new BadRequestException("Google token audience verification failed.");
            }

            String email = ((String) tokenInfo.get("email")).toLowerCase().trim();
            String name = (String) tokenInfo.get("name");
            if (name == null || name.isBlank()) {
                name = email.split("@")[0];
            }
            if (name.length() > 40) {
                name = name.substring(0, 40);
            }

            User user = userRepository.findByEmailIgnoreCase(email).orElse(null);
            if (user == null) {
                user = new User(
                        name,
                        email,
                        null,
                        passwordEncoder.encode(UUID.randomUUID().toString()),
                        Role.ROLE_USER,
                        UserStatus.ACTIVE
                );
                user = userRepository.save(user);
                log.info("Registered new user via Google OAuth.");
            } else {
                if (user.getRole() == Role.ROLE_ADMIN) {
                    throw new BadRequestException("Administrator accounts must sign in using password authentication.");
                }
                if (user.getStatus() != UserStatus.ACTIVE) {
                    throw new BadRequestException("This account has been deactivated or suspended. Please contact Keystone Advisor support.");
                }
            }

            UserPrincipal userPrincipal = UserPrincipal.create(user);
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                    userPrincipal, null, userPrincipal.getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(authentication);

            String jwt = tokenProvider.generateToken(authentication);
            return userMapper.toAuthResponse(user, jwt);
        } catch (HttpClientErrorException e) {
            log.error("Google token verification HTTP error: {}", e.getResponseBodyAsString());
            throw new BadRequestException("Google token verification failed.");
        } catch (BadRequestException e) {
            throw e;
        } catch (Exception e) {
            log.error("Unexpected error during Google login", e);
            throw new BadRequestException("Failed to authenticate with Google.");
        }
    }

    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        if (request == null || request.getEmail() == null || request.getEmail().isBlank()) {
            throw new BadRequestException("Please enter a valid email address.");
        }

        String email = request.getEmail().trim();
        User user = userRepository.findByEmailIgnoreCase(email).orElse(null);
        if (user == null || user.getStatus() != UserStatus.ACTIVE) {
            // Neutral return to prevent email account enumeration
            return;
        }

        // Rate-limiting check: silently enforce 60-second cooldown per user without leaking account presence
        var latestTokenOpt = passwordResetTokenRepository.findTopByUserOrderByCreatedAtDesc(user);
        if (latestTokenOpt.isPresent()) {
            var lastToken = latestTokenOpt.get();
            if (lastToken.getCreatedAt() != null &&
                    lastToken.getCreatedAt().isAfter(LocalDateTime.now().minusSeconds(60))) {
                return;
            }
        }

        // Clear expired/previous reset tokens cleanly within transaction
        passwordResetTokenRepository.deleteByUser(user);
        passwordResetTokenRepository.deleteByExpiryDateBefore(LocalDateTime.now());

        // Generate a secure random token, store only its SHA-256 hash in DB
        String token = UUID.randomUUID().toString().replace("-", "") +
                UUID.randomUUID().toString().replace("-", "");
        LocalDateTime expiryDate = LocalDateTime.now().plusMinutes(resetTokenExpirationMinutes);

        PasswordResetToken resetToken = new PasswordResetToken(hashToken(token), user, expiryDate);
        passwordResetTokenRepository.save(resetToken);

        emailService.sendPasswordResetEmail(user.getEmail(), user.getName(), token);
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        if (request == null || request.getToken() == null || request.getNewPassword() == null) {
            throw new BadRequestException("Invalid reset password request.");
        }

        String tokenHash = hashToken(request.getToken().trim());
        PasswordResetToken resetToken = passwordResetTokenRepository.findByToken(tokenHash)
                .orElseThrow(() -> new BadRequestException("Invalid or expired password reset link."));

        if (resetToken.isUsed() || resetToken.isExpired()) {
            throw new BadRequestException(
                    "This password reset link has expired or has already been used. Please request a new one.");
        }

        User user = resetToken.getUser();
        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new BadRequestException(
                    "This account has been deactivated or suspended. Please contact Keystone Advisor support.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.incrementTokenVersion();
        userRepository.save(user);

        resetToken.setUsed(true);
        passwordResetTokenRepository.save(resetToken);
    }

    private String hashToken(String rawToken) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(rawToken.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 algorithm unavailable", e);
        }
    }
}