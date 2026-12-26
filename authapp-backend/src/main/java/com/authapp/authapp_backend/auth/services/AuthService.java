package com.authapp.authapp_backend.auth.services;

import com.authapp.authapp_backend.auth.payload.RegisterRequest;
import com.authapp.authapp_backend.auth.payload.UserDto;

public interface AuthService {
    UserDto registerUser(RegisterRequest registerRequest);
}