import { useEffect, useState } from 'react';
import { getMyApplications } from '../../services/studentService.js';

const statusStyles = {
  applied: 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
  shortlisted: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  interview_scheduled: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  selected: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  rejected: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
};

const StatusBadge = ({ status }) => (
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyles[status]}`}
  >
    {status.replace('_', ' ')}
  </span>
);

const Timeline = ({ history }) => (
  <ol className="mt-4 border-l-2 border-slate-200 dark:border-slate-700 pl-4 space-y-3">
    {history.map((entry) => (
      <li key={entry._id} className="text-sm">
        <span className="font-medium capitalize">{entry.status.replace('_', ' ')}</span>
        <span className="text-slate-500 dark:text-slate-400 ml-2">
          {new Date(entry.changedAt).toLocaleString()}
        </span>
      </li>
    ))}
  </ol>
);

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setApplications(await getMyApplications());
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load applications');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading applications...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Applications</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {applications.length} total
        </span>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          You have not applied to any job yet. Go to Jobs to apply.
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div
              key={app._id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{app.job.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {app.job.companyName} · {app.job.package} LPA
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                Applied on {new Date(app.createdAt).toLocaleDateString()}
              </p>

              <Timeline history={app.statusHistory} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;