package com.sitemind.camera.dto.request;

import lombok.Data;

@Data
public class UpdateCameraConfigurationRequest {

    private String displayName;

    private String zone;

    private String location;

    private String rtspUrl;

    private String username;

    private String password;

    private Boolean aiEnabled;

    private Boolean recordingEnabled;

    private String resolution;

    private Integer fps;

}