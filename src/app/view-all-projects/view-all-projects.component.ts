import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ProjectResponseDto } from '../models/project-response.dto';

@Component({
  selector: 'app-view-all-projects',
  templateUrl: './view-all-projects.component.html',
  styleUrls: ['./view-all-projects.component.css']
})
export class ViewAllProjectsComponent implements OnInit {
  projects: ProjectResponseDto[] = [];
  errorMessage: string = '';
  actionMessage: string = '';

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.adminService.getAllProjects().subscribe({
      next: (data: ProjectResponseDto[]) => {
        this.projects = data;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to load projects.';
      }
    });
  }

  updateStatus(projectId: number, status: string, comment?: string) {
    this.adminService.updateProjectStatus(projectId, status, comment).subscribe({
      next: (res) => {
        this.actionMessage = `Project ${status.toLowerCase()} successfully!`;
        this.loadProjects();
      },
      error: (err) => {
        this.actionMessage = err?.error?.message || `Failed to update status.`;
      }
    });
  }
}
