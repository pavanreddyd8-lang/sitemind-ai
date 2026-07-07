package com.sitemind.company.controller;

import com.sitemind.common.constant.ApiConstants;
import com.sitemind.common.response.ApiResponse;
import com.sitemind.company.dto.request.CreateCompanyRequest;
import com.sitemind.company.dto.response.CompanyResponse;
import com.sitemind.company.service.CompanyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstants.API_V1 + "/companies")
public class CompanyController {

    private final CompanyService companyService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CompanyResponse> createCompany(
            @Valid @RequestBody CreateCompanyRequest request) {

        CompanyResponse response = companyService.createCompany(request);

        return ApiResponse.success(
                "Company created successfully.",
                response
        );
    }
}