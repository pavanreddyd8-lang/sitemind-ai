package com.sitemind.ai.client;

import com.sitemind.ai.config.AIProperties;
import com.sitemind.ai.dto.AIAnalysisResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

@Component
@RequiredArgsConstructor
public class AIClientImpl implements AIClient {

    private final AIProperties properties;

    private final RestClient restClient = RestClient.create();

    @Override
    public AIAnalysisResponse analyze(MultipartFile file) {

        try {

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();

            body.add(
                    "file",
                    new ByteArrayResource(file.getBytes()) {

                        @Override
                        public String getFilename() {
                            return file.getOriginalFilename();
                        }

                    });

            String json = restClient.post()

                    .uri(properties.getUrl() + "/analyze/image")

                    .contentType(MediaType.MULTIPART_FORM_DATA)

                    .body(body)

                    .retrieve()

                    .body(String.class);

            System.out.println("\n========== RAW FASTAPI RESPONSE ==========");
            System.out.println(json);

            return new com.fasterxml.jackson.databind.ObjectMapper()
                    .readValue(json, AIAnalysisResponse.class);

        } catch (Exception ex) {

            throw new RuntimeException("Failed to call AI Service", ex);

        }

    }

}