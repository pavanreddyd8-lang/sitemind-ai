package com.sitemind.auth.service;

import com.sitemind.auth.dto.request.LoginRequest;
import com.sitemind.auth.dto.request.RegisterCompanyRequest;
import com.sitemind.auth.dto.response.LoginResponse;
import com.sitemind.auth.dto.response.RegisterResponse;

public interface AuthService {

    RegisterResponse register(RegisterCompanyRequest request);

    LoginResponse login(LoginRequest request);

}