"use client";

export default function AppBackground() {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-[#0a0a0a]">
      {/* Professional Tech Background Image */}
      <div 
        className="absolute inset-0 opacity-[0.2] mix-blend-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/tech-bg.png")' }}
      ></div>
      
      {/* Decorative Gradients */}
      <div className="bg-colorful absolute inset-0 opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/30 to-[#0a0a0a]"></div>
      
      {/* Radial Mask for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_100%)] opacity-40"></div>

      {/* Floating Code Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.1] select-none font-mono text-xs">
        <div className="absolute top-[10%] left-[5%] animate-pulse rotate-12">{"<section />"}</div>
        <div className="absolute top-[25%] right-[10%] animate-bounce -rotate-12">{"{ Jayesh }"}</div>
        <div className="absolute bottom-[20%] left-[15%] animate-pulse -rotate-3 text-blue-400">{"public static void main(String[] args)"}</div>
        <div className="absolute bottom-[10%] right-[15%] animate-bounce rotate-6 text-purple-400">{"import { motion } from 'framer-motion'"}</div>
        <div className="absolute top-[45%] left-[85%] animate-pulse rotate-90 whitespace-nowrap">{"git commit -m 'feat: world-class'"}</div>
        <div className="absolute bottom-[45%] left-[5%] animate-bounce -rotate-90 whitespace-nowrap">{"npm install three"}</div>
      </div>
    </div>
  );
}
