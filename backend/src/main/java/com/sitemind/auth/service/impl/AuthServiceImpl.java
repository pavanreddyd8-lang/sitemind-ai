package com.sitemind.auth.service.impl;

import com.sitemind.auth.dto.request.LoginRequest;
import com.sitemind.auth.dto.request.RegisterCompanyRequest;
import com.sitemind.auth.dto.response.LoginResponse;
import com.sitemind.auth.dto.response.RegisterResponse;
import com.sitemind.auth.jwt.JwtProperties;
import com.sitemind.auth.jwt.JwtService;
import com.sitemind.auth.mapper.AuthMapper;
import com.sitemind.auth.service.AuthService;
import com.sitemind.auth.validator.AuthValidator;
import com.sitemind.company.entity.Company;
import com.sitemind.company.repository.CompanyRepository;
import com.sitemind.user.entity.User;
import com.sitemind.user.enums.UserStatus;
import com.sitemind.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.sitemind.user.enums.UserRole;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthServiceImpl implements AuthService {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthValidator authValidator;
    private final AuthMapper authMapper;
    private final JwtService jwtService;
    @Override
    public RegisterResponse register(RegisterCompanyRequest request) {

        authValidator.validateRegisterRequest(request);

        Company company = createCompany(request);

        User adminUser = createAdminUser(request, company);

        return buildResponse(company, adminUser);
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        System.out.println("Incoming email: [" + request.getEmail() + "]");

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> {
                    System.out.println("❌ User not found: " + request.getEmail());
                    return new IllegalArgumentException("Invalid email or password");
                });

        System.out.println("✅ User found: " + user.getEmail());

        boolean passwordMatches =
                passwordEncoder.matches(request.getPassword(), user.getPassword());

        System.out.println("Password matches: " + passwordMatches);

        if (!passwordMatches) {
            throw new IllegalArgumentException("Invalid email or password");
        }
        String accessToken = jwtService.generateToken(user);

        return LoginResponse.builder()
                .accessToken(accessToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getExpirationInSeconds())
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    private Company createCompany(RegisterCompanyRequest request) {

        Company company = authMapper.toCompany(request);

        return companyRepository.save(company);
    }

    private User createAdminUser(RegisterCompanyRequest request,
                                 Company company) {

        User user = authMapper.toAdminUser(request);

        user.setCompany(company);

        user.setRole(UserRole.COMPANY_ADMIN);
        user.setStatus(UserStatus.ACTIVE);

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        return userRepository.save(user);
    }

    private RegisterResponse buildResponse(Company company,
                                           User user) {

        return RegisterResponse.builder()
                .companyId(company.getId())
                .adminUserId(user.getId())
                .message("Company registered successfully")
                .build();

    }


}