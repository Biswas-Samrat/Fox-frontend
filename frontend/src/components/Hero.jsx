import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = ({ title, subtitle, bgImage, ctaText, ctaLink }) => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-110 hover:scale-100"
                style={{ backgroundImage: `url(${bgImage})` }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 hero-gradient" />

            {/* Content */}
            <div className="container relative mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tighter mb-6 leading-none">
                        {title}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        {subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to={ctaLink} className="btn-primary">
                            {ctaText}
                        </Link>
                        <Link to="/menu" className="btn-outline">
                            View Menu
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent mx-auto" />
            </motion.div>
        </section>
    );
};

export default Hero;
