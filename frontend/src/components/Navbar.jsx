import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Gallery", path: "/gallery" },
  ];

  const UBER_EATS_URL =
    "https://www.ubereats.com/nz/store/fox-%26-hounds/1CNFs54PXuquvBxxgQHvxA?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas";
  const BOOK_TABLE_URL =
    "https://www.restauranthub.co.nz/rh2/eats/in-region/waikato-region/in-city/taupo-district/in-suburb/taupo-central/fox-hounds-taupo/";
  const ADDRESS = "92 Roberts Street, Taupō 3330, New Zealand";

  return (
    <nav className="fixed w-full z-50 shadow-lg">
      {/* Address Top Bar */}
      <div
        style={{ backgroundColor: "rgb(101, 107, 71)" }}
        className="w-full py-2 px-4 border-b border-white/10"
      >
        <div className="container mx-auto flex justify-center items-center gap-2">
          <MapPin size={14} className="text-accent" />
          <span className="text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-center">
            {ADDRESS}
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white py-4 transition-all duration-300">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Fox and Hounds Logo"
                className="h-12 w-auto object-contain"
              />
              <span className="hidden sm:block text-2xl font-display font-black uppercase tracking-tighter text-forest">
                FOX <span className="text-accent">&</span> HOUNDS
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-black uppercase tracking-wider transition-all hover:text-accent ${
                    location.pathname === link.path
                      ? "text-accent"
                      : "text-forest"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={BOOK_TABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-black uppercase tracking-wider transition-all hover:text-accent text-forest"
              >
                Book a Table
              </a>
              <a
                href={UBER_EATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-forest px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest hover:bg-forest hover:text-white transition-all transform hover:scale-105"
              >
                Order Now
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-forest"
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-forest/5 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-black uppercase tracking-widest ${
                    location.pathname === link.path
                      ? "text-accent"
                      : "text-forest"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={BOOK_TABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-lg font-black uppercase tracking-widest text-forest hover:text-accent"
              >
                Book a Table
              </a>
              <a
                href={UBER_EATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="bg-accent text-forest px-6 py-4 rounded-full font-black text-center uppercase tracking-widest text-sm"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
