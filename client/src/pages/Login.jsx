import React, { useState, useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Shield, Mail, Lock, LogIn, CheckCircle, UserPlus, UserCircle, Briefcase, Users } from 'lucide-react';
import api from '../services/api';

const Login = () => {
    const { user, login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [portalType, setPortalType] = useState('citizen');
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', dept: 'Public Works' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (user) {
        return <Navigate to={user.role === 'Citizen' ? '/citizen' : '/authority'} replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const payload = {
                ...formData,
                role: portalType === 'authority' ? 'Authority' : 'Citizen'
            };
            const { data } = await api.post(endpoint, payload);
            login(data, data.token);
            navigate(data.role === 'Citizen' ? '/citizen' : '/authority');
        } catch (err) {
            console.error('Auth Error:', err, err.response);
            const serverMessage = typeof err.response?.data === 'string' ? err.response.data : err.response?.data?.message;
            setError(serverMessage || err.message || (isLogin ? 'Login failed. Please verify credentials.' : 'Registration failed.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center bg-gray-900 overflow-hidden">
            {/* Background creative shapes */}
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-brand/20 rounded-full blur-3xl pointer-events-none mix-blend-screen animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] bg-blue-500/20 rounded-full blur-3xl pointer-events-none mix-blend-screen"></div>
            
            <div className="z-10 w-full max-w-md p-8 bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand to-blue-500"></div>
                
                <div className="flex bg-gray-900/50 rounded-xl p-1 mb-6 border border-gray-700/50">
                    <button 
                        onClick={() => { setPortalType('citizen'); setIsLogin(true); setError(''); }} 
                        className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${portalType === 'citizen' ? 'bg-gradient-to-r from-brand to-emerald-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                    >
                        <Users className="w-4 h-4" /> Citizen
                    </button>
                    <button 
                        onClick={() => { setPortalType('authority'); setIsLogin(true); setError(''); }} 
                        className={`flex-1 flex justify-center items-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${portalType === 'authority' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                    >
                        <Briefcase className="w-4 h-4" /> Authority
                    </button>
                </div>

                <div className="text-center mb-8">
                    <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4 transform hover:scale-105 transition-transform ${portalType === 'citizen' ? 'bg-gradient-to-tr from-brand to-emerald-500 shadow-brand/20' : 'bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-blue-500/20'}`}>
                        {portalType === 'citizen' ? <Users className="w-8 h-8 text-white" /> : <Shield className="w-8 h-8 text-white" />}
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
                        {portalType === 'citizen' ? 'Citizen Portal' : 'Authority Terminal'}
                    </h2>
                    <p className="text-gray-400 text-sm">
                        {portalType === 'citizen' ? 'File and track civic complaints securely' : 'Official Issue Management Operations'}
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                        <div className="min-w-5 pt-0.5"><div className="w-2 h-2 mt-1.5 rounded-full bg-red-400"></div></div>
                        <p className="text-sm text-red-400">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {!isLogin && (
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <UserCircle className="h-5 w-5 text-gray-500" />
                                </div>
                                <input
                                    type="text"
                                    required={!isLogin}
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/50 transition-all shadow-inner"
                                    placeholder="John Citizen"
                                />
                            </div>
                        </div>
                    )}
                    
                    {!isLogin && portalType === 'authority' && (
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Department</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Briefcase className="h-5 w-5 text-gray-500" />
                                </div>
                                <select
                                    required={!isLogin && portalType === 'authority'}
                                    value={formData.dept}
                                    onChange={(e) => setFormData({...formData, dept: e.target.value})}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/50 transition-all shadow-inner appearance-none cursor-pointer"
                                >
                                    <option value="Public Works">Public Works</option>
                                    <option value="Sanitation">Sanitation</option>
                                    <option value="Traffic">Traffic</option>
                                    <option value="Law Enforcement">Law Enforcement</option>
                                </select>
                            </div>
                        </div>
                    )}
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full pl-11 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/50 transition-all shadow-inner"
                                placeholder={portalType === 'citizen' ? "citizen@gmail.com" : "authority@cisco.com"}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">{isLogin ? 'Password' : 'Create Password'}</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="w-full pl-11 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/50 transition-all shadow-inner"
                                placeholder={isLogin ? "••••••••" : "Create a strong, unique password"}
                            />
                        </div>
                        {!isLogin && (
                            <p className="text-[11px] text-amber-500/80 leading-snug">
                                For your security, please create a <strong>new</strong> password specifically for this website. Do NOT enter your actual email's password.
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full flex items-center justify-center gap-2 text-white py-3 px-4 rounded-xl font-medium shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-4 ${portalType === 'citizen' ? 'bg-gradient-to-r from-brand to-emerald-600 hover:from-brand hover:to-emerald-500 shadow-brand/25' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25'}`}
                    >
                        {loading ? 'Processing...' : (
                            <>
                                <span>{isLogin ? 'Secure Sign In' : (portalType === 'citizen' ? 'Create Citizen Account' : 'Create Authority Account')}</span>
                                {isLogin ? <LogIn className="w-5 h-5 opacity-90" /> : <UserPlus className="w-5 h-5 opacity-90" />}
                            </>
                        )}
                    </button>
                    
                    <div className="mt-4 text-center">
                        <button type="button" onClick={() => setIsLogin(!isLogin)} className={`text-sm font-medium transition-colors ${portalType === 'citizen' ? 'text-emerald-400/80 hover:text-emerald-300' : 'text-blue-400/80 hover:text-blue-300'}`}>
                            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                        </button>
                    </div>

                </form>
            </div>
            
            <div className="fixed bottom-6 z-20">
                <a href="/public" className="group flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm px-5 py-3 rounded-full border border-gray-700 text-sm text-gray-300 hover:text-white hover:border-brand/40 transition-all shadow-xl">
                    <CheckCircle className="w-4 h-4 text-brand group-hover:scale-110 transition-transform" />
                    <span className="font-medium tracking-wide">View Public Transparency Portal</span>
                </a>
            </div>
        </div>
    );
};

export default Login;
