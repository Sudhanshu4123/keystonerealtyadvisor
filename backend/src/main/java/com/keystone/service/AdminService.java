package com.keystone.service;

import com.keystone.dto.response.DashboardStatsResponse;
import com.keystone.dto.response.EnquiryResponse;
import com.keystone.dto.response.PageResponse;
import com.keystone.dto.response.PropertyResponse;
import com.keystone.dto.response.UserSummaryResponse;
import com.keystone.entity.EnquiryStatus;
import com.keystone.entity.PropertyStatus;
import com.keystone.entity.Role;
import com.keystone.entity.User;
import com.keystone.entity.UserStatus;
import com.keystone.exception.BadRequestException;
import com.keystone.exception.ResourceNotFoundException;
import com.keystone.mapper.EnquiryMapper;
import com.keystone.mapper.PropertyMapper;
import com.keystone.mapper.UserMapper;
import com.keystone.repository.DeveloperRepository;
import com.keystone.repository.EnquiryRepository;
import com.keystone.repository.PropertyRepository;
import com.keystone.repository.UserRepository;
import com.keystone.dto.response.ProjectSummaryResponse;
import com.keystone.entity.ProjectStatus;
import com.keystone.mapper.ProjectMapper;
import com.keystone.repository.ProjectRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final PropertyRepository propertyRepository;
    private final ProjectRepository projectRepository;
    private final DeveloperRepository developerRepository;
    private final UserRepository userRepository;
    private final EnquiryRepository enquiryRepository;
    private final PropertyMapper propertyMapper;
    private final ProjectMapper projectMapper;
    private final UserMapper userMapper;
    private final EnquiryMapper enquiryMapper;

    public AdminService(PropertyRepository propertyRepository,
                        ProjectRepository projectRepository,
                        DeveloperRepository developerRepository,
                        UserRepository userRepository,
                        EnquiryRepository enquiryRepository,
                        PropertyMapper propertyMapper,
                        ProjectMapper projectMapper,
                        UserMapper userMapper,
                        EnquiryMapper enquiryMapper) {
        this.propertyRepository = propertyRepository;
        this.projectRepository = projectRepository;
        this.developerRepository = developerRepository;
        this.userRepository = userRepository;
        this.enquiryRepository = enquiryRepository;
        this.propertyMapper = propertyMapper;
        this.projectMapper = projectMapper;
        this.userMapper = userMapper;
        this.enquiryMapper = enquiryMapper;
    }

    @Transactional(readOnly = true)
    public DashboardStatsResponse getDashboardStats() {
        DashboardStatsResponse stats = new DashboardStatsResponse();

        // Real Database Counts only
        stats.setTotalProperties(propertyRepository.count());
        stats.setAvailableProperties(propertyRepository.countByStatus(PropertyStatus.AVAILABLE));
        stats.setUnderOfferProperties(propertyRepository.countByStatus(PropertyStatus.UNDER_OFFER));
        stats.setSoldProperties(propertyRepository.countByStatus(PropertyStatus.SOLD));
        stats.setRentedProperties(propertyRepository.countByStatus(PropertyStatus.RENTED));
        stats.setResidentialProperties(propertyRepository.countByPropertyCategoryIgnoreCase("Residential"));
        stats.setCommercialProperties(propertyRepository.countByPropertyCategoryIgnoreCase("Commercial"));

        stats.setTotalProjects(projectRepository.count());
        stats.setPublishedProjects(projectRepository.countByStatus(ProjectStatus.PUBLISHED));
        stats.setDraftProjects(projectRepository.countByStatus(ProjectStatus.DRAFT));
        stats.setNewLaunchProjects(projectRepository.countByStatus(ProjectStatus.NEW_LAUNCH));
        stats.setUnderConstructionProjects(projectRepository.countByStatus(ProjectStatus.UNDER_CONSTRUCTION));
        stats.setReadyToMoveProjects(projectRepository.countByStatus(ProjectStatus.READY_TO_MOVE));
        stats.setTotalDevelopers(developerRepository.countByIsActiveTrue());

        stats.setTotalUsers(userRepository.count());
        stats.setTotalEnquiries(enquiryRepository.count());
        stats.setPendingEnquiries(enquiryRepository.countByStatus(EnquiryStatus.PENDING));
        stats.setContactedEnquiries(enquiryRepository.countByStatus(EnquiryStatus.CONTACTED));
        stats.setInProgressEnquiries(enquiryRepository.countByStatus(EnquiryStatus.IN_PROGRESS));
        stats.setResolvedEnquiries(enquiryRepository.countByStatus(EnquiryStatus.RESOLVED));

        List<EnquiryResponse> recentEnquiries = enquiryRepository.findTop5ByOrderByCreatedAtDesc().stream()
                .map(e -> enquiryMapper.toResponse(e, true))
                .collect(Collectors.toList());
        stats.setRecentEnquiries(recentEnquiries);

        List<PropertyResponse> recentProperties = propertyRepository.findTop6ByStatusOrderByCreatedAtDesc(PropertyStatus.AVAILABLE).stream()
                .map(p -> propertyMapper.toResponse(p, false))
                .collect(Collectors.toList());
        stats.setRecentProperties(recentProperties);

        List<ProjectSummaryResponse> recentProjects = projectRepository.findAll(PageRequest.of(0, 5, Sort.by("createdAt").descending())).getContent().stream()
                .map(projectMapper::toSummaryResponse)
                .collect(Collectors.toList());
        stats.setRecentProjects(recentProjects);

        return stats;
    }

    @Transactional(readOnly = true)
    public PageResponse<UserSummaryResponse> getAllUsers(int page, int size) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by("createdAt").descending());
        Page<User> usersPage = userRepository.findAll(pageable);

        List<UserSummaryResponse> content = usersPage.getContent().stream()
                .map(userMapper::toSummaryResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, usersPage);
    }

    @Transactional
    public UserSummaryResponse updateUserStatus(Long userId, UserStatus status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && user.getEmail().equalsIgnoreCase(auth.getName())) {
            throw new BadRequestException("You cannot modify your own account status.");
        }
        if (user.getRole() == Role.ROLE_ADMIN) {
            throw new BadRequestException("Cannot modify status of an administrator account via this endpoint.");
        }

        user.setStatus(status);
        if (status != UserStatus.ACTIVE) {
            user.incrementTokenVersion();
        }
        User saved = userRepository.save(user);
        return userMapper.toSummaryResponse(saved);
    }
}
