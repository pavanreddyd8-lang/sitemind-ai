package com.sitemind.site.repository;

import com.sitemind.site.entity.Site;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SiteRepository extends JpaRepository<Site, Long> {

    List<Site> findByCompanyId(Long companyId);

}