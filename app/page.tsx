import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectFilter from "@/components/ProjectFilter";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import ScrollProgress from "@/components/ScrollProgress";
import AnimatedBackground from "@/components/AnimatedBackground";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen relative">
      <ScrollProgress />
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <ProjectFilter />
      <Testimonials />
      <Contact /> 
      <Footer />
    </main>
  );
}