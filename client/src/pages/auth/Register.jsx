import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/authService.js';
import { useAuth } from '../../context/AuthContext.jsx';

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition';

const Register = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [pendingApproval, setPendingApproval] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const user = await registerUser(form);
      setUser(user);

      if (user.role === 'recruiter' && !user.isApproved) {
        // Recruiter must wait for admin approval before login works
        setPendingApproval(true);
        return;
      }

      // Student: logged in by the cookie the backend just set
      navigate(`/${user.role}`, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create account');
    } finally {
      setSubmitting(false);
    }
  };

  const Brand = () => (
    <div className="text-center mb-8">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
        C
      </div>
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">CareerFlow</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">Placement Portal</p>
    </div>
  );

  if (pendingApproval) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
        <div className="w-full max-w-md">
          <Brand />
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl text-center space-y-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Registration received</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Your recruiter account is waiting for admin approval. You can login after approval.
            </p>
            <Link to="/login" className="inline-block text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              Go to login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
      <div className="w-full max-w-md">
        <Brand />

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-xl space-y-5"
        >
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Create account</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Join CareerFlow today</p>
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">I am a</p>
            <div className="grid grid-cols-2 gap-3">
              {['student', 'recruiter'].map((r) => (
                <label
                  key={r}
                  className={`text-center rounded-lg border px-3 py-2.5 cursor-pointer capitalize font-medium transition ${
                    form.role === r
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={r}
                    checked={form.role === r}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  {r}
                </label>
              ))}
            </div>
          </div>

          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={handleChange}
            minLength={6}
            className={inputClass}
            required
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow disabled:opacity-50 transition"
          >
            {submitting ? 'Creating account...' : 'Register'}
          </button>

          <p className="text-sm text-center text-slate-600 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;