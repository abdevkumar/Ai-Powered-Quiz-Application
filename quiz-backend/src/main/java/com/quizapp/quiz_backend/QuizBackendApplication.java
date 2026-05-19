package com.quizapp.quiz_backend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class QuizBackendApplication {

	public static void main(String[] args) {
		Dotenv dotenv = Dotenv.configure()
			.ignoreIfMissing()
			.ignoreIfMalformed()
			.load();

		String[] keys = {
			"MONGODB_URI",
			"JWT_SECRET",
			"JWT_EXPIRATION",
			"GEMINI_API_KEY",
			"GEMINI_API_URL",
			"CORS_ALLOWED_ORIGINS",
			"SERVER_PORT"
		};
		for (String key : keys) {
			String value = dotenv.get(key);
			if (value != null) {
				System.setProperty(key, value);
			}
		}

		SpringApplication.run(QuizBackendApplication.class, args);
	}

}
