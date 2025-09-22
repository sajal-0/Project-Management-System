import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-user-projects',
  templateUrl: './user-projects.component.html',
  styleUrls: ['./user-projects.component.css']
})
export class UserProjectsComponent implements OnInit {
  projects: any[] = [];
  userId: number = 0;

  // Form fields
  newProject = { name: '', description: '' , category: ''};
  creating: boolean = false;
  errorMessage: string = '';

  editingProject: any = null;
  editProjectData = { name: '', description: '', category: '' };

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    const storedId = localStorage.getItem('userId');
    this.userId = storedId ? parseInt(storedId, 10) : 0;
    this.loadProjects();
  }

  loadProjects() {
    if (this.userId) {
      this.projectService.getUserProjects(this.userId).subscribe({
        next: (res) => {
          this.projects = res;
        },
        error: (err) => {
          this.errorMessage = 'Error loading projects';
        }
      });
    }
  }

  showCreateForm() {
    this.creating = true;
    this.errorMessage = '';
    this.newProject = { name: '', description: '', category: '' };
  }

  createProject() {
    if (!this.newProject.name || !this.newProject.description || !this.newProject.category) {
      this.errorMessage = 'Name and description are required.';
      return;
    }
    this.projectService.createProject(this.userId, this.newProject).subscribe({
      next: (res) => {
        this.creating = false;
        this.loadProjects();
      },
      error: (err) => {
        this.errorMessage = 'Error creating project.';
      }
    });
  }

  startEditProject(project: any) {
    this.editingProject = project;
    this.editProjectData = { name: project.name, description: project.description , category: project.category };
    this.errorMessage = '';
  }

  updateProject() {
    if (!this.editProjectData.name || !this.editProjectData.description || !this.editProjectData.category) {
      this.errorMessage = 'Name and description are required.';
      return;
    }
    this.projectService.updateProject(this.userId, this.editingProject.id, this.editProjectData).subscribe({
      next: (res) => {
        this.editingProject = null;
        this.loadProjects();
      },
      error: (err) => {
        this.errorMessage = 'Error updating project.';
      }
    });
  }

  cancelEdit() {
    this.editingProject = null;
    this.errorMessage = '';
  }

  deleteProject(project: any) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(this.userId, project.id).subscribe({
        next: (res) => {
          this.loadProjects();
        },
        error: (err) => {
          console.error('Delete error:', err);
          this.errorMessage = err?.error?.message || 'Error deleting project.';
        }
      });
    }
  }
}

