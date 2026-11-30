import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const MyEducation = () => {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const skills = [
    { name: "HTML", value: 85, color: "bg-orange-400" },
    { name: "Tailwind CSS", value: 85, color: "bg-purple-400" },
    { name: "Javascript", value: 80, color: "bg-yellow-400" },
    { name: "Typescript", value: 80, color: "bg-blue-400" },
    { name: "React JS", value: 90, color: "bg-purple-500" },
    { name: "Node JS", value: 50, color: "bg-green-500" },
    { name: "Express JS", value: 75, color: "bg-gray-400" },
    { name: "Mongodb", value: 50, color: "bg-emerald-500" },
  ];

  const education = [
    {
      year: "2019 - 2022",
      title: "BCA (Bachelor of Computer Applications)",
      place: "JG College of Computer Application",
    },
    {
      year: "2018 - 2019",
      title: "HSC (Higher Secondary School Certificate)",
      place: "Swaminarayan School",
    },
    {
      year: "2016 - 2017",
      title: "SSC (Secondary School Certificate)",
      place: "Rachna High School",
    },
  ];

  const experience = [
    {
      title: "REACT.JS DEVELOPER",
      year: "2024 - Present",
      place: "CMARIX",
    },
    {
      title: "REACT.JS DEVELOPER",
      year: "2023 - 2024",
      place: "Agrovikas Agritech PVT LTD",
    },
    {
      title: "REACT.JS DEVELOPER",
      year: "2022 - 2023",
      place: "Avanzar Solution",
    },
  ];

  return (
    <motion.div 
      ref={containerRef} 
      initial="hidden" 
      animate={mounted ? "visible" : "hidden"} 
      variants={fadeInUp} 
      className="w-full bg-transparent px-6 py-12 flex flex-col items-center gap-y-10"
    >
      <motion.h2 
        initial={{ opacity: 0, y: -50 }} 
        animate={mounted ? { opacity: 1, y: 0 } : {}} 
        transition={{ duration: 0.8 }} 
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center font-nunito"
      > 
        Education / Skills
      </motion.h2>

      <div className="w-full max-w-7xl px-2 py-3 lg:flex lg:justify-between gap-12">
        {/* Left Column: Skills Progress Bars */}
        <div className="lg:w-1/2 w-full">
          <div className="flex justify-center mb-8">
            <div className="px-6 py-2 text-lg font-medium border border-purple-500/40 rounded-xl bg-purple-600/30 text-purple-200 backdrop-blur-md shadow-lg ">
              My Skills
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-gray-200 text-sm sm:text-base">{skill.name}</span>
                  <span className="font-medium text-gray-300 text-sm sm:text-base">{skill.value}%</span>
                </div>
                {/* Translucent background bar */}
                <div className="w-full bg-[#1e1338]/80 rounded-full h-2.5 p-[1px] border border-purple-500/10">
                  <div
                    className={`${skill.color} h-2 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(168,85,247,0.3)]`}
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Experience / Education Toggle */}
        <div className="lg:w-1/2 w-full mt-10 lg:mt-0">
          <div className="flex justify-center mb-8">
            <div className="p-1 bg-[#140b2a]/60 border border-purple-500/20 rounded-xl backdrop-blur-md flex">
              <button
                className={`px-6 py-2 text-base sm:text-lg font-medium rounded-lg transition-all duration-300 ${
                  activeTab === "experience" 
                    ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]" 
                    : "text-gray-400 hover:text-white"
                }`}
                onClick={() => setActiveTab("experience")}
              > 
                Experience 
              </button>
              <button 
                className={`px-6 py-2 text-base sm:text-lg font-medium rounded-lg transition-all duration-300 ${
                  activeTab === "education" 
                    ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]" 
                    : "text-gray-400 hover:text-white"
                }`}
                onClick={() => setActiveTab("education")}
              >  
                Education  
              </button>
            </div>
          </div>

          {/* Cards Container */}
          <div className="grid gap-5">
            {(activeTab === "experience" ? experience : education).map((item, i) => (
              <div 
                key={i} 
                className="bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 text-white p-5 rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:bg-[#1a0e38]/60 transition-all duration-300"
              >
                <h4 className="text-purple-400 text-sm font-medium mb-1">{item.year}</h4>
                <p className="text-xl font-bold text-gray-100">{item.place}</p>
                <h3 className="text-sm text-gray-400 mt-1">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default MyEducation;