import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { PROJECTS } from './data/projects';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [markdown, setMarkdown] = useState('');
  const [isLoadingDoc, setIsLoadingDoc] = useState(false);

  const activeProject = PROJECTS.find((p) => p.id === activeProjectId);

  // Fetch the local markdown document dynamically whenever the active project changes
  useEffect(() => {
    if (activeProject?.docPath) {
      setIsLoadingDoc(true);
      fetch(activeProject.docPath)
        .then((res) => {
          if (!res.ok) throw new Error('Failed to load documentation');
          return res.text();
        })
        .then((text) => {
          setMarkdown(text);
          setIsLoadingDoc(false);
        })
        .catch(() => {
          setMarkdown('### Documentation not found\nUnable to retrieve markdown file for this project.');
          setIsLoadingDoc(false);
        });
    }
  }, [activeProjectId, activeProject]);

  return (
    <div className="flex h-screen w-screen bg-slate-900 text-slate-100 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 hidden md:flex">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <span className="text-xl font-bold tracking-tight text-white">Portfolio Hub</span>
            <span className="bg-blue-900/40 text-blue-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-800">
              v1.0
            </span>
          </div>
          <nav className="space-y-2">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                onClick={() => setActiveProjectId(project.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-150 border ${
                  activeProjectId === project.id
                    ? 'bg-blue-600 border-blue-500 text-white font-medium shadow-lg shadow-blue-500/10'
                    : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                }`}
              >
                <div className="text-sm font-semibold truncate">{project.title}</div>
                <div className="text-xs opacity-75 mt-0.5">{project.type}</div>
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6 border-t border-slate-800 text-[11px] text-slate-500 tracking-wider">
          BUILDER ALPHA PIPELINE
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Dynamic Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/60 backdrop-blur px-6 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-white truncate">{activeProject.title}</h2>
            <p className="text-xs text-slate-400 truncate hidden sm:block">{activeProject.description}</p>
          </div>
          
          {/* Mobile dropdown selection */}
          <div className="md:hidden">
            <select
              value={activeProjectId}
              onChange={(e) => setActiveProjectId(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-100 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2"
            >
              {PROJECTS.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.title}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Split-Screen Interactive Workspace */}
        <div className="flex-1 p-4 md:p-6 bg-slate-900 overflow-hidden flex flex-col lg:flex-row gap-6">
          {/* Left Panel: Project IFrame Viewport */}
          <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden relative shadow-2xl h-1/2 lg:h-full">
            <iframe
              src={activeProject.url}
              title={activeProject.title}
              className="w-full h-full border-0 absolute inset-0 bg-slate-950"
              allowFullScreen
            />
          </div>

          {/* Right Panel: Documentation Viewer */}
          <div className="w-full lg:w-96 bg-slate-950 rounded-xl border border-slate-800 p-6 overflow-y-auto h-1/2 lg:h-full flex flex-col">
            <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Project Specs</span>
              {isLoadingDoc && (
                <span className="text-xs text-blue-400 animate-pulse">Syncing...</span>
              )}
            </div>
            
            <article className="prose prose-invert prose-slate max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}