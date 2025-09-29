import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../project.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-projects',
  templateUrl: './user-projects.component.html',
  styleUrls: ['./user-projects.component.css']
})
export class UserProjectsComponent implements OnInit {
  projects: any[] = [];
  userId: number = 0;
  userName: string = '';

  // Form fields
  newProject = { name: '', description: '', category: '' };
  creating: boolean = false;
  errorMessage: string = '';

  editingProject: any = null;
  editProjectData = { name: '', description: '', category: '' };

  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit() {
    const storedId = localStorage.getItem('userId');
    this.userId = storedId ? parseInt(storedId, 10) : 0;
    this.userName = localStorage.getItem('userName') || 'User';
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

  // Create Project
  showCreateForm() {
    this.creating = true;
    this.errorMessage = '';
    this.newProject = { name: '', description: '', category: '' };
  }

  createProject() {
    if (!this.newProject.name || !this.newProject.description || !this.newProject.category) {
      this.errorMessage = 'All fields are required.';
      return;
    }
    this.projectService.createProject(this.userId, this.newProject).subscribe({
      next: () => {
        this.creating = false;
        this.loadProjects();
        this.errorMessage = ''; 
      },
      error: () => {
        this.errorMessage = 'Error creating project.';
      }
    });
  }

  // Edit Project
  startEditProject(project: any) {
    this.editingProject = project;
    this.editProjectData = { ...project };
    this.errorMessage = '';
  }

  updateProject() {
    if (!this.editProjectData.name || !this.editProjectData.description || !this.editProjectData.category) {
      this.errorMessage = 'All fields are required.';
      return;
    }
    this.projectService.updateProject(this.userId, this.editingProject.id, this.editProjectData).subscribe({
      next: () => {
        this.editingProject = null;
        this.loadProjects();
      },
      error: () => {
        this.errorMessage = 'Error updating project.';
      }
    });
  }

  cancelEdit() {
    this.editingProject = null;
    this.errorMessage = '';
  }

  // Delete Project
  deleteProject(project: any) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(this.userId, project.id).subscribe({
        next: () => this.loadProjects(),
        error: (err) => {
          console.error('Delete error:', err);
          this.errorMessage = err?.error?.message || 'Error deleting project.';
        }
      });
    }
  }

  // Logout
  logout() {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    this.router.navigate(['/user/login']);
  }
}
