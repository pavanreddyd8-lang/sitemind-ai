package com.sitemind.timeline.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sitemind.ai.dto.AIAnalysisResponse;
import com.sitemind.timeline.dto.TimelineResponse;
import com.sitemind.timeline.entity.TimelineEntity;
import com.sitemind.timeline.repository.TimelineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TimelineService {

    private final TimelineRepository repository;
    private final ObjectMapper objectMapper;

    public void save(Long siteId, AIAnalysisResponse response) {

        try {
            System.out.println("\n========== SPRING AI RESPONSE ==========");
            System.out.println("Stage         : " + response.getStage());
            System.out.println("Activity      : " + response.getActivity());
            System.out.println("Next Activity : " + response.getNextActivity());

            TimelineEntity entity = TimelineEntity.builder()
                    .siteId(siteId)
                    .stage(response.getStage())
                    .activity(response.getActivity())
                    .nextActivity(response.getNextActivity())
                    .progress(response.getProgress())
                    .summary(response.getSummary())
                    .workers(response.getWorkers())
                    .equipment(objectMapper.writeValueAsString(response.getEquipment()))
                    .materials(objectMapper.writeValueAsString(response.getMaterials()))
                    .risks(objectMapper.writeValueAsString(response.getRisks()))
                    .createdAt(LocalDateTime.now())
                    .build();

            repository.save(entity);

        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to save timeline", e);
        }
    }

    public List<TimelineResponse> getTimeline(Long siteId) {

        return repository.findBySiteIdOrderByCreatedAtAsc(siteId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private TimelineResponse toResponse(TimelineEntity entity) {

        try {

            return TimelineResponse.builder()
                    .stage(entity.getStage())
                    .activity(entity.getActivity())
                    .progress(entity.getProgress())
                    .summary(entity.getSummary())
                    .workers(entity.getWorkers())
                    .equipment(
                            objectMapper.readValue(
                                    entity.getEquipment(),
                                    new TypeReference<List<String>>() {
                                    }
                            )
                    )
                    .materials(
                            objectMapper.readValue(
                                    entity.getMaterials(),
                                    new TypeReference<List<String>>() {
                                    }
                            )
                    )
                    .risks(
                            objectMapper.readValue(
                                    entity.getRisks(),
                                    new TypeReference<List<String>>() {
                                    }
                            )
                    )
                    .createdAt(entity.getCreatedAt())
                    .build();

        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to parse timeline data", e);
        }
    }
}