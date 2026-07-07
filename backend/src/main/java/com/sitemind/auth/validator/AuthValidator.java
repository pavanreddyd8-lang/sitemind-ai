package com.sitemind.auth.validator;

import com.sitemind.auth.dto.request.RegisterCompanyRequest;
import com.sitemind.company.repository.CompanyRepository;
import com.sitemind.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuthValidator {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    public void validateRegisterRequest(RegisterCompanyRequest request) {

        if (companyRepository.existsByCompanyEmail(request.getCompanyEmail())) {
            throw new IllegalArgumentException("Company email already exists");
        }

        if (companyRepository.existsByCompanyName(request.getCompanyName())) {
            throw new IllegalArgumentException("Company name already exists");
        }

        if (request.getGstNumber() != null
                && !request.getGstNumber().isBlank()
                && companyRepository.existsByGstNumber(request.getGstNumber())) {

            throw new IllegalArgumentException("GST Number already exists");
        }

        if (userRepository.existsByEmail(request.getCompanyEmail())) {
            throw new IllegalArgumentException("User email already exists");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

    }
}