package com.sitemind.ai.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
@Data
public class AIAnalysisResponse {

    private String stage;

    @JsonProperty("next_stage")
    private String nextStage;

    private String activity;

    @JsonProperty("next_activity")
    private String nextActivity;

    private String summary;

    private Integer progress;

    private Integer workers;

    private List<String> equipment;

    private List<String> materials;

    private List<String> risks;

    private Double confidence;

}