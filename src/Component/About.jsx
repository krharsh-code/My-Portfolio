import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gray-900 text-white"
    >
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center md:items-stretch">
        
        {/* Left Side - Image */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}   // 👈 left to right
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="w-full md:w-1/2 flex justify-center items-center p-6"
        >
          <img
            src="/About.jpg"
            alt="About"
            className="rounded-xl shadow-lg w-72 sm:w-80 md:w-[400px] lg:w-[400px] object-cover"
          />
        </motion.div>

        {/* Right Side - About Text */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}   // 👈 left to right
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="w-full md:w-1/2 flex flex-col justify-center px-8 py-16 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">
            About <span className="text-transparent bg-clip-text bg-white">Me</span>  
        </h2>
         

        <div className="text-lg text-gray-300 leading-relaxed space-y-4">
  <p>
    Hi, I’m <span className="font-semibold text-emerald-400">Harsh Kumar Jha</span>, a passionate 
    <span className="font-semibold"> Full-Stack Developer</span> and Computer Science student at 
    <span className="font-semibold"> Chitkara University</span>. I specialize in transforming complex ideas into 
    scalable, efficient, and user-centric digital solutions that create real impact.
  </p>

  {/* <p>
    As a core member of <span className="font-semibold">CEED – Chitkara’s Startup Club</span>, I actively contribute 
    to planning and managing events that foster <span className="font-semibold">innovation, entrepreneurship, and collaboration</span> 
    within the student community.
  </p> */}

  <p>
    I thrive on <span className="font-semibold">continuous learning</span> and enjoy working at the intersection of 
    <span className="font-semibold"> technology, creativity, and problem-solving</span>—always seeking opportunities 
    to build, innovate, and inspire. 🚀
  </p>

  {/* Education Section */}
  <div className="mt-6 p-4 bg-gray-800 rounded-lg shadow-md">
    <h3 className="text-2xl font-bold text-emerald-400 mb-2">Education 🎓</h3>
    <p className="font-semibold">B.Tech in Computer Science</p>
    <p className="text-gray-400">Chitkara University</p>
    <p className="text-gray-400">2023 – 2027</p>
  </div>
</div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
