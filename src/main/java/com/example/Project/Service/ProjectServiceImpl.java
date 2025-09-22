package com.example.Project.Service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Project.Models.Project;
import com.example.Project.Models.ProjectRequestDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;
import com.example.Project.Models.User;
import com.example.Project.Repository.ProjectRepository;
import com.example.Project.Repository.UserRepository;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;

    // Create project for user
    @Override
    public ProjectResponseDto createProject(Long userId, ProjectRequestDto dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Project project = new Project();
        project.setName(dto.getName());
        project.setDescription(dto.getDescription());
        project.setCategory(dto.getCategory());
        project.setUser(user);
        project.setCreatedAt(LocalDateTime.now());

        Project saved = projectRepository.save(project);
        return mapToResponse(saved);
    }

    @Override
    public List<ProjectResponseDto> getProjectsByUser(Long userId) {
        return projectRepository.findByUser_Id(userId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public ProjectResponseDto updateProject(Long projectId, ProjectRequestDto dto, Long userId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if(!project.getUser().getId().equals(userId)) {
            throw new RuntimeException("You can only update your own projects");
        }

        project.setName(dto.getName());
        project.setDescription(dto.getDescription());
        project.setCategory(dto.getCategory());

        Project updated = projectRepository.save(project);
        return mapToResponse(updated);
    }

    @Override
    public void deleteProject(Long userId,Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if(!project.getUser().getId().equals(userId)) {
            throw new RuntimeException("You can only delete your own projects");
        }

        projectRepository.delete(project);
    }

    @Override
    public List<ProjectResponseDto> getAllProjects() {
        return projectRepository.findAll().stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public ProjectResponseDto updateProjectStatus(Long projectId, ProjectStatus status, String comment) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        project.setStatus(status);
        project.setComments(comment);

        Project updated = projectRepository.save(project);
        return mapToResponse(updated);
    }

    @Override
    public ProjectResponseDto getProjectById(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        return mapToResponse(project);
    }

    private ProjectResponseDto mapToResponse(Project project) {
        ProjectResponseDto dto = new ProjectResponseDto();
        dto.setId(project.getId());
        dto.setName(project.getName());
        dto.setDescription(project.getDescription());
        dto.setCategory(project.getCategory());
        dto.setStatus(project.getStatus());
        dto.setComments(project.getComments());
        dto.setUserId(project.getUser().getId());
        return dto;
    }
}
