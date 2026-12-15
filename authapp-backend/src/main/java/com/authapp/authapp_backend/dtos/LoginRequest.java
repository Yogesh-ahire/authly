package com.authapp.authapp_backend.dtos;

public record LoginRequest(
        String email,
        String password
) {
}
