package com.keystone.config;

import com.keystone.service.SiteSettingService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(4)
public class SiteAndDeveloperDataInitializer implements CommandLineRunner {

    private final SiteSettingService siteSettingService;

    public SiteAndDeveloperDataInitializer(SiteSettingService siteSettingService) {
        this.siteSettingService = siteSettingService;
    }

    @Override
    public void run(String... args) {
        // Do not auto-seed developers on startup so admin deletions stay deleted across restarts.
        siteSettingService.ensureDefaultsSeeded();
    }
}
