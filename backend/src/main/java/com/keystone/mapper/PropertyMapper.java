package com.keystone.mapper;

import com.keystone.dto.request.PropertyRequest;
import com.keystone.dto.response.PropertyImageResponse;
import com.keystone.dto.response.PropertyResponse;
import com.keystone.entity.Property;
import com.keystone.entity.PropertyImage;
import org.springframework.stereotype.Component;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Component
public class PropertyMapper {

    private static final Pattern NONLATIN = Pattern.compile("[^\\w-]");
    private static final Pattern WHITESPACE = Pattern.compile("[\\s]");

    private String cleanSlugPart(String raw) {
        if (raw == null || raw.isBlank()) return "";
        String nowhitespace = WHITESPACE.matcher(raw.trim()).replaceAll("-");
        String normalized = Normalizer.normalize(nowhitespace, Normalizer.Form.NFD);
        return NONLATIN.matcher(normalized).replaceAll("").toLowerCase(Locale.ENGLISH)
                .replaceAll("-+", "-")
                .replaceAll("^-|-$", "");
    }

    public String generateSlug(String title, String location, String city, Long id) {
        List<String> finalTokens = new ArrayList<>();
        Set<String> seenTokens = new HashSet<>();

        String titleSlug = cleanSlugPart(title);
        if (!titleSlug.isEmpty()) {
            String prev = "";
            for (String t : titleSlug.split("-")) {
                if (!t.isEmpty() && !t.equals(prev)) {
                    finalTokens.add(t);
                    seenTokens.add(t);
                    prev = t;
                }
            }
        }

        for (String extraPart : new String[]{location, city}) {
            String partSlug = cleanSlugPart(extraPart);
            if (!partSlug.isEmpty()) {
                for (String t : partSlug.split("-")) {
                    if (!t.isEmpty() && !seenTokens.contains(t)) {
                        finalTokens.add(t);
                        seenTokens.add(t);
                    }
                }
            }
        }

        StringBuilder joined = new StringBuilder();
        for (String t : finalTokens) {
            if (joined.length() > 0 && joined.length() + 1 + t.length() > 90) {
                break;
            }
            if (joined.length() > 0) {
                joined.append("-");
            }
            joined.append(t);
        }

        String result = joined.toString();
        return result.isEmpty() ? ("property-" + (id != null ? id : "listing")) : result;
    }

    public Property toEntity(PropertyRequest request) {
        Property property = new Property();
        property.setTitle(request.getTitle());
        String slug = request.getSlug();
        if (slug == null || slug.trim().isEmpty()) {
            slug = generateSlug(request.getTitle(), request.getLocation(), request.getCity(), null);
        }
        property.setSlug(slug);
        property.setDescription(request.getDescription());
        property.setArea(request.getArea());
        property.setBathrooms(request.getBathrooms());
        property.setBedrooms(request.getBedrooms());
        property.setCity(request.getCity());
        property.setLocation(request.getLocation());
        property.setPrice(request.getPrice());
        property.setPropertyType(request.getPropertyType());
        property.setListingType(request.getListingType());
        property.setFurnished(request.getFurnished());
        property.setStatus(request.getStatus());

        property.setPropertyCategory(request.getPropertyCategory());
        property.setSocietyName(request.getSocietyName());
        property.setBuiltUpArea(request.getBuiltUpArea());
        property.setCarpetArea(request.getCarpetArea());
        property.setTransactionType(request.getTransactionType());
        property.setConstructionStatus(request.getConstructionStatus());
        property.setPropertyAge(request.getPropertyAge());
        property.setBalconies(request.getBalconies());
        property.setFloorNo(request.getFloorNo());
        property.setTotalFloors(request.getTotalFloors());
        property.setCoveredParking(request.getCoveredParking());
        property.setOpenParking(request.getOpenParking());
        property.setPreferredTenant(request.getPreferredTenant());
        property.setBachelorPreference(request.getBachelorPreference());
        property.setPetFriendly(request.getPetFriendly());
        property.setAvailableFrom(request.getAvailableFrom());
        property.setMaintenanceCharges(request.getMaintenanceCharges());
        property.setSecurityDeposit(request.getSecurityDeposit());
        property.setLockInPeriod(request.getLockInPeriod());
        property.setBrokerage(request.getBrokerage());
        property.setAmenities(request.getAmenities());
        property.setFurnishingDetails(request.getFurnishingDetails());
        property.setPgName(request.getPgName());
        property.setTotalBeds(request.getTotalBeds());
        property.setPgFor(request.getPgFor());
        property.setBestSuitedFor(request.getBestSuitedFor());
        property.setMealsAvailable(request.getMealsAvailable());
        property.setNoticePeriod(request.getNoticePeriod());
        property.setPgRules(request.getPgRules());
        property.setCommonAreas(request.getCommonAreas());
        property.setPropertyManagedBy(request.getPropertyManagedBy());
        property.setManagerStaysAtProperty(request.getManagerStaysAtProperty());
        property.setPgRooms(request.getPgRooms());
        property.setPgSecurityAmenities(request.getPgSecurityAmenities());
        property.setPgFurnishings(request.getPgFurnishings());
        property.setPgServices(request.getPgServices());
        property.setPgTopAmenities(request.getPgTopAmenities());
        property.setOnetimeMoveInCharges(request.getOnetimeMoveInCharges());
        property.setMealChargesPerMonth(request.getMealChargesPerMonth());
        property.setElectricityChargesPerMonth(request.getElectricityChargesPerMonth());
        property.setAdditionalInfo(request.getAdditionalInfo());
        applyExtendedCommercialFields(property, request);
        return property;
    }

