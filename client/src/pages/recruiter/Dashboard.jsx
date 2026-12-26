import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyJobs, getJobApplicants } from '../../services/recruiterService.js';

const accents = {
  indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
};

const StatCard = ({ label, value, icon, accent }) => (
  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <span className={`h-10 w-10 rounded-xl flex items-center justify-center text-lg ${accents[accent]}`}>
        {icon}
      </span>
    </div>
    <p className="text-3xl font-bold mt-4">{value}</p>
  </div>
);

const RecruiterDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const jobs = await getMyJobs();
        const applicantLists = await Promise.all(jobs.map((j) => getJobApplicants(j._id)));
        const allApplications = applicantLists.flat();

        setStats({
          totalJobs: jobs.length,
          openJobs: jobs.filter((j) => j.status === 'open').length,
          applicants: allApplications.length,
          interviews: allApplications.filter((a) => a.status === 'interview_scheduled').length,
          selected: allApplications.filter((a) => a.status === 'selected').length,
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading your dashboard...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Overview</h2>
        <Link
          to="/recruiter/jobs/new"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
        >
          + Post a job
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard label="Total jobs" value={stats.totalJobs} icon="💼" accent="indigo" />
        <StatCard label="Open jobs" value={stats.openJobs} icon="🟢" accent="emerald" />
        <StatCard label="Applicants" value={stats.applicants} icon="📄" accent="sky" />
        <StatCard label="Interviews scheduled" value={stats.interviews} icon="🗓️" accent="amber" />
      </div>
    </div>
  );
};

export default RecruiterDashboard;