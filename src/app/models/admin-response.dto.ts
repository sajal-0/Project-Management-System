import { Role } from './role.enum';

export interface AdminResponseDto {
  id: number;
  name: string;
  username: string;
  role: Role;
}
