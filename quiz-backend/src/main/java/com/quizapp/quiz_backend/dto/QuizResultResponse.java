package com.quizapp.quiz_backend.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class QuizResultResponse {
    private String attemptId;
    private String category;
    private String difficulty;
    private int totalQuestions;
    private int score;
    private double percentage;
    private String grade;
    private List<AnswerDetail> answerDetails;
    private LocalDateTime attemptedAt;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    @Builder
    public static class AnswerDetail {
        private String question;
        private String selectedAnswer;
        private String correctAnswer;
        private boolean isCorrect;
    }
}
