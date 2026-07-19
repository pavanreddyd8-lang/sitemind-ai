package com.sitemind.dashboard.controller;

import com.sitemind.dashboard.dto.DashboardResponse;
import com.sitemind.dashboard.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/sites/{siteId}/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public DashboardResponse getDashboard(
            @PathVariable Long siteId
    ) {

        return dashboardService.getDashboard(siteId);

    }

}