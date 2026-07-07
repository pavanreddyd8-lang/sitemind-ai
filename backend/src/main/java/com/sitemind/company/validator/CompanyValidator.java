package com.sitemind.company.validator;

import com.sitemind.common.exception.BusinessException;
import com.sitemind.company.dto.request.CreateCompanyRequest;
import com.sitemind.company.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CompanyValidator {

    private final CompanyRepository companyRepository;

    public void validate(CreateCompanyRequest request) {

        validateCompanyEmail(request.getCompanyEmail());
        validateGstNumber(request.getGstNumber());

    }

    private void validateCompanyEmail(String companyEmail) {

        if (companyRepository.existsByCompanyEmail(companyEmail)) {
            throw new BusinessException("Company email already exists.");
        }

    }

    private void validateGstNumber(String gstNumber) {

        if (gstNumber != null &&
                !gstNumber.isBlank() &&
                companyRepository.existsByGstNumber(gstNumber)) {

            throw new BusinessException("GST number already exists.");
        }

    }
}