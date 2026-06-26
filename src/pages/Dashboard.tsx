import { useEffect, useState } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, where } from "firebase/firestore";
import { auth, provider, db } from "../firebase";
import type { Job } from "../types/job";
import JobForm from "../componants/JobForm";
import JobList from "../componants/JobList";

const Dashboard = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "jobs"), where("uid", "==", user.uid));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Job));
      setJobs(data);
    });
    return () => unsub();
  }, [user]);

  const handleLogin = () => {
    signInWithPopup(auth, provider);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  const handleAddJob = (job: Job) => {
    if (!user) return;
    const jobData = Object.assign({}, job, { uid: user.uid });
    addDoc(collection(db, "jobs"), jobData);
  };

  const handleDeleteJob = (id: string) => {
    deleteDoc(doc(db, "jobs", id));
  };

  const handleStatusChange = (id: string, newStatus: Job["status"]) => {
    updateDoc(doc(db, "jobs", id), { status: newStatus });
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>Smart Job Tracker</h1>
        <p>Please login to continue</p>
        <button onClick={handleLogin} style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
          Login with Google
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px" }}>
        <h1>Smart Job Tracker</h1>
        <div>
          <span>👋 {user.displayName}</span>
          <button onClick={handleLogout} style={{ marginLeft: "10px", padding: "5px 15px", cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </div>
      <JobForm onAddJob={handleAddJob} />
      <p>Total Applications: {jobs.length}</p>
      <JobList
        jobs={jobs}
        onDelete={handleDeleteJob}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
};

export default Dashboard;