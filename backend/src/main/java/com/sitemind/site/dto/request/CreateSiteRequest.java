package com.sitemind.site.dto.request;

import com.sitemind.site.enums.SiteType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateSiteRequest {

    @NotBlank(message = "Site name is required")
    private String siteName;

    @NotBlank(message = "Client name is required")
    private String clientName;

    @NotNull(message = "Site type is required")
    private SiteType siteType;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    private String country = "India";

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    private LocalDate expectedCompletionDate;

    private String description;
}