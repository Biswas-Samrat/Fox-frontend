import React from 'react';
import { Utensils, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const DailySpecial = () => {
    // Data remains the same for easy admin updates
    const special = {
        title: "Pan-Seared Salmon",
        subtitle: "with Lemon-Dill Sauce",
        description: "Fresh Atlantic salmon fillet, pan-seared to perfection. Served over a bed of creamy garlic mashed potatoes and seasonal roasted asparagus.",
        price: "24.99",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1000&auto=format&fit=crop",
        availability: "Available Today Only",
        tag: "Chef's Choice"
    };

    return (
        <section className="py-24 px-4" style={{ backgroundColor: '#c6cda4' }}>
            <div className="container mx-auto">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-display font-black text-forest uppercase leading-tight tracking-tighter"
                    >
                        TODAY'S <span className="text-white">SPECIAL</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-forest/80 text-lg md:text-xl font-medium max-w-2xl mx-auto mt-4"
                    >
                        A hand-picked culinary delight prepared fresh by our head chef, available for a limited time only.
                    </motion.p>
                </div>

                {/* Special Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-5xl mx-auto bg-cream rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-forest/10"
                >
                    
                    {/* Image Section */}
                    <div className="md:w-1/2 relative h-80 md:h-auto">
                        <img 
                            src={special.image} 
                            alt={special.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-6 left-6 bg-accent text-forest px-4 py-2 rounded-full font-black uppercase text-xs tracking-widest shadow-lg">
                            {special.tag}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative">
                        <Utensils className="absolute top-10 right-10 text-forest/5" size={120} />

                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-accent mb-4">
                                <Clock size={18} strokeWidth={3} />
                                <span className="uppercase font-black tracking-tighter text-sm">
                                    {special.availability}
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-6xl font-display font-black text-forest uppercase leading-none mb-2">
                                {special.title}
                            </h2>
                            <h3 className="text-2xl font-display font-bold text-accent uppercase mb-6">
                                {special.subtitle}
                            </h3>

                            <p className="text-forest text-lg leading-relaxed mb-8 font-medium">
                                {special.description}
                            </p>

                            <div className="flex items-center justify-between gap-4 pt-6 border-t border-forest/10">
                                <div>
                                    <span className="text-forest/60 block text-xs font-black uppercase tracking-widest">Price</span>
                                    <span className="text-4xl font-display font-black text-forest">
                                        ${special.price}
                                    </span>
                                </div>

                                <button className="bg-forest text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-accent hover:text-forest transition-all group shadow-xl">
                                    Order Now
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DailySpecial;