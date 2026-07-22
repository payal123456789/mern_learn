import { useEffect, useState } from 'react';
import { FiSave } from 'react-icons/fi';
import { getSettings, saveSettings } from '../services/api';

function SettingsPage() {
  const [settings, setSettings] = useState({
    instagramUrl: '',
    facebookUrl: '',
    twitterUrl: '',
    linkedinUrl: '',
    websiteUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const response = await getSettings();
        setSettings({
          instagramUrl: response.data.instagramUrl || '',
          facebookUrl: response.data.facebookUrl || '',
          twitterUrl: response.data.twitterUrl || '',
          linkedinUrl: response.data.linkedinUrl || '',
          websiteUrl: response.data.websiteUrl || ''
        });
      } catch (loadError) {
        setError(loadError.response?.data?.message || 'Unable to load settings.');
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await saveSettings(settings);
      setSettings((prev) => ({ ...prev, ...response.data.settings }));
      setSuccess('Settings saved successfully.');
    } catch (saveError) {
      setError(saveError.response?.data?.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">Settings</h1>
          <p className="text-sm text-slate-500">Add links for Instagram, Facebook, Twitter, LinkedIn, and your website.</p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">Loading settings...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
            {success && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Instagram URL</label>
                <input
                  name="instagramUrl"
                  type="url"
                  value={settings.instagramUrl}
                  onChange={handleChange}
                  placeholder="https://instagram.com/yourpage"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none transition focus:border-blue-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Facebook URL</label>
                <input
                  name="facebookUrl"
                  type="url"
                  value={settings.facebookUrl}
                  onChange={handleChange}
                  placeholder="https://facebook.com/yourpage"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Twitter URL</label>
                <input
                  name="twitterUrl"
                  type="url"
                  value={settings.twitterUrl}
                  onChange={handleChange}
                  placeholder="https://twitter.com/yourpage"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none transition focus:border-blue-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">LinkedIn URL</label>
                <input
                  name="linkedinUrl"
                  type="url"
                  value={settings.linkedinUrl}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/yourpage"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Website URL</label>
              <input
                name="websiteUrl"
                type="url"
                value={settings.websiteUrl}
                onChange={handleChange}
                placeholder="https://yourwebsite.com"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none transition focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FiSave size={16} />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default SettingsPage;
