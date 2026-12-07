package com.keystone.controller;

import com.keystone.dto.response.ApiResponse;
import com.keystone.dto.response.DeveloperResponse;
import com.keystone.service.DeveloperService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/developers")
public class DeveloperController {

    private final DeveloperService developerService;

    public DeveloperController(DeveloperService developerService) {
        this.developerService = developerService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DeveloperResponse>>> getAllDevelopers() {
        List<DeveloperResponse> list = developerService.getPublicDevelopers();
        return ResponseEntity.ok(ApiResponse.success("Developers retrieved successfully", list));
    }

    @GetMapping("/{slug}")
    public ResponseEntity<ApiResponse<DeveloperResponse>> getDeveloperBySlug(@PathVariable String slug) {
        DeveloperResponse detail = developerService.getPublicDeveloperBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success("Developer retrieved successfully", detail));
    }
}
