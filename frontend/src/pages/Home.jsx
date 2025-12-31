import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useSpring,
} from "framer-motion";
import SEOHead from "../components/SEOHead";
import DailySpecial from "../components/DailySpecial";
import Accessibility from "../components/Accessibility";
import RestaurantHighlights from "../components/RestaurantHighlights";
import Review from "../components/Review";

const Home = () => {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 1.2,
  });

  const y = useTransform(smoothProgress, [0, 1], [0, 180]);
  const textY = useTransform(smoothProgress, [0, 1], [0, 260]);
  const opacity = useTransform(smoothProgress, [0, 0.35], [1, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.08]);

  return (
    <div className="bg-cream overflow-hidden">
      <SEOHead
        title="Fox and Hounds | Home"
        description="Experience the best lakefront vibes with great food and even better views."
      />

      {/* ================= HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ y, scale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src="/hero.png"
            alt="Fox and Hounds Hero"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-forest/20" />
        </motion.div>

        <motion.div
          style={{ opacity, y: textY }}
          className="relative z-10 text-center will-change-transform"
        ></motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
          <div className="w-1 h-20 bg-gradient-to-b from-accent to-transparent" />
        </div>
      </section>

      {/* ================= INTERSTITIAL ================= */}
      <section className="relative z-20 bg-forest py-32 -mt-1">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-9xl font-display font-black text-accent uppercase leading-tight mb-8">
              Experience the Best English Pub Vibes
            </h2>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12">
              <Link
                to="/menu"
                className="bg-accent text-forest px-12 py-5 rounded-full font-black text-xl tracking-widest hover:bg-white transition-all"
              >
                FULL MENU
              </Link>

              <Link
                to="/gallery"
                className="border-4 border-white text-white px-12 py-5 rounded-full font-black text-xl tracking-widest hover:bg-white hover:text-forest transition-all"
              >
                EXPLORE OUR FAVES
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= DAILY SPECIAL SECTION ================= */}
      {/* Placed here as requested, under the menu/explore buttons */}
      <DailySpecial />
      <Accessibility />
      <RestaurantHighlights />
      <Review />

      {/* ================= LOCATION SECTION ================= */}
      {/* ================= LOCATION SECTION ================= */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-6xl md:text-8xl font-display font-black text-forest uppercase leading-tight mb-8">
                FIND <br />{" "}
                <span className="text-accent text-7xl md:text-9xl">
                  US HERE
                </span>
              </h2>
              <p className="text-xl text-forest/70 font-light leading-relaxed mb-10 max-w-lg">
                Located in the heart of Taupō, we're your premier lakefront
                destination for English vibes and great food.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 items-start text-forest">
                  <div className="bg-accent p-3 rounded-xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-black uppercase tracking-widest text-lg">
                      Our Address
                    </h4>
                    <p className="opacity-70">
                      92 Roberts Street, Taupō 3330, New Zealand
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-cream">
              <iframe
                // Updated src with the correct embed URL for Fox & Hounds, Taupō
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2984.733562479006!2d176.0708919766487!3d-38.69031827176974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d6be39a87b237cf%3A0xc5535b0c628261c2!2sFox%20%26%20Hounds!5e0!3m2!1sen!2snz!4v1700000000000!5m2!1sen!2snz"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const GridItem = ({ src, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
      className={`relative overflow-hidden group ${
        index % 2 !== 0 ? "md:translate-y-24" : ""
      }`}
    >
      <div className="aspect-[4/5] overflow-hidden rounded-2xl">
        <img
          src={src}
          alt="Menu item"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-forest/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

export default Home;
