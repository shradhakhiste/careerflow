import { useEffect, useState } from 'react';
import { getStudents, setStudentActive } from '../../services/adminService.js';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setStudents(await getStudents());
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load students');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleToggle = async (student) => {
    const nextActive = !student.isActive;
    setUpdatingId(student._id);
    setMessage({ type: '', text: '' });

    try {
      await setStudentActive(student._id, nextActive);
      setStudents((prev) =>
        prev.map((s) => (s._id === student._id ? { ...s, isActive: nextActive } : s))
      );
      setMessage({
        type: 'success',
        text: `${student.name} ${nextActive ? 'activated' : 'deactivated'} successfully`,
      });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not update student' });
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading students...</p>;
  }

  if (error) {
    return <p className="text-rose-600">{error}</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Students</h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">{students.length} total</span>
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

      {students.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          No students registered yet.
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 dark:bg-slate-800 text-left text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Branch</th>
                <th className="px-6 py-3 font-medium">CGPA</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {students.map((s) => (
                <tr key={s._id}>
                  <td className="px-6 py-4 font-medium">{s.name}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{s.email}</td>
                  <td className="px-6 py-4">{s.profile?.branch || '—'}</td>
                  <td className="px-6 py-4">{s.profile?.cgpa ?? '—'}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        s.isActive
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                      }`}
                    >
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleToggle(s)}
                      disabled={updatingId === s._id}
                      className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition disabled:opacity-50 ${
                        s.isActive ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                      }`}
                    >
                      {updatingId === s._id ? 'Saving...' : s.isActive ? 'Deactivate' : 'Activate'}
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

export default Students;