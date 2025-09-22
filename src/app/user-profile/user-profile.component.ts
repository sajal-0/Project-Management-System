import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { UserResponseDto } from '../models/user-response.dto';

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

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      location: ['', Validators.required],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10,}$')]]
    });
  }

  ngOnInit() {
    // Replace with actual user ID from auth/session
    const userId = 1;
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
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Update failed.';
        this.successMessage = '';
      }
    });
  }
}
