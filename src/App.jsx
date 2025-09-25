import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Component/Home'
import Navbar from './Component/Navbar'
import About from './Component/About'
import Skills from './Component/Skills'
import Project from './Component/Project'
import Contact from './Component/Contact'
import Footer from './Component/Footer'
import ParticleBackground from './Component/ParticleBackground'
function App() {
  const [count, setCount] = useState(0)

return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        {/* Fallback for white flash */}
        <div className="fixed inset-0" />

        {/* Particle background */}
        <ParticleBackground />

        {/* Content */}
        <Navbar />
        <Home />
         <About />
         <Skills />
        <Project />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
export default App
