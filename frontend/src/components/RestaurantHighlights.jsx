import React from "react";
import { motion } from "framer-motion";

// 1. Import your local image
// Since your file is in ../assets/Atmosphere.jpg relative to this component
import atmosphereImg from "../assets/Atmosphere.jpg";

const RestaurantShowcase = () => {
  const data = [
    {
      id: 1,
      title: "Service & Availability",
      text: "Experience full-service dining tailored to your schedule. We offer Brunch, Lunch, and Dinner with professional table service. Whether you prefer to dine-in, take away, or have your meal delivered, we provide flexible options for every craving.",
      image: "https://images.unsplash.com/photo-1723744910051-da35a92321af?w=600&auto=format&fit=crop&q=60",
      reverse: false,
    },
    {
      id: 2,
      title: "Atmosphere & Community",
      text: "Step into a trendy yet cosy environment designed for everyone. We pride ourselves on being a family-friendly, LGBTQ+ friendly, and transgender safe space. It is the perfect casual spot for tourists and groups to gather and feel at home.",
      // 2. Use the imported variable here
      image: atmosphereImg, 
      reverse: true,
    },
    {
      id: 3,
      title: "Premium Amenities",
      text: "Enjoy our unique highlights including a warm fireplace and live sports. We offer an exceptional selection of cocktails, wines, and craft beers to pair with our great desserts. Stay connected with free high-speed Wi-Fi throughout the venue.",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
      reverse: false,
    },
  ];

  const imageVariants = {
    hidden: (reverse) => ({
      opacity: 0,
      x: reverse ? 100 : -100,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div
      style={{ backgroundColor: "#c6cda4" }}
      className="min-h-screen py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-32">
        {data.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col md:flex-row items-center gap-10 md:gap-20 ${
              item.reverse ? "md:flex-row-reverse" : ""
            }`}
          >
            <motion.div
              className="w-full md:w-1/2"
              custom={item.reverse}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={imageVariants}
            >
              <img
                src={item.image}
                alt={item.title}
                className="rounded-3xl shadow-2xl w-full h-[350px] md:h-[450px] object-cover"
              />
            </motion.div>

            <motion.div
              className="w-full md:w-1/2 text-center md:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6 font-sans">
                {item.title}
              </h2>
              <p className="text-xl text-gray-800 leading-relaxed font-medium">
                {item.text}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantShowcase;