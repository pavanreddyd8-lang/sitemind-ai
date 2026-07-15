package com.sitemind.site.entity;

import com.sitemind.common.entity.BaseEntity;
import com.sitemind.company.entity.Company;
import com.sitemind.site.enums.ConstructionProgress;
import com.sitemind.site.enums.ConstructionType;
import com.sitemind.site.enums.SiteStatus;
import com.sitemind.site.enums.SiteType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "sites")
public class Site extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(name = "site_name", nullable = false, length = 150)
    private String siteName;

    @Column(name = "client_name", nullable = false, length = 150)
    private String clientName;

    @Enumerated(EnumType.STRING)
    @Column(name = "site_type", nullable = false)
    private SiteType siteType;

    @Enumerated(EnumType.STRING)
    @Column(name = "construction_type")
    private ConstructionType constructionType;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false, length = 100)
    private String city;

    @Column(nullable = false, length = 100)
    private String state;

    @Builder.Default
    @Column(nullable = false, length = 100)
    private String country = "India";

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "expected_completion_date")
    private LocalDate expectedCompletionDate;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "estimated_workers")
    private Integer estimatedWorkers;

    @Column(name = "estimated_floors")
    private Integer estimatedFloors;

    @Enumerated(EnumType.STRING)
    @Column(name = "construction_progress")
    private ConstructionProgress constructionProgress;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    @Column(nullable = false)
    private SiteStatus status = SiteStatus.ACTIVE;

}