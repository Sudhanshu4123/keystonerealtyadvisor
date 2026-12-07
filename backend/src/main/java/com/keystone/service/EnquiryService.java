package com.keystone.service;

import com.keystone.dto.request.EnquiryRequest;
import com.keystone.dto.response.EnquiryResponse;
import com.keystone.dto.response.PageResponse;
import com.keystone.entity.Enquiry;
import com.keystone.entity.EnquiryStatus;
import com.keystone.entity.Project;
import com.keystone.entity.ProjectStatus;
import com.keystone.entity.Property;
import com.keystone.entity.PropertyStatus;
import com.keystone.entity.User;
import com.keystone.exception.ResourceNotFoundException;
import org.springframework.security.access.AccessDeniedException;
import com.keystone.mapper.EnquiryMapper;
import com.keystone.repository.EnquiryRepository;
import com.keystone.repository.ProjectRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;
    private final UserService userService;
    private final PropertyService propertyService;
    private final ProjectRepository projectRepository;
    private final EnquiryMapper enquiryMapper;

    public EnquiryService(EnquiryRepository enquiryRepository,
                          UserService userService,
                          PropertyService propertyService,
                          ProjectRepository projectRepository,
                          EnquiryMapper enquiryMapper) {
        this.enquiryRepository = enquiryRepository;
        this.userService = userService;
        this.propertyService = propertyService;
        this.projectRepository = projectRepository;
        this.enquiryMapper = enquiryMapper;
    }

    @Transactional
    public EnquiryResponse createEnquiry(EnquiryRequest request, Long currentUserId) {
        User user = null;
        if (currentUserId != null) {
            try {
                user = userService.findEntityById(currentUserId);
            } catch (Exception ignored) {
            }
        }

        Property property = null;
        if (request.getPropertyId() != null) {
            property = propertyService.findEntityById(request.getPropertyId());
            if (property.getStatus() == PropertyStatus.OFF_MARKET) {
                throw new ResourceNotFoundException("Property not found with id: " + request.getPropertyId());
            }
        }

        Project project = null;
        String fallbackProjectName = request.getProjectName();
        if (request.getProjectId() != null && !request.getProjectId().trim().isEmpty()) {
            String rawProjectId = request.getProjectId().trim();
            try {
                Long parsedProjectId = Long.parseLong(rawProjectId);
                project = projectRepository.findById(parsedProjectId).orElse(null);
            } catch (NumberFormatException ignored) {
                project = projectRepository.findBySlug(rawProjectId).orElse(null);
                if (project == null && (fallbackProjectName == null || fallbackProjectName.isBlank())) {
                    fallbackProjectName = rawProjectId;
                }
            }
            if (project != null && (project.getStatus() == ProjectStatus.DRAFT || project.getStatus() == ProjectStatus.UNPUBLISHED)) {
                throw new ResourceNotFoundException("Project not found");
            }
        }

        String safeEmail = request.getEmail() != null ? request.getEmail().trim() : "";
        Enquiry enquiry = new Enquiry(
                user,
                property,
                request.getName().trim(),
                safeEmail,
                request.getPhone() != null ? request.getPhone().trim() : null,
                request.getMessage().trim()
        );
        enquiry.setProject(project);
        enquiry.setProjectName(project != null ? project.getName() : fallbackProjectName);
        if (request.getSource() != null && !request.getSource().trim().isEmpty()) {
            enquiry.setSource(request.getSource().trim());
        } else if (project != null) {
            enquiry.setSource("Project Enquiry");
        } else if (property != null) {
            enquiry.setSource("Property Enquiry");
        } else {
            enquiry.setSource("Website Contact");
        }

        Enquiry saved = enquiryRepository.save(enquiry);
        return enquiryMapper.toResponse(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<EnquiryResponse> getUserEnquiries(Long userId, int page, int size) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize);
        Page<Enquiry> enquiryPage = enquiryRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);

        List<EnquiryResponse> content = enquiryPage.getContent().stream()
                .map(e -> enquiryMapper.toResponse(e, false))
                .collect(Collectors.toList());

        return new PageResponse<>(content, enquiryPage);
    }

    @Transactional(readOnly = true)
    public PageResponse<EnquiryResponse> getAllEnquiries(EnquiryStatus status, int page, int size) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Enquiry> enquiryPage;

        if (status != null) {
            enquiryPage = enquiryRepository.findByStatusOrderByCreatedAtDesc(status, PageRequest.of(safePage, safeSize));
        } else {
            enquiryPage = enquiryRepository.findAll(pageable);
        }

        List<EnquiryResponse> content = enquiryPage.getContent().stream()
                .map(e -> enquiryMapper.toResponse(e, true))
                .collect(Collectors.toList());

        return new PageResponse<>(content, enquiryPage);
    }

    @Transactional(readOnly = true)
    public EnquiryResponse getEnquiryById(Long id, Long currentUserId, boolean isAdmin) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found with id: " + id));

        // IDOR Protection: Standard users can only view their own enquiries
        if (!isAdmin) {
            if (enquiry.getUser() == null || !enquiry.getUser().getId().equals(currentUserId)) {
                throw new AccessDeniedException("Access denied: You do not have permission to view this enquiry");
            }
        }

        return enquiryMapper.toResponse(enquiry, isAdmin);
    }

    @Transactional
    public EnquiryResponse updateStatus(Long id, EnquiryStatus newStatus) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found with id: " + id));

        enquiry.setStatus(newStatus);
        Enquiry updated = enquiryRepository.save(enquiry);
        return enquiryMapper.toResponse(updated, true);
    }

    @Transactional
    public EnquiryResponse updateNotes(Long id, String adminNotes, String followUpDate) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found with id: " + id));

        enquiry.setAdminNotes(adminNotes != null && !adminNotes.isBlank() ? adminNotes.trim() : null);
        enquiry.setFollowUpDate(followUpDate != null && !followUpDate.isBlank() ? followUpDate.trim() : null);
        Enquiry updated = enquiryRepository.save(enquiry);
        return enquiryMapper.toResponse(updated, true);
    }

    @Transactional
    public void deleteEnquiry(Long id) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found with id: " + id));
        enquiryRepository.delete(enquiry);
    }
}
