import { Routes, Route, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import PreparePage from './pages/PreparePage';

const langs = ['English', 'Chinese', 'Arabic', 'Hindi', 'Telugu', 'Spanish', 'Japanese', 'French'];

// -------------------------------------------------------------
// Demo Page (Automated Simulation)
// -------------------------------------------------------------
function DemoPage() {
  const [lang, setLang] = useState('English');
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);

  const runDemo = async (targetLang) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/process/text', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: 'Internal Demo',
          meetingTitle: 'Project Planning Meeting',
          notes: 'We discussed project deadlines, assigned tasks to team members, and reviewed progress. Some delays were identified due to resource constraints.',
          targetLanguage: targetLang
        })
      });
      if (!res.ok) throw new Error('API down');
      const data = await res.json();
      setResult(data);
    } catch (e) {
      // Offline Mock Fallback
      setTimeout(() => {
        setResult({
          sourceEngine: 'Offline Simulator',
          summary: `This was a project planning meeting focusing on deadlines, tasks, and progress updates.\n\n> ⚠️ Translation/AI connection failed. Defaulting to English simulated offline execution.`,
          keyPoints: ["Project deadlines were discussed.", "Tasks explicitly assigned to team members.", "Delays were observed owing to severe resource constraints."],
          actionItems: ["Re-evaluate the project timeline to account for resource constraints.", "Follow up directly with team members regarding assigned task load."],
          performance: "The participants demonstrated clear communication regarding task delegation, but could drastically improve initial baseline estimates and forward-looking time management."
        });
        setLoading(false);
      }, 1500);
      return;
    }
    setLoading(false);
  };

  useEffect(() => {
    runDemo(lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLangChange = (e) => {
    setLang(e.target.value);
    runDemo(e.target.value);
  };

  return (
    <section className="py-32 px-6 relative z-10 min-h-screen flex flex-col items-center bg-[#030712] animate-reveal">

      {/* Header Area */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 backdrop-blur-xl shrink-0">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-2">
            Interactive <span className="text-blue-400">Demo Flow</span>
          </h1>
          <p className="text-gray-400 font-medium text-sm">Simulating an ingestion pipeline extracting: Project Planning Meeting.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Output Lang:</span>
          <select value={lang} onChange={handleLangChange} className="bg-black/60 border border-blue-500/30 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none drop-shadow-md">
            {langs.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="glass-panel p-16 rounded-3xl flex flex-col items-center mt-10">
          <svg className="animate-spin w-10 h-10 text-blue-500 mb-6" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-20" /><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
          <h3 className="text-xl font-bold tracking-tight text-white mb-2">Simulating Neural Extractor...</h3>
          <p className="text-sm text-gray-400">Projecting into dialect constraint: {lang}</p>
        </div>
      ) : (
        <div className="w-full max-w-4xl animate-reveal">
          <div className="glass-panel rounded-3xl p-10 border-t-2 border-t-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10 w-full">
              <div className="flex flex-col md:flex-row justify-between items-start mb-8 pb-8 border-b border-white/10 gap-6">
                <div>
                  <h3 className="text-3xl font-black text-white mb-2 tracking-tighter">Internal Demo</h3>
                  <p className="text-blue-300 font-medium text-sm border border-blue-500/30 bg-blue-900/20 px-3 py-1 rounded-full w-max">Project Planning Meeting</p>
                </div>
                <div className="text-left md:text-right flex flex-col items-start md:items-end">
                  <span className="inline-flex bg-emerald-500/20 text-emerald-400 text-xs font-bold px-4 py-2 rounded-full border border-emerald-500/30 uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    Simulation Complete
                  </span>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider mt-3">Target Context: {lang}</p>
                </div>
              </div>

              <div className="flex flex-col gap-6 mt-6">
                <div className="glass-panel p-6 rounded-xl">
                  <h4 className="text-lg text-purple-400 font-bold mb-2">Summary</h4>
                  <p className="text-gray-300 whitespace-pre-wrap">{result.summary}</p>
                </div>
                <div className="glass-panel p-6 rounded-xl border-l-4 border-l-blue-500">
                  <h4 className="text-lg text-blue-400 font-bold mb-2">Key Points</h4>
                  <ul className="list-disc pl-5 text-gray-300">
                    {result.keyPoints?.map((kp, i) => <li key={i} className="mb-1">{kp}</li>)}
                  </ul>
                </div>
                <div className="glass-panel p-6 rounded-xl border-l-4 border-l-emerald-500">
                  <h4 className="text-lg text-emerald-400 font-bold mb-2">Action Items</h4>
                  <ul className="list-disc pl-5 text-gray-300">
                    {result.actionItems?.map((ai, i) => <li key={i} className="mb-1">{ai}</li>)}
                  </ul>
                </div>
                <div className="glass-panel p-6 rounded-xl border-l-4 border-l-indigo-500">
                  <h4 className="text-lg text-indigo-400 font-bold mb-2">Performance Review</h4>
                  <p className="text-gray-300">{result.performance}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// -------------------------------------------------------------
// Main Application Routing Shell
// -------------------------------------------------------------
export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030712] font-sans text-gray-100 selection:bg-purple-500/30 overflow-x-hidden">
      {/* Universal Background layers */}
      <div className="noise-bg" />
      <div className="vignette" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-[#030712] to-[#030712] pointer-events-none -z-10" />

      {/* Global Navbar */}
      <Navbar />

      {/* Application Router */}
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Features />
          </>
        } />
        <Route path="/prepare" element={<PreparePage />} />
        <Route path="/demo" element={<DemoPage />} />
      </Routes>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
