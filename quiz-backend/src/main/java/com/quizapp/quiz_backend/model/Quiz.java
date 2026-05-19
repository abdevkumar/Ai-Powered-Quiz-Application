// model/Quiz.java
package com.quizapp.quiz_backend.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "quizzes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Quiz {

    @Id
    private String id;

    private String category;
    private String difficulty;
    private int totalQuestions;
    private List<QuizQuestion> questions;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class QuizQuestion {
        private String question;
        private List<String> options;
        private String correctAnswer;
    }
}