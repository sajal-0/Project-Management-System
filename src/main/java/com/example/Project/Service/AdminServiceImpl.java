package com.example.Project.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.Project.Models.Admin;
import com.example.Project.Models.AdminLoginDto;
import com.example.Project.Models.AdminResponseDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;
import com.example.Project.Repository.AdminRepository;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private ProjectService projectService; // Delegates project-related logic

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public AdminResponseDto register(Admin admin) {
        if(adminRepository.existsByUsername(admin.getUsername())) {
            throw new RuntimeException("Username already exists!");
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        Admin saved = adminRepository.save(admin);
        return mapToResponseDto(saved);
    }

    @Override
    public AdminResponseDto login(AdminLoginDto dto) {
        Admin admin = adminRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(dto.getPassword(), admin.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }

        // Convert Admin entity to AdminResponseDto
        AdminResponseDto responseDto = new AdminResponseDto();
        responseDto.setId(admin.getId());
        responseDto.setName(admin.getName());
        responseDto.setUsername(admin.getUsername()); // or email if you use email

        return responseDto;
    }


    @Override
    public List<ProjectResponseDto> getAllProjects() {
        return projectService.getAllProjects(); 
    }

    @Override
    public ProjectResponseDto updateProjectStatus(Long projectId, ProjectStatus status, String comment) {
        return projectService.updateProjectStatus(projectId, status, comment); // Delegated
    }

    private AdminResponseDto mapToResponseDto(Admin admin) {
        AdminResponseDto dto = new AdminResponseDto();
        dto.setId(admin.getId());
        dto.setName(admin.getName());
        dto.setUsername(admin.getUsername());
        dto.setRole(admin.getRole());
        return dto;
    }
}
