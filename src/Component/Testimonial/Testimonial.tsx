import React, { useState, useEffect } from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { motion } from "framer-motion";

interface TestimonialProp {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
  image: string;
}

const testimonials: TestimonialProp[] = [
  {
    id: 1,
    name: "Raju Poriya",
    role: "Frontend Developer",
    message:
      "Working with Parth was smooth and super productive. His code quality and attention to detail really stood out. Definitely someone you can rely on!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Devarshi Trivedi",
    role: "Frontend Developer",
    message:
      "Very professional and excellent support throughout the project. Parth delivered the project exactly as expected — clean, optimized, and on time.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/28.jpg",
  },
  {
    id: 3,
    name: "Rupa Shukla",
    role: "Backend Developer",
    message:
      "Fantastic job! His problem-solving skills are excellent! Parth handled complex features with ease and delivered better results than we anticipated.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 4,
    name: "Deepak Pradhan",
    role: "Frontend Developer",
    message:
      "Great communication, Very professional and always ready to help. Parth wrote clean, scalable code and made sure everything worked perfectly.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    id: 5,
    name: "Akshay Kadiya",
    role: "Backend Developer",
    message:
      "Amazing experience working with Parth. He delivered high-quality work and even suggested improvements that made the project better.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 6,
    name: "Neha Patel",
    role: "Quality Assurance",
    message:
      "Amazing quality and support. Highly recommend to anyone looking for excellent results.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    id: 7,
    name: "Priyanka Thakkar",
    role: "Project Manager",
    message:
      "A dependable developer who always delivers on time. Parth handled the project efficiently and communicated clearly throughout.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const Testimonial: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 py-12 flex flex-col items-center overflow-hidden">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center mb-12 font-nunito"
      >
        Testimonials
      </motion.h2>

      {/* Marquee Track */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full max-w-7xl relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Side Gradients for Seamless Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-[#0f0715] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-[#0f0715] to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden py-4">
          <div
            className={`flex gap-6 transition-all ease-linear ${
              isHovered ? "[animation-play-state:paused]" : ""
            }`}
            style={{
              animation: "marqueeScroll 35s linear infinite",
            }}
          >
            {/* Duplicated List for Endless Loop */}
            {[...testimonials, ...testimonials].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-72 sm:w-80 flex-shrink-0 bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 rounded-2xl p-6 shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Quote & Rating */}
                  <div className="flex justify-between items-center mb-4">
                    <FaQuoteLeft className="text-purple-400/40 text-2xl" />
                    <div className="flex text-amber-400 gap-1 text-sm">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 whitespace-normal">
                    "{item.message}"
                  </p>
                </div>

                {/* User Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-purple-500/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/50"
                  />
                  <div className="text-left">
                    <h3 className="text-white font-bold text-sm font-nunito">
                      {item.name}
                    </h3>
                    <span className="text-xs text-purple-300/80">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Embedded CSS for Pure Animation Smoothness */}
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Testimonial;