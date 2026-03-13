"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center bg-transparent bg-hero-shapes overflow-hidden pt-20">
      <div className="container relative z-10 px-4 md:px-8 lg:px-12 mx-auto flex flex-col items-center text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-300">Available for new opportunities</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tight leading-[1] text-foreground mb-8 text-white"
        >
          Hi, I'm <span className="gradient-text">Jayesh Karadkhele</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl md:text-5xl font-bold text-white mb-8"
        >
          Java Developer & Full Stack Engineer
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-3xl text-lg md:text-xl text-gray-400 font-medium mb-12 leading-relaxed"
        >
          Passionate about building scalable software, solving complex problems, and continuously learning new technologies. DSA Enthusiast & Problem Solver.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a href="#projects">
            <Button size="lg" className="rounded-full bg-white text-black hover:bg-gray-200 transition-all px-8 h-14 text-base font-bold flex gap-2">
               View Projects <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
          <div className="flex gap-2">
            <a href="/Jayesh_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="rounded-l-full border-white/20 hover:bg-white/5 pl-8 pr-6 h-14 text-base font-bold backdrop-blur-sm flex gap-2 border-r-0">
                 Resume <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href="/Jayesh_Resume.pdf" download="Jayesh_Resume.pdf">
              <Button size="lg" variant="outline" className="rounded-r-full border-white/20 hover:bg-white/5 pl-4 pr-6 h-14 text-base font-bold backdrop-blur-sm flex items-center justify-center">
                 <Download className="w-5 h-5" />
              </Button>
            </a>
          </div>
          <a href="#contact">
            <Button size="lg" variant="outline" className="rounded-full border-white/20 hover:bg-white/5 px-8 h-14 text-base font-bold backdrop-blur-sm flex gap-2">
               Contact Me <Mail className="w-5 h-5" />
            </Button>
          </a>
        </motion.div>

        {/* Scroll Mouse Indicator */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1.5">
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-white"
            />
          </div>
        </div>

        {/* Social Links Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="absolute bottom-10 flex items-center gap-8"
        >
          <a href="https://github.com/Jayesh-karadkhele" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/jayesh-karadkhele-b04b50252" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:jaykaradkhele@gmail.com" className="text-gray-500 hover:text-white transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
