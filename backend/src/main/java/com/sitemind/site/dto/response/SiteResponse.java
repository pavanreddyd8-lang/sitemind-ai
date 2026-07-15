package com.sitemind.site.dto.response;

import com.sitemind.site.enums.ConstructionType;
import com.sitemind.site.enums.SiteStatus;
import com.sitemind.site.enums.SiteType;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SiteResponse {

    private Long id;

    private String siteName;

    private String clientName;

    private SiteType siteType;

    private String address;

    private String city;

    private String state;

    private String country;

    private SiteStatus status;

    private ConstructionType constructionType;
}