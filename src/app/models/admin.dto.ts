import { Role } from './role.enum';

export interface Admin {
  id?: number;
  name: string;
  username: string;
  password: string;
  role?: Role;
}
