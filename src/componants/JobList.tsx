import type { Job  } from "../types/job" ;
import JobItem from "./JobItem";


interface JobListProps {
  jobs: Job[];
  onDelete: (id: string) => void;
  onStatusChange?: (id: string, newStatus: Job["status"]) => void;
}

const JobList = ({ jobs, onDelete , onStatusChange }: JobListProps) => {
  if (jobs.length === 0) {
    return <p>No job applications yet. Start adding some!</p>;
  }

  return (
    <div>
      {jobs.map((job) => (
        <JobItem 
        key={job.id} 
        job={job} 
        onDelete={onDelete} 
        onStatusChange={onStatusChange} />
      ))}
    </div>
  );
};

export default JobList;