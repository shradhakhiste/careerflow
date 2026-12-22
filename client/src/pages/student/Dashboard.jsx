import { useEffect, useState } from 'react';
import { getMyApplications, getMyInterviews } from '../../services/studentService.js';

const StatCard = ({ label, value }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [apps, ints] = await Promise.all([getMyApplications(), getMyInterviews()]);
        setApplications(apps);
        setInterviews(ints);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  const shortlisted = applications.filter((a) => a.status === 'shortlisted').length;
  const selected = applications.filter((a) => a.status === 'selected').length;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Total applications" value={applications.length} />
        <StatCard label="Shortlisted" value={shortlisted} />
        <StatCard label="Interviews" value={interviews.length} />
        <StatCard label="Selected" value={selected} />
      </div>
    </div>
  );
};

export default StudentDashboard;