package com.keystone.controller;

import com.keystone.dto.request.SiteSettingsBulkRequest;
import com.keystone.dto.response.ApiResponse;
import com.keystone.dto.response.SiteSettingResponse;
import com.keystone.service.SiteSettingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class SiteSettingController {

    private final SiteSettingService siteSettingService;

    public SiteSettingController(SiteSettingService siteSettingService) {
        this.siteSettingService = siteSettingService;
    }

    @GetMapping("/api/settings/public")
    public ResponseEntity<ApiResponse<Map<String, String>>> getPublicSettings() {
        return ResponseEntity.ok(ApiResponse.success(siteSettingService.getPublicSettingsMap()));
    }

    @GetMapping("/api/admin/settings")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<List<SiteSettingResponse>>> getAdminSettings() {
        return ResponseEntity.ok(ApiResponse.success(siteSettingService.getAllSettingsForAdmin()));
    }

    @PutMapping("/api/admin/settings")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<List<SiteSettingResponse>>> updateAdminSettings(
            @Valid @RequestBody SiteSettingsBulkRequest request,
            Authentication authentication) {
        String updatedBy = authentication != null ? authentication.getName() : "admin";
        List<SiteSettingResponse> updated = siteSettingService.bulkUpsert(request, updatedBy);
        return ResponseEntity.ok(ApiResponse.success("Site settings saved successfully", updated));
    }
}
