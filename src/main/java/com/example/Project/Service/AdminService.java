package com.example.Project.Service;

import java.util.List;


import com.example.Project.Models.Admin;
import com.example.Project.Models.AdminLoginDto;
import com.example.Project.Models.AdminResponseDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;

public interface AdminService {
    AdminResponseDto register(Admin admin);
    AdminResponseDto login(AdminLoginDto dto);
    List<ProjectResponseDto> getAllProjects();
    ProjectResponseDto updateProjectStatus(Long projectId, ProjectStatus status, String comment);
}
