// import { useState, useRef, useEffect } from "react";
// import { motion, useMotionValue, useSpring } from "framer-motion";
// import { Code2, Database, Globe, Smartphone, Cloud, Terminal } from "lucide-react";

// const techBadges = [ "React.js", "TailwindCSS", "TypeScript", "Javascript","Mongo DB"];

// const HeroSection = () => {
//   const [rotation, setRotation] = useState({ x: 0, y: 0 });
//   const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);
//   const cubeRef = useRef<HTMLDivElement>(null);

//   const [loopNum, setLoopNum] = useState(0);
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [text, setText] = useState("");
//   const [typingSpeed, setTypingSpeed] = useState(150);
//   const toRotate = [ "Web Developer", "Web Designer", "UI/UX Designer", "Front-End Developer" ];
//   const period = 2000;

//   useEffect(() => {
//     let ticker = setInterval(() => {
//       tick();
//     }, typingSpeed);

//     return () => { clearInterval(ticker) };
//   }, [text, typingSpeed]);

//   const tick = () => {
//     let i = loopNum % toRotate.length;
//     let fullText = toRotate[i];
//     let updatedText = isDeleting 
//       ? fullText.substring(0, text.length - 1) 
//       : fullText.substring(0, text.length + 1);

//     setText(updatedText);

//     if (!isDeleting && updatedText === fullText) {
//       setIsDeleting(true);
//       setTypingSpeed(period);
//     } else if (isDeleting && updatedText === "") {
//       setIsDeleting(false);
//       setLoopNum(loopNum + 1);
//       setTypingSpeed(500);
//     } else {
//       setTypingSpeed(isDeleting ? 50 : 150 - Math.random() * 50);
//     }
//   };

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (!cubeRef.current) return;
//     const rect = cubeRef.current.getBoundingClientRect();
//     const x = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
//     const y = ((e.clientX - rect.left) / rect.width - 0.5) * -80;
//     setRotation({ x, y });
//   };

//   const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
//     if (!cubeRef.current) return;
//     const touch = e.touches[0];
//     const rect = cubeRef.current.getBoundingClientRect();
//     const x = ((touch.clientY - rect.top) / rect.height - 0.5) * 80;
//     const y = ((touch.clientX - rect.left) / rect.width - 0.5) * -80;
//     setRotation({ x, y });
//   };

//   const handleMouseLeave = () => {
//     // Keep the current rotation position
//   };

//   const cubeSize = 130;
//   const half = cubeSize / 2;

//   const faces = [
//     { transform: `translateZ(${half}px)`, icon: <Code2 className="w-10 h-10" />, label: "Frontend", gradient: "from-primary/20 to-accent/10" },
//     { transform: `rotateY(180deg) translateZ(${half}px)`, icon: <Database className="w-10 h-10" />, label: "Database", gradient: "from-accent/20 to-primary/10" },
//     { transform: `rotateY(90deg) translateZ(${half}px)`, icon: <Globe className="w-10 h-10" />, label: "Web", gradient: "from-primary/15 to-destructive/10" },
//     { transform: `rotateY(-90deg) translateZ(${half}px)`, icon: <Cloud className="w-10 h-10" />, label: "Cloud", gradient: "from-accent/15 to-primary/10" },
//     { transform: `rotateX(90deg) translateZ(${half}px)`, icon: <Terminal className="w-10 h-10" />, label: "DevOps", gradient: "from-primary/20 to-accent/15" },
//     { transform: `rotateX(-90deg) translateZ(${half}px)`, icon: <Smartphone className="w-10 h-10" />, label: "Mobile", gradient: "from-accent/20 to-primary/15" },
//   ];

//   return (
//     <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
//       <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pt-24">
//         <motion.div
//           className="space-y-6"
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, ease: "easeOut" }}
//         >
//           <div className="flex flex-wrap gap-3">
//             {techBadges.map((badge, i) => (
//               <motion.span
//                 key={badge}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2 + i * 0.1 }}
//                 onMouseEnter={() => setHoveredBadge(badge)}
//                 onMouseLeave={() => setHoveredBadge(null)}
//                 className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-default border ${
//                   hoveredBadge === badge
//                     ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
//                     : "tech-badge text-foreground/80"
//                 }`}
//               >
//                 {badge}
//               </motion.span>
//             ))}
//           </div>

//           <motion.h1
//             className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight"
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3, duration: 0.7 }}
//           >
//             {`Hi! I'm Rohit`} <br />
//             <span className="text-gradient block min-h-[1.2em]">
//               <span className="wrap">{text || "\u00A0"}</span>
//               <span className="animate-pulse ml-1 text-primary">|</span>
//             </span>
//           </motion.h1>

//           <motion.p
//             className="text-muted-foreground text-base sm:text-lg max-w-lg leading-relaxed"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 0.7 }}
//           >
//             A Full Stack Web Developer | MERN Stack and NextJs Specialist | AWS | CI/CD & DevOps | Passionate About Data Structures & Algorithms | Building Scalable Web Apps & Driving Cloud-Native Solutions
//           </motion.p>

//           <motion.div
//             className="flex flex-wrap gap-4 pt-2"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.7, duration: 0.5 }}
//           >
//             <a
//               href="#contact"
//               className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/25 active:scale-95"
//             >
//               Get in touch
//             </a>
//             <a
//               href="#about"
//               className="border border-border px-6 py-3 rounded-lg font-medium text-foreground hover:bg-secondary transition-all active:scale-95"
//             >
//               Learn More
//             </a>
//           </motion.div>
//         </motion.div>

