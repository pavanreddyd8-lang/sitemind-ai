package com.sitemind.camera.dto.request;

import com.sitemind.camera.enums.CameraType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateCameraRequest {

    @NotBlank(message = "Camera display name is required")
    private String displayName;

    @NotNull(message = "Camera type is required")
    private CameraType cameraType;

    @NotBlank(message = "Zone is required")
    private String zone;

    private String location;

    private LocalDate installationDate;

    private String notes;

}