package com.keystone.service;

import com.keystone.dto.request.SiteSettingsBulkRequest;
import com.keystone.dto.response.SiteSettingResponse;
import com.keystone.entity.SiteSetting;
import com.keystone.repository.SiteSettingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class SiteSettingService {

    private final SiteSettingRepository siteSettingRepository;

    public SiteSettingService(SiteSettingRepository siteSettingRepository) {
        this.siteSettingRepository = siteSettingRepository;
    }

    private List<SiteSetting> defaultSettingSeeds() {
        return List.of(
                // CONTACT
                new SiteSetting("contact.phone.desk", "+91 11 4563 6766", "STRING", "CONTACT", "Advisory Desk Phone", true),
                new SiteSetting("contact.phone.mobile", "+91 99119 56274", "STRING", "CONTACT", "Primary Mobile Number", true),
                new SiteSetting("contact.whatsapp", "919911956274", "STRING", "CONTACT", "WhatsApp Number (with 91)", true),
                new SiteSetting("contact.email", "keystonexhelpdesk@gmail.com", "STRING", "CONTACT", "Support & Advisory Email", true),
                new SiteSetting("contact.address", "Golf Course Road, Sector 54, Gurugram, Haryana 122002", "TEXT", "CONTACT", "Office Address", true),
                new SiteSetting("contact.hours", "Mon – Sun: 9:30 AM – 7:30 PM IST", "STRING", "CONTACT", "Consultation Hours", true),
                // HERO
                new SiteSetting("hero.badge", "RERA VERIFIED ADVISORY", "STRING", "HERO", "Hero Top Badge", true),
                new SiteSetting("hero.title", "Verified Real Estate Advisory & Premium Property Consultation", "STRING", "HERO", "Hero Main Heading (H1)", true),
                new SiteSetting("hero.subtitle", "3 & 4 BHK Ultra-Luxury Residences • Starting ₹2.25 Cr* • Prime Gurugram Sectors", "STRING", "HERO", "Hero Subtitle", true),
                new SiteSetting("hero.ctaLabel", "Explore Now", "STRING", "HERO", "Hero Button Text", true),
                new SiteSetting("hero.ctaLink", "/projects", "URL", "HERO", "Hero Button Link", true),
                // SOCIAL
                new SiteSetting("social.instagram", "", "URL", "SOCIAL", "Instagram URL", true),
                new SiteSetting("social.linkedin", "", "URL", "SOCIAL", "LinkedIn URL", true),
                new SiteSetting("social.facebook", "", "URL", "SOCIAL", "Facebook URL", true),
                new SiteSetting("social.youtube", "", "URL", "SOCIAL", "YouTube URL", true),
                // GENERAL / SEO
                new SiteSetting("site.tagline", "Verified Real Estate Advisory & Luxury Property Consultation across Delhi NCR", "TEXT", "GENERAL", "Brand Tagline", true),
                new SiteSetting("site.newLaunchSpotlight", "Priority access to RERA-approved pre-launch developments across Dwarka Expressway, SPR & Golf Course Ext Road", "TEXT", "GENERAL", "New Launch Spotlight Note", true)
        );
    }

    @Transactional
    public void ensureDefaultsSeeded() {
        for (SiteSetting seed : defaultSettingSeeds()) {
            if (siteSettingRepository.findBySettingKey(seed.getSettingKey()).isEmpty()) {
                siteSettingRepository.save(seed);
            }
        }
    }

    @Transactional(readOnly = true)
    public Map<String, String> getPublicSettingsMap() {
        Map<String, String> result = new LinkedHashMap<>();
        for (SiteSetting seed : defaultSettingSeeds()) {
            if (Boolean.TRUE.equals(seed.getIsPublic())) {
                result.put(seed.getSettingKey(), seed.getSettingValue());
            }
        }
        for (SiteSetting row : siteSettingRepository.findByIsPublicTrueOrderByCategoryAscSettingKeyAsc()) {
            if (row.getSettingValue() != null) {
                result.put(row.getSettingKey(), row.getSettingValue());
            }
        }
        return result;
    }

    @Transactional
    public List<SiteSettingResponse> getAllSettingsForAdmin() {
        ensureDefaultsSeeded();
        return siteSettingRepository.findAllByOrderByCategoryAscSettingKeyAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public List<SiteSettingResponse> bulkUpsert(SiteSettingsBulkRequest request, String updatedBy) {
        if (request != null && request.getSettings() != null) {
            for (SiteSettingsBulkRequest.SiteSettingItem item : request.getSettings()) {
                if (item == null || !StringUtils.hasText(item.getSettingKey())) {
                    continue;
                }
                String key = item.getSettingKey().trim();
                String value = item.getSettingValue() != null ? item.getSettingValue().trim() : "";
                String valueType = StringUtils.hasText(item.getValueType()) ? item.getValueType().trim() : "STRING";
                if ("URL".equalsIgnoreCase(valueType) || key.toLowerCase().endsWith("_url") || key.toLowerCase().endsWith("url")) {
                    if (!value.isEmpty() && !isSafeUrl(value)) {
                        throw new com.keystone.exception.BadRequestException("Invalid URL scheme for setting: " + key);
                    }
                }
                SiteSetting entity = siteSettingRepository.findBySettingKey(key)
                        .orElseGet(() -> new SiteSetting(key, "", "STRING", "GENERAL", key, true));
                entity.setSettingValue(value);
                if (StringUtils.hasText(item.getValueType())) entity.setValueType(valueType);
                if (StringUtils.hasText(item.getCategory())) entity.setCategory(item.getCategory().trim());
                if (StringUtils.hasText(item.getLabel())) entity.setLabel(item.getLabel().trim());
                if (item.getIsPublic() != null) entity.setIsPublic(item.getIsPublic());
                entity.setUpdatedBy(updatedBy);
                siteSettingRepository.save(entity);
            }
        }
        return getAllSettingsForAdmin();
    }

    private boolean isSafeUrl(String raw) {
        String lower = raw.toLowerCase();
        return lower.startsWith("https://")
                || lower.startsWith("http://")
                || (raw.startsWith("/") && !raw.startsWith("//"));
    }

    private SiteSettingResponse toResponse(SiteSetting entity) {
        SiteSettingResponse res = new SiteSettingResponse();
        res.setId(entity.getId());
        res.setSettingKey(entity.getSettingKey());
        res.setSettingValue(entity.getSettingValue());
        res.setValueType(entity.getValueType());
        res.setCategory(entity.getCategory());
        res.setLabel(entity.getLabel());
        res.setIsPublic(entity.getIsPublic());
        res.setUpdatedBy(entity.getUpdatedBy());
        res.setUpdatedAt(entity.getUpdatedAt());
        return res;
    }
}
