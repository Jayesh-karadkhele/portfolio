import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import GithubActivity from "@/components/GithubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent selection:bg-primary/30">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <GithubActivity />
      <Contact />
      <Footer />
    </main>
  );
}
