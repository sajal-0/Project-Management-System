import { Role } from './role.enum';

export interface UserResponseDto {
  id: number;
  name: string;
  email: string;
  location: string;
  gender: string;
  mobileNumber: string;
  role: Role;
}
