package com.sitemind.auth.jwt;

import com.sitemind.user.entity.User;

public interface JwtService {

    String generateToken(User user);

    String extractUsername(String token);

    boolean isTokenValid(String token, User user);

    long getExpirationInSeconds();
    boolean isTokenValid(String token);

}