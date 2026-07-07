package com.sitemind.auth.controller;

import com.sitemind.auth.dto.request.RegisterCompanyRequest;
import com.sitemind.auth.dto.response.RegisterResponse;
import com.sitemind.auth.service.AuthService;
import com.sitemind.common.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.sitemind.auth.dto.request.LoginRequest;
import com.sitemind.auth.dto.response.LoginResponse;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RegisterResponse> register(
            @Valid @RequestBody RegisterCompanyRequest request) {

        RegisterResponse response = authService.register(request);

        return ApiResponse.success(response);

    }

    @PostMapping("/login")
    @ResponseStatus(HttpStatus.OK)
    public ApiResponse<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return ApiResponse.success(
                "Login successful.",
                response
        );
    }

}