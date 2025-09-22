import { Role } from './role.enum';
import { ProjectResponseDto } from './project-response.dto';

export interface User {
  id: number;
  name: string;
  email: string;
  dateOfBirth: string;
  location: string;
  gender: string;
  mobileNumber: string;
  password: string;
  role: Role;
  projects: ProjectResponseDto[];
}
