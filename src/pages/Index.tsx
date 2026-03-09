import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import CodingPlatformSection from "@/components/CodingPlatformSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { motion } from "framer-motion";
import spaceImg from "@/assets/space-illustration.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background bg-grid">
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <CodingPlatformSection />
      <AboutSection />
      <ContactSection />

      {/* Space illustration above footer */}
      <motion.div
        className="flex justify-center px-6 py-16"
        initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.img
          src={spaceImg}
          alt="Space exploration illustration"
          className="max-w-4xl w-full rounded-2xl shadow-2xl shadow-primary/10"
          loading="lazy"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
      </motion.div>

      <footer className="py-8 text-center text-muted-foreground text-sm border-t border-border">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          © 2025 Rohit Kumar. All rights reserved.
        </motion.p>
      </footer>
    </div>
  );
};

export default Index;