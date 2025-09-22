package com.example.Project.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Project.Models.Admin;
import com.example.Project.Models.AdminLoginDto;
import com.example.Project.Models.AdminResponseDto;
import com.example.Project.Models.ProjectResponseDto;
import com.example.Project.Models.ProjectStatus;
import com.example.Project.Service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // Register admin
    @PostMapping("/register")
    public ResponseEntity<AdminResponseDto> register(@RequestBody Admin admin) {
        return ResponseEntity.ok(adminService.register(admin));
    }

    // Admin login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody AdminLoginDto dto) {
        AdminResponseDto admin = adminService.login(dto); // return Admin DTO or null
        Map<String, Object> response = new HashMap<>();
        if (admin != null) {
            response.put("message", "Login successful");
            response.put("admin", admin);
            return ResponseEntity.ok(response);
        } else {
            response.put("message", "Invalid credentials");
            return ResponseEntity.status(401).body(response);
        }
    }


    // View all projects
    @GetMapping("/projects")
    public ResponseEntity<List<ProjectResponseDto>> getAllProjects() {
        return ResponseEntity.ok(adminService.getAllProjects());
    }

    // Approve/Reject project
    @PutMapping("/projects/{projectId}/status")
    public ResponseEntity<ProjectResponseDto> updateProjectStatus(@PathVariable Long projectId,
                                                                  @RequestParam ProjectStatus status,
                                                                  @RequestParam(required = false) String comment) {
        return ResponseEntity.ok(adminService.updateProjectStatus(projectId, status, comment));
    }
}
