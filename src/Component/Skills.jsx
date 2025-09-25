import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";
import { SiMongodb, SiC, SiCplusplus, SiTailwindcss, SiExpress } from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl" /> },
  { name: "React", icon: <FaReact className="text-sky-400 text-5xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-5xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-5xl" /> },
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-5xl" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-5xl" /> },
  { name: "C", icon: <SiC className="text-blue-400 text-5xl" /> },
  { name: "C++", icon: <SiCplusplus className="text-indigo-400 text-5xl" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400 text-5xl" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-300 text-5xl" /> },
  { name: "Git & GitHub", icon: <><FaGitAlt className="text-red-500 text-4xl" /><FaGithub className="text-white text-4xl ml-2" /></> },
  { name: "Java", icon: <FaJava className="text-red-400 text-5xl" /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-6 py-16"
    >
      <div className="max-w-6xl w-full text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-10">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">Skills</span>
        </h1>
        </motion.h2>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: false, amount: 0.2 }}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center hover:scale-105 transform transition duration-300"
            >
              {skill.icon}
              <h3 className="mt-4 text-lg font-semibold">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
