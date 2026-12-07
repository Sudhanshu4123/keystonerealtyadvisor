package com.keystone.dto.request;

import jakarta.validation.constraints.Size;

public class EnquiryNotesRequest {
    @Size(max = 2000, message = "Admin notes cannot exceed 2000 characters")
    private String adminNotes;

    @Size(max = 40, message = "Follow-up date cannot exceed 40 characters")
    private String followUpDate;

    public EnquiryNotesRequest() {
    }

    public String getAdminNotes() {
        return adminNotes;
    }

    public void setAdminNotes(String adminNotes) {
        this.adminNotes = adminNotes;
    }

    public String getFollowUpDate() {
        return followUpDate;
    }

    public void setFollowUpDate(String followUpDate) {
        this.followUpDate = followUpDate;
    }
}
