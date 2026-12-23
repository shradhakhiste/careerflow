import { useEffect, useState } from 'react';
import { getPendingRecruiters, approveRecruiter } from '../../services/adminService.js';

const Recruiters = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setRecruiters(await getPendingRecruiters());
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not load recruiters' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleApprove = async (recruiterId) => {
    setApprovingId(recruiterId);
    setMessage({ type: '', text: '' });

    try {
      await approveRecruiter(recruiterId);
      setMessage({ type: 'success', text: 'Recruiter approved successfully' });
      // Remove the approved recruiter from the pending list
      setRecruiters((prev) => prev.filter((r) => r._id !== recruiterId));
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not approve recruiter' });
    } finally {
      setApprovingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading pending recruiters...</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Recruiter Approvals</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {recruiters.length} pending
        </span>
      </div>

      {message.text && (
        <div
          className={`mb-6 rounded-lg px-4 py-3 text-sm ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
          }`}
        >
          {message.text}
        </div>
      )}

      {recruiters.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          No pending recruiter approvals.
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {recruiters.map((r) => (
                <tr key={r._id}>
                  <td className="px-6 py-4 font-medium">{r.name}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{r.email}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleApprove(r._id)}
                      disabled={approvingId === r._id}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium disabled:opacity-50 transition"
                    >
                      {approvingId === r._id ? 'Approving...' : 'Approve'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Recruiters;