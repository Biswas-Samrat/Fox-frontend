import { useState } from 'react';
import axios from 'axios';
import SEOHead from '../components/SEOHead';
import { motion } from 'framer-motion';
import { User, Briefcase, Calendar, Phone, Mail, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const WorkWithUs = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        birthday: '',
        phone: '',
        email: '',
        position: '',
        startDate: '',
        yearsExperience: '',
    });
    const [resume, setResume] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResume(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (resume) data.append('resume', resume);

        try {
            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/jobs`, data);
            setStatus('success');
            setMessage('Your application has been submitted successfully! We will get back to you soon.');
            setFormData({
                firstName: '', lastName: '', birthday: '', phone: '', email: '', position: '', startDate: '', yearsExperience: ''
            });
            setResume(null);
        } catch (err) {
            console.error(err);
            setStatus('error');
            setMessage('An error occurred while submitting your application. Please try again.');
        }
    };

    return (
        <div className="pt-24 pb-24 bg-white min-h-screen">
            <SEOHead title="Work With Us" description="Join our team at Pub n' Grub. We are looking for passionate people." />

            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16 pt-10">
                    <h1 className="text-5xl md:text-7xl font-display font-extrabold uppercase tracking-tighter mb-4 text-primary-900">
                        Work with <span className="text-accent">Us</span>
                    </h1>
                    <p className="text-primary-600 max-w-2xl mx-auto">
                        We're always looking for talented individuals to join our lakefront family. Fill out the form below and we'll be in touch!
                    </p>
                </div>

                <div className="bg-primary-50 p-8 md:p-12 rounded-3xl border border-primary-100 shadow-sm">
                    {status === 'success' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-bold mb-4">Application Received!</h2>
                            <p className="text-primary-600 text-lg mb-8">{message}</p>
                            <button onClick={() => setStatus('idle')} className="btn-primary">Apply for another position</button>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* First Name */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <User size={16} /> First Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                        placeholder="John"
                                    />
                                </div>
                                {/* Last Name */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <User size={16} /> Last Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                        placeholder="Doe"
                                    />
                                </div>
                                {/* Birthday */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <Calendar size={16} /> Birthday
                                    </label>
                                    <input
                                        required
                                        type="date"
                                        name="birthday"
                                        value={formData.birthday}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                    />
                                </div>
                                {/* Phone */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <Phone size={16} /> Phone Number
                                    </label>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                                {/* Email */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <Mail size={16} /> Email Address
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                {/* Position */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <Briefcase size={16} /> Position
                                    </label>
                                    <select
                                        required
                                        name="position"
                                        value={formData.position}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                    >
                                        <option value="">Select a position</option>
                                        <option value="Server">Server</option>
                                        <option value="Bartender">Bartender</option>
                                        <option value="Cook">Cook</option>
                                        <option value="Host/Hostess">Host/Hostess</option>
                                        <option value="Manager">Manager</option>
                                    </select>
                                </div>
                                {/* Start Date */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <Calendar size={16} /> Earliest Start Date
                                    </label>
                                    <input
                                        required
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                    />
                                </div>
                                {/* Years of Experience */}
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <FileText size={16} /> Years of Experience
                                    </label>
                                    <input
                                        required
                                        type="number"
                                        name="yearsExperience"
                                        min="0"
                                        value={formData.yearsExperience}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-white transition-all"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            {/* Resume Upload */}
                            <div className="space-y-4">
                                <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                    <FileText size={16} /> Upload Resume (PDF)
                                </label>
                                <div className="relative border-2 border-dashed border-primary-200 rounded-2xl p-8 hover:border-accent group transition-all text-center">
                                    <input
                                        required
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="space-y-2">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                                            <FileText className="text-accent" size={32} />
                                        </div>
                                        <p className="text-primary-600 font-medium">
                                            {resume ? resume.name : 'Click to upload or drag & drop'}
                                        </p>
                                        <p className="text-primary-400 text-xs uppercase tracking-widest font-bold">PDF files only (max 5MB)</p>
                                    </div>
                                </div>
                            </div>

                            {status === 'error' && (
                                <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">
                                    <AlertCircle size={20} />
                                    <p className="font-medium text-sm">{message}</p>
                                </div>
                            )}

                            <button
                                disabled={status === 'loading'}
                                type="submit"
                                className="w-full btn-primary disabled:opacity-50 disabled:cursor-wait py-5 text-lg"
                            >
                                {status === 'loading' ? 'Submitting...' : 'Submit Application'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WorkWithUs;
