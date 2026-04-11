import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkExperience from "@/components/WorkExperience";
import Projects from "@/components/Projects";
import MoreProductionWork from "@/components/MoreProductionWork";
import Community from "@/components/Community";
import Skills from "@/components/Skills";
import SoftSkills from "@/components/SoftSkills";
import Philosophy from "@/components/Philosophy";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WorkExperience />
      <Projects />
      <MoreProductionWork />
      <Community />
      <Skills />
      <SoftSkills />
      <Philosophy />
      <Publications />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