//         {/* Interactive 3D Dice */}
//         <motion.div
//           className="relative flex justify-center items-center min-h-[300px] sm:min-h-[400px]"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
//         >
//           {/* Glow behind dice */}
//           <div className="absolute w-48 h-48 rounded-full bg-primary/20 blur-3xl" />
//           <div className="absolute w-32 h-32 rounded-full bg-accent/15 blur-2xl translate-x-8 translate-y-8" />

//           {/* Frame around dice */}
//           <div className="relative p-6 sm:p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm shadow-2xl shadow-primary/5">
//             <div
//               ref={cubeRef}
//               className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] cursor-grab active:cursor-grabbing flex items-center justify-center"
//               onMouseMove={handleMouseMove}
//               onMouseLeave={handleMouseLeave}
//               onTouchMove={handleTouchMove}
//               onTouchEnd={handleMouseLeave}
//               style={{ perspective: "800px" }}
//             >
//               <div
//                 className="relative transition-transform duration-150 ease-out"
//                 style={{
//                   width: cubeSize,
//                   height: cubeSize,
//                   transformStyle: "preserve-3d",
//                   transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
//                 }}
//               >
//                 {faces.map((face, i) => (
//                   <div
//                     key={i}
//                     className={`absolute inset-0 rounded-2xl border border-border/60 bg-card/90 backdrop-blur-md flex flex-col items-center justify-center gap-2 bg-gradient-to-br ${face.gradient}`}
//                     style={{
//                       transform: face.transform,
//                       backfaceVisibility: "hidden",
//                     }}
//                   >
//                     <div className="text-primary">{face.icon}</div>
//                     <span className="text-xs font-medium text-foreground/70">{face.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Frame corner accents */}
//             <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
//             <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
//             <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-accent/40 rounded-bl-lg" />
//             <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent/40 rounded-br-lg" />
//           </div>

//           {/* Floating orbit dots */}
//           <motion.div
//             className="absolute w-2 h-2 rounded-full bg-primary/60"
//             animate={{ 
//               x: [0, 60, 0, -60, 0],
//               y: [-60, 0, 60, 0, -60],
//             }}
//             transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
//           />
//           <motion.div
//             className="absolute w-1.5 h-1.5 rounded-full bg-accent/50"
//             animate={{ 
//               x: [40, 0, -40, 0, 40],
//               y: [0, 40, 0, -40, 0],
//             }}
//             transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Code2, Database, Globe, Smartphone, Cloud, Terminal } from "lucide-react";

const techBadges = ["React.js", "TailwindCSS", "TypeScript", "Javascript", "Mongo DB"];

const HeroSection = () => {
  const [hoveredBadge, setHoveredBadge] = useState(null);
  const cubeRef = useRef(null);

  // ✅ Smooth motion values
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, { stiffness: 400, damping: 20, mass: 0.5 });
  const smoothY = useSpring(rotateY, { stiffness: 400, damping: 20, mass: 0.5 });

  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [typingSpeed, setTypingSpeed] = useState(150);

  const toRotate = ["Web Developer", "Web Designer", "UI/UX Designer", "Front-End Developer"];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => tick(), typingSpeed);
    return () => clearInterval(ticker);
  }, [text, typingSpeed]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];

    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(500);
    } else {
      setTypingSpeed(isDeleting ? 50 : 120);
    }
  };

  // ✅ Smooth mouse movement
  const handleMouseMove = (e) => {
    if (!cubeRef.current) return;

    const rect = cubeRef.current.getBoundingClientRect();

    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 70;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -70;

    rotateX.set(x);
    rotateY.set(y);
  };

  const handleTouchMove = (e) => {
    if (!cubeRef.current) return;

    const touch = e.touches[0];
    const rect = cubeRef.current.getBoundingClientRect();

    const x = ((touch.clientY - rect.top) / rect.height - 0.5) * 70;
    const y = ((touch.clientX - rect.left) / rect.width - 0.5) * -70;

    rotateX.set(x);
    rotateY.set(y);
  };

  const handleMouseLeave = () => {
    // rotateX.set(0);
    // rotateY.set(0);
  };

  const cubeSize = 130;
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

        {/* LEFT CONTENT (UNCHANGED) */}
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
            {`Hi! I'm Rohit`} <br />
            <span className="text-gradient block min-h-[1.2em]">
              <span className="wrap">{text || "\u00A0"}</span>
              <span className="animate-pulse ml-1 text-primary">|</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-base sm:text-lg max-w-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            A Full Stack Web Developer | MERN Stack and NextJs Specialist | AWS | CI/CD & DevOps | Passionate About Data Structures & Algorithms | Building Scalable Web Apps & Driving Cloud-Native Solutions
          </motion.p>
        </motion.div>

        {/* RIGHT SIDE - FIXED DICE */}
        <div className="relative w-fit mx-auto p-6 sm:p-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm shadow-2xl shadow-primary/5">
        <motion.div className="flex justify-center items-center">
          <div
            ref={cubeRef}
            className="w-[260px] h-[260px] flex items-center justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchMove={handleTouchMove}
            style={{ perspective: "800px" }}
          >
            <motion.div
              style={{
                width: cubeSize,
                height: cubeSize,
                transformStyle: "preserve-3d",
                rotateX: smoothX,
                rotateY: smoothY,
              }}
            >
              {faces.map((face, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 rounded-2xl border border-border/60 bg-card/90 flex flex-col items-center justify-center gap-2 bg-gradient-to-br ${face.gradient}`}
                  style={{
                    transform: face.transform,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="text-primary">{face.icon}</div>
                  <span className="text-xs font-medium text-foreground/70">{face.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
          </motion.div>
          </div>

      </div>
    </section>
  );
};

export default HeroSection;