import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-admin-projects-summary',
  templateUrl: './admin-projects-summary.component.html',
  styleUrls: ['./admin-projects-summary.component.css']
})
export class AdminProjectsSummaryComponent implements OnInit {
  projects: any[] = [];
  errorMessage: string = '';

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getAllProjects().subscribe({
      next: (data) => {
        this.projects = data;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to load projects.';
      }
    });
  }

  showDetails(project: any) {
    alert(`Project Name: ${project.name}\nUser ID: ${project.userId}\nStatus: ${project.status}`);
  }
}
