package com.sitemind.timeline.controller;

import com.sitemind.timeline.dto.TimelineResponse;
import com.sitemind.timeline.service.TimelineService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/sites/{siteId}/timeline")
public class TimelineController {

    private final TimelineService timelineService;

    @GetMapping
    public List<TimelineResponse> getTimeline(
            @PathVariable Long siteId
    ) {

        return timelineService.getTimeline(siteId);

    }

}