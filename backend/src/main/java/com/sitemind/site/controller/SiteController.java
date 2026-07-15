package com.sitemind.site.controller;

import com.sitemind.site.dto.request.CreateSiteRequest;
import com.sitemind.site.dto.response.SiteResponse;
import com.sitemind.site.service.SiteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/sites")
@RequiredArgsConstructor
public class SiteController {

    private final SiteService siteService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SiteResponse createSite(
            @Valid @RequestBody CreateSiteRequest request) {
        System.out.println(">>> CREATE SITE SERVICE CALLED");

        return siteService.createSite(request);
    }
    @GetMapping
    public List<SiteResponse> getMySites() {

        return siteService.getMySites();

    }

    @GetMapping("/{siteId}")
    public SiteResponse getSite(
            @PathVariable Long siteId) {

        return siteService.getSite(siteId);

    }
}