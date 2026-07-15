package com.sitemind.ai.client;

import com.sitemind.ai.dto.AIAnalysisResponse;
import org.springframework.web.multipart.MultipartFile;

public interface AIClient {

    AIAnalysisResponse analyze(MultipartFile file);

}