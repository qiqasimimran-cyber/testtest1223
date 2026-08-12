import { useEffect, useState } from 'react';
import { supabase, type Project } from '@/lib/supabase';
import { Instagram, MessageCircle, ArrowUpRight, Star, Code2, Sparkles, Menu, X } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/qasimweb/';
const WHATSAPP_URL = 'https://wa.me/923009627470';
const WHATSAPP_DISPLAY = '0300 962 7470';

export default function PublicSite() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data) setProjects(data);
        setLoading(false);
      });
  }, []);

  const featured = projects.filter((p) => p.featured);
  const regular = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-bold text-lg">
            <img src="/dp copy.webp" alt="qBdevelopers logo" className="w-8 h-8 rounded-lg object-cover" />
            qB<span className="text-cyan-400">developers</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#work" className="hover:text-cyan-400 transition">Work</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:opacity-90 transition"
            >
              Get a Quote
            </a>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 px-6 py-4 flex flex-col gap-4 text-gray-300">
            <a href="#work" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400">Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400">About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400">Contact</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-center">Get a Quote</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.15),_transparent_50%)]" />
        <div className="absolute top-40 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Web Development Services
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            We build websites that
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              grow your business
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            From landing pages to full web applications — fast, modern, and built to convert visitors into customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Start on WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition inline-flex items-center justify-center gap-2"
            >
              <Instagram className="w-5 h-5" />
              Visit Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-12 border-y border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: `${projects.length || '—'}`, label: 'Projects Built' },
            { value: '100%', label: 'Custom Coded' },
            { value: 'Fast', label: 'Delivery' },
            { value: '24/7', label: 'Support' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      {featured.length > 0 && (
        <section id="work" className="px-6 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-cyan-400 fill-cyan-400" />
              <span className="text-cyan-400 text-sm font-medium uppercase tracking-wider">Featured</span>
            </div>
            <h2 className="text-4xl font-bold mb-12">Selected Work</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featured.map((p) => (
                <ProjectCard key={p.id} project={p} large />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          {featured.length > 0 && <h2 className="text-3xl font-bold mb-8">All Projects</h2>}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : regular.length === 0 && featured.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <Code2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Projects will appear here soon.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {regular.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">How it works</h2>
          <p className="text-gray-400 text-lg mb-12">
            Getting your website built is simple. Reach out, tell us what you need, and we'll handle the rest.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Reach Out', desc: 'Message us on WhatsApp or Instagram with your idea.' },
              { step: '02', title: 'We Build', desc: 'We design and develop your site to your specifications.' },
              { step: '03', title: 'Go Live', desc: 'Your website launches and starts working for you.' },
            ].map((s) => (
              <div key={s.step} className="text-left p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-2xl font-bold text-cyan-400 mb-3">{s.step}</div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.1),_transparent_70%)]" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's build your website</h2>
              <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
                Ready to get started? Contact us directly and we'll get back to you fast.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  {WHATSAPP_DISPLAY}
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#feda75] via-[#d62976] to-[#962fbf] text-white font-semibold hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
                >
                  <Instagram className="w-5 h-5" />
                  @qasimweb
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold">
            <img src="/dp copy.webp" alt="qBdevelopers logo" className="w-7 h-7 rounded-lg object-cover" />
            qB<span className="text-cyan-400">developers</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition flex items-center gap-1.5">
              <Instagram className="w-4 h-4" /> Instagram
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a href="/#/admin" className="hover:text-cyan-400 transition">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className={`group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all ${large ? 'md:flex' : ''}`}>
      {project.image_url ? (
        <div className={`relative overflow-hidden ${large ? 'md:w-1/2' : ''}`}>
          <img
            src={project.image_url}
            alt={project.title}
            className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${large ? 'h-64 md:h-full' : 'h-48'}`}
          />
          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cyan-500 text-white text-xs font-medium flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" /> Featured
            </span>
          )}
        </div>
      ) : (
        <div className={`relative bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center ${large ? 'md:w-1/2 h-64 md:h-full' : 'h-48'}`}>
          <Code2 className="w-12 h-12 text-cyan-400/50" />
          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cyan-500 text-white text-xs font-medium flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" /> Featured
            </span>
          )}
        </div>
      )}
      <div className={`p-6 ${large ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
        {project.category && (
          <span className="text-xs text-cyan-400 font-medium uppercase tracking-wider">{project.category}</span>
        )}
        <h3 className={`font-bold mt-1 mb-2 ${large ? 'text-2xl' : 'text-xl'}`}>{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                {tag}
              </span>
            ))}
          </div>
        )}
        {project.demo_url && (
          <a
            href={project.demo_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-cyan-400 text-sm font-medium hover:gap-2 transition-all"
          >
            View Demo <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
}
