import { useEffect, useState } from 'react';
import { supabase, type Project, type ProjectInput } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import {
  Plus, Pencil, Trash2, X, Star, ArrowUp, ArrowDown, LogOut, ExternalLink, Code2, Save,
} from 'lucide-react';

const EMPTY_PROJECT: ProjectInput = {
  title: '',
  description: '',
  image_url: '',
  demo_url: '',
  category: '',
  tags: [],
  featured: false,
  sort_order: 0,
};

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProjectInput>(EMPTY_PROJECT);
  const [tagsInput, setTagsInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = () => {
    supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data) setProjects(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY_PROJECT, sort_order: projects.length });
    setTagsInput('');
    setShowForm(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description,
      image_url: p.image_url ?? '',
      demo_url: p.demo_url ?? '',
      category: p.category ?? '',
      tags: p.tags ?? [],
      featured: p.featured,
      sort_order: p.sort_order,
    });
    setTagsInput((p.tags ?? []).join(', '));
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
    const payload = {
      ...form,
      image_url: form.image_url || null,
      demo_url: form.demo_url || null,
      category: form.category || null,
      tags,
    };

    let result;
    if (editing) {
      result = await supabase.from('projects').update(payload).eq('id', editing.id).select();
    } else {
      result = await supabase.from('projects').insert(payload).select();
    }

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    setShowForm(false);
    setSaving(false);
    fetchProjects();
  };

  const handleDelete = async (p: Project) => {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    await supabase.from('projects').delete().eq('id', p.id);
    fetchProjects();
  };

  const moveProject = async (p: Project, dir: -1 | 1) => {
    const idx = projects.findIndex((x) => x.id === p.id);
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= projects.length) return;

    const swap = projects[swapIdx];
    await Promise.all([
      supabase.from('projects').update({ sort_order: swap.sort_order }).eq('id', p.id),
      supabase.from('projects').update({ sort_order: p.sort_order }).eq('id', swap.id),
    ]);
    fetchProjects();
  };

  const toggleFeatured = async (p: Project) => {
    await supabase.from('projects').update({ featured: !p.featured }).eq('id', p.id);
    fetchProjects();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <img src="/dp copy.webp" alt="qBdevelopers logo" className="w-8 h-8 rounded-lg object-cover" />
            <span>qB<span className="text-cyan-400">developers</span></span>
            <span className="text-gray-500 text-sm font-normal ml-2">/ Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-sm text-gray-400 hover:text-cyan-400 transition flex items-center gap-1.5">
              <ExternalLink className="w-4 h-4" /> View Site
            </a>
            <button onClick={signOut} className="text-sm text-gray-400 hover:text-red-400 transition flex items-center gap-1.5">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-gray-400 text-sm mt-1">{projects.length} total projects</p>
          </div>
          <button
            onClick={openNew}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:opacity-90 transition flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Add Project
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading...</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <Code2 className="w-12 h-12 mx-auto mb-4 text-gray-600" />
            <p className="text-gray-400 mb-4">No projects yet. Add your first one.</p>
            <button onClick={openNew} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium inline-flex items-center gap-2">
              <Plus className="w-5 h-5" /> Add Project
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((p, i) => (
              <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => moveProject(p, -1)}
                    disabled={i === 0}
                    className="text-gray-500 hover:text-cyan-400 disabled:opacity-20 transition"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveProject(p, 1)}
                    disabled={i === projects.length - 1}
                    className="text-gray-500 hover:text-cyan-400 disabled:opacity-20 transition"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
                <div className="w-20 h-16 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Code2 className="w-6 h-6 text-gray-600" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold truncate">{p.title}</h3>
                    {p.featured && (
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center gap-1">
                        <Star className="w-3 h-3 fill-cyan-400" /> Featured
                      </span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm truncate">{p.category || 'Uncategorized'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFeatured(p)}
                    title={p.featured ? 'Unfeature' : 'Feature'}
                    className={`p-2 rounded-lg transition ${p.featured ? 'text-cyan-400 bg-cyan-500/10' : 'text-gray-500 hover:text-cyan-400 hover:bg-white/5'}`}
                  >
                    <Star className={`w-4 h-4 ${p.featured ? 'fill-cyan-400' : ''}`} />
                  </button>
                  <button
                    onClick={() => openEdit(p)}
                    className="p-2 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-white/5 transition"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#12121a] border border-white/10 rounded-2xl w-full max-w-2xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-[#12121a]">
              <h2 className="text-xl font-bold">{editing ? 'Edit Project' : 'New Project'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                  placeholder="My Awesome Project"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition resize-none"
                  placeholder="A brief description of the project..."
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Image URL</label>
                <input
                  type="url"
                  value={form.image_url ?? ''}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                  placeholder="https://example.com/image.png"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Demo URL</label>
                <input
                  type="url"
                  value={form.demo_url ?? ''}
                  onChange={(e) => setForm({ ...form, demo_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                  placeholder="https://demo.example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Category</label>
                <input
                  value={form.category ?? ''}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                  placeholder="E-commerce, Landing Page, Web App..."
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Tags (comma separated)</label>
                <input
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                  placeholder="React, Tailwind, Supabase"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, featured: !form.featured })}
                  className={`px-4 py-2.5 rounded-xl border transition flex items-center gap-2 ${
                    form.featured
                      ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}
                >
                  <Star className={`w-4 h-4 ${form.featured ? 'fill-cyan-400' : ''}`} />
                  {form.featured ? 'Featured' : 'Mark as Featured'}
                </button>
              </div>
              {error && (
                <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                  {error}
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : editing ? 'Update Project' : 'Create Project'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-medium hover:bg-white/10 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
