import Contact from "@/components/Contact"; // Add Contact
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services /> {/* Add the component here */}
      <Portfolio />
    
      <Contact /> 
      <Footer />
    </main>
  );
}