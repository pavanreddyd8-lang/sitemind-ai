package com.sitemind.ai.controller;

import com.sitemind.ai.dto.AIAnalysisResponse;
import com.sitemind.ai.service.AIService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/sites")
@RequiredArgsConstructor
public class AIController {

    private final AIService aiService;

    @PostMapping(
            value = "/{siteId}/analyze",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public AIAnalysisResponse analyze(

            @PathVariable Long siteId,

            @RequestPart("file") MultipartFile file

    ) {

        return aiService.analyze(siteId, file);

    }

}