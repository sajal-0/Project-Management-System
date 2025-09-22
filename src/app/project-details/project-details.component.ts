import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../project.service';
import { ProjectResponseDto } from '../models/project-response.dto';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit {
  project: ProjectResponseDto | null = null;
  errorMessage: string = '';

  constructor(private route: ActivatedRoute, private projectService: ProjectService) {}

  ngOnInit() {
    // Get projectId from route params
    const projectId = Number(this.route.snapshot.paramMap.get('id'));
    if (projectId) {
      this.projectService.getProjectById(projectId).subscribe({
        next: (data: ProjectResponseDto) => {
          this.project = data;
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Failed to load project details.';
        }
      });
    } else {
      this.errorMessage = 'Invalid project ID.';
    }
  }
}
