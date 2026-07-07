package com.sitemind.company.repository;

import com.sitemind.company.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CompanyRepository extends JpaRepository<Company, Long> {

    boolean existsByCompanyEmail(String companyEmail);

    boolean existsByCompanyName(String companyName);

    boolean existsByGstNumber(String gstNumber);
}