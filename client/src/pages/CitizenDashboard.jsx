import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { UploadCloud, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const CitizenDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', dept: '', priority: 'Low' });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchComplaints(); }, []);

    const fetchComplaints = async () => {
        try {
            // Placeholder: Assume API returns my complaints based on JWT
            const res = await api.get('/complaints/my');
            setComplaints(res.data.complaints || []);
        } catch (error) { console.error('Failed to fetch complaints'); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('dept', formData.dept);
        data.append('priority', formData.priority);
        if (file) data.append('evidence', file);

        try {
            await api.post('/complaints', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setFormData({ title: '', description: '', dept: '', priority: 'Low' });
            setFile(null);
            fetchComplaints();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch(status) {
            case 'Resolved': return <CheckCircle className="text-emerald-500 w-5 h-5"/>;
            case 'In Progress': return <Clock className="text-amber-500 w-5 h-5"/>;
            case 'Submitted': return <UploadCloud className="text-blue-500 w-5 h-5"/>;
            default: return <AlertCircle className="text-indigo-500 w-5 h-5"/>;
        }
    }

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-50 to-emerald-50 p-6 lg:p-10">
            {/* Ambient Backgrounds to reduce blank space */}
            <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-400/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-emerald-400/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>
            
            <div className="max-w-7xl relative z-10 mx-auto space-y-10">
                <header className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white/70 backdrop-blur-xl border border-slate-200/60 p-6 rounded-3xl shadow-sm">
                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-600">Citizen Portal</h1>
                        <p className="text-slate-500 mt-1 font-medium">Submit and track your civic issues securely.</p>
                    </div>
                    <button className="mt-4 md:mt-0 text-sm font-medium px-5 py-2.5 bg-slate-900 border border-slate-800 text-white rounded-xl hover:bg-slate-800 hover:shadow-lg transition-all" onClick={() => { localStorage.removeItem('user'); window.location.href='/login'; }}>
                        Secure Logout
                    </button>
                </header>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Submission Form */}
                    <div className="lg:col-span-1 glass-panel p-6">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <UploadCloud className="text-indigo-600" /> File Complaint
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" placeholder="Complaint Title" required className="input-field" 
                                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                            
                            <textarea placeholder="Detailed Description..." required rows="4" className="input-field resize-none"
                                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                            
                            <div className="grid grid-cols-2 gap-4">
                                <select required className="input-field" value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})}>
                                    <option value="" disabled>Select Dept</option>
                                    <option value="Sanitation">Sanitation</option>
                                    <option value="Roads">Roads</option>
                                    <option value="Water">Water</option>
                                </select>
                                <select className="input-field" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div className="relative group cursor-pointer">
                                <input type="file" onChange={e => setFile(e.target.files[0])} className="hidden" id="evidence-upload" accept="image/*,.pdf" />
                                <label htmlFor="evidence-upload" className="flex items-center justify-center w-full p-4 border-2 border-dashed border-indigo-300 rounded-xl bg-indigo-50/50 hover:bg-indigo-50 text-indigo-600 font-medium cursor-pointer transition-all">
                                    {file ? file.name : '+ Attach Evidence (Image/PDF)'}
                                </label>
                            </div>

                            <button type="submit" disabled={loading} className="btn-primary w-full mt-4">
                                {loading ? 'Submitting...' : 'Submit to Authorities'}
                            </button>
                        </form>
                    </div>

                    {/* Tracking List */}
                    <div className="lg:col-span-2 glass-panel p-6">
                        <h2 className="text-2xl font-semibold mb-6">My Complaints</h2>
                        <div className="space-y-4">
                            {complaints.length === 0 ? (
                                <div className="text-center py-12 text-slate-400">No complaints filed yet.</div>
                            ) : (
                                complaints.map((c) => (
                                    <div key={c._id} className="p-4 rounded-xl border border-slate-100 bg-white/50 hover:shadow-md transition-all flex items-start justify-between group">
                                        <div>
                                            <h3 className="text-lg font-semibold text-slate-800">{c.title}</h3>
                                            <p className="text-sm text-slate-500 mt-1 line-clamp-1">{c.description}</p>
                                            <div className="flex gap-3 mt-3">
                                                <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-lg">{c.dept}</span>
                                                <span className="px-2.5 py-1 text-xs font-medium bg-red-50 text-red-600 rounded-lg">Priority: {c.priority}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100">
                                                {getStatusIcon(c.status)}
                                                <span className="text-sm font-medium text-slate-700">{c.status}</span>
                                            </div>
                                            {c.evidenceURL && (
                                                <a href={c.evidenceURL} target="_blank" rel="noreferrer" className="text-xs text-indigo-500 hover:text-indigo-600 mt-2 font-medium">View Evidence &rarr;</a>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
