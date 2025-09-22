package com.example.Project.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Project.Models.ProjectRequestDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;
import com.example.Project.Service.ProjectService;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:4200")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    // User: Create Project
    @PostMapping("/user/{userId}")
    public ResponseEntity<ProjectResponseDto> createProject(@PathVariable Long userId,
                                                            @RequestBody ProjectRequestDto dto) {
        return ResponseEntity.ok(projectService.createProject(userId, dto));
    }

    // User: Get Projects of a User
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ProjectResponseDto>> getUserProjects(@PathVariable Long userId) {
        return ResponseEntity.ok(projectService.getProjectsByUser(userId));
    }

    // User: Update Project
    @PutMapping("/user/{userId}/{projectId}")
    public ResponseEntity<ProjectResponseDto> updateProject(@PathVariable Long userId,
                                                            @PathVariable Long projectId,
                                                            @RequestBody ProjectRequestDto dto) {
        return ResponseEntity.ok(projectService.updateProject(projectId, dto, userId));
    }

    // User: Delete Project
    @DeleteMapping("/user/{userId}/{projectId}")
    public ResponseEntity<Map<String, String>> deleteProject(@PathVariable Long userId,
                                                 @PathVariable Long projectId) {
    	projectService.deleteProject(userId, projectId); // call service
        Map<String, String> response = new HashMap<>();
        response.put("message", "Project deleted successfully!");
        return ResponseEntity.ok(response);
    }


    // Admin: Get All Projects
    @GetMapping("/admin/all")
    public ResponseEntity<List<ProjectResponseDto>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    // Admin: Approve/Reject Project
    @PutMapping("/admin/{projectId}/status")
    public ResponseEntity<ProjectResponseDto> updateProjectStatus(@PathVariable Long projectId,
                                                                  @RequestParam ProjectStatus status,
                                                                  @RequestParam(required = false) String comment) {
        return ResponseEntity.ok(projectService.updateProjectStatus(projectId, status, comment));
    }

    // Get Project by ID (User/Admin)
    @GetMapping("/{projectId}")
    public ResponseEntity<ProjectResponseDto> getProjectById(@PathVariable Long projectId) {
        return ResponseEntity.ok(projectService.getProjectById(projectId));
    }
}
