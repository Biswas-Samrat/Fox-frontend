import { useState } from 'react';
import axios from 'axios';
import SEOHead from '../components/SEOHead';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, User, AtSign, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');
    const [result, setResult] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/contact`, formData);
            setStatus('success');
            setResult('Your message has been sent. We will get back to you shortly!');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            setStatus('error');
            setResult('Failed to send message. Please try again or call us directly.');
        }
    };

    return (
        <div className="pt-24 pb-24 bg-primary-50 min-h-screen">
            <SEOHead title="Contact Us" description="Get in touch with Pub n' Grub. We'd love to hear from you." />

            <div className="container mx-auto px-4">
                <div className="text-center mb-16 pt-10">
                    <h1 className="text-5xl md:text-7xl font-display font-extrabold uppercase tracking-tighter mb-4 text-primary-900">
                        Get In <span className="text-accent">Touch</span>
                    </h1>
                    <p className="text-primary-600 max-w-2xl mx-auto">
                        Have a question, feedback, or just want to say hi? Send us a message or stop by the lake!
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Info Side */}
                    <div className="space-y-8">
                        <div className="bg-primary-900 text-white p-8 md:p-12 rounded-3xl relative overflow-hidden">
                            <h2 className="text-3xl font-bold mb-8 relative z-10">Contact Information</h2>
                            <div className="space-y-6 relative z-10">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                                        <MapPin className="text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-1">Our Location</h4>
                                        <p className="text-primary-200">123 Lakefront View, Lake City, WI 54321</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                                        <Phone className="text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-1">Phone Number</h4>
                                        <a href="tel:+15551234567" className="text-primary-200 hover:text-white transition-colors text-xl font-bold">+1 (555) 123-4567</a>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                                        <Mail className="text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-1">Email Address</h4>
                                        <a href="mailto:info@pubngrub.com" className="text-primary-200 hover:text-white transition-colors">info@pubngrub.com</a>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                                        <Clock className="text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-accent uppercase tracking-widest text-xs mb-1">Opening Hours</h4>
                                        <p className="text-primary-200">Mon - Sun: 11:00 AM - 10:00 PM</p>
                                    </div>
                                </div>
                            </div>
                            {/* Decoration */}
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
                        </div>

                        {/* Map Placeholder/Embed */}
                        <div className="rounded-3xl overflow-hidden h-[300px] border border-primary-200 shadow-sm">
                            <iframe
                                title="Google Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11634.331422789!2d-88.423456789!3d43.045617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDAyJzQ0LjIiTiA4OMKwMjUnMjQuNCJX!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-white p-8 md:p-12 rounded-3xl border border-primary-200 shadow-sm flex flex-col justify-center">
                        <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
                        {status === 'success' ? (
                            <div className="text-center py-12">
                                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                                <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                                <p className="text-primary-600 mb-8">{result}</p>
                                <button onClick={() => setStatus('idle')} className="btn-primary">Send Another</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <User size={16} /> Your Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-primary-50 transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <AtSign size={16} /> Email Address
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="email@example.com"
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-primary-50 transition-all"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-500">
                                        <MessageSquare size={16} /> Message
                                    </label>
                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="How can we help you?"
                                        className="w-full px-5 py-4 rounded-xl border border-primary-200 focus:ring-2 focus:ring-accent outline-none bg-primary-50 transition-all resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>
                                <button
                                    disabled={status === 'loading'}
                                    type="submit"
                                    className="w-full btn-primary py-5 flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {status === 'loading' ? 'Sending...' : <><Send size={20} /> Send Message</>}
                                </button>
                                {status === 'error' && <p className="text-red-500 text-center font-medium">{result}</p>}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
