import { useEffect, useState } from 'react';
import { getOverview } from '../../services/adminService.js';

const accents = {
  indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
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

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setOverview(await getOverview());
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load overview');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading overview...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Placement Overview</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard label="Students" value={overview.students} icon="🎓" accent="indigo" />
        <StatCard label="Recruiters" value={overview.recruiters} icon="🏢" accent="sky" />
        <StatCard label="Pending approvals" value={overview.pendingRecruiters} icon="⏳" accent="amber" />
        <StatCard label="Jobs" value={overview.jobs} icon="💼" accent="indigo" />
        <StatCard label="Open jobs" value={overview.openJobs} icon="🟢" accent="emerald" />
        <StatCard label="Applications" value={overview.applications} icon="📄" accent="sky" />
        <StatCard label="Selected" value={overview.selected} icon="🎉" accent="emerald" />
      </div>
    </div>
  );
};

export default AdminDashboard;