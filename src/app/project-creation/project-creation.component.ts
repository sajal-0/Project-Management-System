import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../project.service';
import { ProjectRequestDto } from '../models/project-request.dto';

@Component({
  selector: 'app-project-creation',
  templateUrl: './project-creation.component.html',
  styleUrls: ['./project-creation.component.css']
})
export class ProjectCreationComponent {
  projectForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private projectService: ProjectService) {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.projectForm.invalid) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }
    const projectData: ProjectRequestDto = this.projectForm.value;
    // Replace with actual userId from session/auth
    const userId = 1;
    this.projectService.createProject(userId, projectData).subscribe({
      next: (res) => {
        this.successMessage = 'Project created successfully!';
        this.errorMessage = '';
        this.projectForm.reset();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Project creation failed.';
        this.successMessage = '';
      }
    });
  }
}
