package com.example.Project.Service;

import java.util.List;

import com.example.Project.Models.ProjectRequestDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;

public interface ProjectService {
    ProjectResponseDto createProject(Long userId, ProjectRequestDto dto);
    List<ProjectResponseDto> getProjectsByUser(Long userId);
    ProjectResponseDto updateProject(Long projectId, ProjectRequestDto dto, Long userId);
    void deleteProject(Long projectId, Long userId);
    List<ProjectResponseDto> getAllProjects(); // Admin
    ProjectResponseDto updateProjectStatus(Long projectId, ProjectStatus status, String comment); // Admin
    ProjectResponseDto getProjectById(Long projectId);
}
