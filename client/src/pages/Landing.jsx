import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MessageSquare, ClipboardCheck, ArrowRight } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-indigo-100 flex flex-col">
            {/* Navbar */}
            <nav className="p-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/40 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20 shadow-sm">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-2 rounded-xl shadow-indigo-200 shadow-lg">
                            <MessageSquare className="text-white w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">CitizenCare</span>
                    </div>
                    <button 
                        onClick={() => navigate('/login')}
                        className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
                    >
                        Sign In
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto -mt-12">
                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6 mt-8 tracking-tighter">
                    Streamline & Track Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                        Citizen Complaints
                    </span>
                </h1>
                
                <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed font-medium">
                    Experience a powerful, transparent system designed to give every citizen a voice and ensure every authority is held accountable. Resolve issues faster than ever.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <button 
                        onClick={() => navigate('/login')}
                        className="btn-primary py-4 px-10 text-lg flex items-center gap-2"
                    >
                        Access Portal <ArrowRight className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={() => navigate('/public')}
                        className="bg-white hover:bg-slate-50 text-slate-700 font-semibold py-4 px-10 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-md"
                    >
                        Track Public Dashboard
                    </button>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 w-full text-left">
                    {[
                        {
                            title: "Smart Reporting",
                            desc: "Submit detailed complaints with attachments and track them in real-time.",
                            icon: ShieldCheck,
                            color: "bg-emerald-100 text-emerald-600"
                        },
                        {
                            title: "Authority Routing",
                            desc: "Automatically route issues to the correct department heads for rapid response.",
                            icon: ClipboardCheck,
                            color: "bg-blue-100 text-blue-600"
                        },
                        {
                            title: "Public Transparency",
                            desc: "View system-wide statistics and complaint statuses at a glance.",
                            icon: MessageSquare,
                            color: "bg-orange-100 text-orange-600"
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className="glass-panel p-8 hover:transform hover:-translate-y-1 transition-all duration-500">
                            <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm`}>
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* Footer */}
            <footer className="p-10 text-center text-slate-400 font-medium border-t border-slate-100/50 mt-12">
                &copy; 2026 CitizenCare Management System &middot; Powering Civic Governance
            </footer>
        </div>
    );
};

export default Landing;
