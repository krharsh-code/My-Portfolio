import React from "react";
import { FiDownload } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";

const HeroSection = () => {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/Harsh_Kumar_Jha_Resume.pdf";
    link.download = "Harsh_Kumar_Jha_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGetInTouch = () => {
    document.getElementById("Contact").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen text-white flex items-center justify-center px-6 py-10">
      
      {/* Desktop Layout */}
      <div className="hidden md:flex max-w-7xl w-full mx-auto flex-row items-center justify-between">
        
        {/* Left Content */}
        <div className="md:w-1/2 lg:w-2/5 px-4 text-left">
         
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl lg:text-6xl font-extrabold leading-tight mb-4"
          >
            Hello, I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 whitespace-nowrap">
            Harsh Kumar Jha
          </span>

          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl lg:text-4xl font-semibold text-blue-300 mb-4"
          >
            Software Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-300 text-lg mb-8 max-w-md"
          >
            Your Technical Partner for Building Market-Ready SaaS & E-commerce Platforms.
          </motion.p>

          {/* Buttons */}
          <div className="flex space-x-4 mb-6">
            <button
              onClick={handleDownloadCV}
              className="bg-gradient-to-r from-emerald-400 to-green-400 hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-full transition-transform duration-300 flex items-center justify-center shadow-lg shadow-blue-900/40 hover:-translate-y-1"
            >
              <FiDownload className="mr-2 " /> Download Resume
            </button>
            <button
              onClick={handleGetInTouch}
              className="bg-transparent border-2 border-white text-white font-medium py-3 px-6 rounded-full transition-transform duration-300 flex items-center justify-center shadow-lg shadow-white/20 hover:-translate-y-1"
            >
              Get In Touch
            </button>
          </div>

         {/* Social Links */}
          <div className="flex space-x-6 text-4xl">
            <a href="https://github.com/krharsh-code" target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-400 transition-colors ">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kr-harsh-dev/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-400 transition-colors">
              <FaLinkedin />
            </a>
            <a href="mailto:hk5497697@gmail.com" className="text-white hover:text-green-400 transition-colors">
              <MdEmail />
            </a>
          </div>
        </div>

        {/* Right Image */}
    <div className="md:w-1/2 lg:w-3/5 flex justify-center items-center">
        {/* Motion div for floating effect */}
        <motion.div
          className="relative w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden border-4 border-white  shadow-2xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src="/Home.jpg"
            alt="Harsh Kumar"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col items-center text-center w-full px-6 pt-22">
        {/* Profile Image */}
       <div className="md:w-1/2 lg:w-3/5 flex justify-center items-center">
          {/* Motion div for floating effect */}
          <motion.div
            className="relative w-[350px] h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="/Home.jpg"
              alt="Harsh Kumar"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>


        {/* Name */}
        <h1 className="text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">
          Harsh kumar Jha
        </h1>

        {/* Role */}
        <h2 className="text-2xl font-semibold text-blue-300 mb-6">
          Software Developer
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-base mb-8 max-w-xs mx-auto">
          Your Technical Partner for Building Market-Ready SaaS & E-commerce Platforms.
        </p>

        {/* Buttons */}
        <div className="flex space-x-4 mb-10 justify-center w-full max-w-xs">
          <button
            onClick={handleDownloadCV}
            className="cursor-pointer bg-blue-600 hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-full transition-transform duration-300 flex items-center justify-center shadow-lg shadow-black-500 hover:-translate-y-1 text-sm w-full"
          >
            <FiDownload className="mr-2" /> Download Resume
          </button>
          <button
            onClick={handleGetInTouch}
            className=" cursor-pointer bg-transparent border-2 border-white text-white font-medium py-3 px-6 rounded-full transition-transform duration-300 flex items-center justify-center shadow-lg shadow-white/40 hover:-translate-y-1 text-sm w-full"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="flex space-x-8 text-5xl justify-center mb-12">
          <a href="https://github.com/krharsh-code/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-400 transition-colors">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/kr-harsh-dev/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
            <FaLinkedin />
          </a>
          <a href="mailto:yourmail@gmail.com" className="text-white hover:text-red-400 transition-colors">
            <MdEmail />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
