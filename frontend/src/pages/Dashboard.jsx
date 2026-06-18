import { LogOut, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import DarkModeToggle from '../components/DarkModeToggle.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import ResourceList from '../components/ResourceList.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  createResource,
  deleteResource,
  getResources,
  updateResource
} from '../services/resourceService.js';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [resources, setResources] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, pages: 1, total: 0 });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const loadResources = async (page = pagination.page) => {
    setLoading(true);
    setError('');

    try {
      const data = await getResources({ page, limit: pagination.limit });
      setResources(data.items);
      setPagination(data.pagination);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load resources.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources(1);
  }, []);

  const stats = useMemo(() => ({
    visible: resources.length,
    total: pagination.total
  }), [pagination.total, resources.length]);

  const handleSave = async (payload) => {
    setSaving(true);
    setError('');

    try {
      if (editing?._id) {
        await updateResource(editing._id, payload);
        setEditing(null);
      } else {
        await createResource(payload);
      }

      await loadResources(editing?._id ? pagination.page : 1);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save resource.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError('');

    try {
      await deleteResource(id);
      const nextPage = resources.length === 1 && pagination.page > 1 ? pagination.page - 1 : pagination.page;
      await loadResources(nextPage);
      if (editing?._id === id) {
        setEditing(null);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete resource.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-wheat text-ink dark:bg-ink dark:text-slate-100">
      <header className="border-b border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">Signed in as {user?.name}</p>
          </div>
          <div className="flex gap-2">
            <DarkModeToggle enabled={darkMode} onToggle={() => setDarkMode((current) => !current)} />
            <button className="btn btn-secondary" type="button" onClick={() => loadResources(pagination.page)} disabled={loading}>
              <RefreshCw size={18} />
              Refresh
            </button>
            <button className="btn btn-danger" type="button" onClick={logout}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-4">
          <div className="panel p-5">
            <p className="text-sm font-semibold text-stone-600 dark:text-slate-400">Resources</p>
            <p className="mt-2 text-3xl font-bold">{stats.total}</p>
            <p className="mt-1 text-sm text-stone-500 dark:text-slate-500">{stats.visible} visible on this page</p>
          </div>
          <ResourceForm
            initialValue={editing}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
            loading={saving}
          />
        </aside>

        <section className="space-y-4">
          {error && <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-200">{error}</p>}
          <ResourceList
            resources={resources}
            loading={loading}
            onEdit={setEditing}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
          <div className="flex items-center justify-between gap-3">
            <button
              className="btn btn-secondary"
              type="button"
              disabled={loading || pagination.page <= 1}
              onClick={() => loadResources(pagination.page - 1)}
            >
              Previous
            </button>
            <span className="text-sm font-semibold text-stone-600 dark:text-slate-400">
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              className="btn btn-secondary"
              type="button"
              disabled={loading || pagination.page >= pagination.pages}
              onClick={() => loadResources(pagination.page + 1)}
            >
              Next
            </button>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Dashboard;
