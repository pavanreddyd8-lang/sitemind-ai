package com.sitemind.site.service;

import com.sitemind.site.dto.request.CreateSiteRequest;
import com.sitemind.site.dto.response.SiteResponse;

import java.util.List;

public interface SiteService {

    SiteResponse createSite(CreateSiteRequest request);

    List<SiteResponse> getMySites();

    SiteResponse getSite(Long siteId);

}