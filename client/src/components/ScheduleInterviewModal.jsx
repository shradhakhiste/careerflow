import { useState } from 'react';
import { scheduleInterview } from '../services/recruiterService.js';

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const ScheduleInterviewModal = ({ application, onClose, onScheduled }) => {
  const [form, setForm] = useState({
    scheduledAt: '',
    mode: 'online',
    location: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await scheduleInterview({
        applicationId: application._id,
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        mode: form.mode,
        location: form.location,
      });
      onScheduled();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not schedule interview');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Schedule interview</h3>
          <button onClick={onClose} aria-label="Close" className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            ✕
          </button>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          For {application.student?.name} ({application.student?.email})
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium">Date & time</span>
            <input
              type="datetime-local"
              name="scheduledAt"
              value={form.scheduledAt}
              onChange={handleChange}
              className={`${inputClass} mt-1`}
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Mode</span>
            <select name="mode" value={form.mode} onChange={handleChange} className={`${inputClass} mt-1`}>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium">
              {form.mode === 'online' ? 'Meeting link' : 'Location / room'}
            </span>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder={form.mode === 'online' ? 'https://meet.google.com/...' : 'Room 101, Block A'}
              className={`${inputClass} mt-1`}
            />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium disabled:opacity-50"
            >
              {saving ? 'Scheduling...' : 'Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleInterviewModal;