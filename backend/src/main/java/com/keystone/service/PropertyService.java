package com.keystone.service;

import com.keystone.dto.request.PropertyRequest;
import com.keystone.dto.request.PropertySearchCriteria;
import com.keystone.dto.response.PageResponse;
import com.keystone.dto.response.PropertyImageResponse;
import com.keystone.dto.response.PropertyResponse;
import com.keystone.entity.FurnishedStatus;
import com.keystone.entity.ListingType;
import com.keystone.entity.Property;
import com.keystone.entity.PropertyImage;
import com.keystone.entity.PropertyStatus;
import com.keystone.entity.PropertyType;
import com.keystone.exception.BadRequestException;
import com.keystone.exception.ResourceNotFoundException;
import com.keystone.mapper.PropertyMapper;
import com.keystone.repository.FavoriteRepository;
import com.keystone.repository.PropertyImageRepository;
import com.keystone.repository.PropertyRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

import com.keystone.entity.Project;
import com.keystone.repository.ProjectRepository;

@Service
public class PropertyService {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "createdAt", "price", "area", "bedrooms", "bathrooms", "updatedAt"
    );

    private final PropertyRepository propertyRepository;
    private final ProjectRepository projectRepository;
    private final PropertyImageRepository propertyImageRepository;
    private final FavoriteRepository favoriteRepository;
    private final FileStorageService fileStorageService;
    private final PropertyMapper propertyMapper;

    public PropertyService(PropertyRepository propertyRepository,
                           ProjectRepository projectRepository,
                           PropertyImageRepository propertyImageRepository,
                           FavoriteRepository favoriteRepository,
                           FileStorageService fileStorageService,
                           PropertyMapper propertyMapper) {
        this.propertyRepository = propertyRepository;
        this.projectRepository = projectRepository;
        this.propertyImageRepository = propertyImageRepository;
        this.favoriteRepository = favoriteRepository;
        this.fileStorageService = fileStorageService;
        this.propertyMapper = propertyMapper;
    }

    @Transactional(readOnly = true)
    public PageResponse<PropertyResponse> searchProperties(PropertySearchCriteria criteria, int page, int size, Long currentUserId) {
        return searchProperties(criteria, page, size, currentUserId, false);
    }

    @Transactional(readOnly = true)
    public PageResponse<PropertyResponse> searchProperties(PropertySearchCriteria criteria, int page, int size, Long currentUserId, boolean includeOffMarket) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        String requestedSort = StringUtils.hasText(criteria.getSortBy()) ? criteria.getSortBy().trim() : "createdAt";
        String safeSortBy = ALLOWED_SORT_FIELDS.contains(requestedSort) ? requestedSort : "createdAt";

        Sort sort = Sort.by(
                "ASC".equalsIgnoreCase(criteria.getSortDirection()) ? Sort.Direction.ASC : Sort.Direction.DESC,
                safeSortBy
        );

        Pageable pageable = PageRequest.of(safePage, safeSize, sort);

        Specification<Property> spec = createSearchSpecification(criteria, includeOffMarket);
        Page<Property> propertyPage = propertyRepository.findAll(spec, pageable);

        List<PropertyResponse> content = propertyPage.getContent().stream()
                .map(property -> {
                    boolean isFav = currentUserId != null && favoriteRepository.existsByUserIdAndPropertyId(currentUserId, property.getId());
                    return propertyMapper.toResponse(property, isFav);
                })
                .collect(Collectors.toList());

        return new PageResponse<>(content, propertyPage);
    }

    private String escapeLike(String raw) {
        if (raw == null) return "";
        return raw.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }

    private PropertyType resolvePropertyTypeSafe(String raw) {
        if (!StringUtils.hasText(raw)) return null;
        String norm = raw.trim().toUpperCase(Locale.ENGLISH).replace('-', '_').replace(' ', '_');
        return switch (norm) {
            case "AGRICULTURAL", "AGRICULTURAL_FARM_LAND" -> PropertyType.AGRICULTURAL_LAND;
            case "HOTEL_RESORTS" -> PropertyType.HOSPITALITY;
            case "SERVICED_APARTMENT" -> PropertyType.APARTMENT;
            case "OTHER", "OTHERS" -> PropertyType.COMMERCIAL;
            case "COWORKING_OFFICE" -> PropertyType.COWORKING;
            case "SHOPS" -> PropertyType.RETAIL_SHOP;
            case "SHOWROOMS" -> PropertyType.SHOWROOM;
            case "MANUFACTURING" -> PropertyType.FACTORY;
            case "COMMERCIAL_INST_LAND" -> PropertyType.COMMERCIAL_LAND;
            case "INDUSTRIAL_PLOTS_LAND" -> PropertyType.INDUSTRIAL_LAND;
            default -> {
                try {
                    yield PropertyType.valueOf(norm);
                } catch (IllegalArgumentException ignored) {
                    yield null;
                }
            }
        };
    }

    private ListingType resolveListingTypeSafe(String raw) {
        if (!StringUtils.hasText(raw)) return null;
        String norm = raw.trim().toUpperCase(Locale.ENGLISH).replace('-', '_').replace(' ', '_');
        try {
            return ListingType.valueOf(norm);
        } catch (IllegalArgumentException ignored) {
            return null;
        }
    }

    private FurnishedStatus resolveFurnishedSafe(String raw) {
        if (!StringUtils.hasText(raw)) return null;
        String norm = raw.trim().toUpperCase(Locale.ENGLISH).replace('-', '_').replace(' ', '_');
        try {
            return FurnishedStatus.valueOf(norm);
        } catch (IllegalArgumentException ignored) {
            return null;
        }
    }

    private PropertyStatus resolveStatusSafe(String raw) {
        if (!StringUtils.hasText(raw)) return null;
        String norm = raw.trim().toUpperCase(Locale.ENGLISH).replace('-', '_').replace(' ', '_');
        try {
            return PropertyStatus.valueOf(norm);
        } catch (IllegalArgumentException ignored) {
            return null;
        }
    }

    private Predicate buildJsonTokenFilter(jakarta.persistence.criteria.Path<String> fieldPath,
                                           List<String> requestedTokens,
                                           jakarta.persistence.criteria.CriteriaBuilder cb) {
        List<Predicate> tokenOrs = new ArrayList<>();
        for (String token : requestedTokens) {
            if (!StringUtils.hasText(token)) continue;
            String normalized = escapeLike(token.trim().toUpperCase(Locale.ENGLISH).replace("\"", ""));
            tokenOrs.add(cb.like(cb.upper(fieldPath), "%\"" + normalized + "\"%", '\\'));
        }
        return tokenOrs.isEmpty() ? null : cb.or(tokenOrs.toArray(new Predicate[0]));
    }

    private Specification<Property> createSearchSpecification(PropertySearchCriteria criteria, boolean includeOffMarket) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (!includeOffMarket) {
                predicates.add(cb.notEqual(root.get("status"), PropertyStatus.OFF_MARKET));
            }

            if (StringUtils.hasText(criteria.getQuery())) {
                String q = "%" + escapeLike(criteria.getQuery().toLowerCase(Locale.ENGLISH).trim()) + "%";
                Predicate titlePred = cb.like(cb.lower(root.get("title")), q, '\\');
                Predicate descPred = cb.like(cb.lower(root.get("description")), q, '\\');
                Predicate cityPred = cb.like(cb.lower(root.get("city")), q, '\\');
                Predicate locPred = cb.like(cb.lower(root.get("location")), q, '\\');
                Predicate socPred = cb.like(cb.lower(root.get("societyName")), q, '\\');
                predicates.add(cb.or(titlePred, descPred, cityPred, locPred, socPred));
            }

            if (StringUtils.hasText(criteria.getCity())) {
                String cityLower = escapeLike(criteria.getCity().toLowerCase(Locale.ENGLISH).trim());
                if ("gurugram".equals(cityLower) || "gurgaon".equals(cityLower)) {
                    Predicate cityG1 = cb.like(cb.lower(root.get("city")), "%gurugram%", '\\');
                    Predicate cityG2 = cb.like(cb.lower(root.get("city")), "%gurgaon%", '\\');
                    Predicate locG1 = cb.like(cb.lower(root.get("location")), "%gurugram%", '\\');
                    Predicate locG2 = cb.like(cb.lower(root.get("location")), "%gurgaon%", '\\');
                    predicates.add(cb.or(cityG1, cityG2, locG1, locG2));
                } else if ("dwarka".equals(cityLower)) {
                    Predicate cityD = cb.like(cb.lower(root.get("city")), "%dwarka%", '\\');
                    Predicate locD = cb.like(cb.lower(root.get("location")), "%dwarka%", '\\');
                    predicates.add(cb.or(cityD, locD));
                } else {
                    predicates.add(cb.like(cb.lower(root.get("city")), "%" + cityLower + "%", '\\'));
                }
            }

            if (StringUtils.hasText(criteria.getLocation())) {
                predicates.add(cb.like(cb.lower(root.get("location")), "%" + escapeLike(criteria.getLocation().toLowerCase(Locale.ENGLISH).trim()) + "%", '\\'));
            }

            if (StringUtils.hasText(criteria.getPropertyCategory())) {
                predicates.add(cb.equal(cb.lower(root.get("propertyCategory")), criteria.getPropertyCategory().toLowerCase(Locale.ENGLISH).trim()));
            }

            List<PropertyType> resolvedTypes = new ArrayList<>();
            if (criteria.getPropertyTypes() != null && !criteria.getPropertyTypes().isEmpty()) {
                for (String rawType : criteria.getPropertyTypes()) {
                    PropertyType pt = resolvePropertyTypeSafe(rawType);
                    if (pt != null) {
                        resolvedTypes.add(pt);
                    }
                }
            }
            if (!resolvedTypes.isEmpty()) {
                predicates.add(root.get("propertyType").in(resolvedTypes));
            } else if (StringUtils.hasText(criteria.getPropertyType())) {
                PropertyType singlePt = resolvePropertyTypeSafe(criteria.getPropertyType());
                if (singlePt != null) {
                    predicates.add(cb.equal(root.get("propertyType"), singlePt));
                }
            }

            ListingType resolvedListingType = resolveListingTypeSafe(criteria.getListingType());
            if (resolvedListingType != null) {
                boolean isCommercial = "Commercial".equalsIgnoreCase(criteria.getPropertyCategory());
                if (isCommercial && (resolvedListingType == ListingType.RENT || resolvedListingType == ListingType.LEASE)) {
                    predicates.add(root.get("listingType").in(List.of(ListingType.RENT, ListingType.LEASE)));
                } else {
                    predicates.add(cb.equal(root.get("listingType"), resolvedListingType));
                }
            }

            PropertyStatus resolvedStatus = resolveStatusSafe(criteria.getStatus());
            if (resolvedStatus != null) {
                if (!includeOffMarket && resolvedStatus == PropertyStatus.OFF_MARKET) {
                    predicates.add(cb.disjunction());
                } else {
                    predicates.add(cb.equal(root.get("status"), resolvedStatus));
                }
            }

            if (StringUtils.hasText(criteria.getConstructionStatus())) {
                String csLower = escapeLike(criteria.getConstructionStatus().toLowerCase(Locale.ENGLISH).trim());
                if (csLower.contains("ready") || csLower.contains("available")) {
                    Predicate p1 = cb.like(cb.lower(root.get("constructionStatus")), "%ready%", '\\');
                    Predicate p2 = cb.equal(root.get("status"), PropertyStatus.AVAILABLE);
                    predicates.add(cb.or(p1, p2));
                } else if (csLower.contains("construction") || csLower.contains("under")) {
                    Predicate p1 = cb.like(cb.lower(root.get("constructionStatus")), "%construction%", '\\');
                    Predicate p2 = cb.equal(root.get("status"), PropertyStatus.UNDER_OFFER);
                    predicates.add(cb.or(p1, p2));
                } else {
                    predicates.add(cb.like(cb.lower(root.get("constructionStatus")), "%" + csLower + "%", '\\'));
                }
            }

            FurnishedStatus resolvedFurnished = resolveFurnishedSafe(criteria.getFurnished());
            if (resolvedFurnished != null) {
                predicates.add(cb.equal(root.get("furnished"), resolvedFurnished));
            }

            if (criteria.getMinPrice() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), criteria.getMinPrice()));
            }

            if (criteria.getMaxPrice() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), criteria.getMaxPrice()));
            }

            if (criteria.getBedrooms() != null) {
                if (Boolean.TRUE.equals(criteria.getExactBedrooms())) {
                    predicates.add(cb.equal(root.get("bedrooms"), criteria.getBedrooms()));
                } else {
                    predicates.add(cb.greaterThanOrEqualTo(root.get("bedrooms"), criteria.getBedrooms()));
                }
            }

            if (criteria.getBathrooms() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("bathrooms"), criteria.getBathrooms()));
            }

            if (criteria.getMinArea() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("area"), criteria.getMinArea()));
            }

            if (criteria.getMaxArea() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("area"), criteria.getMaxArea()));
            }

            if (StringUtils.hasText(criteria.getPostedBy())) {
                predicates.add(cb.equal(cb.lower(root.get("postedBy")), criteria.getPostedBy().trim().toLowerCase(Locale.ENGLISH)));
            }

            if (StringUtils.hasText(criteria.getOfficeType())) {
                predicates.add(cb.equal(cb.upper(root.get("officeType")), criteria.getOfficeType().trim().toUpperCase(Locale.ENGLISH)));
            }

            if (Boolean.TRUE.equals(criteria.getGradeA())) {
                predicates.add(cb.isTrue(root.get("gradeA")));
            }

            if (criteria.getIsFeatured() != null) {
                predicates.add(cb.equal(root.get("isFeatured"), criteria.getIsFeatured()));
            }

            if (StringUtils.hasText(criteria.getPlan())) {
                predicates.add(cb.equal(cb.upper(root.get("coworkingPlan")), criteria.getPlan().trim().toUpperCase(Locale.ENGLISH)));
            }

            if (StringUtils.hasText(criteria.getSeats())) {
                String rawSeats = criteria.getSeats().trim();
                try {
                    if (rawSeats.endsWith("+")) {
                        int minSeats = Integer.parseInt(rawSeats.replace("+", "").trim());
                        predicates.add(cb.greaterThanOrEqualTo(root.get("seats"), minSeats));
                    } else if (rawSeats.contains("-")) {
                        String[] parts = rawSeats.split("-", -1);
                        if (parts.length == 2 && !parts[0].trim().isEmpty() && !parts[1].trim().isEmpty()) {
                            int minSeats = Integer.parseInt(parts[0].trim());
                            int maxSeats = Integer.parseInt(parts[1].trim());
                            predicates.add(cb.between(root.get("seats"), minSeats, maxSeats));
                        }
                    } else {
                        int exactSeats = Integer.parseInt(rawSeats);
                        predicates.add(cb.greaterThanOrEqualTo(root.get("seats"), exactSeats));
                    }
                } catch (NumberFormatException ignored) {
                }
            }

            if (criteria.getSeatTypes() != null && !criteria.getSeatTypes().isEmpty()) {
                Predicate p = buildJsonTokenFilter(root.get("seatTypes"), criteria.getSeatTypes(), cb);
                if (p != null) predicates.add(p);
            }

            if (criteria.getSituatedIn() != null && !criteria.getSituatedIn().isEmpty()) {
                Predicate p = buildJsonTokenFilter(root.get("situatedIn"), criteria.getSituatedIn(), cb);
                if (p != null) predicates.add(p);
            }

            if (criteria.getBusinessTypes() != null && !criteria.getBusinessTypes().isEmpty()) {
                Predicate p = buildJsonTokenFilter(root.get("businessTypes"), criteria.getBusinessTypes(), cb);
                if (p != null) predicates.add(p);
            }

            if (criteria.getInvestmentOptions() != null && !criteria.getInvestmentOptions().isEmpty()) {
                Predicate p = buildJsonTokenFilter(root.get("investmentOptions"), criteria.getInvestmentOptions(), cb);
                if (p != null) predicates.add(p);
            }

            List<String> subTypeTokens = new ArrayList<>();
            if (criteria.getCommercialPlotTypes() != null) subTypeTokens.addAll(criteria.getCommercialPlotTypes());
            if (criteria.getRetailTypes() != null) subTypeTokens.addAll(criteria.getRetailTypes());
            if (criteria.getOtherCommercialTypes() != null) subTypeTokens.addAll(criteria.getOtherCommercialTypes());
            if (criteria.getFactoryTypes() != null) subTypeTokens.addAll(criteria.getFactoryTypes());
            if (!subTypeTokens.isEmpty()) {
                List<String> upperTokens = new ArrayList<>();
                List<PropertyType> mappedSubPropertyTypes = new ArrayList<>();
                for (String token : subTypeTokens) {
                    if (!StringUtils.hasText(token)) continue;
                    upperTokens.add(token.trim().toUpperCase(Locale.ENGLISH));
                    PropertyType pt = resolvePropertyTypeSafe(token);
                    if (pt != null) mappedSubPropertyTypes.add(pt);
                }
                List<Predicate> subOrs = new ArrayList<>();
                if (!upperTokens.isEmpty()) {
                    subOrs.add(cb.upper(root.get("propertySubType")).in(upperTokens));
                }
                if (!mappedSubPropertyTypes.isEmpty()) {
                    subOrs.add(root.get("propertyType").in(mappedSubPropertyTypes));
                }
                if (!subOrs.isEmpty()) {
                    predicates.add(cb.or(subOrs.toArray(new Predicate[0])));
                }
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    @Transactional(readOnly = true)
    public PropertyResponse getPropertyById(Long id, Long currentUserId) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));

        boolean isFav = currentUserId != null && favoriteRepository.existsByUserIdAndPropertyId(currentUserId, property.getId());
        return propertyMapper.toResponse(property, isFav);
    }

    @Transactional(readOnly = true)
    public PropertyResponse getPropertyByIdOrSlug(String identifier, Long currentUserId) {
        return getPropertyByIdOrSlug(identifier, currentUserId, false);
    }

    @Transactional(readOnly = true)
    public PropertyResponse getPropertyByIdOrSlug(String identifier, Long currentUserId, boolean includeOffMarket) {
        if (identifier == null || identifier.trim().isEmpty()) {
            throw new ResourceNotFoundException("Property identifier cannot be empty");
        }

        Property property = null;

        // 1. Try finding directly by slug
        property = propertyRepository.findBySlug(identifier.trim()).orElse(null);

        // 2. If not found and identifier is numeric, search by ID
        if (property == null) {
            try {
                Long id = Long.parseLong(identifier.trim());
                property = propertyRepository.findById(id).orElse(null);
            } catch (NumberFormatException ignored) {}
        }

        // 3. If still not found and identifier contains hyphens ending with ID (e.g. title-slug-25)
        if (property == null && identifier.contains("-")) {
            try {
                String[] parts = identifier.split("-");
                Long lastId = Long.parseLong(parts[parts.length - 1]);
                property = propertyRepository.findById(lastId).orElse(null);
            } catch (Exception ignored) {}
        }

        if (property == null || (!includeOffMarket && property.getStatus() == PropertyStatus.OFF_MARKET)) {
            throw new ResourceNotFoundException("Property not found with identifier: " + identifier);
        }

        boolean isFav = currentUserId != null && favoriteRepository.existsByUserIdAndPropertyId(currentUserId, property.getId());
        return propertyMapper.toResponse(property, isFav);
    }

    @Transactional(readOnly = true)
    public List<PropertyResponse> getFeaturedAvailableProperties(Long currentUserId) {
        List<Property> properties = propertyRepository.findTop6ByStatusOrderByCreatedAtDesc(PropertyStatus.AVAILABLE);
        if (properties.isEmpty()) {
            properties = propertyRepository.findByStatus(
                    PropertyStatus.UNDER_OFFER,
                    PageRequest.of(0, 6, Sort.by(Sort.Direction.DESC, "createdAt"))
            ).getContent();
        }
        return properties.stream()
                .map(p -> {
                    boolean isFav = currentUserId != null && favoriteRepository.existsByUserIdAndPropertyId(currentUserId, p.getId());
                    return propertyMapper.toResponse(p, isFav);
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public PropertyResponse createProperty(PropertyRequest request) {
        Property property = propertyMapper.toEntity(request);
        if (request.getProjectId() != null) {
            Project project = projectRepository.findById(request.getProjectId())
                    .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + request.getProjectId()));
            property.setProject(project);
        }
        Property saved = propertyRepository.save(property);
        return propertyMapper.toResponse(saved, false);
    }

    @Transactional
    public PropertyResponse updateProperty(Long id, PropertyRequest request) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));

        propertyMapper.updateEntityFromRequest(property, request);
        if (request.getProjectId() != null) {
            Project project = projectRepository.findById(request.getProjectId())
                    .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + request.getProjectId()));
            property.setProject(project);
        } else {
            property.setProject(null);
        }
        Property updated = propertyRepository.save(property);
        return propertyMapper.toResponse(updated, false);
    }

    @Transactional
    public void deleteProperty(Long id) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));

        // Delete physical image files from disk
        if (property.getImages() != null) {
            for (PropertyImage img : property.getImages()) {
                fileStorageService.deleteFile(img.getImagePath());
            }
        }

        propertyRepository.delete(property);
    }

    private static final List<String> ALLOWED_PROPERTY_IMAGE_EXTS = Arrays.asList("jpg", "jpeg", "png");

    @Transactional
    public List<PropertyImageResponse> uploadImages(Long propertyId, List<MultipartFile> files) {
        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + propertyId));

        boolean hasPrimary = property.getImages().stream().anyMatch(PropertyImage::getIsPrimary);
        List<PropertyImageResponse> uploadedList = new ArrayList<>();

        for (int i = 0; i < files.size(); i++) {
            MultipartFile file = files.get(i);
            if (file.isEmpty()) continue;

            String originalFileName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "";
            String ext = "";
            int dotIdx = originalFileName.lastIndexOf('.');
            if (dotIdx > 0) {
                ext = originalFileName.substring(dotIdx + 1).toLowerCase();
            }

            if (!ALLOWED_PROPERTY_IMAGE_EXTS.contains(ext)) {
                throw new BadRequestException("Invalid image format for '" + originalFileName + "'. Only JPG, JPEG, and PNG images are allowed for properties. WEBP files are not supported.");
            }

            String storedPath = fileStorageService.storeFile(file, "properties");
            boolean isPrimary = !hasPrimary;
            if (isPrimary) {
                hasPrimary = true;
            }

            PropertyImage image = new PropertyImage(property, storedPath, isPrimary);
            PropertyImage savedImage = propertyImageRepository.save(image);
            property.addImage(savedImage);
            uploadedList.add(propertyMapper.toImageResponse(savedImage));
        }

        return uploadedList;
    }

    @Transactional
    public void deleteImage(Long propertyId, Long imageId) {
        PropertyImage image = propertyImageRepository.findById(imageId)
                .orElseThrow(() -> new ResourceNotFoundException("Image not found with id: " + imageId));

        if (!image.getProperty().getId().equals(propertyId)) {
            throw new ResourceNotFoundException("Image does not belong to property id: " + propertyId);
        }

        fileStorageService.deleteFile(image.getImagePath());
        propertyImageRepository.delete(image);
    }

    @Transactional
    public void setPrimaryImage(Long propertyId, Long imageId) {
        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + propertyId));

        for (PropertyImage img : property.getImages()) {
            img.setIsPrimary(img.getId().equals(imageId));
            propertyImageRepository.save(img);
        }
    }

    @Transactional
    public PropertyResponse updateStatus(Long id, PropertyStatus newStatus) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));

        property.setStatus(newStatus);
        Property updated = propertyRepository.save(property);
        return propertyMapper.toResponse(updated, false);
    }

    @Transactional(readOnly = true)
    public Property findEntityById(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));
    }

    private String normalizeSlug(String slug) {
        if (slug == null) return "";
        return slug.toLowerCase().replace("-", "").trim();
    }

    private String dedupeSlugTokens(String slug) {
        if (slug == null || slug.trim().isEmpty()) return "";
        String[] tokens = slug.toLowerCase().trim().split("-");
        List<String> result = new ArrayList<>();
        Set<String> dedupeKeywords = Set.of(
            "gurgaon", "gurugram", "delhi", "noida", "dwarka",
            "flat", "flats", "apartment", "apartments", "sector"
        );
        String lastToken = "";
        for (String t : tokens) {
            if (t.isEmpty()) continue;
            if (t.equals(lastToken)) continue;
            if (result.contains(t) && dedupeKeywords.contains(t)) continue;
            result.add(t);
            lastToken = t;
        }
        return String.join("-", result);
    }

    private double calculateSlugSimilarity(String identifier, Property p) {
        if (identifier == null || p == null) return 0.0;
        String[] idTokens = identifier.toLowerCase().split("-");
        Set<String> significantIdTokens = new HashSet<>();
        Set<String> stopWords = Set.of("in", "for", "sale", "rent", "the", "a", "an", "and", "of", "to", "at", "by", "is");
        for (String t : idTokens) {
            if (t.length() > 1 && !stopWords.contains(t)) {
                significantIdTokens.add(t);
            }
        }
        if (significantIdTokens.isEmpty()) return 0.0;

        StringBuilder sb = new StringBuilder();
        if (p.getTitle() != null) sb.append(" ").append(p.getTitle());
        if (p.getSocietyName() != null) sb.append(" ").append(p.getSocietyName());
        if (p.getLocation() != null) sb.append(" ").append(p.getLocation());
        if (p.getCity() != null) sb.append(" ").append(p.getCity());
        if (p.getSlug() != null) sb.append(" ").append(p.getSlug().replace("-", " "));
        String propText = sb.toString().toLowerCase();

        int matches = 0;
        for (String token : significantIdTokens) {
            if (propText.contains(token)) {
                matches++;
            }
        }
        return (double) matches / significantIdTokens.size();
    }
}
