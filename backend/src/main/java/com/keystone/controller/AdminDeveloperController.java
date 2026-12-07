package com.keystone.controller;

import com.keystone.dto.request.DeveloperRequest;
import com.keystone.dto.response.ApiResponse;
import com.keystone.dto.response.DeveloperResponse;
import com.keystone.service.DeveloperService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/admin/developers")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminDeveloperController {

    private final DeveloperService developerService;

    public AdminDeveloperController(DeveloperService developerService) {
        this.developerService = developerService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DeveloperResponse>>> getAllAdminDevelopers() {
        return ResponseEntity.ok(ApiResponse.success(developerService.getAdminDevelopers()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DeveloperResponse>> getDeveloperById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(developerService.getAdminDeveloperById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DeveloperResponse>> createDeveloper(@Valid @RequestBody DeveloperRequest request) {
        DeveloperResponse created = developerService.createDeveloper(request);
        return new ResponseEntity<>(ApiResponse.success("Developer created successfully", created), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DeveloperResponse>> updateDeveloper(
            @PathVariable Long id,
            @Valid @RequestBody DeveloperRequest request) {
        DeveloperResponse updated = developerService.updateDeveloper(id, request);
        return ResponseEntity.ok(ApiResponse.success("Developer updated successfully", updated));
    }

    @PostMapping("/{id}/logo")
    public ResponseEntity<ApiResponse<DeveloperResponse>> uploadLogo(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        DeveloperResponse updated = developerService.uploadLogo(id, file);
        return ResponseEntity.ok(ApiResponse.success("Logo uploaded successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDeveloper(@PathVariable Long id) {
        developerService.deleteDeveloper(id);
        return ResponseEntity.ok(ApiResponse.success("Developer deleted successfully"));
    }

    @PostMapping("/seed-defaults")
    public ResponseEntity<ApiResponse<List<DeveloperResponse>>> seedDefaults(
            @RequestBody(required = false) List<DeveloperRequest> items) {
        List<DeveloperResponse> result = developerService.seedDefaultDevelopers(items);
        return ResponseEntity.ok(ApiResponse.success("Developers synced successfully", result));
    }
}
