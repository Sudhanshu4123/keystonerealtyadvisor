package com.keystone.config;

import com.keystone.service.DeveloperService;
import com.keystone.service.SiteSettingService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(4)
public class SiteAndDeveloperDataInitializer implements CommandLineRunner {

    private final DeveloperService developerService;
    private final SiteSettingService siteSettingService;

    public SiteAndDeveloperDataInitializer(DeveloperService developerService,
                                           SiteSettingService siteSettingService) {
        this.developerService = developerService;
        this.siteSettingService = siteSettingService;
    }

    @Override
    public void run(String... args) {
        developerService.ensureSeededIfEmpty();
        siteSettingService.ensureDefaultsSeeded();
    }
}
