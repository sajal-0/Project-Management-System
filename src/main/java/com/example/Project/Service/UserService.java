package com.example.Project.Service;

import com.example.Project.Models.UserLoginDto;
import com.example.Project.Models.UserRegistrationDto;
import com.example.Project.Models.UserResponseDto;

public interface UserService {
    UserResponseDto register(UserRegistrationDto dto);
    UserResponseDto login(UserLoginDto dto);
    UserResponseDto getUserProfile(Long id);
    UserResponseDto updateUser(Long id, UserRegistrationDto dto);
    void deleteUser(Long id);
}
