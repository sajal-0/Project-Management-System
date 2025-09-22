import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  projects: any[] = [];
  userId: number = 0;

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    const storedId = localStorage.getItem('userId');
    this.userId = storedId ? parseInt(storedId, 10) : 0;
    console.log('Dashboard userId:', this.userId);
    if (this.userId) {
      this.loadProjects();
    }
  }

  loadProjects() {
    this.projectService.getUserProjects(this.userId).subscribe({
      next: (res) => {
        console.log('Projects response:', res);
        this.projects = res;
      },
      error: (err) => {
        console.error('Error fetching projects:', err);
      }
    });
  }

  addProject() {
    // Navigate to project creation or open modal
    // For now, just log
    alert('Add Project clicked!');
  }
}
