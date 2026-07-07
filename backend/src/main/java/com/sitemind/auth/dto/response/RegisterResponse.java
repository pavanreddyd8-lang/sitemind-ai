package com.sitemind.auth.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterResponse {

    private Long companyId;

    private Long adminUserId;

    private String message;

}