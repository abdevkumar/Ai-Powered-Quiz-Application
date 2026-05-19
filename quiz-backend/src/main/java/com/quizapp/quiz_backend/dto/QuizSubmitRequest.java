package com.quizapp.quiz_backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class QuizSubmitRequest {
    private String quizId;
    private List<UserAnswerDto> answers;

    @Data
    public static class UserAnswerDto {
        private String question;
        private String selectedAnswer;
    }
}