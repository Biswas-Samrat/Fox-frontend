import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { LayoutDashboard, Utensils, Image, MessageSquare, Briefcase, LogOut, Trash2, CheckCircle, ExternalLink } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [token, setToken] = useState(localStorage.getItem('adminToken'));
    const [activeTab, setActiveTab] = useState('dashboard');
    const [data, setData] = useState({ menu: [], gallery: [], contacts: [], applications: [], stats: {} });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token) {
            setIsAuthenticated(true);
            fetchData();
        }
    }, [token]);

    const fetchData = async () => {
        setLoading(true);
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const api = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
        try {
            const [stats, menu, gallery, contacts, apps] = await Promise.all([
                axios.get(`${api}/admin/stats`, config),
                axios.get(`${api}/menu`),
                axios.get(`${api}/gallery`),
                axios.get(`${api}/admin/contacts`, config),
                axios.get(`${api}/admin/applications`, config)
            ]);
            setData({
                stats: stats.data,
                menu: menu.data,
                gallery: gallery.data,
                contacts: contacts.data,
                applications: apps.data
            });
        } catch (err) {
            if (err.response?.status === 401) handleLogout();
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/admin/login`, loginData);
            localStorage.setItem('adminToken', res.data.token);
            setToken(res.data.token);
            setIsAuthenticated(true);
        } catch (err) {
            alert('Invalid credentials');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setToken(null);
        setIsAuthenticated(false);
    };

    const handleDelete = async (route, id) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        const config = { headers: { Authorization: `Bearer ${token}` } };
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/${route}/${id}`, config);
            fetchData();
        } catch (err) {
            alert('Deletion failed');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-primary-950 flex items-center justify-center p-4">
                <SEOHead title="Admin Login" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md"
                >
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-display font-bold uppercase tracking-tighter">Admin <span className="text-accent">Portal</span></h1>
                        <p className="text-primary-500 mt-2">Please sign in to continue</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-primary-400 mb-2">Email Address</label>
                            <input
                                required
                                type="email"
                                className="w-full px-5 py-3 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none"
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-primary-400 mb-2">Password</label>
                            <input
                                required
                                type="password"
                                className="w-full px-5 py-3 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none"
                                value={loginData.password}
                                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="w-full btn-primary py-4">Sign In</button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-primary-50 flex flex-col md:flex-row">
            <SEOHead title="Admin Dashboard" />

            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-primary-900 text-white shrink-0 p-6 flex flex-col">
                <div className="mb-12">
                    <h2 className="text-2xl font-display font-bold uppercase tracking-tighter">Pub n' <span className="text-accent">Grub</span></h2>
                    <p className="text-primary-400 text-xs uppercase tracking-widest font-bold mt-1">Admin Panel</p>
                </div>

                <nav className="space-y-2 flex-grow">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
                        { id: 'menu', label: 'Menu Manager', icon: <Utensils size={20} /> },
                        { id: 'gallery', label: 'Gallery Manager', icon: <Image size={20} /> },
                        { id: 'contacts', label: 'Messages', icon: <MessageSquare size={20} /> },
                        { id: 'applications', label: 'Applications', icon: <Briefcase size={20} /> },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-accent text-white' : 'text-primary-300 hover:bg-white/5'}`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-10 flex items-center gap-3 px-4 py-3 rounded-xl text-primary-400 hover:text-white hover:bg-red-500/20 transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-6 md:p-10 overflow-y-auto max-h-screen">
                <header className="flex justify-between items-center mb-10">
                    <h3 className="text-3xl font-display font-bold uppercase tracking-tighter">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    </h3>
                    <div className="flex items-center gap-4">
                        <button onClick={fetchData} className="p-2 hover:bg-primary-200 rounded-lg transition-colors">
                            <span className="text-sm font-bold text-primary-500 uppercase tracking-widest">Refresh</span>
                        </button>
                    </div>
                </header>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="space-y-8">
                        {activeTab === 'dashboard' && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary-100">
                                    <h4 className="text-primary-400 text-xs font-bold uppercase tracking-widest mb-4">Total Orders</h4>
                                    <p className="text-4xl font-bold">{data.stats.contactCount || 0}</p>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary-100">
                                    <h4 className="text-primary-400 text-xs font-bold uppercase tracking-widest mb-4">Job Apps</h4>
                                    <p className="text-4xl font-bold">{data.stats.applicationCount || 0}</p>
                                </div>
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary-100">
                                    <h4 className="text-primary-400 text-xs font-bold uppercase tracking-widest mb-4">Unread Messages</h4>
                                    <p className="text-4xl font-bold text-accent">{data.stats.unreadContacts || 0}</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'menu' && (
                            <div className="bg-white rounded-3xl shadow-sm border border-primary-100 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-primary-50 border-b border-primary-100">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-primary-400">Item</th>
                                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-primary-400">Category</th>
                                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-primary-400">Price</th>
                                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-primary-400">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-primary-50">
                                        {data.menu.map(item => (
                                            <tr key={item._id} className="hover:bg-primary-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img src={item.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                                                        <span className="font-bold">{item.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm">{item.category}</td>
                                                <td className="px-6 py-4 font-mono font-bold">${item.price.toFixed(2)}</td>
                                                <td className="px-6 py-4">
                                                    <button onClick={() => handleDelete('menu', item._id)} className="text-red-500 hover:text-red-700">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'gallery' && (
                            <div className="space-y-8">
                                <div className="bg-white p-8 rounded-3xl border border-primary-100 shadow-sm">
                                    <h4 className="text-xl font-bold mb-6">Upload New Image</h4>
                                    <form onSubmit={async (e) => {
                                        e.preventDefault();
                                        const formData = new FormData();
                                        formData.append('image', e.target.image.files[0]);
                                        formData.append('title', e.target.title.value);
                                        formData.append('altText', e.target.altText.value);
                                        try {
                                            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/gallery`, formData, {
                                                headers: { Authorization: `Bearer ${token}` }
                                            });
                                            fetchData();
                                            e.target.reset();
                                        } catch (err) { alert('Upload failed'); }
                                    }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <input type="file" name="image" required className="w-full text-sm" />
                                        <input type="text" name="title" placeholder="Image Title" className="px-4 py-2 border rounded-lg" />
                                        <input type="text" name="altText" placeholder="Alt Text" className="px-4 py-2 border rounded-lg" />
                                        <button type="submit" className="btn-primary md:col-span-3">Upload Image</button>
                                    </form>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                    {data.gallery.map(img => (
                                        <div key={img._id} className="relative group aspect-square rounded-2xl overflow-hidden border border-primary-100 shadow-sm bg-white">
                                            <img src={img.imageUrl} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <button
                                                    onClick={() => handleDelete('gallery', img._id)}
                                                    className="p-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-lg"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'contacts' && (
                            <div className="grid grid-cols-1 gap-4">
                                {data.contacts.map(c => (
                                    <div key={c._id} className="bg-white p-6 rounded-2xl border border-primary-100 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h4 className="font-bold text-lg">{c.name}</h4>
                                                <span className="text-xs text-primary-400 font-mono">{new Date(c.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <p className="text-primary-500 mb-2 font-medium">{c.email}</p>
                                            <p className="text-primary-700 italic">"{c.message}"</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => handleDelete('contact', c._id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'applications' && (
                            <div className="grid grid-cols-1 gap-4">
                                {data.applications.map(app => (
                                    <div key={app._id} className="bg-white p-6 rounded-2xl border border-primary-100 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h4 className="font-bold text-lg">{app.firstName} {app.lastName}</h4>
                                                <span className="bg-accent/10 text-accent text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{app.position}</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-primary-500">
                                                <p>Experience: <span className="text-primary-900 font-bold">{app.yearsExperience} years</span></p>
                                                <p>Phone: <span className="text-primary-900 font-bold">{app.phone}</span></p>
                                                <p>Email: <span className="text-primary-900 font-bold">{app.email}</span></p>
                                                <p>Start Date: <span className="text-primary-900 font-bold">{new Date(app.startDate).toLocaleDateString()}</span></p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <a href={`${import.meta.env.VITE_API_BASE || 'http://localhost:3001'}${app.resumeUrl}`} target="_blank" className="p-3 bg-accent/10 text-accent rounded-xl hover:bg-accent/20 transition-colors flex items-center gap-2 font-bold text-sm">
                                                <ExternalLink size={20} /> Resume
                                            </a>
                                            <button onClick={() => handleDelete('jobs', app._id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Admin;
