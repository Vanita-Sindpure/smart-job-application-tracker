import type { Job  } from "../types/job";

const STORAGE_KEY = "jobs";

export const loadJobs = (): Job[] => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveJobs = (jobs: Job[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
};

export default {
  loadJobs,
  saveJobs,
};
