import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-white/10 relative z-10 bg-background">
      <div className="container px-4 md:px-8 lg:px-12 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-gray-400 text-sm">
          © {currentYear} Jayesh Karadkhele. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="https://github.com/Jayesh-karadkhele" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/jayesh-karadkhele-b04b50252" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:jaykaradkhele@gmail.com" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
