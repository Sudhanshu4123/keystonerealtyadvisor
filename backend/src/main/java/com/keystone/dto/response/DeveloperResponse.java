package com.keystone.dto.response;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public class DeveloperResponse {

    private Long id;
    private String slug;
    private String name;
    private String shortName;
    private String logo;
    private String logoUrl;
    private String tagline;
    private String established;
    private String headquarters;
    private String stockTicker;
    private String websiteUrl;
    private List<String> about;
    private List<String> aliases;
    private Map<String, String> stats;
    private List<String> highlights;
    private List<String> awards;
    private List<String> operatingCorridors;
    private List<Map<String, String>> faqs;
    private Boolean isFeatured;
    private Boolean isActive;
    private Integer displayOrder;
    private long projectsCount;
    private List<ProjectSummaryResponse> projects;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public DeveloperResponse() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getShortName() { return shortName; }
    public void setShortName(String shortName) { this.shortName = shortName; }

    public String getLogo() { return logo; }
    public void setLogo(String logo) { this.logo = logo; }

    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }

    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }

    public String getEstablished() { return established; }
    public void setEstablished(String established) { this.established = established; }

    public String getHeadquarters() { return headquarters; }
    public void setHeadquarters(String headquarters) { this.headquarters = headquarters; }

    public String getStockTicker() { return stockTicker; }
    public void setStockTicker(String stockTicker) { this.stockTicker = stockTicker; }

    public String getWebsiteUrl() { return websiteUrl; }
    public void setWebsiteUrl(String websiteUrl) { this.websiteUrl = websiteUrl; }

    public List<String> getAbout() { return about; }
    public void setAbout(List<String> about) { this.about = about; }

    public List<String> getAliases() { return aliases; }
    public void setAliases(List<String> aliases) { this.aliases = aliases; }

    public Map<String, String> getStats() { return stats; }
    public void setStats(Map<String, String> stats) { this.stats = stats; }

    public List<String> getHighlights() { return highlights; }
    public void setHighlights(List<String> highlights) { this.highlights = highlights; }

    public List<String> getAwards() { return awards; }
    public void setAwards(List<String> awards) { this.awards = awards; }

    public List<String> getOperatingCorridors() { return operatingCorridors; }
    public void setOperatingCorridors(List<String> operatingCorridors) { this.operatingCorridors = operatingCorridors; }

    public List<Map<String, String>> getFaqs() { return faqs; }
    public void setFaqs(List<Map<String, String>> faqs) { this.faqs = faqs; }

    public Boolean getIsFeatured() { return isFeatured; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public Integer getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(Integer displayOrder) { this.displayOrder = displayOrder; }

    public long getProjectsCount() { return projectsCount; }
    public void setProjectsCount(long projectsCount) { this.projectsCount = projectsCount; }

    public List<ProjectSummaryResponse> getProjects() { return projects; }
    public void setProjects(List<ProjectSummaryResponse> projects) { this.projects = projects; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
