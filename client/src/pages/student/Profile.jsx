import { useEffect, useState } from 'react';
import {
  getStudentProfile,
  updateStudentProfile,
  createStudentProfile,
} from '../../services/studentService.js';

const Field = ({ label, children }) => (
  <label className="block">
    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
    <div className="mt-1">{children}</div>
  </label>
);

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const BRANCHES = ['CSE', 'IT', 'ENTC', 'MECH', 'CIVIL', 'ELECTRICAL', 'OTHER'];

const Profile = () => {
  const [form, setForm] = useState({
    enrollmentNo: '',
    cgpa: '',
    branch: '',
    graduationYear: '',
    activeBacklogs: '',
    phone: '',
    resumeUrl: '',
  });
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await getStudentProfile();
        setExists(true);
        setForm({
          enrollmentNo: profile.enrollmentNo ?? '',
          cgpa: profile.cgpa ?? '',
          branch: profile.branch ?? '',
          graduationYear: profile.graduationYear ?? '',
          activeBacklogs: profile.activeBacklogs ?? 0,
          phone: profile.phone ?? '',
          resumeUrl: profile.resumeUrl ?? '',
        });
      } catch {
        // No profile yet: show the create form (empty)
        setExists(false);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    const payload = {
      enrollmentNo: form.enrollmentNo,
      cgpa: Number(form.cgpa),
      branch: form.branch,
      graduationYear: Number(form.graduationYear),
      activeBacklogs: Number(form.activeBacklogs),
      phone: form.phone,
      resumeUrl: form.resumeUrl,
    };

    try {
      if (exists) {
        await updateStudentProfile(payload);
      } else {
        await createStudentProfile(payload);
        setExists(true);
      }
      setMessage({ type: 'success', text: 'Profile saved successfully' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not save profile' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading profile...</p>;
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Academic Profile</h2>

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

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Enrollment number">
            <input
              name="enrollmentNo"
              value={form.enrollmentNo}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="CGPA (0-10)">
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              name="cgpa"
              value={form.cgpa}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Branch">
            <select name="branch" value={form.branch} onChange={handleChange} className={inputClass} required>
              <option value="">Select branch</option>
              {BRANCHES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </Field>

          <Field label="Graduation year">
            <input
              type="number"
              name="graduationYear"
              value={form.graduationYear}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </Field>

          <Field label="Active backlogs">
            <input
              type="number"
              min="0"
              name="activeBacklogs"
              value={form.activeBacklogs}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field label="Phone">
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
          </Field>

          <Field label="Resume URL">
            <input
              type="url"
              name="resumeUrl"
              value={form.resumeUrl}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://..."
            />
          </Field>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50 transition"
          >
            {saving ? 'Saving...' : 'Save profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;