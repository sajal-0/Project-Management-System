import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../project.service';
import { ProjectResponseDto } from '../models/project-response.dto';
import { ProjectRequestDto } from '../models/project-request.dto';

@Component({
  selector: 'app-my-projects',
  templateUrl: './my-projects.component.html',
  styleUrls: ['./my-projects.component.css']
})
export class MyProjectsComponent implements OnInit {
  projects: ProjectResponseDto[] = [];
  editForm: FormGroup;
  editingProjectId: number | null = null;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private projectService: ProjectService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    // Replace with actual userId from session/auth
    const userId = 1;
    this.projectService.getUserProjects(userId).subscribe({
      next: (data: ProjectResponseDto[]) => {
        this.projects = data;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to load projects.';
      }
    });
  }

  startEdit(project: ProjectResponseDto) {
    this.editingProjectId = project.id;
    this.editForm.patchValue({
      name: project.name,
      description: project.description,
      category: project.category
    });
  }

  updateProject(projectId: number) {
    if (this.editForm.invalid) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }
    const userId = 1;
    const updateData: ProjectRequestDto = this.editForm.value;
    this.projectService.updateProject(userId, projectId, updateData).subscribe({
      next: (res) => {
        this.successMessage = 'Project updated successfully!';
        this.errorMessage = '';
        this.editingProjectId = null;
        this.loadProjects();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Update failed.';
        this.successMessage = '';
      }
    });
  }

  deleteProject(projectId: number) {
    const userId = 1;
    this.projectService.deleteProject(userId, projectId).subscribe({
      next: () => {
        this.successMessage = 'Project deleted successfully!';
        this.errorMessage = '';
        this.loadProjects();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Delete failed.';
        this.successMessage = '';
      }
    });
  }

  cancelEdit() {
    this.editingProjectId = null;
    this.editForm.reset();
  }
}
