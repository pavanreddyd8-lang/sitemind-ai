package com.sitemind.company.service.impl;

import com.sitemind.company.dto.request.CreateCompanyRequest;
import com.sitemind.company.dto.response.CompanyResponse;
import com.sitemind.company.entity.Company;
import com.sitemind.company.mapper.CompanyMapper;
import com.sitemind.company.repository.CompanyRepository;
import com.sitemind.company.service.CompanyService;
import com.sitemind.company.validator.CompanyValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final CompanyMapper companyMapper;
    private final CompanyValidator companyValidator;

    @Override
    public CompanyResponse createCompany(CreateCompanyRequest request) {

        companyValidator.validate(request);

        Company company = companyMapper.toEntity(request);

        Company savedCompany = companyRepository.save(company);

        return companyMapper.toResponse(savedCompany);
    }
}