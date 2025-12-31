import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-forest text-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* About */}
                    <div>
                        <h3 className="text-3xl font-display font-black uppercase tracking-tighter mb-6">
                            FOX <span className="text-accent">&</span> HOUNDS
                        </h3>
                        <p className="text-cream/70 leading-relaxed mb-8 font-light">
                            Open 7 days this great old English pub setting, using only quality fresh products.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/foxandhoundsTaupo/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"
                            >
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-black uppercase tracking-widest mb-6 border-b-4 border-accent pb-2 inline-block">Sitemap</h4>
                        <ul className="flex flex-col gap-4">
                            <li><Link to="/" className="text-cream/70 hover:text-accent transition-colors font-bold uppercase text-sm tracking-widest">Home</Link></li>
                            <li><Link to="/menu" className="text-cream/70 hover:text-accent transition-colors font-bold uppercase text-sm tracking-widest">Our Menu</Link></li>
                            <li><Link to="/gallery" className="text-cream/70 hover:text-accent transition-colors font-bold uppercase text-sm tracking-widest">Gallery</Link></li>
                            <li>
                                <a
                                    href="https://www.restauranthub.co.nz/rh2/eats/in-region/waikato-region/in-city/taupo-district/in-suburb/taupo-central/fox-hounds-taupo/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-cream/70 hover:text-accent transition-colors font-bold uppercase text-sm tracking-widest"
                                >
                                    Book a Table
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.ubereats.com/nz/store/fox-%26-hounds/1CNFs54PXuquvBxxgQHvxA?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-cream/70 hover:text-accent transition-colors font-bold uppercase text-sm tracking-widest"
                                >
                                    Order Now
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-black uppercase tracking-widest mb-6 border-b-4 border-accent pb-2 inline-block">Find Us</h4>
                        <ul className="flex flex-col gap-4">
                            <li className="flex gap-3 text-cream/70">
                                <MapPin className="text-accent shrink-0" size={20} />
                                <span className="font-light">92 Roberts Street, Taupō 3330, New Zealand</span>
                            </li>
                            <li className="flex gap-3 text-cream/70">
                                <Phone className="text-accent shrink-0" size={20} />
                                <a href="tel:+6473768030" className="hover:text-accent transition-colors font-light">+64 7-376 8030</a>
                            </li>
                            <li className="flex gap-3 text-cream/70">
                                <Mail className="text-accent shrink-0" size={20} />
                                <a href="mailto:Foxandhoundstauponz@gmail.com" className="hover:text-accent transition-colors font-light text-xs break-all">Foxandhoundstauponz@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="text-lg font-black uppercase tracking-widest mb-6 border-b-4 border-accent pb-2 inline-block">Hours</h4>
                        <ul className="flex flex-col gap-4">
                            <li className="flex justify-between text-cream/70">
                                <span className="font-bold uppercase text-xs tracking-widest">Mon - Fri:</span>
                                <span className="font-light">11:00 AM - 10:00 PM</span>
                            </li>
                            <li className="flex justify-between text-cream/70">
                                <span className="font-bold uppercase text-xs tracking-widest">Sat - Sun:</span>
                                <span className="font-light">10:00 AM - 10:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center text-white/30 text-xs">
                    <p className="uppercase tracking-widest">&copy; {currentYear} Fox and Hounds Lakefront Pub. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
