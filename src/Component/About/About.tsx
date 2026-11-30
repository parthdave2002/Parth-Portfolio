import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaDownload, FaGithub, FaInstagram, FaLinkedinIn, FaCheck, FaCode, FaLayerGroup, FaMobileAlt } from "react-icons/fa";

const About = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const specialties = [
    {
      icon: <FaCode className="text-2xl text-purple-400" />,
      title: "Frontend Development",
      description:
        "Building pixel-perfect, responsive web interfaces using React, TypeScript, and modern Tailwind CSS design systems.",
    },
    {
      icon: <FaLayerGroup className="text-2xl text-purple-400" />,
      title: "State & API Integration",
      description:
        "Managing complex application flow with Redux Toolkit / Redux-Saga and connecting robust backend REST services.",
    },
    {
      icon: <FaMobileAlt className="text-2xl text-purple-400" />,
      title: "UI/UX & Accessibility",
      description:
        "Crafting smooth animations, intuitive navigation flows, and optimal visual experiences for all viewport sizes.",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className=" w-full px-6 py-16 flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center mb-12 font-nunito"
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold leading-tight text-white font-nunito mb-6">
              Passionate &amp; Creative <br />
              <span className="text-purple-400">Web Developer</span>
            </h1>

            <p className="mt-4 text-gray-300 max-w-xl text-base sm:text-lg">
              I’m Web Developer who writes code, fixes bugs, and sometimes even sleeps 😴.
            </p>

            <ul className="mt-6 space-y-4 max-w-lg">
              <li className="flex items-start gap-3 text-gray-300">
                <div className="p-1 rounded-full bg-purple-500/20 text-purple-400 mt-1">
                  <FaCheck className="text-xs" />
                </div>
                <span className="text-sm sm:text-base">
                  I build fast and responsive web apps using modern tech — and I even make them look good (my code, not my face 😄).
                </span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <div className="p-1 rounded-full bg-purple-500/20 text-purple-400 mt-1">
                  <FaCheck className="text-xs" />
                </div>
                <span className="text-sm sm:text-base">
                  If you like clean code, good vibes, and someone who doesn’t run away from merge conflicts… we’ll get along great 🤝💙.
                </span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <div className="p-1 rounded-full bg-purple-500/20 text-purple-400 mt-1">
                  <FaCheck className="text-xs" />
                </div>
                <span className="text-sm sm:text-base">
                  When I’m not coding, I’m probably debugging my life decisions or searching for that missing semicolon ; 🤦‍♂️ <br />
                  Bugs fixed? Infinity ♾️. Bugs created? Also infinity ♾️😂
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex justify-center md:justify-end"
          >
            <div className="w-[25rem] backdrop-blur-md rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300">
              <div className="w-full h-80 overflow-hidden relative">
                <img src="/5154267.webp" alt="Parth" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140b2a] via-transparent to-transparent opacity-80" />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-white">Parth Dave</h3>
                <p className="text-purple-400 mt-1 text-sm font-medium">Software Developer</p>
              </div>
              <div className="p-4 justify-center text-center border-t border-purple-500/10 flex gap-x-4 bg-purple-950/20">
                <a
                  href="https://github.com/xxxx"
                  className="border border-purple-500/30 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/30 text-purple-300 p-2.5 rounded-full transition duration-300"
                >
                  <FaGithub className="text-base" />
                </a>
                <a
                  href="https://www.linkedin.com/in/xxxx/"
                  className="border border-purple-500/30 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/30 text-purple-300 p-2.5 rounded-full transition duration-300"
                >
                  <FaLinkedinIn className="text-base" />
                </a>
                <a
                  href="https://www.instagram.com/aaaaa"
                  className="border border-purple-500/30 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/30 text-purple-300 p-2.5 rounded-full transition duration-300"
                >
                  <FaInstagram className="text-base" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

                <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="pt-8 border-t border-purple-500/10"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white font-nunito mb-8 text-center">
            What I Focus On
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialties.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#140b2a]/40 border border-purple-500/20 hover:border-purple-500/40 p-6 rounded-2xl backdrop-blur-md shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all duration-300 flex flex-col items-start"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 mb-4">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white font-nunito mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;