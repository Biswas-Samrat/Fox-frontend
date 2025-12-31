import React from "react";
import {
  Accessibility as Wheelchair,
  Wifi,
  Heart,
  ParkingCircle,
} from "lucide-react";

const Accessibility = () => {
  const features = [
    {
      icon: <Wheelchair size={24} />,
      text: "Wheelchair-accessible",
    },
    {
      icon: <Wifi size={24} />,
      text: "Free Wi-Fi",
    },
    {
      icon: <Heart size={24} />,
      text: "LGBTQ+ friendly",
    },
    {
      icon: <ParkingCircle size={24} />,
      text: "Free parking lot",
    },
  ];

  return (
    <section
      className="w-full py-12 px-6" // Removed rounded-t-[3rem] and md:rounded-t-[5rem]
      style={{ backgroundColor: "rgb(46, 59, 35)" }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-3 group transition-transform hover:scale-105"
            >
              {/* Icon Container */}
              <div
                className="p-4 rounded-2xl border border-white/5 transition-colors duration-300 bg-white/10 text-accent group-hover:bg-[rgb(255, 179, 0)] group-hover:text-white"
                /* group-hover:bg-[#FFFFE0] sets background to Light Yellow
                   group-hover:text-white sets the icon color to White
                */
              >
                {item.icon}
              </div>

              {/* Text */}
              <span className="text-white text-xs md:text-sm font-black uppercase tracking-widest leading-tight max-w-[150px]">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accessibility;
