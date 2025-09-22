package com.example.Project.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.Project.Models.Project;
import com.example.Project.Models.ProjectStatus;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByUser_Id(Long userId); // Get projects of a user

    List<Project> findByStatus(ProjectStatus status); // Optional for admin filtering
}
