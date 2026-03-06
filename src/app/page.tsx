import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FeaturedIn from "@/components/FeaturedIn";
import Content from "@/components/Content";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedIn />
      <About />
      <Services />
      <Testimonials />
      <Content />
      <FinalCTA />
      <Footer />
    </main>
  );
}
