import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import PDF from "/Parth_Dave_Resume.pdf";

const Resume: React.FC = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const handleDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = PDF;
    link.download = "Parth_Dave_Resume.pdf";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen w-full px-4 sm:px-6 py-12 flex flex-col items-center">
      {/* Page Title */}
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center mb-8 font-nunito"
      >
        Resume
      </motion.h2>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-10"
      >
        <button
          onClick={handleDownloadPDF}
          className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-500 text-white font-medium px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition duration-300 cursor-pointer"
        >
          <FaDownload />
          <span>Download Resume</span>
        </button>

        <a
          href={PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-purple-500/30 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-medium px-6 py-3 rounded-xl backdrop-blur-md transition duration-300"
        >
          <FaExternalLinkAlt className="text-sm" />
          <span>Open Fullscreen</span>
        </a>
      </motion.div>

      {/* PDF Viewer Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="w-full max-w-5xl hidden lg:block"
      >
        <div className="bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-4 shadow-2xl hover:border-purple-500/40 transition duration-300">
          <div className="w-full h-[800px] rounded-xl overflow-hidden bg-[#0d071d]">
            <object
              className="w-full h-full"
              data={`${PDF}#toolbar=0&navpanes=0&statusbar=0`}
              type="application/pdf"
            >
              <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-4">
                <p>Unable to display PDF preview inline.</p>
                <button
                  onClick={handleDownloadPDF}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Download Instead
                </button>
              </div>
            </object>
          </div>
        </div>
      </motion.div>

      {/* Mobile Fallback Card */}
      <div className="block lg:hidden w-full max-w-md bg-[#140b2a]/40 border border-purple-500/20 p-6 rounded-2xl text-center backdrop-blur-md">
        <p className="text-gray-300 text-sm mb-4">
          PDF previews are best viewed on desktop screens. Click below to view or download the document directly.
        </p>
        <button
          onClick={handleDownloadPDF}
          className="w-full inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium px-5 py-3 rounded-xl transition duration-300"
        >
          <FaDownload />
          <span>Download PDF</span>
        </button>
      </div>
    </div>
  );
};

export default Resume;