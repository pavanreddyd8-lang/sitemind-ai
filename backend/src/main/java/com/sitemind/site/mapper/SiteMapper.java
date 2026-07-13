package com.sitemind.site.mapper;

import com.sitemind.site.dto.request.CreateSiteRequest;
import com.sitemind.site.dto.response.SiteResponse;
import com.sitemind.site.entity.Site;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface SiteMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "company", ignore = true)
    @Mapping(target = "status", ignore = true)
    Site toEntity(CreateSiteRequest request);

    SiteResponse toResponse(Site site);

}