    private String normalizeJsonArrayField(String raw) {
        if (raw == null || raw.trim().isEmpty()) {
            return null;
        }
        String trimmed = raw.trim();
        List<String> items = new ArrayList<>();
        if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
            String inner = trimmed.substring(1, trimmed.length() - 1).trim();
            if (inner.isEmpty())
                return null;
            for (String part : inner.split(",")) {
                String cleaned = part.trim().replaceAll("^\"|\"$", "").trim();
                if (!cleaned.isEmpty()) {
                    items.add(cleaned.toUpperCase(Locale.ENGLISH));
                }
            }
        } else {
            for (String part : trimmed.split(",")) {
                String cleaned = part.trim().replaceAll("^\"|\"$", "").trim();
                if (!cleaned.isEmpty()) {
                    items.add(cleaned.toUpperCase(Locale.ENGLISH));
                }
            }
        }
        if (items.isEmpty())
            return null;
        return "[" + items.stream()
                .distinct()
                .map(s -> "\"" + s.replace("\\", "").replace("\"", "") + "\"")
                .collect(Collectors.joining(",")) + "]";
    }

    private void applyExtendedCommercialFields(Property property, PropertyRequest request) {
        property.setPostedBy(
                request.getPostedBy() != null && !request.getPostedBy().isBlank() ? request.getPostedBy().trim()
                        : null);
        property.setPropertySubType(request.getPropertySubType() != null && !request.getPropertySubType().isBlank()
                ? request.getPropertySubType().trim().toUpperCase(Locale.ENGLISH)
                : null);
        property.setOfficeType(request.getOfficeType() != null && !request.getOfficeType().isBlank()
                ? request.getOfficeType().trim().toUpperCase(Locale.ENGLISH)
                : null);
        property.setSeats(request.getSeats());
        property.setSeatTypes(normalizeJsonArrayField(request.getSeatTypes()));
        property.setCoworkingPlan(request.getCoworkingPlan() != null && !request.getCoworkingPlan().isBlank()
                ? request.getCoworkingPlan().trim().toUpperCase(Locale.ENGLISH)
                : null);
        property.setSituatedIn(normalizeJsonArrayField(request.getSituatedIn()));
        property.setBusinessTypes(normalizeJsonArrayField(request.getBusinessTypes()));
        property.setInvestmentOptions(normalizeJsonArrayField(request.getInvestmentOptions()));
        property.setGradeA(Boolean.TRUE.equals(request.getGradeA()));
        property.setReraNumber(
                request.getReraNumber() != null && !request.getReraNumber().isBlank() ? request.getReraNumber().trim()
                        : null);
        property.setPossessionDate(request.getPossessionDate() != null && !request.getPossessionDate().isBlank()
                ? request.getPossessionDate().trim()
                : null);
        property.setIsFeatured(Boolean.TRUE.equals(request.getIsFeatured()));
    }

    public void updateEntityFromRequest(Property property, PropertyRequest request) {
        property.setTitle(request.getTitle());
        property.setDescription(request.getDescription());
        property.setArea(request.getArea());
        property.setBathrooms(request.getBathrooms());
        property.setBedrooms(request.getBedrooms());
        property.setCity(request.getCity());
        property.setLocation(request.getLocation());
        property.setPrice(request.getPrice());
        property.setPropertyType(request.getPropertyType());
        property.setListingType(request.getListingType());
        property.setFurnished(request.getFurnished());
        property.setStatus(request.getStatus());

        property.setPropertyCategory(request.getPropertyCategory());
        property.setSocietyName(request.getSocietyName());
        property.setBuiltUpArea(request.getBuiltUpArea());
        property.setCarpetArea(request.getCarpetArea());
        property.setTransactionType(request.getTransactionType());
        property.setConstructionStatus(request.getConstructionStatus());
        property.setPropertyAge(request.getPropertyAge());
        property.setBalconies(request.getBalconies());
        property.setFloorNo(request.getFloorNo());
        property.setTotalFloors(request.getTotalFloors());
        property.setCoveredParking(request.getCoveredParking());
        property.setOpenParking(request.getOpenParking());
        property.setPreferredTenant(request.getPreferredTenant());
        property.setBachelorPreference(request.getBachelorPreference());
        property.setPetFriendly(request.getPetFriendly());
        property.setAvailableFrom(request.getAvailableFrom());
        property.setMaintenanceCharges(request.getMaintenanceCharges());
        property.setSecurityDeposit(request.getSecurityDeposit());
        property.setLockInPeriod(request.getLockInPeriod());
        property.setBrokerage(request.getBrokerage());
        property.setAmenities(request.getAmenities());
        property.setFurnishingDetails(request.getFurnishingDetails());
        property.setPgName(request.getPgName());
        property.setTotalBeds(request.getTotalBeds());
        property.setPgFor(request.getPgFor());
        property.setBestSuitedFor(request.getBestSuitedFor());
        property.setMealsAvailable(request.getMealsAvailable());
        property.setNoticePeriod(request.getNoticePeriod());
        property.setPgRules(request.getPgRules());
        property.setCommonAreas(request.getCommonAreas());
        property.setPropertyManagedBy(request.getPropertyManagedBy());
        property.setManagerStaysAtProperty(request.getManagerStaysAtProperty());
        property.setPgRooms(request.getPgRooms());
        property.setPgSecurityAmenities(request.getPgSecurityAmenities());
        property.setPgFurnishings(request.getPgFurnishings());
        property.setPgServices(request.getPgServices());
        property.setPgTopAmenities(request.getPgTopAmenities());
        property.setOnetimeMoveInCharges(request.getOnetimeMoveInCharges());
        property.setMealChargesPerMonth(request.getMealChargesPerMonth());
        property.setElectricityChargesPerMonth(request.getElectricityChargesPerMonth());
        property.setAdditionalInfo(request.getAdditionalInfo());
        applyExtendedCommercialFields(property, request);
        if (request.getSlug() != null && !request.getSlug().trim().isEmpty()) {
            property.setSlug(request.getSlug().trim());
        } else if (property.getSlug() == null || property.getSlug().trim().isEmpty()) {
            property.setSlug(
                    generateSlug(request.getTitle(), request.getLocation(), request.getCity(), property.getId()));
        }
    }

    public PropertyResponse toResponse(Property property, boolean isFavorite) {
        PropertyResponse response = new PropertyResponse();
        response.setId(property.getId());
        String slug = property.getSlug();
        if (slug == null || slug.trim().isEmpty()) {
            slug = generateSlug(property.getTitle(), property.getLocation(), property.getCity(), property.getId());
        }
        response.setSlug(slug);
        response.setTitle(property.getTitle());
        response.setDescription(property.getDescription());
        response.setArea(property.getArea());
        response.setBathrooms(property.getBathrooms());
        response.setBedrooms(property.getBedrooms());
        response.setCity(property.getCity());
        response.setLocation(property.getLocation());
        response.setPrice(property.getPrice());
        response.setPropertyType(property.getPropertyType());
        response.setListingType(property.getListingType());
        response.setFurnished(property.getFurnished());
        response.setStatus(property.getStatus());
        response.setFavorite(isFavorite);

        response.setPropertyCategory(property.getPropertyCategory());
        response.setSocietyName(property.getSocietyName());
        response.setBuiltUpArea(property.getBuiltUpArea());
        response.setCarpetArea(property.getCarpetArea());
        response.setTransactionType(property.getTransactionType());
        response.setConstructionStatus(property.getConstructionStatus());
        response.setPropertyAge(property.getPropertyAge());
        response.setBalconies(property.getBalconies());
        response.setFloorNo(property.getFloorNo());
        response.setTotalFloors(property.getTotalFloors());
        response.setCoveredParking(property.getCoveredParking());
        response.setOpenParking(property.getOpenParking());
        response.setPreferredTenant(property.getPreferredTenant());
        response.setBachelorPreference(property.getBachelorPreference());
        response.setPetFriendly(property.getPetFriendly());
        response.setAvailableFrom(property.getAvailableFrom());
        response.setMaintenanceCharges(property.getMaintenanceCharges());
        response.setSecurityDeposit(property.getSecurityDeposit());
        response.setLockInPeriod(property.getLockInPeriod());
        response.setBrokerage(property.getBrokerage());
        response.setAmenities(property.getAmenities());
        response.setFurnishingDetails(property.getFurnishingDetails());
        response.setPgName(property.getPgName());
        response.setTotalBeds(property.getTotalBeds());
        response.setPgFor(property.getPgFor());
        response.setBestSuitedFor(property.getBestSuitedFor());
        response.setMealsAvailable(property.getMealsAvailable());
        response.setNoticePeriod(property.getNoticePeriod());
        response.setPgRules(property.getPgRules());
        response.setCommonAreas(property.getCommonAreas());
        response.setPropertyManagedBy(property.getPropertyManagedBy());
        response.setManagerStaysAtProperty(property.getManagerStaysAtProperty());
        response.setPgRooms(property.getPgRooms());
        response.setPgSecurityAmenities(property.getPgSecurityAmenities());
        response.setPgFurnishings(property.getPgFurnishings());
        response.setPgServices(property.getPgServices());
        response.setPgTopAmenities(property.getPgTopAmenities());
        response.setOnetimeMoveInCharges(property.getOnetimeMoveInCharges());
        response.setMealChargesPerMonth(property.getMealChargesPerMonth());
        response.setElectricityChargesPerMonth(property.getElectricityChargesPerMonth());
        response.setAdditionalInfo(property.getAdditionalInfo());
        response.setPostedBy(property.getPostedBy());
        response.setPropertySubType(property.getPropertySubType());
        response.setOfficeType(property.getOfficeType());
        response.setSeats(property.getSeats());
        response.setSeatTypes(property.getSeatTypes());
        response.setCoworkingPlan(property.getCoworkingPlan());
        response.setSituatedIn(property.getSituatedIn());
        response.setBusinessTypes(property.getBusinessTypes());
        response.setInvestmentOptions(property.getInvestmentOptions());
        response.setGradeA(Boolean.TRUE.equals(property.getGradeA()));
        response.setReraNumber(property.getReraNumber());
        response.setPossessionDate(property.getPossessionDate());
        response.setIsFeatured(Boolean.TRUE.equals(property.getIsFeatured()));
        if (property.getProject() != null) {
            response.setProjectId(property.getProject().getId());
            response.setProjectName(property.getProject().getName());
        }
        response.setCreatedAt(property.getCreatedAt());
        response.setUpdatedAt(property.getUpdatedAt());

        List<PropertyImageResponse> imageResponses = new ArrayList<>();
        String primaryUrl = null;

        if (property.getImages() != null && !property.getImages().isEmpty()) {
            imageResponses = property.getImages().stream()
                    .map(this::toImageResponse)
                    .collect(Collectors.toList());

            // Primary image search
            for (PropertyImage img : property.getImages()) {
                if (Boolean.TRUE.equals(img.getIsPrimary())) {
                    primaryUrl = img.getImagePath();
                    break;
                }
            }
            if (primaryUrl == null && !property.getImages().isEmpty()) {
                primaryUrl = property.getImages().get(0).getImagePath();
            }
        }

        response.setPrimaryImageUrl(primaryUrl);
        response.setImages(imageResponses);
        return response;
    }

    public PropertyImageResponse toImageResponse(PropertyImage image) {
        return new PropertyImageResponse(
                image.getId(),
                image.getImagePath(),
                image.getIsPrimary(),
                image.getCreatedAt());
    }
}
