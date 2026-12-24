package com.keystone.config;

import com.keystone.repository.PropertyRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Order(3)
public class PropertyDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(PropertyDataInitializer.class);

    private final PropertyRepository propertyRepository;

    @Autowired
    public PropertyDataInitializer(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public void run(String... args) {
        // Do not auto-seed demo/default properties on startup; properties are managed in MySQL.
        log.info("PropertyDataInitializer skipped (properties are database-driven, current count: {}).", propertyRepository.count());
    }
}
