package com.sitemind.camera.service.impl;

import com.sitemind.camera.dto.request.CreateCameraRequest;
import com.sitemind.camera.dto.request.UpdateCameraConfigurationRequest;
import com.sitemind.camera.dto.response.CameraResponse;
import com.sitemind.camera.entity.Camera;
import com.sitemind.camera.mapper.CameraMapper;
import com.sitemind.camera.repository.CameraRepository;
import com.sitemind.camera.service.CameraService;
import com.sitemind.common.exception.ResourceNotFoundException;
import com.sitemind.common.security.CurrentUserService;
import com.sitemind.company.entity.Company;
import com.sitemind.site.entity.Site;
import com.sitemind.site.repository.SiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;


import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CameraServiceImpl implements CameraService {

    private final CameraRepository cameraRepository;
    private final CameraMapper cameraMapper;
    private final SiteRepository siteRepository;
    private final CurrentUserService currentUserService;
    private String generateCameraCode() {
        return "CAM-" + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }

    @Override
    public CameraResponse createCamera(Long siteId, CreateCameraRequest request) {



        Company company = currentUserService.getCurrentCompany();

        Site site = siteRepository.findById(siteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Construction site not found"));

        if (!site.getCompany().getId().equals(company.getId())) {
            throw new ResourceNotFoundException("Construction site not found");
        }

        Camera camera = cameraMapper.toEntity(request);

        camera.setSite(site);

        camera.setCameraCode(generateCameraCode());

        Camera savedCamera = cameraRepository.save(camera);

        return cameraMapper.toResponse(savedCamera);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CameraResponse> getSiteCameras(Long siteId) {

        Company company = currentUserService.getCurrentCompany();

        Site site = siteRepository.findById(siteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Construction site not found"));

        if (!site.getCompany().getId().equals(company.getId())) {
            throw new ResourceNotFoundException("Construction site not found");
        }

        return cameraRepository.findBySiteId(siteId)
                .stream()
                .map(cameraMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CameraResponse getCamera(Long cameraId) {

        Camera camera = cameraRepository.findById(cameraId)
                .orElseThrow(() ->
                        new RuntimeException("Camera not found"));

        return cameraMapper.toResponse(camera);

    }

    @Override
    public CameraResponse updateCamera(
            Long cameraId,
            UpdateCameraConfigurationRequest request) {

        Camera camera = cameraRepository.findById(cameraId)
                .orElseThrow(() ->
                        new RuntimeException("Camera not found"));

        cameraMapper.updateCameraFromRequest(request, camera);

        Camera saved = cameraRepository.save(camera);

        return cameraMapper.toResponse(saved);

    }
}