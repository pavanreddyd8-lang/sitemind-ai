package com.sitemind.camera.dto.response;

import com.sitemind.camera.enums.CameraStatus;
import com.sitemind.camera.enums.CameraType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class CameraResponse {

    private Long id;

    private String cameraCode;

    private String displayName;

    private CameraType cameraType;

    private CameraStatus status;

    private String zone;

    private String location;

    private LocalDate installationDate;

    private String notes;

    private String rtspUrl;

    private String username;

    private Boolean aiEnabled;

    private Boolean recordingEnabled;

    private String resolution;

    private Integer fps;

    private LocalDateTime lastHeartbeat;

}