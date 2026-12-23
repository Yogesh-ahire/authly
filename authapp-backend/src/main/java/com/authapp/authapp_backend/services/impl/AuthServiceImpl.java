package com.authapp.authapp_backend.services.impl;

import com.authapp.authapp_backend.dtos.RegisterRequest;
import com.authapp.authapp_backend.dtos.UserDto;
import com.authapp.authapp_backend.services.AuthService;
import com.authapp.authapp_backend.services.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final ModelMapper modelMapper;
    @Override
    public UserDto registerUser(RegisterRequest registerRequest) {
        //logic
        //verify
        //verify passwprd
        //default role

        UserDto userDto = modelMapper.map(registerRequest, UserDto.class);

        userDto.setPassword(passwordEncoder.encode(userDto.getPassword()));
        return userService.createUser(userDto);
    }
}
