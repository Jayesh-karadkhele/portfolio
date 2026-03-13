"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Network/Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay bg-cover bg-center brightness-150"
        style={{ backgroundImage: 'url("/images/tech-bg.png")' }}
      ></div>
      
      {/* Dot Grid Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
      
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black tracking-tight text-foreground uppercase mb-6"
          >
            Let's <span className="text-primary italic">Connect</span>
          </motion.h2>
          <p className="text-xl text-gray-500 font-medium">
             Have a project in mind? Let's build something exceptional together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          <div className="glass p-10 rounded-3xl shadow-2xl">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-gray-400 uppercase tracking-widest">Name</label>
                  <Input id="name" placeholder="John Doe" className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-600 focus-visible:ring-primary h-14 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-600 focus-visible:ring-primary h-14 rounded-xl" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold text-gray-400 uppercase tracking-widest">Subject</label>
                <Input id="subject" placeholder="Project Inquiry" className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-600 focus-visible:ring-primary h-14 rounded-xl" />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-gray-400 uppercase tracking-widest">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Tell me about your project..." 
                  className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-600 focus-visible:ring-primary min-h-[180px] resize-none rounded-xl" 
                />
              </div>

              <Button type="submit" size="lg" className="w-full text-base font-bold bg-primary text-primary-foreground hover:scale-[1.02] transition-transform h-14 rounded-xl shadow-lg shadow-primary/20">
                Send Message
              </Button>
            </form>
          </div>

          <div className="space-y-12 lg:pl-12">
             <div>
                <h3 className="text-3xl font-bold text-foreground mb-6 underline decoration-primary decoration-4 underline-offset-8">Information</h3>
                <p className="text-lg text-gray-500 leading-relaxed">
                   I'm always looking for new challenges and interesting projects. Whether you have a specific idea or just want to explore possibilities, don't hesitate to reach out.
                </p>
             </div>

             <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <Mail className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Email Me</p>
                      <a href="mailto:jaykaradkhele@gmail.com" className="text-xl font-bold text-foreground hover:text-primary transition-colors">jaykaradkhele@gmail.com</a>
                   </div>
                </div>

                <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                      <MapPin className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-xl font-bold text-foreground">Maharashtra, India</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
