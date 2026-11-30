import { useEffect } from "react";
import {
  FaBug,
  FaDatabase,
  FaMobile,
  FaPencilRuler,
  FaShoppingBag,
} from "react-icons/fa";
import { TfiWorld } from "react-icons/tfi";
import { SiFastapi } from "react-icons/si";
import { MdSecurity } from "react-icons/md";
import { FaChartSimple } from "react-icons/fa6";
import { motion, Variants } from "framer-motion";

const services = [
  {
    icon: <TfiWorld className="text-3xl text-purple-400" />,
    title: "Responsive Web Design",
    description:
      "I create fully responsive web designs that adapt seamlessly to all screen sizes and devices, ensuring a smooth user experience.",
  },
  {
    icon: <FaPencilRuler className="text-3xl text-purple-400" />,
    title: "Interactive UI Development",
    description:
      "I build interactive user interfaces with smooth animations and dynamic elements using modern React & Tailwind CSS.",
  },
  {
    icon: <SiFastapi className="text-3xl text-purple-400" />,
    title: "REST API Development",
    description:
      "I develop secure and scalable REST APIs that enable seamless data flow between client applications and backend systems.",
  },
  {
    icon: <FaDatabase className="text-3xl text-purple-400" />,
    title: "Database Architecture",
    description:
      "I design efficient database schemas to ensure optimized data storage, fast retrieval speeds, and high performance.",
  },
  {
    icon: <FaMobile className="text-3xl text-purple-400" />,
    title: "Progressive Web Apps",
    description:
      "I develop Progressive Web Apps (PWAs) that deliver fast, reliable, and native app-like user experiences on the web.",
  },
  {
    icon: <FaShoppingBag className="text-3xl text-purple-400" />,
    title: "E-Commerce Applications",
    description:
      "I build scalable e-commerce platforms featuring product management, secure payment gateway integrations, and optimized checkout.",
  },
  {
    icon: <FaBug className="text-3xl text-purple-400" />,
    title: "Maintenance & Bug Fixes",
    description:
      "I provide ongoing maintenance, code refactoring, and bug fixing to keep production web applications running reliably.",
  },
  {
    icon: <MdSecurity className="text-3xl text-purple-400" />,
    title: "Authentication & Security",
    description:
      "I implement token-based authentication systems, role access management, and data protection practices to safeguard apps.",
  },
  {
    icon: <FaChartSimple className="text-3xl text-purple-400" />,
    title: "Performance Optimization",
    description:
      "I optimize web applications to deliver lightning-fast load times, improved SEO scores, and smooth frame rates.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const Services = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 py-12 flex flex-col items-center">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold text-center mb-12 font-nunito"
      >
        Services
      </motion.h2>

      {/* Services Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="group relative bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] transition-all duration-300 flex flex-col items-center text-center justify-between"
          >
            {/* Top Icon Badge */}
            <div className="mb-6 p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:border-purple-400 transition-all duration-300">
              {service.icon}
            </div>

            {/* Title & Description */}
            <div className="flex flex-col items-center">
              <h3 className="text-xl font-bold text-white font-nunito mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;