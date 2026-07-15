package com.sitemind.site.service.impl;

import com.sitemind.common.security.CurrentUserService;
import com.sitemind.company.entity.Company;
import com.sitemind.site.dto.request.CreateSiteRequest;
import com.sitemind.site.dto.response.SiteResponse;
import com.sitemind.site.entity.Site;
import com.sitemind.site.mapper.SiteMapper;
import com.sitemind.site.repository.SiteRepository;
import com.sitemind.site.service.SiteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import com.sitemind.common.exception.ResourceNotFoundException;

@Service
@RequiredArgsConstructor
@Transactional
public class SiteServiceImpl implements SiteService {

    private final SiteRepository siteRepository;
    private final SiteMapper siteMapper;
    private final CurrentUserService currentUserService;

    @Override
    public SiteResponse createSite(CreateSiteRequest request) {

        Company company = currentUserService.getCurrentCompany();

        Site site = siteMapper.toEntity(request);

        site.setCompany(company);

        Site savedSite = siteRepository.save(site);

        return siteMapper.toResponse(savedSite);
    }
    @Override
    @Transactional(readOnly = true)
    public List<SiteResponse> getMySites() {

        Company company = currentUserService.getCurrentCompany();

        return siteRepository
                .findByCompanyId(company.getId())
                .stream()
                .map(siteMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public SiteResponse getSite(Long siteId) {

        Company company = currentUserService.getCurrentCompany();

        Site site = siteRepository.findById(siteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Construction site not found"));

        if (!site.getCompany().getId().equals(company.getId())) {
            throw new ResourceNotFoundException("Construction site not found");
        }

        return siteMapper.toResponse(site);
    }
}