package com.sitemind.company.mapper;

import com.sitemind.company.dto.request.CreateCompanyRequest;
import com.sitemind.company.dto.response.CompanyResponse;
import com.sitemind.company.entity.Company;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface CompanyMapper {

    Company toEntity(CreateCompanyRequest request);

    CompanyResponse toResponse(Company company);

}