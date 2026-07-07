package com.sitemind.company.service;

import com.sitemind.company.dto.request.CreateCompanyRequest;
import com.sitemind.company.dto.response.CompanyResponse;

public interface CompanyService {

    CompanyResponse createCompany(CreateCompanyRequest request);

}