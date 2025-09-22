import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../admin.service';
import { Role } from '../models/role.enum';
import { Admin } from '../models/admin.dto';

@Component({
  selector: 'app-admin-registration',
  templateUrl: './admin-registration.component.html',
  styleUrls: ['./admin-registration.component.css']
})
export class AdminRegistrationComponent {
  registrationForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private adminService: AdminService, private router: Router) {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: [Role.ADMIN]
    });
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }
    const adminData: Admin = this.registrationForm.value;
    this.adminService.register(adminData).subscribe({
      next: (res) => {
        this.successMessage = 'Admin registration successful!';
        this.errorMessage = '';
        this.registrationForm.reset({ role: Role.ADMIN });
        // Redirect to admin dashboard (all projects)
        this.router.navigate(['/admin/projects']);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Registration failed.';
        this.successMessage = '';
      }
    });
  }
}
