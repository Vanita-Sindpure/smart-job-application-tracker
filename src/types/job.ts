

export type JobStatus = 'applied' | 'interview' | 'offered' | 'rejected' | 'pending';

export interface Job {
  setStatus: string;
  id: string;
  title: string;
  description: string;
  status: JobStatus;
  createdAt: Date;
  updatedAt: Date;
  notes: any;
  appliedAt: string;
  company: string;
  role: string;
  onDelete: any;

  
};





