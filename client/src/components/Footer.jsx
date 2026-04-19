export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#02040a] border-t border-white-[0.03] text-gray-500 relative z-10 pt-8 pb-4">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#2563eb] flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.4)]">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <span className="font-bold text-white text-lg tracking-tight">MeetingPrep</span>
                        </div>
                        <p className="text-sm font-medium leading-relaxed max-w-sm text-gray-400">
                            The intelligent cognitive engine that transforms your interaction history into deterministic advantages natively inside your browser.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-gray-200 text-xs font-bold mb-5 uppercase tracking-widest">Platform</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            {['Features', 'Integrations', 'Pricing', 'Documentation'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-gray-200 text-xs font-bold mb-5 uppercase tracking-widest">Company</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            {['About us', 'Careers', 'Privacy Policy', 'Terms of Service'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-medium text-gray-500">
                    <p>© {year} MeetingPrep Agent. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">GitHub</a>
                        <a href="#" className="hover:text-white transition-colors">Discord</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
