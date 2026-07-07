package com.sitemind.auth.mapper;

import com.sitemind.auth.dto.request.RegisterCompanyRequest;
import com.sitemind.company.entity.Company;
import com.sitemind.user.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface AuthMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "isActive", constant = "true")
    Company toCompany(RegisterCompanyRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "email", source = "companyEmail")
    @Mapping(target = "fullName", source = "fullName")
    @Mapping(target = "phone", source = "phone")
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "company", ignore = true)
    User toAdminUser(RegisterCompanyRequest request);
}