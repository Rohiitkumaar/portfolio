import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import CodingPlatformSection from "@/components/CodingPlatformSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import spaceImg from "@/assets/space-illustration.png";
import { Helmet } from "react-helmet-async";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { href: "https://github.com/Rohiitkumaar", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/rohit-kumar-14299b253", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:rohitkumarverma289@gmail.com", icon: Mail, label: "Email" },
];

const Index = () => {
  return (
    <>
      <Helmet>
        {/* ── Primary Meta ── */}
        <html lang="en" />
        <title>Rohit Kumar | Full Stack Developer & React Specialist</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Rohit Kumar is a Full Stack Developer specializing in React, Node.js, and modern web technologies. Explore projects, services, and get in touch for collaborations."
        />
        <meta
          name="keywords"
          content="Rohit Kumar, Full Stack Developer, React Developer, Node.js, JavaScript, Web Developer Portfolio, Frontend Developer, MERN Stack, TypeScript"
        />
        <meta name="author" content="Rohit Kumar" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#7c3aed" />
        <link rel="canonical" href="https://rohitverma.fr" />

        {/* ── Open Graph ── */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rohitverma.fr" />
        <meta property="og:title" content="Rohit Kumar | Full Stack Developer & React Specialist" />
        <meta property="og:description" content="Explore Rohit Kumar's portfolio — a Full Stack Developer building fast, scalable, and beautiful web applications." />
        <meta property="og:image" content="https://rohitverma.fr/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Rohit Kumar – Full Stack Developer Portfolio" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Rohit Kumar Portfolio" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://rohitverma.fr" />
        <meta name="twitter:title" content="Rohit Kumar | Full Stack Developer" />
        <meta name="twitter:description" content="Full Stack Developer specializing in React & Node.js. Check out my projects and services." />
        <meta name="twitter:image" content="https://rohitverma.fr/og-image.jpg" />
        <meta name="twitter:image:alt" content="Rohit Kumar Portfolio Preview" />

        {/* ── JSON-LD Structured Data ── */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Rohit Kumar",
            url: "https://rohitverma.fr",
            image: "https://rohitverma.fr/og-image.jpg",
            sameAs: [
              "https://github.com/Rohiitkumaar",
              "https://linkedin.com/in/rohit-kumar-14299b253",
            ],
            jobTitle: "Full Stack Developer",
            description: "Full Stack Developer specializing in React, Node.js, and scalable web applications.",
            knowsAbout: ["React", "Node.js", "TypeScript", "JavaScript", "Full Stack Development", "Web Development", "MERN Stack"],
            offers: {
              "@type": "Offer",
              description: "Web development services including frontend, backend, and full stack solutions.",
            },
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background bg-grid md:px-20">
        <Navbar />
        <HeroSection />
        <ProjectsSection />
        {/* <ServicesSection /> */}
        {/* <CodingPlatformSection /> */}
        <AboutSection />
        <ContactSection />

        <footer className="relative border-t border-border overflow-hidden">
          {/* ambient glow */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-primary/6 blur-[90px]" />
          </div>

          <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col items-center gap-8">
              {/* Socials + back to top */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {socialLinks.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors duration-200"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <s.icon size={15} />
                  </motion.a>
                ))}

                <div className="w-px h-6 bg-border mx-1" />

                <motion.button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Back to top"
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors duration-200"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUp size={15} />
                </motion.button>
              </motion.div>

              {/* Copyright */}
              <motion.p
                className="text-xs text-muted-foreground/60"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: 0.3 }}
              >
                © 2026 Rohit Kumar. All rights reserved.
              </motion.p>

            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;