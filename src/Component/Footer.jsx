import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";

const Footer = () => {
  return (
   <footer className="w-full max-w-8xl py-6 bg-gray-900 text-white relative z-10">
  <div className="flex justify-center space-x-6">
    <a
      href="https://github.com/krharsh-code"
      target="_blank"
      rel="noopener noreferrer"
      className="cursor-pointer hover:text-emerald-400 transition-colors"
    >
      <FaGithub size={24} />
    </a>
    <a
      href="https://www.linkedin.com/in/kr-harsh-dev/"
      target="_blank"
      rel="noopener noreferrer"
      className="cursor-pointer hover:text-emerald-400 transition-colors"
    >
      <FaLinkedin size={24} />
    </a>
    <a
      href="https://www.instagram.com/kr__harsh/"
      target="_blank"
      rel="noopener noreferrer"
      className="cursor-pointer hover:text-emerald-400 transition-colors"
    >
      <FaInstagram size={24} />
    </a>
    <a
      href="mailto:hk5497697@gmail.com"
      className="cursor-pointer hover:text-emerald-400 transition-colors"
    >
      <FaEnvelope size={24} />
    </a>
  </div>
  <p className="mt-4 text-center text-sm text-gray-400">
    © {new Date().getFullYear()} Your Company. All rights reserved.
  </p>
</footer>
  );
};

export default Footer;
