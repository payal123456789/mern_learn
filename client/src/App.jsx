import { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { FiHome, FiUsers, FiSettings, FiBell, FiPlus, FiMenu, FiBox, FiLayers, FiLogOut } from 'react-icons/fi';
import ProductsPage from './pages/ProductsPage';
import CategoriesPage from './pages/CategoriesPage';
import CustomersPage from './pages/CustomersPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import { loginUser, logoutUser, registerUser, getCustomers, getProducts, getCategories } from './services/api';

const SidebarLink = ({ to, icon: Icon, label, currentPath }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
      currentPath === to
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Icon size={18} />
    {label}
  </Link>
);

function DashboardPage() {
  const [stats, setStats] = useState({ totalCustomers: 0, totalProducts: 0, totalCategories: 0, activeCustomers: 0 });
  const [recentCustomers, setRecentCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const [customersRes, productsRes, categoriesRes] = await Promise.all([
          getCustomers(),
          getProducts(),
          getCategories()
        ]);

        const customers = customersRes.data;
        const products = productsRes.data;
        const categories = categoriesRes.data;

        const activeCustomers = customers.filter((customer) => customer.status === 'Active').length;
        const recentCustomers = customers.slice(0, 5);

        setStats({
          totalCustomers: customers.length,
          totalProducts: products.length,
          totalCategories: categories.length,
          activeCustomers
        });
        setRecentCustomers(recentCustomers);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const statCards = [
    { title: 'Total Customers', value: stats.totalCustomers, subtitle: 'Customers in system' },
    { title: 'Active Customers', value: stats.activeCustomers, subtitle: 'Currently active' },
    { title: 'Total Products', value: stats.totalProducts, subtitle: 'Products available' },
    { title: 'Total Categories', value: stats.totalCategories, subtitle: 'Product categories' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500">Your live system metrics and recent customer activity.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
          <FiPlus size={16} />
          Add Customer
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{card.title}</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold text-slate-800">{loading ? '—' : card.value}</h2>
              <span className="text-sm text-slate-400">{card.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Recent Customers</h3>
            <p className="text-sm text-slate-500">Recently added or updated customer records.</p>
          </div>
          <button className="text-sm font-medium text-blue-600">View all</button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead>
              <tr className="text-left text-sm text-slate-500">
                <th className="px-3 py-3 font-medium">Name</th>
                <th className="px-3 py-3 font-medium">Email</th>
                <th className="px-3 py-3 font-medium">Company</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-3 py-10 text-center text-slate-500">Loading recent customers...</td>
                </tr>
              ) : recentCustomers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-3 py-10 text-center text-slate-500">No recent customers found</td>
                </tr>
              ) : (
                recentCustomers.map((customer) => (
                  <tr key={customer._id}>
                    <td className="px-3 py-3">{customer.name}</td>
                    <td className="px-3 py-3">{customer.email}</td>
                    <td className="px-3 py-3">{customer.company || '—'}</td>
                    <td className="px-3 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${customer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : customer.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AuthPage({ authMode, setAuthMode, formData, setFormData, onSubmit, error, loading }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-semibold text-white">
            CM
          </div>
          <h2 className="text-2xl font-semibold text-slate-800">Customer Hub</h2>
          <p className="mt-2 text-sm text-slate-500">Sign in or create an account to continue.</p>
        </div>

        <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
              authMode === 'login' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('register')}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
              authMode === 'register' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            Register
          </button>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          {authMode === 'register' && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none ring-0 transition focus:border-blue-500"
                placeholder="Enter your name"
                required
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none ring-0 transition focus:border-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none ring-0 transition focus:border-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Please wait...' : authMode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('customer-hub-user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [authMode, setAuthMode] = useState('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('customer-hub-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('customer-hub-user');
    }
  }, [currentUser]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');

    try {
      const payload = authMode === 'register'
        ? { name: formData.name, email: formData.email, password: formData.password, role: 'user' }
        : { email: formData.email, password: formData.password };

      const response = authMode === 'register'
        ? await registerUser(payload)
        : await loginUser(payload);

      setCurrentUser(response.data.user);
      setFormData({ name: '', email: '', password: '' });
    } catch (error) {
      setAuthError(error.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (currentUser?.email) {
        await logoutUser(currentUser.email);
      }
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setCurrentUser(null);
    }
  };

  if (!currentUser) {
    return (
      <AuthPage
        authMode={authMode}
        setAuthMode={setAuthMode}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleAuthSubmit}
        error={authError}
        loading={loading}
      />
    );
  }

  const displayName = currentUser?.name || 'User';
  const initials = displayName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-white px-4 py-4 lg:w-72 lg:border-b-0 lg:border-r lg:px-6 lg:py-6">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white">
              CM
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Customer Hub</h2>
              <p className="text-sm text-slate-500">Management System</p>
            </div>
          </div>

          <nav className="space-y-2">
            <SidebarLink to="/" icon={FiHome} label="Dashboard" currentPath={currentPath} />
            <SidebarLink to="/customers" icon={FiUsers} label="Customers" currentPath={currentPath} />
            <SidebarLink to="/products" icon={FiBox} label="Products" currentPath={currentPath} />
            <SidebarLink to="/categories" icon={FiLayers} label="Categories" currentPath={currentPath} />
            <SidebarLink to="/profile" icon={FiSettings} label="Profile" currentPath={currentPath} />
            <SidebarLink to="/settings" icon={FiSettings} label="Settings" currentPath={currentPath} />
          </nav>
        </aside>

        <main className="flex-1">
          <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden">
                  <FiMenu size={18} />
                </button>
                <div>
                  <p className="text-sm text-slate-500">Good morning</p>
                  <h3 className="font-semibold text-slate-800">Welcome back</h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-blue-200 hover:text-blue-600">
                  <FiBell size={18} />
                </button>
                <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-3 py-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{displayName}</p>
                    <p className="text-xs capitalize text-slate-500">{currentUser.role || 'user'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-red-200 hover:text-red-600"
                  title="Logout"
                >
                  <FiLogOut size={18} />
                </button>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/customers" element={<CustomersPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/profile" element={<ProfilePage currentUser={currentUser} onUpdateUser={setCurrentUser} />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
