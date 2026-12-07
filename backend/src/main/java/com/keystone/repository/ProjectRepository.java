package com.keystone.repository;

import com.keystone.entity.Project;
import com.keystone.entity.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long>, JpaSpecificationExecutor<Project> {

    Optional<Project> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    Page<Project> findByStatus(ProjectStatus status, Pageable pageable);

    List<Project> findTop6ByStatusAndIsFeaturedTrueOrderByCreatedAtDesc(ProjectStatus status);

    List<Project> findTop6ByStatusInAndIsFeaturedTrueOrderByCreatedAtDesc(List<ProjectStatus> statuses);

    long countByStatus(ProjectStatus status);

    @Query("SELECT p.developer.id, COUNT(p) FROM Project p WHERE p.developer IS NOT NULL GROUP BY p.developer.id")
    List<Object[]> countProjectsGroupedByDeveloper();

    @Query("SELECT p.developer.id, COUNT(p) FROM Project p WHERE p.developer IS NOT NULL AND p.status IN :statuses GROUP BY p.developer.id")
    List<Object[]> countProjectsGroupedByDeveloperByStatus(@Param("statuses") List<ProjectStatus> statuses);

    List<Project> findByDeveloperIdOrderByCreatedAtDesc(Long developerId);

    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.configurations LEFT JOIN FETCH p.amenities WHERE p.id = :id")
    Optional<Project> findByIdWithDetails(@Param("id") Long id);

    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.configurations LEFT JOIN FETCH p.amenities WHERE p.slug = :slug")
    Optional<Project> findBySlugWithDetails(@Param("slug") String slug);
}
