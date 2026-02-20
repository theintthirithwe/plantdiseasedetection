package com.plant.spring_backend;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // dev only
public class PredictController {

    private final WebClient mlClient = WebClient.builder()
            .baseUrl("http://localhost:8001") // FastAPI
            .build();

    @GetMapping("/health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok().body("{\"ok\":true}");
    }

    @PostMapping(value = "/predict", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Mono<ResponseEntity<String>> predict(
            @RequestParam("plant") String plant,
            @RequestParam(value = "threshold", defaultValue = "0.85") double threshold,
            @RequestPart("file") MultipartFile file
    ) {
        try {
            MultipartBodyBuilder builder = new MultipartBodyBuilder();

            builder.part("file", new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename();
                }
            }).contentType(MediaType.APPLICATION_OCTET_STREAM);

            return mlClient.post()
                    .uri(uriBuilder -> uriBuilder
                            .path("/predict")
                            .queryParam("plant", plant)
                            .queryParam("threshold", threshold)
                            .build())
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(BodyInserters.fromMultipartData(builder.build()))
                    .retrieve()
                    .bodyToMono(String.class)
                    .map(ResponseEntity::ok)
                    .onErrorResume(err -> Mono.just(
                            ResponseEntity.status(500)
                                    .body("{\"ok\":false,\"error\":\"" + err.getMessage().replace("\"", "'") + "\"}")
                    ));

        } catch (Exception e) {
            return Mono.just(
                    ResponseEntity.status(500)
                            .body("{\"ok\":false,\"error\":\"" + e.getMessage().replace("\"", "'") + "\"}")
            );
        }
    }
}
