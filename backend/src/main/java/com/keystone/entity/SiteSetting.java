package com.keystone.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "site_settings", indexes = {
    @Index(name = "idx_site_setting_key", columnList = "setting_key", unique = true),
    @Index(name = "idx_site_setting_category", columnList = "category")
})
public class SiteSetting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "setting_key", nullable = false, unique = true, length = 120)
    private String settingKey;

    @Column(name = "setting_value", columnDefinition = "LONGTEXT")
    private String settingValue;

    @Column(name = "value_type", length = 30)
    private String valueType = "STRING";

    @Column(nullable = false, length = 50)
    private String category = "GENERAL";

    @Column(length = 150)
    private String label;

    @Column(name = "is_public", nullable = false)
    private Boolean isPublic = true;

    @Column(name = "updated_by", length = 120)
    private String updatedBy;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public SiteSetting() {
    }

    public SiteSetting(String settingKey, String settingValue, String valueType, String category, String label, Boolean isPublic) {
        this.settingKey = settingKey;
        this.settingValue = settingValue;
        this.valueType = valueType;
        this.category = category;
        this.label = label;
        this.isPublic = isPublic != null ? isPublic : true;
    }

    @PrePersist
    @PreUpdate
    protected void onSave() {
        this.updatedAt = LocalDateTime.now();
        if (this.isPublic == null) this.isPublic = true;
        if (this.category == null || this.category.isBlank()) this.category = "GENERAL";
        if (this.valueType == null || this.valueType.isBlank()) this.valueType = "STRING";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSettingKey() { return settingKey; }
    public void setSettingKey(String settingKey) { this.settingKey = settingKey; }

    public String getSettingValue() { return settingValue; }
    public void setSettingValue(String settingValue) { this.settingValue = settingValue; }

    public String getValueType() { return valueType; }
    public void setValueType(String valueType) { this.valueType = valueType; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public Boolean getIsPublic() { return isPublic; }
    public void setIsPublic(Boolean isPublic) { this.isPublic = isPublic; }

    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
