import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';

const About = () => {
    return (
        <div className="bg-cream min-h-screen">
            <SEOHead
                title="Fox and Hounds | About"
                description="Learn about the history and passion behind Fox and Hounds Lakefront Pub."
            />

            {/* Simple Hero */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
                        alt="Resturant Interior"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-forest/60" />
                </div>
                <div className="relative z-10 text-center text-white px-4">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-7xl md:text-9xl font-display font-black uppercase tracking-tighter"
                    >
                        OUR STORY
                    </motion.h1>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <div className="border-l-8 border-accent pl-8">
                        <h2 className="text-4xl font-display font-black uppercase text-forest mb-4">Crafting Memories Since 1995</h2>
                        <p className="text-xl text-forest/70 leading-relaxed font-light">
                            What started as a small lakeside cabin has evolved into the city's premier destination for those who seek the perfect balance of gourmet dining and laid-back pub culture.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <h3 className="text-2xl font-display font-black uppercase text-forest">The Kitchen</h3>
                            <p className="text-forest/70 leading-relaxed">
                                Our chefs source daily from local farmers to ensure every burger and every steak is as fresh as the lake breeze you feel on our patio.
                            </p>
                            <img
                                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800"
                                className="rounded-2xl shadow-xl border-4 border-accent"
                                alt="Chef at work"
                            />
                        </div>
                        <div className="space-y-6 md:pt-24">
                            <h3 className="text-2xl font-display font-black uppercase text-forest">The Bar</h3>
                            <p className="text-forest/70 leading-relaxed">
                                With over 30 taps of local craft beer and a cocktail list inspired by the seasons, our bar is the soul of the Fox and Hounds experience.
                            </p>
                            <img
                                src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800"
                                className="rounded-2xl shadow-xl border-4 border-accent"
                                alt="Bar interior"
                            />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Values Section */}
            <section className="bg-forest py-24 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-5xl font-display font-black uppercase mb-16 tracking-tighter">WHAT WE STAND FOR</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                        <div className="p-8 border border-white/10 hover:border-accent transition-colors rounded-3xl">
                            <h4 className="text-2xl font-display font-black uppercase text-accent mb-4">QUALITY</h4>
                            <p className="font-light text-cream/70 underline decoration-accent/30 underline-offset-4 decoration-2">No shortcuts. No substitutes. Just real food.</p>
                        </div>
                        <div className="p-8 border border-white/10 hover:border-accent transition-colors rounded-3xl">
                            <h4 className="text-2xl font-display font-black uppercase text-accent mb-4">ATMOSPHERE</h4>
                            <p className="font-light text-cream/70 underline decoration-accent/30 underline-offset-4 decoration-2">A home away from home for every guest.</p>
                        </div>
                        <div className="p-8 border border-white/10 hover:border-accent transition-colors rounded-3xl">
                            <h4 className="text-2xl font-display font-black uppercase text-accent mb-4">COMMUNITY</h4>
                            <p className="font-light text-cream/70 underline decoration-accent/30 underline-offset-4 decoration-2">Supporting local breweries and artisans.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
