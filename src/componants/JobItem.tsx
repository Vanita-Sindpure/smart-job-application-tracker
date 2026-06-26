import type { Job } from "../types/job";

interface JobItemProps {
  job: Job;
  onDelete: (id: string) => void;
  onStatusChange?: (id: string, newStatus: Job["status"]) => void;
}
const JobItem = ({ job, onDelete, onStatusChange }: JobItemProps) => {
  return (
    <div>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>Status: {job.status}</p>
      <label htmlFor={`status-${job.id}`}> Status:</label>
      <select
        id={`status-${job.id}`}
        value={job.status}
        onChange={(e) => 
          onStatusChange && onStatusChange(job.id, e.target.value as Job["status"])}

      >
        <option value="applied">Applied</option>
        <option value="interviewing">Interviewing</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
      </select>
      <button onClick={() => onDelete(job.id)}>Delete</button>
    </div>
  );
};

export default JobItem;