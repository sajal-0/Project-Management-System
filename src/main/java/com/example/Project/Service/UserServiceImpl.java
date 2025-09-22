package com.example.Project.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.Project.Models.Role;
import com.example.Project.Models.User;
import com.example.Project.Models.UserLoginDto;
import com.example.Project.Models.UserRegistrationDto;
import com.example.Project.Models.UserResponseDto;
import com.example.Project.Repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder; // BCrypt

    @Override
    public UserResponseDto register(UserRegistrationDto dto) {
        if(userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists!");
        }

        User user = new User();
        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setDateOfBirth(dto.getDateOfBirth());
        user.setLocation(dto.getLocation());
        user.setGender(dto.getGender());
        user.setMobileNumber(dto.getMobileNumber());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        User saved = userRepository.save(user);

        return mapToResponseDto(saved);
    }

    @Override
    public UserResponseDto login(UserLoginDto dto) {
        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        // Convert User entity to UserResponseDto
        UserResponseDto responseDto = new UserResponseDto();
        responseDto.setId((long) user.getId()); // cast if User id is int
        responseDto.setName(user.getName());
        responseDto.setEmail(user.getEmail());
        responseDto.setLocation(user.getLocation());
        responseDto.setGender(user.getGender());
        responseDto.setMobileNumber(user.getMobileNumber());
        responseDto.setRole(Role.USER); // set default role, adjust if you have a role field in User entity

        return responseDto;
    }


    @Override
    public UserResponseDto getUserProfile(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToResponseDto(user);
    }

    @Override
    public UserResponseDto updateUser(Long id, UserRegistrationDto dto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(dto.getName());
        user.setLocation(dto.getLocation());
        user.setGender(dto.getGender());
        user.setMobileNumber(dto.getMobileNumber());

        User updated = userRepository.save(user);
        return mapToResponseDto(updated);
    }

    @Override
    public void deleteUser(Long id) {
        if(!userRepository.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(id);
    }

    private UserResponseDto mapToResponseDto(User user) {
        UserResponseDto dto = new UserResponseDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setLocation(user.getLocation());
        dto.setGender(user.getGender());
        dto.setMobileNumber(user.getMobileNumber());
        dto.setRole(user.getRole());
        return dto;
    }
}
