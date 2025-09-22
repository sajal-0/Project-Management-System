
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080/api/admin';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  constructor(private http: HttpClient) { }

  register(data: any): Observable<any> {
    return this.http.post(`${API_URL}/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${API_URL}/login`, data);
  }

  getAllProjects(): Observable<any> {
    return this.http.get(`${API_URL}/projects`);
  }

  updateProjectStatus(projectId: number, status: string, comment?: string): Observable<any> {
    let params: any = { status };
    if (comment) params.comment = comment;
    return this.http.put(`${API_URL}/projects/${projectId}/status`, null, { params });
  }
}
