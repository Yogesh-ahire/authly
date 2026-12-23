package com.authapp.authapp_backend.services;

import com.authapp.authapp_backend.dtos.RegisterRequest;
import com.authapp.authapp_backend.dtos.UserDto;

public interface AuthService {
    UserDto registerUser(RegisterRequest registerRequest);
}