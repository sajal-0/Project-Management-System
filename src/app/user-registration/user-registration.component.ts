
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { UserRegistrationDto } from '../models/user-registration.dto';
import { UserService } from '../user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.css']
})
export class UserRegistrationComponent {
  registrationForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dateOfBirth: ['', Validators.required],
      location: ['', Validators.required],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10,}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }
    const registrationData: UserRegistrationDto = this.registrationForm.value;
    this.userService.register(registrationData).subscribe({
      next: (res: any) => {
        this.successMessage = 'Registration successful!';
        this.errorMessage = '';
        this.registrationForm.reset();
        setTimeout(() => {
          this.router.navigateByUrl('/user/login');
        }, 1000);
      },
      error: (err: any) => {
        this.errorMessage = err?.error?.message || 'Registration failed.';
        this.successMessage = '';
      }
    });
  }
}
