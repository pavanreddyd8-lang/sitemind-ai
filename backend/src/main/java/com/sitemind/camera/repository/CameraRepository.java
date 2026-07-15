package com.sitemind.camera.repository;

import com.sitemind.camera.entity.Camera;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CameraRepository extends JpaRepository<Camera, Long> {

    List<Camera> findBySiteId(Long siteId);

}