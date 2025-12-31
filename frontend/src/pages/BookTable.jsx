import { useState } from 'react';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import { Calendar, Users, Clock, Phone, Mail, CheckCircle } from 'lucide-react';

const BookTable = () => {
    const [status, setStatus] = useState('idle'); // idle, loading, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('loading');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
        }, 1500);
    };

    if (status === 'success') {
        return (
            <div className="pt-32 pb-24 bg-cream min-h-screen flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg w-full border-t-8 border-accent"
                >
                    <CheckCircle className="w-20 h-20 text-accent mx-auto mb-6" />
                    <h2 className="text-4xl font-display font-black text-forest uppercase mb-4">Request Sent!</h2>
                    <p className="text-forest/70 mb-8">
                        We've received your booking request. Our team will contact you shortly via phone or email to confirm your table.
                    </p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="btn-primary w-full"
                    >
                        Make Another Booking
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-cream min-h-screen">
            <SEOHead
                title="Book a Table | Fox and Hounds"
                description="Reserve your lakeside table at Fox and Hounds for an unforgettable dining experience."
            />

            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                        {/* Left Side: Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div>
                                <h1 className="text-6xl md:text-8xl font-display font-black text-forest uppercase leading-none mb-6">
                                    RESERVE <br /> <span className="text-accent text-7xl md:text-9xl">A TABLE</span>
                                </h1>
                                <p className="text-xl text-forest/70 font-light leading-relaxed">
                                    Whether it's a romantic sunset dinner or a lively gathering with friends, we'll make sure your lakeside spot is waiting for you.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="bg-white p-6 rounded-2xl border border-forest/5 shadow-sm">
                                    <Clock className="text-accent mb-4" size={32} />
                                    <h4 className="font-display font-black text-forest uppercase mb-2">Notice</h4>
                                    <p className="text-sm text-forest/60">For same-day bookings, please call us directly for immediate availability.</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl border border-forest/5 shadow-sm">
                                    <Users className="text-accent mb-4" size={32} />
                                    <h4 className="font-display font-black text-forest uppercase mb-2">Parties</h4>
                                    <p className="text-sm text-forest/60">Large groups (10+) please email us to coordinate special menu options.</p>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-forest/10">
                                <div className="flex items-center gap-4 text-forest">
                                    <Phone className="text-accent" />
                                    <span className="font-bold">+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-4 text-forest">
                                    <Mail className="text-accent" />
                                    <span className="font-bold">bookings@foxandhounds.com</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side: Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border-b-8 border-accent"
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-forest/50">Full Name</label>
                                        <input required type="text" className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-forest/50">Email</label>
                                        <input required type="email" className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="john@example.com" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-forest/50">Date</label>
                                        <input required type="date" className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-forest/50">Time</label>
                                        <select required className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors">
                                            <option>11:00 AM</option>
                                            <option>12:00 PM</option>
                                            <option>1:00 PM</option>
                                            <option>6:00 PM</option>
                                            <option>7:00 PM</option>
                                            <option>8:00 PM</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-forest/50">Guests</label>
                                    <input required type="number" min="1" max="20" className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="2" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-forest/50">Special Requests</label>
                                    <textarea className="w-full bg-cream/30 border-2 border-forest/5 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors h-32" placeholder="Window seat, anniversary, dietary requirements..."></textarea>
                                </div>

                                <button
                                    disabled={status === 'loading'}
                                    className="w-full bg-forest text-white py-5 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-accent hover:text-forest transition-all shadow-xl disabled:opacity-50"
                                >
                                    {status === 'loading' ? 'Processing...' : 'Request Reservation'}
                                </button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookTable;
