import { ProjectStatus } from './project-status.enum';

export interface ProjectResponseDto {
  id: number;
  name: string;
  description: string;
  category: string;
  status: ProjectStatus;
  comments: string;
  userId: number;
}
