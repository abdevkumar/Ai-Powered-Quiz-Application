package com.quizapp.quiz_backend.controller;


import com.quizapp.quiz_backend.dto.*;
import com.quizapp.quiz_backend.model.*;
import com.quizapp.quiz_backend.service.QuizService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PostMapping("/generate")
    public ResponseEntity<Quiz> generateQuiz(
            @Valid @RequestBody QuizGenerateRequest request,
            Authentication auth) {
        return ResponseEntity.ok(
            quizService.generateQuiz(request, auth.getName())
        );
    }

    @PostMapping("/submit")
    public ResponseEntity<QuizResultResponse> submitQuiz(
            @RequestBody QuizSubmitRequest request,
            Authentication auth) {
        return ResponseEntity.ok(
            quizService.submitQuiz(request, auth.getName())
        );
    }

    @GetMapping("/history")
    public ResponseEntity<List<QuizAttempt>> getHistory(Authentication auth) {
        return ResponseEntity.ok(
            quizService.getHistory(auth.getName())
        );
    }
}
