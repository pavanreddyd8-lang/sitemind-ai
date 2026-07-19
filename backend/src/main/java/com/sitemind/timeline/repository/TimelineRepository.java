package com.sitemind.timeline.repository;

import com.sitemind.timeline.entity.TimelineEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TimelineRepository
        extends JpaRepository<TimelineEntity, Long> {

    List<TimelineEntity> findBySiteIdOrderByCreatedAtAsc(
            Long siteId
    );

    Optional<TimelineEntity> findFirstBySiteIdOrderByCreatedAtDesc(
            Long siteId
    );

}