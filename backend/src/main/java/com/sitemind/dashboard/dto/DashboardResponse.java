package com.sitemind.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    private String stage;

    private Integer progress;

    private Integer workers;

    private Integer helmetCompliance;

    private Integer vestCompliance;

    private Integer activeRisks;

    private Boolean heavyEquipment;

    private String summary;

    private String nextActivity;

    private LocalDateTime lastUpdated;

}