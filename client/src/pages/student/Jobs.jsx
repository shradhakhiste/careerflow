import { useEffect, useState } from 'react';
import { getJobs, applyToJob, getAppliedJobIds } from '../../services/studentService.js';

const JobCard = ({ job, onApply, applying, applied }) => (
  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
    <div className="flex justify-between items-start gap-4">
      <div>
        <h3 className="text-lg font-semibold">{job.title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{job.companyName}</p>
      </div>
      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
        {job.package} LPA
      </span>
    </div>

    <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 line-clamp-2">
      {job.description}
    </p>

    <div className="mt-4 flex flex-wrap gap-2 text-xs">
      <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
        Min CGPA: {job.eligibility.minCgpa}
      </span>
      <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
        Branches: {job.eligibility.allowedBranches.join(', ')}
      </span>
      <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
        Year: {job.eligibility.graduationYears.join(', ')}
      </span>
      <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
        Backlogs: max {job.eligibility.maxActiveBacklogs}
      </span>
    </div>

    <div className="mt-6 flex justify-between items-center">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Deadline: {new Date(job.deadline).toLocaleDateString()}
      </p>
      <button
        onClick={() => onApply(job._id)}
        disabled={applying || applied}
        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {applied ? 'Applied' : applying ? 'Applying...' : 'Apply now'}
      </button>
    </div>
  </div>
);

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);
  const [appliedIds, setAppliedIds] = useState([]);
  const [message, setMessage] = useState('');

useEffect(() => {
    const load = async () => {
      try {
        const [jobList, appliedList] = await Promise.all([getJobs(), getAppliedJobIds()]);
        setJobs(jobList);
        setAppliedIds(appliedList);
      } catch {
        setMessage('Could not load jobs');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleApply = async (jobId) => {
    setApplyingId(jobId);
    setMessage('');

    try {
      await applyToJob(jobId);
      setAppliedIds((ids) => [...ids, jobId]);
      setMessage('Applied successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not apply');
    } finally {
      setApplyingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading jobs...</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Open Jobs</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">{jobs.length} jobs</span>
      </div>

      {message && (
        <div className="mb-6 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 px-4 py-3 text-sm">
          {message}
        </div>
      )}

      {jobs.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">No open jobs right now.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onApply={handleApply}
              applying={applyingId === job._id}
              applied={appliedIds.includes(job._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;