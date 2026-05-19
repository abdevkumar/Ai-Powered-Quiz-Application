package com.quizapp.quiz_backend.dto;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String userId;
    private String username;
    private String email;
    private String role;
}