import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyJobs, getJobApplicants, closeJob } from '../../services/recruiterService.js';

const JobRow = ({ job, applicantCount, onClose, closing }) => (
  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4 min-w-0">
    <div className="min-w-0">
      <h3 className="text-lg font-semibold">{job.title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {job.package} LPA · {job.location || 'Location not set'} · Deadline{' '}
        {new Date(job.deadline).toLocaleDateString()}
      </p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        {job.eligibility.allowedBranches.map((b) => (
          <span key={b} className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">{b}</span>
        ))}
        <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
          Min CGPA {job.eligibility.minCgpa}
        </span>
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-3 md:justify-end">
      <span
        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
          job.status === 'open'
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
            : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
        }`}
      >
        {job.status === 'open' ? 'Open' : 'Closed'}
      </span>
      <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">
        {applicantCount} applicants
      </span>
      {job.status === 'open' && (
        <button
          onClick={() => onClose(job._id)}
          disabled={closing}
          className="shrink-0 px-4 py-2 rounded-lg border border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-sm font-medium transition disabled:opacity-50"
        >
          {closing ? 'Closing...' : 'Close job'}
        </button>
      )}
      <Link
        to={`/recruiter/jobs/${job._id}`}
        className="shrink-0 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
      >
        View
      </Link>
    </div>
  </div>
);

const MyJobs = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [closingId, setClosingId] = useState(null);

  // Only open jobs are shown. Closed jobs stay in the database.
  const visibleRows = rows.filter(({ job }) => job.status === 'open');

  useEffect(() => {
    const load = async () => {
      try {
        const jobs = await getMyJobs();
        // Fetch applicant count for each job in parallel
        const counts = await Promise.all(
          jobs.map((job) => getJobApplicants(job._id).then((apps) => apps.length))
        );
        setRows(jobs.map((job, i) => ({ job, applicantCount: counts[i] })));
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load jobs');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleClose = async (jobId) => {
    if (!window.confirm('Ha job close karaycha ka? Student nantar apply karu shaknar nahi.')) {
      return;
    }

    setClosingId(jobId);
    try {
      await closeJob(jobId);
      // Update the row locally, so the closed job disappears from the list
      setRows((prev) =>
        prev.map((r) =>
          r.job._id === jobId ? { ...r, job: { ...r.job, status: 'closed' } } : r
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Could not close job');
    } finally {
      setClosingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading your jobs...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Jobs</h2>
        <Link
          to="/recruiter/jobs/new"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
        >
          + Post a job
        </Link>
      </div>

      {visibleRows.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          No open jobs. Post a new job to get started.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleRows.map(({ job, applicantCount }) => (
            <JobRow
              key={job._id}
              job={job}
              applicantCount={applicantCount}
              onClose={handleClose}
              closing={closingId === job._id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyJobs;