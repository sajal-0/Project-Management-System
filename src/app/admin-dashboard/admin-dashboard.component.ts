import { Component } from '@angular/core';
import { ProjectResponseDto } from '../models/project-response.dto';
import { AdminService } from '../admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
 currentView: 'profile' | 'projects' = 'projects'; // default view

  showProfile() {
    this.currentView = 'profile';
  }

  showProjects() {
    this.currentView = 'projects';
  }

  logout() {
    // remove any admin session/localStorage data
    localStorage.removeItem('adminId');
    localStorage.removeItem('adminName');
    // redirect to login
    window.location.href = '/admin/login';
  }
}
