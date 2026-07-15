package com.sitemind.ai.service;

import com.sitemind.ai.dto.AIAnalysisResponse;
import org.springframework.web.multipart.MultipartFile;

public interface AIService {

    AIAnalysisResponse analyze(Long siteId, MultipartFile file);

}