package com.quizapp.quiz_backend.service;


import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.quizapp.quiz_backend.exception.AppException;
import com.quizapp.quiz_backend.model.Quiz;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public List<Quiz.QuizQuestion> generateQuestions(String category,
                                                      String difficulty,
                                                      int numberOfQuestions) {
        String prompt = buildPrompt(category, difficulty, numberOfQuestions);
        String rawJson = callGeminiApi(prompt);
        return parseQuestions(rawJson);
    }

    private String buildPrompt(String category, String difficulty, int count) {
        return String.format(
            "Generate %d multiple-choice questions for %s at %s difficulty level. " +
            "Return ONLY valid JSON array. No extra text, no markdown, no code blocks. " +
            "Each object must have exactly: " +
            "\"question\" (string), \"options\" (array of exactly 4 strings), " +
            "\"correctAnswer\" (string matching one of the options). " +
            "Example format: [{\"question\":\"...\",\"options\":[\"A\",\"B\",\"C\",\"D\"],\"correctAnswer\":\"A\"}]",
            count, category, difficulty
        );
    }

    private String callGeminiApi(String prompt) {
        String url = apiUrl + "?key=" + apiKey;

        Map<String, Object> part = Map.of("text", prompt);
        Map<String, Object> content = Map.of("parts", List.of(part));
        Map<String, Object> body = Map.of("contents", List.of(content));

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            List<Map> candidates = (List<Map>) response.getBody().get("candidates");
            Map firstCandidate = candidates.get(0);
            Map contentMap = (Map) firstCandidate.get("content");
            List<Map> parts = (List<Map>) contentMap.get("parts");
            return (String) parts.get(0).get("text");

        } catch (Exception e) {
            throw new AppException("Failed to call Gemini API: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    private List<Quiz.QuizQuestion> parseQuestions(String rawJson) {
        try {
            // Clean up response — remove markdown fences if present
            String cleaned = rawJson.trim();
            if (cleaned.startsWith("```")) {
                cleaned = cleaned.replaceAll("```json", "")
                                 .replaceAll("```", "")
                                 .trim();
            }

            List<Map<String, Object>> rawList = objectMapper.readValue(
                    cleaned, new TypeReference<>() {});

            List<Quiz.QuizQuestion> questions = new ArrayList<>();
            for (Map<String, Object> item : rawList) {
                Quiz.QuizQuestion q = Quiz.QuizQuestion.builder()
                        .question((String) item.get("question"))
                        .options((List<String>) item.get("options"))
                        .correctAnswer((String) item.get("correctAnswer"))
                        .build();
                questions.add(q);
            }
            return questions;

        } catch (Exception e) {
            throw new AppException("Failed to parse Gemini response: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}