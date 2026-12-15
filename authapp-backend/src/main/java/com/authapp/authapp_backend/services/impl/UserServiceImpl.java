package com.authapp.authapp_backend.services.impl;

import com.authapp.authapp_backend.dtos.UserDto;
import com.authapp.authapp_backend.entities.Provider;
import com.authapp.authapp_backend.entities.User;
import com.authapp.authapp_backend.exceptions.ResourceNotFoundException;
import com.authapp.authapp_backend.helper.UserHelper;
import com.authapp.authapp_backend.repositories.UserRepository;
import com.authapp.authapp_backend.services.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelmapper;

    @Override
    public UserDto createUser(UserDto userDto) {
        if(userDto.getEmail() == null || userDto.getEmail().isBlank()){
            throw new IllegalArgumentException("Email is required");
        }

        if(userDto.getPassword() == null || userDto.getPassword().isBlank()){
            throw new IllegalArgumentException("Password is required");
        }

        if(userRepository.existsByEmail(userDto.getEmail())){
            throw new IllegalArgumentException("Email already exists");
        }

        User user = modelmapper.map(userDto, User.class);
        user.setProvider(userDto.getProvider() != null ? userDto.getProvider() : Provider.LOCAL);
        //TODO: role assignment
        User savedUser = userRepository.save(user);
        return modelmapper.map(savedUser, UserDto.class);
    }

    @Override
    public UserDto getUserByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found!"));
        return modelmapper.map(user, UserDto.class);
    }

    @Override
    public UserDto updateUser(UserDto userDto, String userId) {
        UUID uId = UserHelper.parseUUID(userId);
        User existingUser = userRepository.findById(uId).orElseThrow(() -> new ResourceNotFoundException("User not found!"));

        if(userDto.getName() != null) existingUser.setName(userDto.getName());
        if(userDto.getImage() != null) existingUser.setImage(userDto.getImage());
        if(userDto.getProvider() != null) existingUser.setProvider(userDto.getProvider());
        //TODO: encript password
        if(userDto.getPassword() != null) existingUser.setPassword(userDto.getPassword());
        existingUser.setEnable(userDto.isEnable());
        existingUser.setUpdatesAt(Instant.now());
        User updatedUser = userRepository.save(existingUser);
        return modelmapper.map(updatedUser, UserDto.class);
    }

    @Override
    public void deleteUser(String userId) {
       UUID uId = UserHelper.parseUUID(userId);
       User user = userRepository.findById(uId).orElseThrow(() -> new ResourceNotFoundException("User not found!"));
       userRepository.delete(user);
    }

    @Override
    public UserDto getUserById(String userId) {
        UUID uId = UserHelper.parseUUID(userId);
        User user = userRepository.findById(uId).orElseThrow(() -> new ResourceNotFoundException("User not found!"));
        return modelmapper.map(user, UserDto.class);
    }

    @Override
    @Transactional(readOnly = true)
    public Iterable<UserDto> getAllUsers() {
        return userRepository
                .findAll()
                .stream()
                .map(user -> modelmapper.map(user, UserDto.class))
                .toList();
    }
}
