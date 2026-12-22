import { useEffect, useState } from 'react';
import { getMyInterviews } from '../../services/studentService.js';

const modeStyles = {
  online: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  offline: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
};

const InterviewCard = ({ interview }) => {
  const when = new Date(interview.scheduledAt);
  const isPast = when < new Date();

  return (
    <div
      className={`rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm ${
        isPast ? 'opacity-60' : ''
      }`}
    >
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-lg font-semibold">{interview.job.title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {interview.job.companyName}
          </p>
        </div>
        <div className="flex gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${modeStyles[interview.mode]}`}
          >
            {interview.mode}
          </span>
          {isPast && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              Past
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-500 dark:text-slate-400">Date & time</p>
          <p className="font-medium mt-1">{when.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-slate-500 dark:text-slate-400">
            {interview.mode === 'online' ? 'Meeting link' : 'Location'}
          </p>
          {interview.mode === 'online' && interview.location ? (
            <a
              href={interview.location}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline break-all"
            >
              Join meeting
            </a>
          ) : (
            <p className="font-medium mt-1">{interview.location || 'To be announced'}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setInterviews(await getMyInterviews());
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load interviews');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading interviews...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  // Upcoming first, then past
  const sorted = [...interviews].sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Interviews</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">{interviews.length} total</span>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          No interviews scheduled yet.
        </div>
      ) : (
        <div className="space-y-6">
          {sorted.map((interview) => (
            <InterviewCard key={interview._id} interview={interview} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Interviews;