package com.authapp.authapp_backend.services.impl;

import com.authapp.authapp_backend.dtos.UserDto;
import com.authapp.authapp_backend.services.AuthService;
import com.authapp.authapp_backend.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    @Override
    public UserDto registerUser(UserDto userDto) {
        //logic
        //verify
        //verify passwprd
        //default role

        userDto.setPassword(passwordEncoder.encode(userDto.getPassword()));
        return userService.createUser(userDto);
    }
}
