package com.sitemind.ai.service;

import com.sitemind.ai.client.AIClient;
import com.sitemind.ai.dto.AIAnalysisResponse;
import com.sitemind.timeline.service.TimelineService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class AIServiceImpl implements AIService {

    private final AIClient aiClient;
    private final TimelineService timelineService;

    @Override
    public AIAnalysisResponse analyze(
            Long siteId,
            MultipartFile file
    ) {

        AIAnalysisResponse response =
                aiClient.analyze(file);

        timelineService.save(siteId, response);

        return response;
    }
}