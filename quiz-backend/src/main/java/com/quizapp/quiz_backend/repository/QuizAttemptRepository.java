// repository/QuizAttemptRepository.java
package com.quizapp.quiz_backend.repository;

import com.quizapp.quiz_backend.model.QuizAttempt;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface QuizAttemptRepository extends MongoRepository<QuizAttempt, String> {
    List<QuizAttempt> findByUserIdOrderByAttemptedAtDesc(String userId);
}