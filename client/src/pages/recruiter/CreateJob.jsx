import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../../services/recruiterService.js';

const BRANCHES = ['CSE', 'IT', 'ENTC', 'MECH', 'CIVIL', 'ELECTRICAL', 'OTHER'];
const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const CreateJob = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    package: '',
    deadline: '',
    minCgpa: '',
    allowedBranches: [],
    graduationYears: '',
    maxActiveBacklogs: 0,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleBranch = (branch) => {
    setForm((prev) => ({
      ...prev,
      allowedBranches: prev.allowedBranches.includes(branch)
        ? prev.allowedBranches.filter((b) => b !== branch)
        : [...prev.allowedBranches, branch],
    }));
  };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    // Convert flat form into the nested shape the backend expects
    const payload = {
      title: form.title,
      description: form.description,
      location: form.location,
      package: Number(form.package),
      deadline: new Date(form.deadline).toISOString(),
      eligibility: {
        minCgpa: Number(form.minCgpa),
        allowedBranches: form.allowedBranches,
        graduationYears: form.graduationYears
          .split(',')
          .map((y) => Number(y.trim()))
          .filter(Boolean),
        maxActiveBacklogs: Number(form.maxActiveBacklogs),
      },
    };

    try {
      await createJob(payload);
      setMessage({ type: 'success', text: 'Job posted successfully. You can post another job.' });
      setForm({
        title: '',
        description: '',
        location: '',
        package: '',
        deadline: '',
        minCgpa: '',
        allowedBranches: [],
        graduationYears: '',
        maxActiveBacklogs: 0,
      });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not create job' });
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>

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
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-8"
      >
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="md:col-span-2 block">
            <span className="text-sm font-medium">Job title</span>
            <input name="title" value={form.title} onChange={handleChange} className={`${inputClass} mt-1`} required />
          </label>

          <label className="md:col-span-2 block">
            <span className="text-sm font-medium">Description</span>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className={`${inputClass} mt-1`} required />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Location</span>
            <input name="location" value={form.location} onChange={handleChange} className={`${inputClass} mt-1`} />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Package (LPA)</span>
            <input type="number" step="0.1" min="0" name="package" value={form.package} onChange={handleChange} className={`${inputClass} mt-1`} required />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Deadline</span>
            <input type="datetime-local" name="deadline" value={form.deadline} onChange={handleChange} className={`${inputClass} mt-1`} required />
          </label>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Eligibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <label className="block">
              <span className="text-sm font-medium">Min CGPA (0-10)</span>
              <input type="number" step="0.01" min="0" max="10" name="minCgpa" value={form.minCgpa} onChange={handleChange} className={`${inputClass} mt-1`} required />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Graduation years</span>
              <input name="graduationYears" value={form.graduationYears} onChange={handleChange} placeholder="2027, 2028" className={`${inputClass} mt-1`} required />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Max active backlogs</span>
              <input type="number" min="0" name="maxActiveBacklogs" value={form.maxActiveBacklogs} onChange={handleChange} className={`${inputClass} mt-1`} />
            </label>
          </div>

          <div className="mt-6">
            <span className="text-sm font-medium">Allowed branches</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {BRANCHES.map((branch) => {
                const selected = form.allowedBranches.includes(branch);
                return (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => toggleBranch(branch)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition ${
                      selected
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {branch}
                  </button>
                );
              })}
            </div>
            {form.allowedBranches.length === 0 && (
              <p className="text-xs text-rose-600 mt-2">Select at least one branch</p>
            )}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || form.allowedBranches.length === 0}
            className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50 transition"
          >
            {saving ? 'Posting...' : 'Post job'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateJob;