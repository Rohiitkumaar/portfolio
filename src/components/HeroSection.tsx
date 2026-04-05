import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, Circle } from "lucide-react";

const techBadges = ["React.js", "TailwindCSS", "TypeScript", "JavaScript", "MongoDB"];

const toRotate = ["Web Developer", "Web Designer", "UI/UX Designer", "Full-Stack Dev"];

// ── Code snippets that cycle through ──────────────────────────────────────────
const codeSnippets = [
  {
    filename: "rohit.ts",
    lang: "typescript",
    lines: [
      { tokens: [{ t: "const ", c: "keyword" }, { t: "rohit", c: "var" }, { t: " = {", c: "plain" }] },
      { tokens: [{ t: "  name", c: "prop" }, { t: ": ", c: "plain" }, { t: '"Rohit Kumar"', c: "string" }, { t: ",", c: "plain" }] },
      { tokens: [{ t: "  role", c: "prop" }, { t: ": ", c: "plain" }, { t: '"Full-Stack Dev"', c: "string" }, { t: ",", c: "plain" }] },
      { tokens: [{ t: "  stack", c: "prop" }, { t: ": [", c: "plain" }] },
      { tokens: [{ t: '    "React"', c: "string" }, { t: ", ", c: "plain" }, { t: '"Node"', c: "string" }, { t: ",", c: "plain" }] },
      { tokens: [{ t: '    "MongoDB"', c: "string" }, { t: ", ", c: "plain" }, { t: '"Next.js"', c: "string" }] },
      { tokens: [{ t: "  ],", c: "plain" }] },
      { tokens: [{ t: "  passion", c: "prop" }, { t: ": ", c: "plain" }, { t: '"Building things"', c: "string" }] },
      { tokens: [{ t: "}", c: "plain" }] },
    ],
  },
  {
    filename: "api.ts",
    lang: "typescript",
    lines: [
      { tokens: [{ t: "async function ", c: "keyword" }, { t: "hire", c: "fn" }, { t: "(", c: "plain" }, { t: "dev", c: "var" }, { t: ") {", c: "plain" }] },
      { tokens: [{ t: "  const ", c: "keyword" }, { t: "result", c: "var" }, { t: " = await ", c: "plain" }] },
      { tokens: [{ t: "    fetch", c: "fn" }, { t: "(", c: "plain" }, { t: '"/api/contact"', c: "string" }, { t: ", {", c: "plain" }] },
      { tokens: [{ t: "      method", c: "prop" }, { t: ": ", c: "plain" }, { t: '"POST"', c: "string" }, { t: ",", c: "plain" }] },
      { tokens: [{ t: "      body", c: "prop" }, { t: ": JSON.", c: "plain" }, { t: "stringify", c: "fn" }, { t: "({ dev })", c: "plain" }] },
      { tokens: [{ t: "    });", c: "plain" }] },
      { tokens: [{ t: "  return ", c: "keyword" }, { t: "result.", c: "plain" }, { t: "json", c: "fn" }, { t: "();", c: "plain" }] },
      { tokens: [{ t: "}", c: "plain" }] },
      { tokens: [{ t: "// 🚀 ", c: "comment" }, { t: "Ready when you are!", c: "comment" }] },
    ],
  },
  {
    filename: "stack.tsx",
    lang: "tsx",
    lines: [
      { tokens: [{ t: "export default function ", c: "keyword" }, { t: "Stack", c: "fn" }, { t: "() {", c: "plain" }] },
      { tokens: [{ t: "  return (", c: "plain" }] },
      { tokens: [{ t: "    <", c: "plain" }, { t: "div", c: "tag" }, { t: " className=", c: "plain" }, { t: '"dev-life"', c: "string" }, { t: ">", c: "plain" }] },
      { tokens: [{ t: "      <", c: "plain" }, { t: "Frontend", c: "tag" }, { t: " lang=", c: "plain" }, { t: '"React"', c: "string" }, { t: " />", c: "plain" }] },
      { tokens: [{ t: "      <", c: "plain" }, { t: "Backend", c: "tag" }, { t: " lang=", c: "plain" }, { t: '"Node.js"', c: "string" }, { t: " />", c: "plain" }] },
      { tokens: [{ t: "      <", c: "plain" }, { t: "Database", c: "tag" }, { t: " db=", c: "plain" }, { t: '"MongoDB"', c: "string" }, { t: " />", c: "plain" }] },
      { tokens: [{ t: "      <", c: "plain" }, { t: "Deploy", c: "tag" }, { t: " to=", c: "plain" }, { t: '"Vercel"', c: "string" }, { t: " />", c: "plain" }] },
      { tokens: [{ t: "    </", c: "plain" }, { t: "div", c: "tag" }, { t: ">", c: "plain" }] },
      { tokens: [{ t: "  );", c: "plain" }, ] },
      { tokens: [{ t: "}", c: "plain" }] },
    ],
  },
];

// token → color
const tokenColor = (c: string) => {
  switch (c) {
    case "keyword": return "hsl(var(--primary))";
    case "string":  return "#86efac";   // green-300 — works light/dark
    case "fn":      return "#93c5fd";   // blue-300
    case "tag":     return "#f9a8d4";   // pink-300
    case "prop":    return "#c4b5fd";   // violet-300
    case "comment": return "hsl(var(--muted-foreground))";
    case "var":     return "hsl(var(--foreground) / 0.85)";
    default:        return "hsl(var(--foreground) / 0.7)";
  }
};

// ── Animated code card ─────────────────────────────────────────────────────────
const CodeCard = () => {
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorOn, setCursorOn] = useState(true);

  const snippet = codeSnippets[snippetIdx];

  // type lines in one by one
  useEffect(() => {
    setVisibleLines(0);
    const total = snippet.lines.length;
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current >= total) clearInterval(id);
    }, 180);
    return () => clearInterval(id);
  }, [snippetIdx]);

  // cursor blink
  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  // cycle snippets
  useEffect(() => {
    const id = setInterval(() => {
      setSnippetIdx((i) => (i + 1) % codeSnippets.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="relative w-full max-w-sm"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
    >
      {/* glow halos */}
      <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-3xl -z-10" />
      <div className="absolute -inset-2 rounded-2xl bg-accent/6 blur-2xl -z-10 translate-x-4 translate-y-4" />

      {/* editor window */}
      <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden shadow-2xl shadow-primary/10">

        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-background/40">
          <Circle size={10} className="fill-red-400 text-red-400" />
          <Circle size={10} className="fill-amber-400 text-amber-400" />
          <Circle size={10} className="fill-green-400 text-green-400" />
          <AnimatePresence mode="wait">
            <motion.span
              key={snippet.filename}
              className="ml-3 text-xs text-muted-foreground/60 font-mono"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
            >
              {snippet.filename}
            </motion.span>
          </AnimatePresence>

          {/* tab dots */}
          <div className="ml-auto flex gap-1.5">
            {codeSnippets.map((_, i) => (
              <button
                key={i}
                onClick={() => setSnippetIdx(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === snippetIdx
                    ? "bg-primary scale-125"
                    : "bg-border hover:bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* code body */}
        <div className="px-5 py-4 font-mono text-[13px] leading-7 min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={snippetIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {snippet.lines.map((line, li) => (
                <motion.div
                  key={li}
                  className="flex"
                  initial={{ opacity: 0, x: -8 }}
                  animate={li < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* line number */}
                  <span className="select-none w-6 text-right mr-4 text-muted-foreground/25 text-[11px] leading-7 shrink-0">
                    {li + 1}
                  </span>
                  {/* tokens */}
                  <span>
                    {line.tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: tokenColor(tok.c) }}>
                        {tok.t}
                      </span>
                    ))}
                    {/* cursor on last visible line */}
                    {li === visibleLines - 1 && (
                      <span
                        className="inline-block w-[2px] h-[14px] ml-0.5 align-middle rounded-sm bg-primary transition-opacity"
                        style={{ opacity: cursorOn ? 1 : 0 }}
                      />
                    )}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* status bar */}
        <div className="flex items-center justify-between px-5 py-2 border-t border-border/30 bg-background/30">
          <span className="text-[10px] font-mono text-muted-foreground/40 uppercase tracking-widest">
            {snippet.lang}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-mono text-green-400/70">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400/70 animate-pulse" />
            no errors
          </span>
        </div>
      </div>

      {/* floating skill chips */}
      {[
        { label: "React 19", delay: 0.8, x: "-translate-x-12", y: "-translate-y-4" },
        { label: "TypeScript", delay: 1.0, x: "translate-x-8", y: "-translate-y-2" },
        { label: "Node.js", delay: 1.2, x: "-translate-x-6", y: "translate-y-2" },
      ].map((chip) => (
        <motion.div
          key={chip.label}
          className={`absolute ${chip.x} ${chip.y} px-3 py-1 rounded-full text-[11px] font-semibold
                      border border-border/50 bg-background/80 backdrop-blur-sm text-foreground/60
                      shadow-sm`}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: chip.delay, type: "spring", stiffness: 200 }}
          style={{
            top: chip.label === "React 19" ? "-1rem" : chip.label === "TypeScript" ? "30%" : "auto",
            bottom: chip.label === "Node.js" ? "-1rem" : "auto",
            left: chip.label === "React 19" ? "-2rem" : "auto",
            right: chip.label === "TypeScript" ? "-2.5rem" : chip.label === "Node.js" ? "0" : "auto",
          }}
        >
          {chip.label}
        </motion.div>
      ))}
    </motion.div>
  );
};

// ── Hero ───────────────────────────────────────────────────────────────────────
const HeroSection = () => {
  const [hoveredBadge, setHoveredBadge] = useState(null);
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const ticker = setInterval(() => tick(), typingSpeed);
    return () => clearInterval(ticker);
  }, [text, typingSpeed]);

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);
    setText(updatedText);
    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(2000);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(400);
    } else {
      setTypingSpeed(isDeleting ? 45 : 110);
    }
  };

  return (
    <section id="home" className="min-h-screen w-full flex items-center relative overflow-hidden">
      {/* ambient bg */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="w-full mx-auto px-6 flex flex-col lg:flex-row justify-center gap-16 items-center pt-24 pb-16">
        {/* ── LEFT ── */}
        <motion.div
          className="w-full space-y-7"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.p
            className="text-accent/70 text-sm font-semibold tracking-[0.22em] uppercase"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            👋 Welcome to my portfolio
          </motion.p>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-[4.25rem] font-bold leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            Hi! I'm <span className="text-gradient">Rohit</span>
            <br />
            <span className="text-foreground/90 block min-h-[1.15em] text-3xl sm:text-4xl md:text-5xl mt-1">
              {text || "\u00A0"}
              <span className="animate-pulse ml-0.5 text-accent">|</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-sm sm:text-base max-w-md leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            Full-Stack Developer specialising in the{" "}
            <span className="text-foreground/80 font-medium">MERN stack & Next.js</span>
            . Passionate about DSA, cloud-native architecture, and building fast, scalable web experiences.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 pt-1"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-primary text-primary-foreground
                         px-6 py-3 rounded-xl text-sm font-semibold
                         hover:opacity-90 hover:shadow-lg hover:shadow-primary/30
                         active:scale-95 transition-all duration-200"
            >
              Get in touch
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-border
                         px-6 py-3 rounded-xl text-sm font-semibold text-foreground/80
                         hover:bg-secondary hover:border-accent/30
                         active:scale-95 transition-all duration-200"
            >
              Learn More
            </a>
          </motion.div>

          <motion.div
            className="flex gap-8 pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            {[
              { value: "200+", label: "DSA Problems" },
              { value: "10+", label: "Projects Built" },
              { value: "2027", label: "Graduating" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-gradient">{s.value}</p>
                <p className="text-[11px] text-muted-foreground/60 uppercase tracking-widest mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Code card ── */}
        <CodeCard />
      </div>
    </section>
  );
};

export default HeroSection;