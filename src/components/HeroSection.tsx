import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Globe, Smartphone, Cloud, Terminal } from "lucide-react";

const techBadges = ["Next.js", "React.js", "TailwindCSS", "TypeScript"];

const HeroSection = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);
  const cubeRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cubeRef.current) return;
    const rect = cubeRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -80;
    setRotation({ x, y });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!cubeRef.current) return;
    const touch = e.touches[0];
    const rect = cubeRef.current.getBoundingClientRect();
    const x = ((touch.clientY - rect.top) / rect.height - 0.5) * 80;
    const y = ((touch.clientX - rect.left) / rect.width - 0.5) * -80;
    setRotation({ x, y });
  };

  const handleMouseLeave = () => {
    // Keep the current rotation position
  };

  const cubeSize = 140;
  const half = cubeSize / 2;

  const faces = [
    { transform: `translateZ(${half}px)`, icon: <Code2 className="w-10 h-10" />, label: "Frontend", gradient: "from-primary/20 to-accent/10" },
    { transform: `rotateY(180deg) translateZ(${half}px)`, icon: <Database className="w-10 h-10" />, label: "Database", gradient: "from-accent/20 to-primary/10" },
    { transform: `rotateY(90deg) translateZ(${half}px)`, icon: <Globe className="w-10 h-10" />, label: "Web", gradient: "from-primary/15 to-destructive/10" },
    { transform: `rotateY(-90deg) translateZ(${half}px)`, icon: <Cloud className="w-10 h-10" />, label: "Cloud", gradient: "from-accent/15 to-primary/10" },
    { transform: `rotateX(90deg) translateZ(${half}px)`, icon: <Terminal className="w-10 h-10" />, label: "DevOps", gradient: "from-primary/20 to-accent/15" },
    { transform: `rotateX(-90deg) translateZ(${half}px)`, icon: <Smartphone className="w-10 h-10" />, label: "Mobile", gradient: "from-accent/20 to-primary/15" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pt-24">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex flex-wrap gap-3">
            {techBadges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                onMouseEnter={() => setHoveredBadge(badge)}
                onMouseLeave={() => setHoveredBadge(null)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-default border ${
                  hoveredBadge === badge
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
                    : "tech-badge text-foreground/80"
                }`}
              >
                {badge}
              </motion.span>
            ))}
          </div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Hello, I'm{" "}
            <span className="text-gradient block">Rohit Kumar.</span>
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-base sm:text-lg max-w-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            A Full Stack Web Developer | MERN Stack and NextJs Specialist | AWS | CI/CD & DevOps | Passionate About Data Structures & Algorithms | Building Scalable Web Apps & Driving Cloud-Native Solutions
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 pt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <a
              href="#contact"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              Get in touch
            </a>
            <a
              href="#about"
              className="border border-border px-6 py-3 rounded-lg font-medium text-foreground hover:bg-secondary transition-all active:scale-95"
            >
              Learn More
            </a>
          </motion.div>
        </motion.div>

        {/* Interactive 3D Dice */}
        <motion.div
          className="relative flex justify-center items-center min-h-[300px] sm:min-h-[400px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          {/* Glow behind dice */}
          <div className="absolute w-48 h-48 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute w-32 h-32 rounded-full bg-accent/15 blur-2xl translate-x-8 translate-y-8" />

          {/* Frame around dice */}
          <div className="relative p-6 sm:p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm shadow-2xl shadow-primary/5">
            <div
              ref={cubeRef}
              className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] cursor-grab active:cursor-grabbing flex items-center justify-center"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseLeave}
              style={{ perspective: "800px" }}
            >
              <div
                className="relative transition-transform duration-150 ease-out"
                style={{
                  width: cubeSize,
                  height: cubeSize,
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                }}
              >
                {faces.map((face, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 rounded-2xl border border-border/60 bg-card/90 backdrop-blur-md flex flex-col items-center justify-center gap-2 bg-gradient-to-br ${face.gradient}`}
                    style={{
                      transform: face.transform,
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div className="text-primary">{face.icon}</div>
                    <span className="text-xs font-medium text-foreground/70">{face.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frame corner accents */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-accent/40 rounded-bl-lg" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent/40 rounded-br-lg" />
          </div>

          {/* Floating orbit dots */}
          <motion.div
            className="absolute w-2 h-2 rounded-full bg-primary/60"
            animate={{ 
              x: [0, 60, 0, -60, 0],
              y: [-60, 0, 60, 0, -60],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          />
          <motion.div
            className="absolute w-1.5 h-1.5 rounded-full bg-accent/50"
            animate={{ 
              x: [40, 0, -40, 0, 40],
              y: [0, 40, 0, -40, 0],
            }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
