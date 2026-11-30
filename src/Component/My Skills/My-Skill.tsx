import React, { useEffect, useState, useRef } from "react";
import { FaBitbucket, FaGithub, FaGitlab, FaHtml5, FaJira, FaNodeJs, FaReact, FaTrello } from "react-icons/fa";
import { SiExpress, SiMongodb, SiRedux, SiReduxsaga, SiTypescript } from "react-icons/si";
import { RiTailwindCssLine, RiJavascriptFill, RiNextjsFill  } from "react-icons/ri";
import { motion } from "framer-motion";

const MySkill = () => {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ref = containerRef.current;
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const skillCard = (icon: JSX.Element, name: string) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center justify-center p-5 bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/60 rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all duration-300 group cursor-pointer"
    >
      <div className="text-5xl text-gray-400 group-hover:text-purple-400 transition-colors duration-300">
        {icon}
      </div>
      <div className="mt-3 text-gray-200 font-medium text-sm sm:text-base group-hover:text-white transition-colors duration-300">
        {name}
      </div>
    </motion.div>
  );

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      animate={mounted ? "visible" : "hidden"}
      variants={fadeInUp}
      className="w-full bg-transparent px-6 py-12 flex flex-col items-center gap-y-12 font-nunito"
    >
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center"
      >
        My Skills
      </motion.h2>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3  font-nunito">
          Basic Languages
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skillCard(<FaHtml5 />, "HTML & CSS")}
          {skillCard(<RiTailwindCssLine />, "Tailwind CSS")}
          {skillCard(<RiJavascriptFill />, "JavaScript")}
          {skillCard(<SiTypescript />, "TypeScript")}
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3">
          Programming Frameworks
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skillCard(<FaReact />, "React.js")}
          {skillCard(<FaReact />, "React Native")}
          {skillCard(<RiNextjsFill />, "Next.js")}
          {skillCard(<FaNodeJs />, "Node.js")}
          {skillCard(<SiExpress />, "Express.js")}
          
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3">
          State Management
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skillCard(<SiRedux />, "Redux Toolkit")}
          {skillCard(<SiReduxsaga />, "Redux-Saga")}
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3">
          Database
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skillCard(<SiMongodb />, "MongoDB")}
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3">
          Task & Code Management
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skillCard(<FaJira />, "Jira")}
          {skillCard(<FaTrello />, "Trello")}
          {skillCard(<FaBitbucket />, "Bitbucket")}
          {skillCard(<FaGitlab />, "GitLab")}
          {skillCard(<FaGithub />, "GitHub")}
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-200 mb-5 border-l-4 border-purple-500 pl-3">
          AI Tools
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {skillCard(<img src="/Ai_ChatGPT.webp" alt="ChatGPT" className="w-10 h-10 filter brightness-0 invert opacity-80 group-hover:opacity-100" />, "ChatGPT")}
          {skillCard(<img src="/Ai_github.webp" alt="Github Copilot" className="w-10 h-10 filter brightness-0 invert opacity-80 group-hover:opacity-100" />, "Github Copilot")}
          {skillCard(<img src="/Ai_cursor.webp" alt="Cursor AI" className="w-10 h-10 opacity-80 group-hover:opacity-100" />, "Cursor AI")}
          {skillCard(<img src="/Ai_gemini.webp" alt="Gemini AI" className="w-10 h-10 opacity-80 group-hover:opacity-100" />, "Gemini")}
        </div>
      </div>

      
    </motion.div>
  );
};

export default MySkill;