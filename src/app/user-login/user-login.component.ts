import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { UserLoginDto } from '../models/user-login.dto';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-user-login',
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.css']
})
export class UserLoginComponent {
  loginForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router, private adminService: AdminService) {
    this.loginForm = this.fb.group({
      emailOrUsername: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required] // Default to 'user'
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid credentials.';
      return;
    }
    const { emailOrUsername, password, role } = this.loginForm.value;
     if (role === 'user') {
      // User login
      this.userService.login({ email: emailOrUsername, password }).subscribe({
        next: (res) => {
          this.successMessage = 'User login successful!';
          this.errorMessage = '';
          if (res && res.user && res.user.id) {
            localStorage.setItem('userId', res.user.id.toString());
          }
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'User login failed.';
          this.successMessage = '';
        }
      });
    } else {
      // Admin login
      this.adminService.login({ username: emailOrUsername, password }).subscribe({
        next: (res) => {
          this.successMessage = 'Admin login successful!';
          this.errorMessage = '';
          if (res && res.admin && res.admin.id) {
            localStorage.setItem('adminId', res.admin.id.toString());
          }
          this.router.navigate(['/admin/dashboard']);
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Admin login failed.';
          this.successMessage = '';
        }
      });
    }
  }
}
