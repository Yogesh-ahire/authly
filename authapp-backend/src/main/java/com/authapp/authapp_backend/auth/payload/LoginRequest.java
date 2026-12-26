package com.authapp.authapp_backend.auth.payload;

public record LoginRequest(
        String email,
        String password
) {
}
