import { ProjectStatus } from './project-status.enum';

export interface Project {
  id: number;
  name: string;
  userId: number;
  createdAt: string;
  description: string;
  category: string;
  status: ProjectStatus;
  comments: string;
}
