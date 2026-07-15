package com.sitemind.site.dto.request;

import com.sitemind.site.enums.ConstructionProgress;
import com.sitemind.site.enums.ConstructionType;
import com.sitemind.site.enums.SiteType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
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

    @NotNull(message = "Construction type is required")
    private ConstructionType constructionType;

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

    @PositiveOrZero(message = "Estimated workers cannot be negative")
    private Integer estimatedWorkers;

    @PositiveOrZero(message = "Estimated floors cannot be negative")
    private Integer estimatedFloors;

    private ConstructionProgress constructionProgress;

}