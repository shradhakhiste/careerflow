import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/authService.js';
import { useAuth } from '../../context/AuthContext.jsx';

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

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

  if (pendingApproval) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm text-center space-y-4">
          <h1 className="text-2xl font-bold">Registration received</h1>
          <p className="text-sm text-slate-600">
            Your recruiter account is waiting for admin approval. You can login after approval.
          </p>
          <Link to="/login" className="inline-block text-indigo-600 hover:underline">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Create account</h1>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div>
          <p className="text-sm font-medium mb-2">I am a</p>
          <div className="grid grid-cols-2 gap-2">
            {['student', 'recruiter'].map((r) => (
              <label
                key={r}
                className={`text-center rounded-lg border px-3 py-2 cursor-pointer capitalize ${
                  form.role === r ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-300'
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
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Creating account...' : 'Register'}
        </button>

        <p className="text-sm text-center text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;