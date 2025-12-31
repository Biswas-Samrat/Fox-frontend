import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, CheckCircle } from 'lucide-react';

const ReviewSection = () => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <section className="bg-white py-20 border-t border-forest/10">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-cream rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl border border-forest/5">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="relative z-10"
                                >
                                    <div className="text-center mb-12">
                                        <h2 className="text-5xl md:text-7xl font-display font-black text-forest uppercase leading-none mb-6">
                                            SHARE YOUR <br /> <span className="text-accent">EXPERIENCE</span>
                                        </h2>
                                        {/* Increased opacity from /60 to /90 for readability */}
                                        <p className="text-forest/90 text-lg font-medium max-w-xl mx-auto">
                                            Had a great time at the Fox & Hounds? We'd love to hear your thoughts. Your feedback helps us keep the vibes perfect.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        {/* Star Rating */}
                                        <div className="flex flex-col items-center gap-4">
                                            {/* Increased opacity for label */}
                                            <p className="text-sm font-black uppercase tracking-widest text-forest/70">Your Rating</p>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        className="transition-transform hover:scale-110 active:scale-95"
                                                        onClick={() => setRating(star)}
                                                        onMouseEnter={() => setHover(star)}
                                                        onMouseLeave={() => setHover(0)}
                                                    >
                                                        <Star
                                                            size={40}
                                                            className={`transition-colors ${(hover || rating) >= star
                                                                ? 'fill-accent text-accent'
                                                                : 'text-forest/20 fill-transparent'
                                                                }`}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                {/* Darker labels for accessibility */}
                                                <label className="text-xs font-black uppercase tracking-widest text-forest ml-2">Name</label>
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="e.g. Liam Smith"
                                                    className="w-full bg-white border-2 border-forest/10 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all placeholder:text-forest/40 text-forest font-medium"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-forest ml-2">Email</label>
                                                <input
                                                    required
                                                    type="email"
                                                    placeholder="e.g. liam@example.com"
                                                    className="w-full bg-white border-2 border-forest/10 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all placeholder:text-forest/40 text-forest font-medium"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-forest ml-2">Your Review</label>
                                            <textarea
                                                required
                                                placeholder="What did you love about your visit?"
                                                className="w-full bg-white border-2 border-forest/10 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all h-32 resize-none placeholder:text-forest/40 text-forest font-medium"
                                            ></textarea>
                                        </div>

                                        <button
                                            disabled={loading || rating === 0}
                                            className="w-full bg-forest text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-accent hover:text-forest transition-all shadow-xl shadow-forest/20 disabled:opacity-50 disabled:cursor-not-allowed group"
                                        >
                                            <span className="flex items-center justify-center gap-3">
                                                {loading ? 'Sending...' : 'Post My Review'}
                                                {!loading && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                            </span>
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10"
                                >
                                    <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-accent">
                                        <CheckCircle size={48} className="text-accent" />
                                    </div>
                                    <h2 className="text-5xl font-display font-black text-forest uppercase mb-4">THANK YOU!</h2>
                                    <p className="text-forest text-lg mb-10 max-w-sm mx-auto font-medium">
                                        Your review has been received. We appreciate you taking the time to share your experience with us!
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="text-forest font-black uppercase tracking-widest border-b-2 border-accent hover:text-accent transition-colors"
                                    >
                                        Write another review
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReviewSection;