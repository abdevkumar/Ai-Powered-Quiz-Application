package com.quizapp.quiz_backend.repository;


import com.quizapp.quiz_backend.model.Quiz;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface QuizRepository extends MongoRepository<Quiz, String> {
}