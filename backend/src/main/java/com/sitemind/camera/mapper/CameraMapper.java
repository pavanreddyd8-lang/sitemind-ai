package com.sitemind.camera.mapper;

import com.sitemind.camera.dto.request.CreateCameraRequest;
import com.sitemind.camera.dto.request.UpdateCameraConfigurationRequest;
import com.sitemind.camera.dto.response.CameraResponse;
import com.sitemind.camera.entity.Camera;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface CameraMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "site", ignore = true)
    @Mapping(target = "cameraCode", ignore = true)
    @Mapping(target = "status", ignore = true)
    Camera toEntity(CreateCameraRequest request);

    CameraResponse toResponse(Camera camera);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateCameraFromRequest(
            UpdateCameraConfigurationRequest request,
            @MappingTarget Camera camera
    );

}