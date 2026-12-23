import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { getBranchStats, getJobStats } from '../../services/adminService.js';

const Analytics = () => {
  const [branchStats, setBranchStats] = useState([]);
  const [jobStats, setJobStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [branches, jobs] = await Promise.all([getBranchStats(), getJobStats()]);
        setBranchStats(branches);
        setJobStats(jobs);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load analytics');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading analytics...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Analytics</h2>

      {/* Branch-wise selected */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Selected students by branch</h3>

        {branchStats.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No selected students yet. Branch chart will appear after selections.
          </p>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
                <XAxis dataKey="branch" stroke="#94a3b8" />
                <YAxis allowDecimals={false} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="selectedCount" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* Job-wise stats */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-6 py-4">
          <h3 className="text-lg font-semibold">Job-wise applications</h3>
        </div>

        {jobStats.length === 0 ? (
          <p className="px-6 pb-6 text-slate-500 dark:text-slate-400 text-sm">No applications yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Job</th>
                <th className="px-6 py-3 font-medium">Company</th>
                <th className="px-6 py-3 font-medium text-right">Applicants</th>
                <th className="px-6 py-3 font-medium text-right">Selected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {jobStats.map((j) => (
                <tr key={j.jobId}>
                  <td className="px-6 py-4 font-medium">{j.title}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{j.companyName}</td>
                  <td className="px-6 py-4 text-right">{j.applicants}</td>
                  <td className="px-6 py-4 text-right">{j.selected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default Analytics;