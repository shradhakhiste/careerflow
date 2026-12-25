import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJobApplicants, updateApplicationStatus } from '../../services/recruiterService.js';
import ScheduleInterviewModal from '../../components/ScheduleInterviewModal.jsx';

const statusStyles = {
  applied: 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
  shortlisted: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  interview_scheduled: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  selected: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  rejected: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
};

// Mirror of the backend transition rules (services/applicationStatus.js)
const TRANSITIONS = {
  applied: ['shortlisted', 'rejected'],
  shortlisted: ['interview_scheduled', 'rejected'],
  interview_scheduled: ['selected', 'rejected'],
  selected: [],
  rejected: [],
};

const canSetStatus = (current, next) => {
  if (current === next) return false;
  return (TRANSITIONS[current] || []).includes(next);
};

// Statuses the recruiter can set directly (interview_scheduled needs the interview form)
const ACTIONABLE = ['shortlisted', 'selected','rejected'];

const JobApplicants = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [scheduling, setScheduling] = useState(null);

  const load = async () => {
    try {
      setApplications(await getJobApplicants(jobId));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load applicants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [jobId]);

  const handleStatus = async (applicationId, status) => {
    setUpdatingId(applicationId);
    setMessage('');

    try {
      await updateApplicationStatus(applicationId, status);
      setMessage(`Status updated to ${status}`);
      await load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading applicants...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Applicants</h2>
        <Link to="/recruiter/jobs" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
          ← Back to My Jobs
        </Link>
      </div>

      {message && (
        <div className="mb-6 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 px-4 py-3 text-sm">
          {message}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          No one has applied to this job yet.
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Student</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="px-6 py-4 font-medium">{app.student?.name}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{app.student?.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyles[app.status]}`}
                    >
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {ACTIONABLE.map((s) => (
                      <button
                        key={s}
                        disabled={updatingId === app._id || !canSetStatus(app.status, s)}
                        onClick={() => handleStatus(app._id, s)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium hover:border-indigo-500 disabled:opacity-40 transition capitalize"
                      >
                        {s}
                      </button>
                    ))}
                    {app.status === 'shortlisted' && (
                      <button
                        onClick={() => setScheduling(app)}
                        className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium transition"
                      >
                        Schedule
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {scheduling && (
        <ScheduleInterviewModal
          application={scheduling}
          onClose={() => setScheduling(null)}
          onScheduled={load}
        />
      )}
    </div>
  );
};

export default JobApplicants;