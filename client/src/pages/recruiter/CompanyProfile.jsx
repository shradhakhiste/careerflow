import { useEffect, useState } from 'react';
import { getRecruiterProfile, updateRecruiterProfile , createRecruiterProfile,} from '../../services/recruiterService.js';

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const CompanyProfile = () => {
  const [form, setForm] = useState({
    companyName: '',
    website: '',
    industry: '',
    contactPerson: '',
    phone: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
    const [exists, setExists] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await getRecruiterProfile();
                setExists(true);
        setForm({
          companyName: profile.companyName ?? '',
          website: profile.website ?? '',
          industry: profile.industry ?? '',
          contactPerson: profile.contactPerson ?? '',
          phone: profile.phone ?? '',
        });
      } catch (err) {
                setExists(false);
        setMessage({ type: 'error', text: err.response?.data?.message || 'Could not load profile' });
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

    try {
            if (exists) {
        await updateRecruiterProfile(form);
      } else {
        await createRecruiterProfile(form);
        setExists(true);
      }
      setMessage({ type: 'success', text: 'Company profile updated successfully' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not save profile' });
       setExists(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Loading company profile...</p>;
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Company Profile</h2>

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
        <label className="block">
          <span className="text-sm font-medium">Company name</span>
          <input name="companyName" value={form.companyName} onChange={handleChange} className={`${inputClass} mt-1`} required />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Website</span>
          <input type="url" name="website" value={form.website} onChange={handleChange} placeholder="https://..." className={`${inputClass} mt-1`} />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="block">
            <span className="text-sm font-medium">Industry</span>
            <input name="industry" value={form.industry} onChange={handleChange} className={`${inputClass} mt-1`} />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Contact person</span>
            <input name="contactPerson" value={form.contactPerson} onChange={handleChange} className={`${inputClass} mt-1`} />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium">Phone</span>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={`${inputClass} mt-1`} />
        </label>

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

export default CompanyProfile;