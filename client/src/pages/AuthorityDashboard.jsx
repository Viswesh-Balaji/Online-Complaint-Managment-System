import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Filter, Check, Shield } from 'lucide-react';

const allowedTransitions = {
    'Submitted': ['Under Review'],
    'Under Review': ['Assigned'],
    'Assigned': ['In Progress'],
    'In Progress': ['Resolved'],
    'Resolved': []
};

const AuthorityDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    
    useEffect(() => { fetchDepartmentComplaints(); }, []);

    const fetchDepartmentComplaints = async () => {
        try {
            const res = await api.get('/complaints');
            setComplaints(res.data.complaints || []);
        } catch (error) { console.error('Failed to fetch assigned complaints'); }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.patch(`/complaints/${id}/status`, { status: newStatus });
            // Optimistic UI Update
            setComplaints(complaints.map(c => c._id === id ? {...c, status: newStatus} : c));
        } catch (error) {
            alert('Status update strictly rejected by Finite State Machine rules!');
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 lg:p-10">
            {/* Ambient Backgrounds */}
            <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

            <div className="max-w-7xl relative z-10 mx-auto space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-800/60 backdrop-blur-xl border border-gray-700/50 p-6 rounded-3xl shadow-2xl">
                    <div>
                        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
                            <Shield className="w-10 h-10 text-indigo-400" />
                            Command Center
                        </h1>
                        <p className="text-gray-400 mt-2 font-medium">Manage assigned civic issues and execute workflows securely.</p>
                    </div>
                    <div className="flex gap-4 mt-6 md:mt-0">
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-900/50 border border-gray-700 rounded-xl text-gray-300 shadow-sm hover:bg-gray-700 hover:text-white transition-all">
                            <Filter className="w-4 h-4" /> Filter Pending
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 border border-indigo-500 rounded-xl text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all font-medium" onClick={() => { localStorage.removeItem('user'); window.location.href='/login'; }}>
                            Log Out
                        </button>
                    </div>
                </header>

                <div className="glass-panel overflow-hidden border-none shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-800 text-slate-100 text-sm tracking-wider">
                                    <th className="p-5 font-medium">Issue Detail</th>
                                    <th className="p-5 font-medium">Citizen Profile</th>
                                    <th className="p-5 font-medium">Priority</th>
                                    <th className="p-5 font-medium">Evidence</th>
                                    <th className="p-5 font-medium">Workflow Phase</th>
                                    <th className="p-5 font-medium text-right">Actions / Transition</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white/80">
                                {complaints.length === 0 ? (
                                    <tr><td colSpan="5" className="p-8 text-center text-slate-400">No active complaints in your department.</td></tr>
                                ) : (
                                    complaints.map((c) => (
                                        <tr key={c._id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="p-5">
                                                <p className="font-semibold text-slate-800">{c.title}</p>
                                                <p className="text-xs text-slate-500 mt-1 max-w-xs truncate">{c.description}</p>
                                            </td>
                                            <td className="p-5">
                                                <div className="flex flex-col bg-slate-50 p-2 rounded-lg border border-slate-100 shadow-sm w-max">
                                                    <span className="font-bold text-slate-700 text-sm">{c.citizenId?.name || 'Unknown Citizen'}</span>
                                                    <span className="text-xs text-indigo-500 font-medium">{c.citizenId?.email || 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td className="p-5">
                                                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                                                    c.priority === 'Critical' ? 'bg-red-100 text-red-700' : 
                                                    c.priority === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                                                }`}>
                                                    {c.priority}
                                                </span>
                                            </td>
                                            <td className="p-5">
                                                {c.evidenceURL ? (
                                                    <a href={c.evidenceURL} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline text-sm font-medium">View</a>
                                                ) : <span className="text-slate-400 text-sm">None</span>}
                                            </td>
                                            <td className="p-5">
                                                <span className="font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">{c.status}</span>
                                            </td>
                                            <td className="p-5 text-right">
                                                {allowedTransitions[c.status] && allowedTransitions[c.status].length > 0 ? (
                                                    <select 
                                                        className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-sm text-indigo-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer hover:bg-indigo-50 transition-colors inline-block"
                                                        value=""
                                                        onChange={(e) => handleStatusChange(c._id, e.target.value)}
                                                    >
                                                        <option value="" disabled>Execute Transition</option>
                                                        {allowedTransitions[c.status].map(nextState => (
                                                            <option key={nextState} value={nextState}>Move to {nextState}</option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <span className="flex items-center justify-end gap-1 text-emerald-600 text-sm font-medium bg-emerald-50 px-3 py-1.5 rounded-lg inline-block w-max ml-auto">
                                                        <Check className="w-4 h-4" /> Locked
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthorityDashboard;
