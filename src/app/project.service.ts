import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080/api/projects';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  constructor(private http: HttpClient) { }

  // User: Create Project
  createProject(userId: number, data: any): Observable<any> {
    return this.http.post(`${API_URL}/user/${userId}`, data);
  }

  // User: Get Projects of a User
  getUserProjects(userId: number): Observable<any> {
    return this.http.get(`${API_URL}/user/${userId}`);
  }

  // User: Update Project
  updateProject(userId: number, projectId: number, data: any): Observable<any> {
    return this.http.put(`${API_URL}/user/${userId}/${projectId}`, data);
  }

  // User: Delete Project
  deleteProject(userId: number, projectId: number): Observable<any> {
    return this.http.delete(`${API_URL}/user/${userId}/${projectId}`);
  }

  // Admin: Get All Projects
  getAllProjects(): Observable<any> {
    return this.http.get(`${API_URL}/admin/all`);
  }

  // Admin: Approve/Reject Project
  updateProjectStatus(projectId: number, status: string, comment?: string): Observable<any> {
    let params: any = { status };
    if (comment) params.comment = comment;
    return this.http.put(`${API_URL}/admin/${projectId}/status`, null, { params });
  }

  // Get Project by ID (User/Admin)
  getProjectById(projectId: number): Observable<any> {
    return this.http.get(`${API_URL}/${projectId}`);
  }
}
