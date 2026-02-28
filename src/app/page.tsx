import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import MoreProductionWork from "@/components/MoreProductionWork";
import Community from "@/components/Community";
import Skills from "@/components/Skills";
import Philosophy from "@/components/Philosophy";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <MoreProductionWork />
      <Community />
      <Skills />
      <Philosophy />
      <Publications />
      <Contact />
      <Footer />
    </>
  );
}
