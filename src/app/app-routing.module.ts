import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRegistrationComponent } from './user-registration/user-registration.component';
import { UserLoginComponent } from './user-login/user-login.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { AdminRegistrationComponent } from './admin-registration/admin-registration.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { ViewAllProjectsComponent } from './view-all-projects/view-all-projects.component';
import { ProjectCreationComponent } from './project-creation/project-creation.component';
import { MyProjectsComponent } from './my-projects/my-projects.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';
import { UserListComponent } from './user-list/user-list.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';

const routes: Routes = [
   { path: '', redirectTo: '/main-dashboard', pathMatch: 'full' },
  { path: 'main-dashboard', component: MainDashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user/register', component: UserRegistrationComponent },
  { path: 'user/login', component: UserLoginComponent },
  { path: 'user/profile', component: UserProfileComponent },
  { path: 'admin/register', component: AdminRegistrationComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/projects', component: ViewAllProjectsComponent },
  { path: 'admin/users', component: UserListComponent },
  { path: 'projects/create', component: ProjectCreationComponent },
  { path: 'projects/my', component: MyProjectsComponent },
  { path: 'projects/:id', component: ProjectDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
