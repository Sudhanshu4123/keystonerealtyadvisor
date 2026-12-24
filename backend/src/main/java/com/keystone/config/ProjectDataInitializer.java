package com.keystone.config;

import com.keystone.repository.ProjectRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Order(2)
public class ProjectDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ProjectDataInitializer.class);

    private final ProjectRepository projectRepository;

    @Autowired
    public ProjectDataInitializer(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public void run(String... args) {
        // Do not auto-seed demo/default projects on startup; projects are managed in MySQL.
        log.info("ProjectDataInitializer skipped (projects are database-driven, current count: {}).", projectRepository.count());
    }
}
