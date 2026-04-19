import { useState, useEffect, useRef } from 'react';

const inputBase =
    'w-full rounded-xl border border-white/10 bg-black/40 px-5 py-4 text-sm text-gray-200 placeholder-gray-500 shadow-inner backdrop-blur-md transition-all duration-300 focus:border-purple-500 focus:bg-black/60 focus:outline-none focus:ring-4 focus:ring-purple-500/20 hover:border-white/20';

const langs = ['English', 'Chinese', 'Arabic', 'Hindi', 'Telugu', 'Spanish', 'Japanese', 'French'];

export default function PreparePage() {
    const [lang, setLang] = useState('English');
    const [connections, setConnections] = useState({ zoom: false, teams: false, meet: false });
    const [meetings, setMeetings] = useState([]);
    const [showModal, setShowModal] = useState(false);

    // Offline State
    const [contactName, setContactName] = useState('');
    const [meetingTitle, setMeetingTitle] = useState('');
    const [textModeContent, setTextModeContent] = useState('');
    const [offlineStatus, setOfflineStatus] = useState(null); // 'uploading', 'extracting', null
    const [extractedString, setExtractedString] = useState('');

    // Result state
    const [loadingBrief, setLoadingBrief] = useState(false);
    const [result, setResult] = useState(null);
    const resultRef = useRef(null);

    const [connectingStatus, setConnectingStatus] = useState(null);

    const MOCK_MEETINGS_DATA = [
        { id: 1, title: 'Q2 Engineering Sync', platform: 'zoom', date: 'Today, 10:00 AM', contact: 'Engineering Team' },
        { id: 2, title: 'Client Feedback Review', platform: 'zoom', date: 'Yesterday, 3:00 PM', contact: 'Sarah Chen' },
        { id: 3, title: 'Design Huddle', platform: 'meet', date: 'Today, 1:00 PM', contact: 'Product Design' },
        { id: 4, title: 'Leadership Offsite Prep', platform: 'teams', date: 'Mon, 9:00 AM', contact: 'Exec Board' },
    ];

    // Option 3: Local React Mock (Fixes "Cannot GET" on Vercel deployments without backend)
    const handleConnect = (platform) => {
        setConnectingStatus(platform);
        setTimeout(() => {
            setConnections(prev => ({ ...prev, [platform]: true }));
            setConnectingStatus(null);
            setShowModal(false);
            alert(`Connected to ${platform.charAt(0).toUpperCase() + platform.slice(1)} successfully!`);
        }, 1200);
    };

    useEffect(() => {
        const available = MOCK_MEETINGS_DATA.filter(m => connections[m.platform]);
        setMeetings(available);
    }, [connections]);

    // Brief Generation
    const generateBrief = async (meetingTitle, notes = '', contactName = '') => {
        setLoadingBrief(true);
        setResult(null);
        try {
            const res = await fetch('/api/process/text', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contactName, meetingTitle, notes, targetLanguage: lang })
            });
            const data = await res.json();
            setResult({ contactName: contactName || 'Offline Brief', meetingTitle, engine: data.sourceEngine, payload: data });
        } catch (e) {
            setResult({
                contactName: 'Simulation Fallback',
                meetingTitle,
                engine: 'Client Mock',
                payload: {
                    summary: '> ⚠️ Neural connection completely offline. Defaulting to English simulated offline execution.',
                    keyPoints: ['Connection failed'],
                    actionItems: ['Check backend logic'],
                    performance: 'Cannot execute performance evaluation.'
                }
            });
        } finally {
            setLoadingBrief(false);
            setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
        }
    };

    // File Upload Handlers (Image/Audio)
    const handleFileUpload = async (event, type) => {
        const file = event.target.files[0];
        if (!file) return;

        setOfflineStatus('uploading');
        const formData = new FormData();
        formData.append(type, file);

        try {
            const res = await fetch(`/api/upload/${type}`, {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            setOfflineStatus('Extracted successfully!');

            const txt = data.extractedText;
            setExtractedString(txt);

            // Auto-generate brief using the extracted text
            generateBrief(meetingTitle || `Offline ${type} Process`, txt, contactName || '');

        } catch (e) {
            setOfflineStatus('Extraction failed.');
        }
    };

    return (
        <section className="pt-32 pb-24 px-6 relative z-10 min-h-screen bg-[#030712] animate-reveal">
            <div className="max-w-7xl mx-auto">

                {/* Header Area */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 backdrop-blur-xl">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-3">
                            Cognitive <span className="gradient-text">Preparation Engine</span>
                        </h1>
                        <p className="text-gray-400 font-medium text-lg">Load active calendar states or upload raw cognitive assets for strategic fusion.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Output Lang:</span>
                        <select
                            value={lang}
                            onChange={e => setLang(e.target.value)}
                            className="bg-black/60 border border-purple-500/30 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none"
                        >
                            {langs.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

                    {/* ONLINE SESSIONS PANEL */}
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                                Online Sessions
                            </h2>
                            <button
                                onClick={() => setShowModal(true)}
                                className="text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-full transition-colors"
                            >
                                Connect Apps
                            </button>
                        </div>

                        {meetings.length === 0 ? (
                            <div className="glass-panel p-10 rounded-3xl text-center flex flex-col items-center justify-center border-dashed border-white/20 h-64">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                </div>
                                <p className="text-gray-400 font-medium tracking-wide">No active integrations detected.</p>
                                <p className="text-sm text-gray-500 mt-2">Connect Google Meet, Zoom, or Teams to pull live data.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {meetings.map(m => (
                                    <div key={m.id} className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:bg-white/[0.06] transition-colors">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1.5">
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${m.platform === 'zoom' ? 'bg-blue-500/20 text-blue-400' : m.platform === 'teams' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                                    {m.platform}
                                                </span>
                                                <span className="text-xs text-gray-500 font-semibold">{m.date}</span>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-200">{m.title}</h3>
                                            <p className="text-sm text-gray-400">{m.contact}</p>
                                        </div>
                                        <button
                                            onClick={() => generateBrief(m.title, '', m.contact)}
                                            className="btn-primary text-xs font-bold text-white px-5 py-2.5 rounded-xl whitespace-nowrap min-w-max w-full sm:w-auto text-center"
                                        >
                                            Generate Brief
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* OFFLINE SESSIONS PANEL */}
                    <div className="flex flex-col gap-6">
                        <div className="border-b border-white/10 pb-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
                                Offline Sessions
                            </h2>
                        </div>

                        {/* CORE METADATA FORM */}
                        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Subject Contact</label>
                                    <input type="text" placeholder="e.g. Sarah Chen" value={contactName} onChange={e => setContactName(e.target.value)} className={inputBase} />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Meeting Objective</label>
                                    <input type="text" placeholder="e.g. Q2 Technical Sync" value={meetingTitle} onChange={e => setMeetingTitle(e.target.value)} className={inputBase} />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Image OCR Card */}
                            <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-purple-500/50 hover:bg-white/[0.05] transition relative overflow-hidden">
                                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <svg width="24" height="24" fill="none" stroke="#a ৭৮bfa" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                                </div>
                                <h3 className="text-sm font-bold text-gray-200 mb-1">Image Upload</h3>
                                <p className="text-[11px] text-gray-500">Auto-Extract OCR Text</p>
                            </div>

                            {/* Audio STT Card */}
                            <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-500/50 hover:bg-white/[0.05] transition relative overflow-hidden">
                                <input type="file" accept="audio/*" onChange={(e) => handleFileUpload(e, 'audio')} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <svg width="24" height="24" fill="none" stroke="#60a5fa" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
                                </div>
                                <h3 className="text-sm font-bold text-gray-200 mb-1">Voice Notes</h3>
                                <p className="text-[11px] text-gray-500">Speech-to-Text Model</p>
                            </div>
                        </div>

                        {offlineStatus && (
                            <div className="text-xs text-center text-purple-400 font-bold bg-purple-900/20 py-2 rounded-lg border border-purple-500/20 animate-pulse">
                                System status: {offlineStatus}
                            </div>
                        )}

                        {/* Direct Text Input */}
                        <div className="glass-panel p-6 rounded-2xl mt-2 flex-1 flex flex-col">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Direct Text Input</label>
                            <textarea
                                className={`${inputBase} flex-1 resize-none min-h-[120px]`}
                                placeholder="Paste raw notes, minutes, or transcript context..."
                                value={textModeContent}
                                onChange={e => setTextModeContent(e.target.value)}
                            />
                            <button
                                onClick={() => generateBrief(meetingTitle || 'Direct Text Ingestion', textModeContent, contactName || '')}
                                className="btn-primary w-full text-sm font-bold text-white py-3.5 rounded-xl mt-4"
                            >
                                Ingest & Synthesize
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dynamic Global Loader */}
                {loadingBrief && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-reveal">
                        <div className="glass-panel p-10 rounded-3xl flex flex-col items-center">
                            <svg className="animate-spin w-10 h-10 text-purple-500 mb-6" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-20" /><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                            <h3 className="text-xl font-bold tracking-tight text-white mb-2">Executing LLM Pipeline...</h3>
                            <p className="text-sm text-gray-400">Target dialect: {lang}. Evaluating interaction history metrics.</p>
                        </div>
                    </div>
                )}

                {/* Main Result Component */}
                {result && !loadingBrief && (
                    <div ref={resultRef} className="mt-20 animate-reveal">
                        <div className="glass-panel rounded-3xl p-10 border-t-2 border-t-purple-500 shadow-[0_0_60px_rgba(124,58,237,0.15)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
                            <div className="relative z-10 w-full">
                                <div className="flex flex-col md:flex-row justify-between items-start mb-8 pb-8 border-b border-white/10 gap-6">
                                    <div>
                                        <h3 className="text-3xl font-black text-white mb-2 tracking-tighter">{result.contactName}</h3>
                                        <p className="text-purple-300 font-medium text-sm border border-purple-500/30 bg-purple-900/20 px-3 py-1 rounded-full w-max">{result.meetingTitle}</p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <span className="inline-flex bg-emerald-500/20 text-emerald-400 text-xs font-bold px-4 py-2 rounded-full border border-emerald-500/30 uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                                            Executed via {result.engine || 'System'}
                                        </span>
                                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider mt-3">Target Context: {lang}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-6 mt-6">
                                    <div className="glass-panel p-6 rounded-xl">
                                        <h4 className="text-lg text-purple-400 font-bold mb-2">Summary</h4>
                                        <p className="text-gray-300 whitespace-pre-wrap">{result.payload.summary}</p>
                                    </div>
                                    <div className="glass-panel p-6 rounded-xl border-l-4 border-l-blue-500">
                                        <h4 className="text-lg text-blue-400 font-bold mb-2">Key Points</h4>
                                        <ul className="list-disc pl-5 text-gray-300">
                                            {result.payload.keyPoints?.map((kp, i) => <li key={i} className="mb-1">{kp}</li>)}
                                        </ul>
                                    </div>
                                    <div className="glass-panel p-6 rounded-xl border-l-4 border-l-emerald-500">
                                        <h4 className="text-lg text-emerald-400 font-bold mb-2">Action Items</h4>
                                        <ul className="list-disc pl-5 text-gray-300">
                                            {result.payload.actionItems?.map((ai, i) => <li key={i} className="mb-1">{ai}</li>)}
                                        </ul>
                                    </div>
                                    <div className="glass-panel p-6 rounded-xl border-l-4 border-l-indigo-500">
                                        <h4 className="text-lg text-indigo-400 font-bold mb-2">Performance Review</h4>
                                        <p className="text-gray-300">{result.payload.performance}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* OAuth Modal */}
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-reveal px-6">
                        <div className="glass-panel border-white/10 rounded-3xl p-10 max-w-md w-full relative">
                            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-gray-500 hover:text-white">✕</button>
                            <h2 className="text-2xl font-bold text-white mb-2">Connect Application</h2>
                            <p className="text-sm text-gray-400 mb-8">Authorize MeetingPrep to access your active calendar and recording artifacts.</p>

                            <div className="space-y-4">
                                {[
                                    { id: 'zoom', name: 'Zoom', color: 'bg-blue-500/20 border-blue-500/30 text-blue-400' },
                                    { id: 'teams', name: 'Microsoft Teams', color: 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400' },
                                    { id: 'meet', name: 'Google Meet', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' }
                                ].map(app => (
                                    <button
                                        key={app.id}
                                        onClick={() => handleConnect(app.id)}
                                        disabled={connections[app.id] || connectingStatus}
                                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${connections[app.id] ? 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed' : `bg-white/[0.02] hover:bg-white/[0.05] ${app.color}`}`}
                                    >
                                        <span className="font-bold">{app.name}</span>
                                        {connections[app.id] ? <span className="text-xs font-bold text-emerald-500">Connected</span> :
                                            connectingStatus === app.id ? <span className="text-xs animate-pulse">Connecting...</span> :
                                                <span className="text-xs">Connect →</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}
