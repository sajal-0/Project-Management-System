import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { UserResponseDto } from '../models/user-response.dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  profileForm: FormGroup;
  user: UserResponseDto | null = null;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      location: ['', Validators.required],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10,}$')]]
    });
  }

  ngOnInit() {
    // ✅ Get userId from session/local storage
    const storedId = sessionStorage.getItem('userId') || localStorage.getItem('userId');
    const userId = storedId ? parseInt(storedId, 10) : 0;

    if (userId) {
      this.userService.getUserProfile(userId).subscribe({
        next: (user: UserResponseDto) => {
          this.user = user;
          this.profileForm.patchValue({
            name: user.name,
            email: user.email,
            location: user.location,
            gender: user.gender,
            mobileNumber: user.mobileNumber
          });
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Failed to load profile.';
        }
      });
    } else {
      this.errorMessage = 'No user session found. Please login again.';
    }
  }


  onUpdate() {
    if (!this.user) return;
    if (this.profileForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }
    this.userService.updateUser(this.user.id, {
      ...this.user,
      ...this.profileForm.getRawValue()
    }).subscribe({
      next: (res) => {
        this.successMessage = 'Profile updated successfully!';
        this.errorMessage = '';

         // Redirect to dashboard after 1 second
        setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Update failed.';
        this.successMessage = '';
      }
    });
  }
}
