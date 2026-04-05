import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section on scroll
  useEffect(() => {
    const sections = navItems.map((i) => i.label.toLowerCase());
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = navItems.find(
              (i) => i.label.toLowerCase() === entry.target.id
            );
            if (match) setActive(match.label);
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── Desktop pill ── */}
      <motion.nav
        className="fixed top-6 z-50 hidden md:block"
        style={{ left: "37%", transform: "translateX(-50%)" }}
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div
          className={`nav-pill rounded-full px-2 py-2 transition-all duration-300 ${
            scrolled ? "shadow-lg shadow-primary/10" : ""
          }`}
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item, i) => (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
              >
                <a
                  href={item.href}
                  onClick={() => setActive(item.label)}
                  className="relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 block"
                  style={{
                    color:
                      active === item.label
                        ? "hsl(var(--primary-foreground))"
                        : "hsl(var(--foreground) / 0.65)",
                  }}
                >
                  {active === item.label && (
                    <motion.span
                      layoutId="pill-active"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.nav>

      {/* ── Mobile top bar ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 flex md:hidden items-center justify-between px-5 py-4 border-b border-border/60 bg-background/80 backdrop-blur-md"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="text-sm font-bold text-foreground">Rohit Kumar</span>
        <motion.button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          whileTap={{ scale: 0.92 }}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
        </motion.button>
      </motion.div>

      {/* ── Mobile dropdown menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed top-[57px] left-0 right-0 z-40 md:hidden border-b border-border bg-background/95 backdrop-blur-md"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <ul className="flex flex-col px-5 py-4 gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <a
                    href={item.href}
                    onClick={() => {
                      setActive(item.label);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      active === item.label
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {item.label}
                    {active === item.label && (
                      <motion.span
                        layoutId="mobile-dot"
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-foreground/70"
                      />
                    )}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;