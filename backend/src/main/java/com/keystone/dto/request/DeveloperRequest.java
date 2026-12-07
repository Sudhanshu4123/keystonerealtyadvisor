package com.keystone.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;
import java.util.Map;

public class DeveloperRequest {

    @NotBlank(message = "Developer name is required")
    @Size(max = 200, message = "Developer name cannot exceed 200 characters")
    private String name;

    private String slug;

    @Size(max = 100, message = "Short name cannot exceed 100 characters")
    private String shortName;

    private String logoUrl;
    private String logo;

    @Size(max = 300, message = "Tagline cannot exceed 300 characters")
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

    private Boolean isFeatured = false;
    private Boolean isActive = true;
    private Integer displayOrder = 0;

    public DeveloperRequest() {
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getShortName() { return shortName; }
    public void setShortName(String shortName) { this.shortName = shortName; }

    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }

    public String getLogo() { return logo; }
    public void setLogo(String logo) { this.logo = logo; }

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
}
