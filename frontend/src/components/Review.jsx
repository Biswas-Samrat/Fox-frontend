import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ReviewsCarousel = () => {
  const reviews = [
    {
      name: "Allan & Rose Hansen",
      comment:
        "This was one of the nicest dinners we have ever had, starting with amazing salt and pepper calamari.",
    },
    {
      name: "Kerry-Anne Lindner",
      comment:
        "Despite the pub being full, the helpful staff made quick accommodations for our last minute dinner decision tonight.",
    },
    {
      name: "Jane Rochester",
      comment:
        "Highly recommend the delicious creamy chicken and fresh green salad; the portions were very generous and tasted great.",
    },
    {
      name: "Megan Cheshire",
      comment:
        "A gorgeous British pub with great food and service that truly makes you feel like you are in England.",
    },
    {
      name: "Lydia Wong",
      comment:
        "The pork belly starter is definitely a must order here, providing excellent credit where credit is truly due.",
    },
    {
      name: "Logan Perfect",
      comment:
        "We received amazing service from an awesome waiter who was very lovely, friendly, smiley, and extremely helpful tonight.",
    },
    {
      name: "Dane Marcus",
      comment:
        "A cosy and friendly establishment featuring an eclectic variety of dishes like the delicious bangers and mash sausages.",
    },
    {
      name: "Gavin Brunton",
      comment:
        "This is the best seafood chowder I have ever had, combined with amazing friendly service and handy location.",
    },
    {
      name: "Brian Collins",
      comment:
        "All four of us loved the superb food and big generous servings; we will definitely be going back soon.",
    },
    {
      name: "Devils Advocate",
      comment:
        "Visited on a cold Thursday night and enjoyed a nice warm lamb shank to heat up the stomach.",
    },
  ];

  const [index, setIndex] = useState(0);

  // Automatically move to the next review every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div
      style={{ backgroundColor: "rgb(46, 59, 35)" }}
      className="py-16 px-4 flex flex-col items-center justify-center overflow-hidden"
    >
      <h2 className="text-3xl font-bold text-white mb-12 uppercase tracking-widest">
        Customer Reviews
      </h2>

      <div className="relative w-full max-w-2xl h-64 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute bg-white p-8 rounded-2xl shadow-xl text-center border-b-4 border-gray-400"
          >
            {/* 5 Star Rating */}
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-500 text-2xl">
                  ★
                </span>
              ))}
            </div>

            {/* Comment */}
            <p className="text-xl italic text-gray-700 mb-6 leading-relaxed">
              "{reviews[index].comment}"
            </p>

            {/* User Name */}
            <h4 className="text-lg font-bold text-gray-900">
              — {reviews[index].name}
            </h4>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Dots */}
      <div className="flex gap-2 mt-8">
        {reviews.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              i === index ? "bg-gray-800 w-6" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ReviewsCarousel;
