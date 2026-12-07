package com.keystone.repository;

import com.keystone.entity.Developer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeveloperRepository extends JpaRepository<Developer, Long> {
    Optional<Developer> findBySlug(String slug);
    Optional<Developer> findByNameIgnoreCase(String name);
    boolean existsBySlug(String slug);
    List<Developer> findByIsActiveTrueOrderByDisplayOrderAscNameAsc();
    List<Developer> findAllByOrderByDisplayOrderAscNameAsc();
    long countByIsActiveTrue();
}
