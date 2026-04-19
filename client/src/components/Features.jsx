const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#f-grad-1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                <defs><linearGradient id="f-grad-1" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#c084fc" /><stop offset="100%" stopColor="#3b82f6" /></linearGradient></defs>
            </svg>
        ),
        badge: 'Context Engine',
        title: 'Smart Context Recall',
        description: 'Automatically surfaces relevant history from past meetings, emails, and notes — providing full situational awareness.',
        bullets: ['Past commitments surfaced', 'Cross-meeting memory'],
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#f-grad-2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                <defs><linearGradient id="f-grad-2" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#a78bfa" /><stop offset="100%" stopColor="#4f46e5" /></linearGradient></defs>
            </svg>
        ),
        badge: 'Personal AI',
        title: 'Personalized B++riefings',
        description: `Your briefing adapts to your specific role and relationship context. Presenter or listener — get exactly what you need.`,
        bullets: ['Role-aware summaries', 'Relationship tuning'],
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#f-grad-3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                <defs><linearGradient id="f-grad-3" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#818cf8" /><stop offset="100%" stopColor="#2dd4bf" /></linearGradient></defs>
            </svg>
        ),
        badge: 'Intelligence',
        title: 'Actionable Insights',
        description: 'Go beyond summaries. Receive specific talking points, risks to flag, and follow-ups to close to drive real outcomes.',
        bullets: ['Auto-drafted talking points', 'Risk blocker detection'],
    },
];

export default function Features() {
    return (
        <section id="features" className="py-32 bg-transparent relative z-10 pt-40">
            <div className="max-w-6xl mx-auto px-6">

                <div className="text-center mb-20 animate-reveal">
                    <h2 className="text-4xl md:text-[56px] leading-[1.05] font-black text-white tracking-tighter mb-6">
                        Architected for <span className="gradient-text">leaders.</span>
                    </h2>
                    <p className="text-gray-400 font-medium text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Three intelligent layers bridging your enterprise communication gaps. Say goodbye to scattered context and missed commitments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            className={`feature-card glass-panel rounded-3xl p-8 hover:bg-white/[0.03] animate-reveal delay-${(i + 2) * 100}`}
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-8 shadow-inner">
                                {f.icon}
                            </div>

                            <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-5 bg-[#7c3aed]/20 text-purple-300 border border-[#7c3aed]/40">
                                {f.badge}
                            </span>

                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{f.title}</h3>
                            <p className="text-gray-400 text-sm font-medium leading-relaxed mb-8">{f.description}</p>

                            <ul className="space-y-4 mt-auto border-t border-white/5 pt-6">
                                {f.bullets.map((b, j) => (
                                    <li key={j} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                                        <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                                            <svg className="w-3 h-3 text-purple-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
