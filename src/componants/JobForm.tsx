import { useState } from "react";
import type { Job , JobStatus } from "../types/job";


interface JobFormProps {
    onAddJob: (job: Job) => void;
    
}

const JobForm = ({ onAddJob }: JobFormProps) => {
    const [Company , setCompany] = useState("");
    const [Role , setRole] = useState("");
    const [status , setStatus] = useState<JobStatus>("pending");
    const [Notes , setNotes] = useState("");
  

    const handleSubmit = () => {
        if (!Company.trim() || !Role.trim()) return ;

        const newJob: any ={
            id: Date.now().toString(),
            value: {Company},
            role: {Role},
            status,
            appliedAt: new Date().toISOString(),
            notes: Notes || undefined,
        };

        onAddJob(newJob);

        //reset form
        setCompany("");
        setRole("");
        setStatus("pending");
        setNotes("");
    };

    return (
        <div >
            <h2>Add Job Application</h2>

            <input
                type="text"
                placeholder="Company"
                value={Company}
                onChange={(e) => setCompany(e.target.value)}
                className="from-input"
            />
            <br />

            <input
                type="text"
                placeholder="Role"
                value={Role}
                onChange={(e) => setRole(e.target.value)}
                className="from-input"
                
            />

            <label htmlFor="status-select">Status</label>
            <select
                id="status-select"
                value={status}
                className="from-select"
                onChange={(e) => setStatus(e.target.value as JobStatus)}>
            
                <option value="pending">Pending</option>
                <option value="applied">Applied</option>
                <option value="interviewing">Interviewing</option>
                <option value="offered">Offered</option>
                <option value="rejected">Rejected</option>
            </select>
            <br />

            <textarea
                placeholder="Notes"
                value={Notes}
                onChange={(e) => setNotes(e.target.value)}
                className="from-select"
            />
            <br />

            <button onClick={handleSubmit}>Add Job</button>
        </div>
    );
    
    

}
export default JobForm;