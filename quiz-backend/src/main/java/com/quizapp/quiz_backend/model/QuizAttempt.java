// model/QuizAttempt.java
package com.quizapp.quiz_backend.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "quizAttempts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizAttempt {

    @Id
    private String id;

    private String userId;
    private String quizId;
    private String category;
    private String difficulty;
    private int totalQuestions;
    private int score;
    private double percentage;
    private List<UserAnswer> userAnswers;
    private LocalDateTime attemptedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UserAnswer {
        private String question;
        private String selectedAnswer;
        private String correctAnswer;
        private boolean isCorrect;
    }
}