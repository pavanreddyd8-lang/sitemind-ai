package com.sitemind.company.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CompanyResponse {

    private Long id;

    private String companyName;

    private String companyEmail;

    private String phone;

    private String gstNumber;

    private Boolean isActive;
}