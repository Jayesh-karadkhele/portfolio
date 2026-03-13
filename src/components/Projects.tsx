"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "SafarSathi",
    description: "An AI-powered trip planner designed to simplify travel across India. Features personalized itinerary generation and destination exploration.",
    image: "/projects/safarsathi.png",
    tags: ["React.js", "Python", "AWS DynamoDB", "AI"],
    github: "https://github.com/Jayesh-karadkhele/SafarSathi",
    demo: "#",
    category: "Full Stack"
  },
  {
    title: "StayInn",
    description: "A premium hotel and homestay booking platform with an efficient search system, room galleries, and secure user authentication.",
    image: "/projects/stayinn.png",
    tags: ["ReactJS", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/Na1an-Gu7ar/StayInn",
    demo: "#",
    category: "Full Stack"
  },
  {
    title: "AutoServe",
    description: "A bike servicing management system that streamlines maintenance scheduling, mechanic assignments, and service tracking.",
    image: "/projects/autoserve.png",
    tags: ["React", "Express.js", "MongoDB", "Management UI"],
    github: "https://github.com/aniketukey/AutoServe",
    demo: "#",
    category: "Full Stack"
  },
  {
    title: "Java Algorithm Visualizer",
    description: "An interactive educational tool that visualizes common sorting and pathfinding algorithms in real-time using Java Swing.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop",
    tags: ["Java", "Swing", "Algorithms", "DSA"],
    github: "#",
    demo: "#",
    category: "Java"
  }
];

const categories = ["All", "Java", "Full Stack", "Frontend", "Data Visualization"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-32 relative bg-[#0a0a0a] overflow-hidden border-t border-white/5">
      {/* Watermark Tech Background */}
      <div 
        className="absolute inset-0 opacity-[0.05] mix-blend-lighten bg-cover bg-fixed bg-center"
        style={{ backgroundImage: 'url("/images/about-tech.png")' }}
      ></div>

      <div className="absolute inset-0 pointer-events-none">
      
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-foreground uppercase mb-12 text-white">
            Selected <span className="text-primary">Work</span>
          </h2>
          
          <div className="flex flex-wrap gap-4 items-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                  activeCategory === category 
                    ? "bg-primary text-primary-foreground" 
                    : "glass text-gray-400 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-primary/10">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                     <a href={project.demo} target="_blank" rel="noopener noreferrer">
                       <Button size="icon" className="rounded-full w-12 h-12">
                          <Eye className="w-5 h-5" />
                       </Button>
                     </a>
                     <a href={project.github} target="_blank" rel="noopener noreferrer">
                       <Button size="icon" variant="secondary" className="rounded-full w-12 h-12">
                          <Github className="w-5 h-5" />
                       </Button>
                     </a>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{project.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 line-clamp-2 mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                     {project.tags.map(tag => (
                       <span key={tag} className="text-[10px] font-bold text-gray-400 border border-white/10 px-3 py-1 rounded-full uppercase">
                         {tag}
                       </span>
                     ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
