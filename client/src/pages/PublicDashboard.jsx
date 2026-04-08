import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';
import { TrendingUp, Users, CheckCircle, Clock } from 'lucide-react';

const PublicDashboard = () => {
    const [stats, setStats] = useState({
        totalComplaints: 0,
        resolvedComplaints: 0,
        resolutionRate: 0,
        averageResolutionDays: 0,
        deptStats: []
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Public endpoint, no auth token required
                const res = await api.get('/stats');
                setStats(res.data);
            } catch (error) {
                console.error('Error fetching transparency data');
            }
        };
        fetchStats();
    }, []);

    // Recharts configuration for radial Gauge
    const gaugeData = [
        { name: 'Resolved', value: Number(stats.resolutionRate) },
        { name: 'Pending', value: 100 - Number(stats.resolutionRate) }
    ];
    const GAUGE_COLORS = ['#10b981', '#e2e8f0'];

    return (
        <div className="min-h-screen relative bg-slate-50 text-slate-800 overflow-hidden">
            {/* Ambient Graphic Design Elements */}
            <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-[-10%] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none"></div>
            
            {/* Header section matching Cisco enterprise spec */}
            <div className="bg-slate-900 border-b border-indigo-500/30 shadow-lg">
                <div className="max-w-7xl mx-auto px-8 py-10">
                    <div className="flex items-center gap-2 text-indigo-400 font-semibold uppercase tracking-wider text-sm mb-2">
                        <ShieldIcon /> Digital Governance Initiative
                    </div>
                    <h1 className="text-4xl text-white font-bold tracking-tight">Public Transparency Portal</h1>
                    <p className="text-slate-400 mt-2 text-lg">Real-time metrics on civic resolutions and department performance.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-8 space-y-12">
                {/* KPI Overview Tiles */}
                <div className="grid lg:grid-cols-4 gap-6 relative -top-16">
                    <StatCard icon={<Users />} title="Total Filed" value={stats.totalComplaints} desc="Civic complaints received" color="indigo" />
                    <StatCard icon={<CheckCircle />} title="Issues Resolved" value={stats.resolvedComplaints} desc="Successfully closed" color="emerald" />
                    <StatCard icon={<TrendingUp />} title="Resolution Rate" value={`${stats.resolutionRate}%`} desc="System efficiency metric" color="blue" />
                    <StatCard icon={<Clock />} title="Avg Resolution" value={`${stats.averageResolutionDays} Days`} desc="Average turnaround time" color="amber" />
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Performance Chart */}
                    <div className="lg:col-span-2 glass-panel p-6 shadow-xl border-none">
                        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-indigo-800 mb-6">Distribution by Department</h2>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.deptStats}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                                    <RechartsTooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="complaints" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Progress Gauge */}
                    <div className="glass-panel p-6 shadow-xl border-none flex flex-col items-center justify-center">
                        <h2 className="text-xl font-bold text-slate-800 self-start w-full">Resolution Progress</h2>
                        <div className="relative h-64 w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={gaugeData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={100}
                                        startAngle={225}
                                        endAngle={-45}
                                        dataKey="value"
                                        stroke="none"
                                        cornerRadius={10}
                                    >
                                        {gaugeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={GAUGE_COLORS[index % GAUGE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute flex flex-col items-center justify-center">
                                <span className="text-4xl font-extrabold text-slate-800">{stats.resolutionRate}%</span>
                                <span className="text-xs font-semibold uppercase text-emerald-500 mt-1 tracking-widest">Achieved</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Mini internal component
const StatCard = ({ icon, title, value, desc, color }) => {
    const bgColors = { indigo: 'bg-indigo-50 text-indigo-600', emerald: 'bg-emerald-50 text-emerald-600', blue: 'bg-blue-50 text-blue-600', amber: 'bg-amber-50 text-amber-600' };
    return (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-white/50 transition-transform hover:-translate-y-1">
            <div className={`p-4 rounded-xl ${bgColors[color]} inline-flex mb-4`}>{icon}</div>
            <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
            <p className="font-semibold text-slate-600 mt-1">{title}</p>
            <p className="text-xs text-slate-400 mt-1">{desc}</p>
        </div>
    );
};

const ShieldIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);

export default PublicDashboard;
