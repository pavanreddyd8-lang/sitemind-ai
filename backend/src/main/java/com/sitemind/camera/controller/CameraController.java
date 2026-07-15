package com.sitemind.camera.controller;

import com.sitemind.camera.dto.request.CreateCameraRequest;
import com.sitemind.camera.dto.request.UpdateCameraConfigurationRequest;
import com.sitemind.camera.dto.response.CameraResponse;
import com.sitemind.camera.service.CameraService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class CameraController {

    private final CameraService cameraService;

    @PostMapping("/sites/{siteId}/cameras")
    @ResponseStatus(HttpStatus.CREATED)
    public CameraResponse createCamera(
            @PathVariable Long siteId,
            @Valid @RequestBody CreateCameraRequest request) {

        return cameraService.createCamera(siteId, request);
    }

    @GetMapping("/sites/{siteId}/cameras")
    public List<CameraResponse> getSiteCameras(
            @PathVariable Long siteId) {

        return cameraService.getSiteCameras(siteId);
    }

    @GetMapping("/cameras/{cameraId}")
    public CameraResponse getCamera(
            @PathVariable Long cameraId) {

        return cameraService.getCamera(cameraId);
    }

    @PutMapping("/{cameraId}")
    public CameraResponse updateCamera(
            @PathVariable Long cameraId,
            @RequestBody UpdateCameraConfigurationRequest request) {

        return cameraService.updateCamera(cameraId, request);

    }
}