import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const DashboardLayout = ({ links }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-60 bg-slate-900 text-white p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">CareerFlow</h2>

        <nav className="flex-1 space-y-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block px-3 py-2 rounded hover:bg-slate-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-6 px-3 py-2 rounded bg-red-600 hover:bg-red-700"
        >
          Logout
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow px-8 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold capitalize">{user?.role} Dashboard</h1>
          <span className="text-sm text-gray-600">{user?.name}</span>
        </header>

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;