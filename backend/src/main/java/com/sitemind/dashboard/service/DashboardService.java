package com.sitemind.dashboard.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sitemind.dashboard.dto.DashboardResponse;
import com.sitemind.timeline.entity.TimelineEntity;
import com.sitemind.timeline.repository.TimelineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final TimelineRepository timelineRepository;

    private final ObjectMapper objectMapper;

    public DashboardResponse getDashboard(Long siteId) {

        TimelineEntity latest = timelineRepository
                .findFirstBySiteIdOrderByCreatedAtDesc(siteId)
                .orElseThrow(() ->
                        new RuntimeException("No AI analysis found for this site.")
                );

        try {

            List<String> risks = objectMapper.readValue(
                    latest.getRisks(),
                    new TypeReference<List<String>>() {
                    }
            );

            int workers = latest.getWorkers() == null
                    ? 0
                    : latest.getWorkers();

            int helmetCompliance = calculateHelmetCompliance(
                    workers,
                    risks
            );

            int vestCompliance = calculateVestCompliance(
                    workers,
                    risks
            );

            boolean heavyEquipment = hasHeavyEquipment(
                    latest.getEquipment()
            );

            return DashboardResponse.builder()

                    .stage(latest.getStage())

                    .progress(latest.getProgress())

                    .workers(workers)

                    .helmetCompliance(helmetCompliance)

                    .vestCompliance(vestCompliance)

                    .activeRisks(risks.size())

                    .heavyEquipment(heavyEquipment)

                    .summary(latest.getSummary())

                    .nextActivity(latest.getNextActivity())

                    .lastUpdated(latest.getCreatedAt())

                    .build();

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to build dashboard.",
                    e
            );

        }

    }

    private int calculateHelmetCompliance(

            int workers,

            List<String> risks

    ) {

        if (workers == 0) {

            return 100;

        }

        boolean missingHelmet = risks.stream()

                .anyMatch(r ->
                        r.toLowerCase().contains("helmet"));

        return missingHelmet ? 0 : 100;

    }

    private int calculateVestCompliance(

            int workers,

            List<String> risks

    ) {

        if (workers == 0) {

            return 100;

        }

        boolean missingVest = risks.stream()

                .anyMatch(r ->
                        r.toLowerCase().contains("vest"));

        return missingVest ? 0 : 100;

    }

    private boolean hasHeavyEquipment(

            String equipmentJson

    ) {

        try {

            List<String> equipment = objectMapper.readValue(

                    equipmentJson,

                    new TypeReference<List<String>>() {
                    }

            );

            return equipment.stream()

                    .anyMatch(item -> {

                        String value = item.toLowerCase();

                        return value.contains("excavator")

                                || value.contains("crane")

                                || value.contains("truck")

                                || value.contains("forklift");

                    });

        } catch (Exception e) {

            return false;

        }

    }

}