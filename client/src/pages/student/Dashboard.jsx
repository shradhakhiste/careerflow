import { useEffect, useState } from 'react';
import { getMyApplications, getMyInterviews } from '../../services/studentService.js';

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

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [apps, ints] = await Promise.all([getMyApplications(), getMyInterviews()]);
        setApplications(apps);
        setInterviews(ints);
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

  const shortlisted = applications.filter((a) => a.status === 'shortlisted').length;
  const selected = applications.filter((a) => a.status === 'selected').length;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard label="Total applications" value={applications.length} icon="📄" accent="indigo" />
        <StatCard label="Shortlisted" value={shortlisted} icon="⭐" accent="amber" />
        <StatCard label="Interviews" value={interviews.length} icon="🗓️" accent="sky" />
        <StatCard label="Selected" value={selected} icon="🎉" accent="emerald" />
      </div>
    </div>
  );
};

export default StudentDashboard;