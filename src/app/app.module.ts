import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { UserRegistrationComponent } from './user-registration/user-registration.component';
import { UserLoginComponent } from './user-login/user-login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { AdminRegistrationComponent } from './admin-registration/admin-registration.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { ViewAllProjectsComponent } from './view-all-projects/view-all-projects.component';
import { ProjectCreationComponent } from './project-creation/project-creation.component';
import { MyProjectsComponent } from './my-projects/my-projects.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';
import { UserListComponent } from './user-list/user-list.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserProjectsComponent } from './user-projects/user-projects.component';
import { HttpClientModule } from '@angular/common/http';
import { AdminProjectsSummaryComponent } from './admin-projects-summary/admin-projects-summary.component';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    UserRegistrationComponent,
    UserLoginComponent,
    UserProfileComponent,
    AdminRegistrationComponent,
    AdminLoginComponent,
    ViewAllProjectsComponent,
    ProjectCreationComponent,
    MyProjectsComponent,
    ProjectDetailsComponent,
    UserListComponent,
  DashboardComponent,
  UserProjectsComponent,
  AdminProjectsSummaryComponent,
  MainDashboardComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
