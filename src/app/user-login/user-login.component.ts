import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { UserLoginDto } from '../models/user-login.dto';

@Component({
  selector: 'app-user-login',
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.css']
})
export class UserLoginComponent {
  loginForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid credentials.';
      return;
    }
    const loginData: UserLoginDto = this.loginForm.value;
    this.userService.login(loginData).subscribe({
      next: (res) => {
        this.successMessage = 'Login successful!';
        this.errorMessage = '';
        // Store user ID in localStorage (from res.user.id)
        if (res && res.user && res.user.id) {
          localStorage.setItem('userId', res.user.id.toString());
        }
        // Redirect to dashboard after successful login
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Login failed.';
        this.successMessage = '';
      }
    });
  }
}
