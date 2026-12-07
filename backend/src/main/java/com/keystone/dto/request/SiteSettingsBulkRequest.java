package com.keystone.dto.request;

import java.util.List;

public class SiteSettingsBulkRequest {

    private List<SiteSettingItem> settings;

    public SiteSettingsBulkRequest() {
    }

    public List<SiteSettingItem> getSettings() {
        return settings;
    }

    public void setSettings(List<SiteSettingItem> settings) {
        this.settings = settings;
    }

    public static class SiteSettingItem {
        private String settingKey;
        private String settingValue;
        private String valueType;
        private String category;
        private String label;
        private Boolean isPublic;

        public SiteSettingItem() {
        }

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
    }
}
