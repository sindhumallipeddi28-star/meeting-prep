import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-visible pt-32 pb-16">
            {/* Massive background ambient flares */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-900/20 blur-[150px] rounded-full pointer-events-none z-0 orb-animate-1" />
            <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none z-0 orb-animate-2" />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
                {/* AI Badge */}
                <div className="animate-reveal inline-flex items-center gap-2 mb-8 glass-panel px-4 py-1.5 rounded-full shadow-lg border border-purple-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_#a855f7]" />
                    <span className="text-xs font-semibold tracking-wide uppercase text-purple-200">Powered by advanced AI models</span>
                </div>

                {/* Flagship Headline */}
                <h1 className="animate-reveal delay-100 text-6xl md:text-[88px] font-black tracking-tighter text-white leading-[1.05] mb-8">
                    Your meetings, <br className="hidden md:block" />
                    elevated to <span className="gradient-text">perfection.</span>
                </h1>

                {/* Subtext */}
                <p className="animate-reveal delay-200 text-lg md:text-xl text-gray-400 font-medium max-w-2xl mx-auto mb-12 leading-relaxed tracking-wide">
                    The cognitive engine that seamlessly surfaces past commitments, risks, and talking points—so you control every outcome.
                </p>

                {/* CTA Buttons */}
                <div className="animate-reveal delay-300 flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <Link
                        to="/prepare"
                        className="btn-primary text-white font-bold text-[15px] px-10 py-4 rounded-full flex items-center gap-2"
                    >
                        Start Preparing
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>
                    <Link
                        to="/demo"
                        className="btn-secondary text-gray-300 font-bold text-[15px] px-10 py-4 rounded-full flex items-center justify-center"
                    >
                        View Demo
                    </Link>
                </div>
            </div>

            {/* Giant Dashboard Mockup linking Hero to Features */}
            <div className="relative w-full max-w-6xl mx-auto px-6 mt-28 z-20 animate-reveal delay-500 perspective-1000">
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-30 bottom-0 top-[60%] pointer-events-none" />

                <div className="glass-panel w-full rounded-2xl md:rounded-[32px] p-2 md:p-3 shadow-[0_30px_100px_-20px_rgba(109,40,217,0.3)] transform transition-transform duration-700 hover:scale-[1.01] hover:-translate-y-2 border border-white/10 relative overflow-hidden bg-[#0a0f1d]/80">

                    {/* Mac OS Window dots */}
                    <div className="flex items-center gap-2 px-4 py-4 border-b border-white/5">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm" />
                        <div className="ml-4 font-mono text-[10px] text-gray-500 font-medium">meeting_brief_Q2.json</div>
                    </div>

                    <div className="p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 relative overflow-hidden">
                        {/* Fake sidebar */}
                        <div className="hidden md:flex flex-col gap-4 w-1/4 pt-2">
                            <div className="h-4 w-20 bg-white/10 rounded-full mb-4" />
                            <div className="h-4 w-full bg-blue-500/20 rounded-full border border-blue-500/30" />
                            <div className="h-4 w-5/6 bg-white/5 rounded-full" />
                            <div className="h-4 w-full bg-white/5 rounded-full" />
                        </div>

                        {/* Main Mockup Content */}
                        <div className="flex-1 space-y-6">
                            <div className="flex items-center gap-5 mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-[0_0_20px_#7c3aed60]">
                                    <span className="text-white font-extrabold text-2xl tracking-tighter">SC</span>
                                </div>
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">Sarah Chen Focus Sync</h2>
                                    <div className="flex items-center gap-3">
                                        <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-[2px] rounded-full uppercase tracking-wider">Synthesized</span>
                                        <span className="text-gray-500 text-xs font-semibold">10:00 AM PST</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { title: "Risk Detected", txt: "Timeline slip on v2 API deployment likely without immediate blockers removed.", color: "text-rose-400", bg: "bg-rose-500/10" },
                                    { title: "Key Commitment", txt: "You promised to review the Q2 budget allocation matrix last Thursday.", color: "text-blue-400", bg: "bg-blue-500/10" },
                                    { title: "Talking Point", txt: "Acknowledge the engineering team's weekend push on the authentication layer.", color: "text-purple-400", bg: "bg-purple-500/10" }
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col gap-1 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                                        <div className={`text-[10px] uppercase tracking-widest font-bold ${item.color} ${item.bg} w-max px-2.5 py-0.5 rounded-full mb-1`}>{item.title}</div>
                                        <p className="text-gray-300 font-medium text-[15px]">{item.txt}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
