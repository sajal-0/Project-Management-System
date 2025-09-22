import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserRegistrationDto } from './models/user-registration.dto';
import { UserLoginDto } from './models/user-login.dto';
import { UserResponseDto } from './models/user-response.dto';

const API_URL = 'http://localhost:8080/api/users';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  register(data: UserRegistrationDto): Observable<any> {
    return this.http.post(`${API_URL}/register`, data);
  }

  login(data: UserLoginDto): Observable<any> {
    return this.http.post(`${API_URL}/login`, data);
  }

  getUserProfile(id: number): Observable<UserResponseDto> {
    return this.http.get<UserResponseDto>(`${API_URL}/${id}`);
  }

  updateUser(id: number, data: Partial<UserResponseDto>): Observable<any> {
    return this.http.put(`${API_URL}/${id}`, data);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${API_URL}/${id}`);
  }
}
