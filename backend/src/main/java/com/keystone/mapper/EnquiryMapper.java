package com.keystone.mapper;

import com.keystone.dto.response.EnquiryResponse;
import com.keystone.entity.Enquiry;
import com.keystone.entity.PropertyImage;
import org.springframework.stereotype.Component;

@Component
public class EnquiryMapper {

    public EnquiryResponse toResponse(Enquiry enquiry) {
        return toResponse(enquiry, false);
    }

    public EnquiryResponse toResponse(Enquiry enquiry, boolean includeInternalNotes) {
        EnquiryResponse response = new EnquiryResponse();
        response.setId(enquiry.getId());
        response.setName(enquiry.getName());
        response.setEmail(enquiry.getEmail());
        response.setPhone(enquiry.getPhone());
        response.setMessage(enquiry.getMessage());
        response.setStatus(enquiry.getStatus());
        response.setSource(enquiry.getSource());
        if (includeInternalNotes) {
            response.setAdminNotes(enquiry.getAdminNotes());
            response.setFollowUpDate(enquiry.getFollowUpDate());
        }
        response.setCreatedAt(enquiry.getCreatedAt());
        response.setUpdatedAt(enquiry.getUpdatedAt());

        if (enquiry.getUser() != null) {
            response.setUserId(enquiry.getUser().getId());
            response.setUserName(enquiry.getUser().getName());
        }

        if (enquiry.getProject() != null) {
            response.setProjectId(enquiry.getProject().getId());
            response.setProjectTitle(enquiry.getProject().getName());
            response.setProjectName(enquiry.getProject().getName());
            response.setProjectSlug(enquiry.getProject().getSlug());
        } else if (enquiry.getProjectName() != null && !enquiry.getProjectName().isBlank()) {
            response.setProjectTitle(enquiry.getProjectName());
            response.setProjectName(enquiry.getProjectName());
        }

        if (enquiry.getProperty() != null) {
            response.setPropertyId(enquiry.getProperty().getId());
            response.setPropertyTitle(enquiry.getProperty().getTitle());
            response.setPropertyCity(enquiry.getProperty().getCity());
            response.setPropertyLocation(enquiry.getProperty().getLocation());

            if (enquiry.getProperty().getImages() != null && !enquiry.getProperty().getImages().isEmpty()) {
                String imgPath = null;
                for (PropertyImage img : enquiry.getProperty().getImages()) {
                    if (Boolean.TRUE.equals(img.getIsPrimary())) {
                        imgPath = img.getImagePath();
                        break;
                    }
                }
                if (imgPath == null) {
                    imgPath = enquiry.getProperty().getImages().get(0).getImagePath();
                }
                response.setPropertyPrimaryImage(imgPath);
            }
        }

        return response;
    }
}
