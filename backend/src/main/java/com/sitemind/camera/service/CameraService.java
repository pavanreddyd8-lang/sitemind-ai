package com.sitemind.camera.service;

import com.sitemind.camera.dto.request.CreateCameraRequest;
import com.sitemind.camera.dto.request.UpdateCameraConfigurationRequest;
import com.sitemind.camera.dto.response.CameraResponse;

import java.util.List;

public interface CameraService {

    CameraResponse createCamera(Long siteId, CreateCameraRequest request);

    List<CameraResponse> getSiteCameras(Long siteId);

    CameraResponse getCamera(Long cameraId);

    CameraResponse updateCamera(
            Long cameraId,
            UpdateCameraConfigurationRequest request);

}