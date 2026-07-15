package com.sitemind.camera.entity;

import com.sitemind.camera.enums.CameraStatus;
import com.sitemind.camera.enums.CameraType;
import com.sitemind.common.entity.BaseEntity;
import com.sitemind.site.entity.Site;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "cameras")
public class Camera extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "site_id", nullable = false)
    private Site site;

    @Column(name = "camera_code", nullable = false, unique = true, length = 30)
    private String cameraCode;

    @Column(name = "display_name", nullable = false, length = 150)
    private String displayName;

    @Enumerated(EnumType.STRING)
    @Column(name = "camera_type", nullable = false)
    private CameraType cameraType;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    @Column(nullable = false)
    private CameraStatus status = CameraStatus.PLANNED;

    @Column(length = 150)
    private String zone;

    @Column(length = 200)
    private String location;

    @Column(name = "installation_date")
    private LocalDate installationDate;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "rtsp_url", length = 500)
    private String rtspUrl;

    @Column(length = 100)
    private String username;

    @Column(length = 255)
    private String password;

    @Builder.Default
    @Column(name = "ai_enabled")
    private Boolean aiEnabled = false;

    @Builder.Default
    @Column(name = "recording_enabled")
    private Boolean recordingEnabled = true;

    private String resolution;

    private Integer fps;

    private LocalDateTime lastHeartbeat;

}