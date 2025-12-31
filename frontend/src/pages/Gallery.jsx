import { useState, useEffect, useRef } from 'react';
import SEOHead from '../components/SEOHead';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
    { id: 1, url: '/gallery/img (1).jpg', title: 'Lakeside Views' },
    { id: 2, url: '/gallery/img (1).png', title: 'English Pub Vibe' },
    { id: 3, url: '/gallery/img (2).jpg', title: 'Great Atmosphere' },
    { id: 5, url: '/gallery/img (3).jpg', title: 'Fresh Food' },
    { id: 6, url: '/gallery/img (3).png', title: 'Cozy Corners' },
    { id: 7, url: '/gallery/img (4).jpg', title: 'Lake Taupo' },
    { id: 8, url: '/gallery/img (4).png', title: 'Bar Selection' },
    { id: 9, url: '/gallery/img (5).jpg', title: 'Sunset Drinks' },
    { id: 10, url: '/gallery/img (5).png', title: 'Interior Details' },
    { id: 11, url: '/gallery/img (6).png', title: 'Welcome to Fox & Hounds' },
    { id: 12, url: '/gallery/2nd (1).png', title: 'Welcome to Fox & Hounds' },
    { id: 13, url: '/gallery/2nd (2).png', title: 'Welcome to Fox & Hounds' }
];

// Shuffle function
const shuffleArray = (array) => {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
};

const GalleryItem = ({ image, index, onSelect }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: index % 4 * 0.1 }}
            className="relative group aspect-[4/5] sm:aspect-square overflow-hidden cursor-pointer rounded-2xl shadow-xl"
            onClick={() => onSelect(image)}
        >
            <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-forest/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ZoomIn className="text-white" size={24} />
                </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                <p className="text-sm font-black uppercase tracking-widest text-accent mb-1">{image.title}</p>
                <div className="h-1 w-12 bg-accent rounded-full mb-2" />
            </div>
        </motion.div>
    );
};

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        // Shuffle images on load
        setImages(shuffleArray([...galleryImages]));
    }, []);

    return (
        <div className="pt-32 pb-24 bg-cream min-h-screen text-forest">
            <SEOHead title="Gallery | Fox and Hounds" description="Explore the visual story of Fox and Hounds Taupō. Lakeside views, English pub vibes, and great food." />

            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-7xl md:text-9xl font-display font-black uppercase tracking-tighter mb-6 leading-none"
                    >
                        THE <br /> <span className="text-accent">VISUAL STORY</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-forest/60 font-light leading-relaxed"
                    >
                        A glimpse into the heart of Taupō's favorite lakefront pub. From golden sunsets to great English vibes.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {images.map((image, index) => (
                        <GalleryItem
                            key={image.id}
                            image={image}
                            index={index}
                            onSelect={setSelectedImage}
                        />
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-forest/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={48} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="max-w-6xl w-full max-h-[90vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border-4 border-white/10"
                            />
                            <div className="mt-8 text-center">
                                <h3 className="text-4xl font-display font-black text-accent uppercase tracking-widest">{selectedImage.title}</h3>
                                <div className="h-1 w-24 bg-accent mx-auto mt-4 rounded-full" />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
