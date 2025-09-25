// src/components/ParticleBackground.jsx
import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticleBackground = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <div className="absolute inset-0 z-[-1]">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "#0f172a" }, // Dark space background
          fpsLimit: 60,
          particles: {
            number: { value: 100, density: { enable: true, area: 1000 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.7, random: true },
            size: { value: { min: 1, max: 3 }, random: true },
            move: { enable: true, speed: 0.5, random: true, outModes: "out" },
            links: { enable: false },
            // glowing big circle
            twinkle: { particles: { enable: true, color: "#ffffff", frequency: 0.01, opacity: 1 } },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              repulse: { distance: 150, duration: 0.5 },
              push: { quantity: 4 },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
};

export default ParticleBackground;
