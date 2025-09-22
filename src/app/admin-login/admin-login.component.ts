import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../admin.service';
import { AdminLoginDto } from '../models/admin-login.dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  loginForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private adminService: AdminService,private router: Router ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid credentials.';
      return;
    }
    const loginData: AdminLoginDto = this.loginForm.value;
    this.adminService.login(loginData).subscribe({
      next: (res) => {
        this.successMessage = 'Login successful!';
        this.errorMessage = '';
        // Handle storing admin info or redirect here

         this.router.navigate(['/admin/projects']);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Login failed.';
        this.successMessage = '';
      }
    });
  }
}
