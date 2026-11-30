import { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const projectList = [
  {
    projects: [
      {
        name: "Purple PRN : On-Demand Healthcare Shift Portal",
        skills: ["React", "Typescript", "TailwindCSS", "Redux Toolkit", "Gitlab"],
        points: [
          "Actively engaged in daily scrum meetings, sprint planning sessions, and progress updates.",
          "Designed and crafted an intuitive User Interface using React, HTML, Tailwind CSS, and JavaScript.",
          "Successfully integrated a dynamic menu WordPress.",
          "Created list modules and given access to roles.",
          "Implemented API bindings for seamless communication with the server.",
          "Proactively identified and resolved software bugs.",
          "Conducted weekly client demonstrations to showcase newly developed features."
        ]
      },
      {
        name: "DateBook AI : Online Dating Application",
        skills: ["React", "Typescript", "TailwindCSS", "Redux Toolkit", "Gitlab"],
        points: [
          "Actively engaged in daily scrum meetings, sprint planning sessions, and progress updates.",
          "Designed and crafted an intuitive User Interface using React, HTML, Tailwind CSS, and JavaScript.",
          "Successfully integrated a dynamic menu WordPress.",
          "Created list modules and given access to roles.",
          "Implemented API bindings for seamless communication with the server.",
          "Proactively identified and resolved software bugs.",
          "Conducted weekly client demonstrations to showcase newly developed features."
        ]
      },
      {
        name: "CRM With Dialer : customer relationship management system integrated with a calling solution",
        skills: ["React", "TailwindCSS", "Typescript", "Redux-Saga", "Node", "MongoDB", "Trello"],
        points: [
          "Actively engaged in daily scrum meetings, sprint planning sessions, and progress updates.",
          "Designed and crafted an intuitive User Interface using React, HTML, Tailwind CSS, and JavaScript.",
          "Successfully integrated a dynamic menu WordPress.",
          "Created list modules and given access to roles.",
          "Implemented API bindings for seamless communication with the server.",
          "Proactively identified and resolved software bugs.",
          "Conducted weekly client demonstrations to showcase newly developed features."
        ]
      },
      {
        name: "KarmBees : Motivational social platform",
        skills: ["HTML", "CSS", "Javascript", "React", "Redux-Saga", "Bitbucket", "Jira"],
        points: [
          "Actively engaged in daily scrum meetings, sprint planning sessions, and progress updates.",
          "Designed and crafted an intuitive User Interface using React, HTML, Tailwind CSS, and JavaScript.",
          "Successfully integrated a dynamic menu WordPress.",
          "Created list modules and given access to roles.",
          "Implemented API bindings for seamless communication with the server.",
          "Proactively identified and resolved software bugs.",
          "Conducted weekly client demonstrations to showcase newly developed features."
        ]
      },
      {
        name: "ETIMS : Employee Training Management System",
        skills: ["HTML", "CSS", "Javascript", "React", "Redux-Saga", "Bitbucket", "Jira"],
        points: [
          "Actively engaged in daily scrum meetings, sprint planning sessions, and progress updates.",
          "Designed and crafted an intuitive User Interface using React, HTML, Tailwind CSS, and JavaScript.",
          "Successfully integrated a dynamic menu WordPress.",
          "Created list modules and given access to roles.",
          "Implemented API bindings for seamless communication with the server.",
          "Proactively identified and resolved software bugs.",
          "Conducted weekly client demonstrations to showcase newly developed features."
        ]
      }
    ]
  }
];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Project = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-transparent w-full px-4 sm:px-6 py-12 flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text text-4xl sm:text-5xl font-bold pb-8 text-center font-nunito"
      >
        Projects
      </motion.h2>

      <div className="w-full max-w-5xl flex flex-col gap-8">
        {projectList.map((company) =>
          company.projects.map((project, pIdx) => (
            <motion.div
              key={pIdx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeInUp}
              className="bg-[#140b2a]/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.15)] transition-all duration-300"
            >
              {/* Project Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white font-nunito mb-4">
                {project.name}
              </h3>

              {/* Skills Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm font-semibold text-purple-300 mr-2">
                  Skills &amp; Tools:
                </span>
                {project.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs sm:text-sm px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3">
                {project.points.map((point, ptIdx) => (
                  <li key={ptIdx} className="flex items-start gap-3 text-gray-300 text-sm sm:text-base">
                    <div className="p-1 rounded-full bg-purple-500/20 text-purple-400 mt-1 flex-shrink-0">
                      <FaCheck className="text-xs" />
                    </div>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Project;