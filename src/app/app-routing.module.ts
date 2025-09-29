import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRegistrationComponent } from './user-registration/user-registration.component';
import { UserLoginComponent } from './user-login/user-login.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { ViewAllProjectsComponent } from './view-all-projects/view-all-projects.component';
import { ProjectCreationComponent } from './project-creation/project-creation.component';
import { MyProjectsComponent } from './my-projects/my-projects.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';

import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';

const routes: Routes = [
   { path: '', redirectTo: '/user/login', pathMatch: 'full' },
  { path: '', component: DashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user/register', component: UserRegistrationComponent },
  { path: 'user/login', component: UserLoginComponent },
  { path: 'user/profile', component: UserProfileComponent },
  { path: 'admin/projects', component: ViewAllProjectsComponent },
  { path: 'projects/create', component: ProjectCreationComponent },
  { path: 'projects/my', component: MyProjectsComponent },
  { path: 'projects/:id', component: ProjectDetailsComponent },

  { path: 'admin/dashboard', component: AdminDashboardComponent, 
    children: [
      { path: '', component: AdminDashboardComponent }, // default view
      { path: 'projects', component: ViewAllProjectsComponent }
    ]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
