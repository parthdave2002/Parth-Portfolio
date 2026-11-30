import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaAward } from "react-icons/fa";

// Adjust path depending on your bundler (Vite / CRA serve public files directly from root)
const HRcertificate = "/frontend_developer_react certificate_page-0001.jpg";

const certificatesList = [
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    image: HRcertificate,
    date: "Certified",
  },
];

const Certificate = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen w-full px-4 sm:px-6 py-12 flex flex-col items-center">
      {/* Section Header */}
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center mb-12 font-nunito"
      >
        Certifications
      </motion.h2>

      {/* Certificates Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {certificatesList.map((cert, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -6 }}
            className="group bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 rounded-2xl overflow-hidden shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-all duration-300 flex flex-col"
          >
            {/* Image Preview Container */}
            <div className="relative w-full h-56 bg-[#0d071d] overflow-hidden">
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140b2a] via-transparent to-transparent opacity-80" />
              
              {/* Overlay Action */}
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-purple-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm text-white font-medium gap-2"
              >
                <span>View Full Certificate</span>
                <FaExternalLinkAlt className="text-sm" />
              </a>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col flex-grow justify-between bg-[#140b2a]/60">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FaAward className="text-purple-400 text-lg" />
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
                    {cert.issuer}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white font-nunito">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 pt-4 border-t border-purple-500/10 flex justify-between items-center text-xs text-gray-400">
                <span>Status: {cert.date}</span>
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 transition-colors inline-flex items-center gap-1 font-medium"
                >
                  Expand <FaExternalLinkAlt className="text-[10px]" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Certificate;