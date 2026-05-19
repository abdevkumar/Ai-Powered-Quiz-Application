package com.quizapp.quiz_backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class QuizGenerateRequest {

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Difficulty is required")
    private String difficulty;

    @Min(value = 5, message = "Minimum 5 questions")
    @Max(value = 20, message = "Maximum 20 questions")
    private int numberOfQuestions;
}
