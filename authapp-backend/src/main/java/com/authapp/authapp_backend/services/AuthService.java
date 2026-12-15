package com.authapp.authapp_backend.services;

import com.authapp.authapp_backend.dtos.UserDto;

public interface AuthService {
    UserDto registerUser(UserDto userDto);
}
