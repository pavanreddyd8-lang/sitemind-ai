package com.sitemind.auth.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterCompanyRequest {

    @NotBlank(message = "Company Name is required")
    private String companyName;

    @Email
    @NotBlank(message = "Company Email is required")
    private String companyEmail;

    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Phone number must contain exactly 10 digits"
    )
    private String phone;

    private String gstNumber;

    @NotBlank(message = "Full Name is required")
    private String fullName;

    @NotBlank(message = "Password is required")
    private String password;

}