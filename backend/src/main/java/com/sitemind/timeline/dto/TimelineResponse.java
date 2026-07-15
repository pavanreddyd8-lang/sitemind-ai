package com.sitemind.timeline.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class TimelineResponse {

    private String stage;

    private String activity;

    private Integer progress;

    private String summary;

    private Integer workers;

    private List<String> equipment;

    private List<String> materials;

    private List<String> risks;

    private LocalDateTime createdAt;

}