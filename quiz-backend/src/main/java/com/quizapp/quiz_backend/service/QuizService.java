package com.quizapp.quiz_backend.service;


import com.quizapp.quiz_backend.dto.*;
import com.quizapp.quiz_backend.exception.AppException;
import com.quizapp.quiz_backend.model.*;
import com.quizapp.quiz_backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final GeminiService geminiService;
    private final QuizRepository quizRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository userRepository;

    public Quiz generateQuiz(QuizGenerateRequest request, String userEmail) {
        // Validate category
        List<String> validCategories = List.of(
            "Java", "Python", "Web Development",
            "Data Structures & Algorithms", "SQL / Database"
        );
        if (!validCategories.contains(request.getCategory())) {
            throw new AppException("Invalid category", HttpStatus.BAD_REQUEST);
        }

        // Validate difficulty
        List<String> validDifficulties = List.of("Easy", "Medium", "Hard");
        if (!validDifficulties.contains(request.getDifficulty())) {
            throw new AppException("Invalid difficulty", HttpStatus.BAD_REQUEST);
        }

        // Generate questions via Gemini
        List<Quiz.QuizQuestion> questions = geminiService.generateQuestions(
                request.getCategory(),
                request.getDifficulty(),
                request.getNumberOfQuestions()
        );

        // Save quiz to MongoDB
        Quiz quiz = Quiz.builder()
                .category(request.getCategory())
                .difficulty(request.getDifficulty())
                .totalQuestions(questions.size())
                .questions(questions)
                .build();

        return quizRepository.save(quiz);
    }

    public QuizResultResponse submitQuiz(QuizSubmitRequest request, String userEmail) {
        // Find quiz
        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new AppException("Quiz not found", HttpStatus.NOT_FOUND));

        // Find user
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.NOT_FOUND));

        // Calculate score
        Map<String, String> correctAnswers = new HashMap<>();
        for (Quiz.QuizQuestion q : quiz.getQuestions()) {
            correctAnswers.put(q.getQuestion(), q.getCorrectAnswer());
        }

        int score = 0;
        List<QuizAttempt.UserAnswer> userAnswers = new ArrayList<>();

        for (QuizSubmitRequest.UserAnswerDto submitted : request.getAnswers()) {
            String correct = correctAnswers.get(submitted.getQuestion());
            boolean isCorrect = correct != null &&
                                 correct.equals(submitted.getSelectedAnswer());
            if (isCorrect) score++;

            userAnswers.add(QuizAttempt.UserAnswer.builder()
                    .question(submitted.getQuestion())
                    .selectedAnswer(submitted.getSelectedAnswer())
                    .correctAnswer(correct)
                    .isCorrect(isCorrect)
                    .build());
        }

        double percentage = ((double) score / quiz.getTotalQuestions()) * 100;
        String grade = calculateGrade(percentage);

        // Save attempt
        QuizAttempt attempt = QuizAttempt.builder()
                .userId(user.getId())
                .quizId(quiz.getId())
                .category(quiz.getCategory())
                .difficulty(quiz.getDifficulty())
                .totalQuestions(quiz.getTotalQuestions())
                .score(score)
                .percentage(Math.round(percentage * 10.0) / 10.0)
                .userAnswers(userAnswers)
                .attemptedAt(LocalDateTime.now())
                .build();

        QuizAttempt saved = quizAttemptRepository.save(attempt);

        // Build result details
        List<QuizResultResponse.AnswerDetail> details = new ArrayList<>();
        for (QuizAttempt.UserAnswer ua : userAnswers) {
            details.add(QuizResultResponse.AnswerDetail.builder()
                    .question(ua.getQuestion())
                    .selectedAnswer(ua.getSelectedAnswer())
                    .correctAnswer(ua.getCorrectAnswer())
                    .isCorrect(ua.isCorrect())
                    .build());
        }

        return QuizResultResponse.builder()
                .attemptId(saved.getId())
                .category(quiz.getCategory())
                .difficulty(quiz.getDifficulty())
                .totalQuestions(quiz.getTotalQuestions())
                .score(score)
                .percentage(Math.round(percentage * 10.0) / 10.0)
                .grade(grade)
                .answerDetails(details)
                .attemptedAt(saved.getAttemptedAt())
                .build();
    }

    public List<QuizAttempt> getHistory(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.NOT_FOUND));
        return quizAttemptRepository.findByUserIdOrderByAttemptedAtDesc(user.getId());
    }

    private String calculateGrade(double percentage) {
        if (percentage >= 90) return "A+";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B";
        if (percentage >= 60) return "C";
        if (percentage >= 50) return "D";
        return "F";
    }
}
