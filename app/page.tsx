"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { motion } from "framer-motion";

type SignalStack = {
  title: string;
  description: string;
  stat: string;
  footer: string;
  accent: string;
  depth: number;
};

type FieldReport = {
  title: string;
  summary: string;
  metric: string;
  image: string;
  tags: string[];
  depth: number;
};

type WithCustomProps = CSSProperties & {
  "--parallax-depth"?: number;
  "--orbit-duration"?: string;
  "--phase-hue"?: string;
};

type GalleryCard = {
  title: string;
  caption: string;
  src: string;
  location: string;
  depth: number;
};

type MotionSnapshot = {
  pointerX: number;
  pointerY: number;
  scrollProgress: number;
};

const ThreeParallax = dynamic(() => import("../components/ThreeParallax"), {
  ssr: false,
});

type OrbitNode = {
  id: string;
  size: number;
  blur: number;
  color: string;
  duration: number;
  delay: number;
  top: string;
  left: string;
  depth: number;
};

type CinematicPhase = {
  label: string;
  title: string;
  detail: string;
  signal: string;
  depth: number;
};

const navLinks = [
  { label: "Our Solutions", href: "#solutions" },
  { label: "Our Use Cases", href: "#use-cases" },
  { label: "Our Team", href: "#team" },
  { label: "Let's Talk", href: "#contact" },
];

const heroStats = [
  { label: "Global Presence", value: "U.S, India, Europe, Malaysia" },
  { label: "HQ Location", value: "Atlanta, Georgia" },
  { label: "AI Capabilities", value: "9 Core IQs" },
  { label: "Focus", value: "Human + AI Fusion" },
];

const tickerWords = [
  "Advanced IQ",
  "Affordable IQ",
  "Agentic IQ",
  "Adoptable IQ",
  "Analytic IQ",
  "Automated IQ",
  "Applied IQ",
  "Acceleration IQ",
  "Agility IQ",
];

const fluxGrid = [
  {
    title: "Analytic IQ",
    copy: "Our data preparation and management services turn disorganized and siloed environments into data-driven decision-making tools and insights.",
    metric: "Data-Driven Insights",
    accent: "from-orange-400/30 to-orange-400/10",
    depth: 0.2,
  },
  {
    title: "Automated IQ",
    copy: "We help streamline operations and increase productivity by automating routine repetitive tasks to free up valuable time for HI to create more business value.",
    metric: "Productivity Boost",
    accent: "from-violet-400/30 to-violet-400/10",
    depth: 0.24,
  },
  {
    title: "Applied IQ",
    copy: "Skilled engineers implement the new applications and systems, so customers get up and running quickly, while also integrating with legacy systems.",
    metric: "Fast Integration",
    accent: "from-sky-400/30 to-sky-400/10",
    depth: 0.22,
  },
  {
    title: "Acceleration IQ",
    copy: "We help identify the highest value use cases and then get from proof-of-concept to proof-of-value at the speed of light.",
    metric: "Rapid ROI",
    accent: "from-pink-400/30 to-pink-400/10",
    depth: 0.21,
  },
  {
    title: "Agility IQ",
    copy: "We work closely with our clients to understand their unique problems and situations so we can design custom solutions and capabilities that are built around their needs, not ours.",
    metric: "Custom Solutions",
    accent: "from-emerald-400/30 to-emerald-400/10",
    depth: 0.19,
  },
];

const timelineMoments = [
  {
    title: "Observer mesh",
    subtitle: "Sensors align",
    status: "Live · 42ms",
    description: "Multi-modal probes sync with parallax canvas and start tracing orbit nodes.",
    depth: 0.14,
  },
  {
    title: "Story drivers",
    subtitle: "Studios remix",
    status: "In-flight",
    description: "Neuro Loom teams paint cinematic prototypes directly on the hero viewport.",
    depth: 0.18,
  },
  {
    title: "Trust forge",
    subtitle: "Policy glow",
    status: "Secure",
    description: "Every autonomous act leaves a light ribbon, making oversight visceral.",
    depth: 0.22,
  },
];

const signalStacks: SignalStack[] = [
  {
    title: "Advanced IQ",
    description:
      "We specialize in the fusion of Human Intelligence (HI) and Artificial Intelligence (AI). By connecting them we enable and empower HI so our customers and their employees can successfully pivot toward the future.",
    stat: "HI + AI Fusion",
    footer: "Intelligence Integration",
    accent: "from-orange-500 via-red-500 to-pink-600",
    depth: 0.18,
  },
  {
    title: "Affordable IQ",
    description:
      "We build highly configurable componentry that is flexible, and our product accelerators keep costs down while producing high value results.",
    stat: "High Value, Low Cost",
    footer: "Cost Optimization",
    accent: "from-cyan-500 via-teal-500 to-emerald-600",
    depth: 0.22,
  },
  {
    title: "Agentic IQ",
    description:
      "Our AI agents autonomously solve complex problems with reasoning and iterative decision making.",
    stat: "Autonomous Problem Solving",
    footer: "AI Agents",
    accent: "from-purple-500 via-violet-500 to-indigo-600",
    depth: 0.2,
  },
  {
    title: "Adoptable IQ",
    description:
      "Our solutions are easy to use and understand, and our training fosters organizational adoption.",
    stat: "Easy Implementation",
    footer: "User-Friendly",
    accent: "from-blue-500 via-sky-500 to-cyan-600",
    depth: 0.24,
  },
];

const providerLogos: string[] = [];

const researchShots: { title: string; copy: string; image: string }[] = [];

const fieldReports: FieldReport[] = [];

const cinematicGallery: GalleryCard[] = [];

const floatingBadges = [
  { label: "Advanced IQ", text: "Fusion of Human & Artificial Intelligence", depth: 0.16 },
  { label: "Affordable IQ", text: "Configurable components keep costs down", depth: 0.18 },
  { label: "Agentic IQ", text: "AI agents solve complex problems autonomously", depth: 0.2 },
  { label: "Adoptable IQ", text: "Easy to use with organizational training", depth: 0.22 },
];

const runwayCards = [
  {
    title: "Arivu OS",
    copy: "Unified fabric for studios, copilots, and live rituals.",
    stat: "Beta 01",
    accent: "from-cyan-400/15 to-emerald-400/5",
    depth: 0.18,
  },
  {
    title: "Sentience Kit",
    copy: "Firewatch-grade scenes meet enterprise governance.",
    stat: "Labs drop",
    accent: "from-fuchsia-400/15 to-violet-400/5",
    depth: 0.22,
  },
  {
    title: "Continuum Guard",
    copy: "Light ribbons document every autonomous action.",
    stat: "New",
    accent: "from-amber-300/20 to-orange-300/5",
    depth: 0.2,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.08 + 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const badgeVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: custom * 0.05 + 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const orbitNodes: OrbitNode[] = [
  {
    id: "orbit-alpha",
    size: 16,
    blur: 4,
    color: "rgba(79, 246, 255, 0.65)",
    duration: 16,
    delay: 0,
    top: "12%",
    left: "24%",
    depth: 0.08,
  },
  {
    id: "orbit-beta",
    size: 26,
    blur: 10,
    color: "rgba(177, 109, 255, 0.4)",
    duration: 22,
    delay: 2,
    top: "30%",
    left: "68%",
    depth: 0.12,
  },
  {
    id: "orbit-gamma",
    size: 20,
    blur: 6,
    color: "rgba(46, 248, 193, 0.55)",
    duration: 18,
    delay: 1,
    top: "48%",
    left: "18%",
    depth: 0.14,
  },
  {
    id: "orbit-delta",
    size: 34,
    blur: 12,
    color: "rgba(255, 255, 255, 0.25)",
    duration: 26,
    delay: 3,
    top: "58%",
    left: "62%",
    depth: 0.18,
  },
  {
    id: "orbit-epsilon",
    size: 12,
    blur: 4,
    color: "rgba(79, 246, 255, 0.6)",
    duration: 14,
    delay: 1.5,
    top: "22%",
    left: "80%",
    depth: 0.09,
  },
  {
    id: "orbit-zeta",
    size: 22,
    blur: 8,
    color: "rgba(255, 149, 199, 0.4)",
    duration: 20,
    delay: 0.5,
    top: "72%",
    left: "40%",
    depth: 0.16,
  },
];

const cinematicPhases: CinematicPhase[] = [
  {
    label: "Phase 01",
    title: "Signal genesis",
    detail: "Hero layers calibrate themselves to pointer delta before any scroll occurs.",
    signal: "Lens open",
    depth: 0.16,
  },
  {
    label: "Phase 02",
    title: "Parallax surge",
    detail: "Scroll energy spills into the jungle stack, creating a tangible depth cascade.",
    signal: "Drift watch",
    depth: 0.2,
  },
  {
    label: "Phase 03",
    title: "Iridescent shift",
    detail: "Background gradients re-grade to match whichever studio is in view.",
    signal: "Scene lock",
    depth: 0.24,
  },
];

const sceneFromHref = (href: string) => href.replace("#", "");

export default function Home() {
  const [activeScene, setActiveScene] = useState("hero");
  const [motionState, setMotionState] = useState<MotionSnapshot>({
    pointerX: 0,
    pointerY: 0,
    scrollProgress: 0,
  });
  const [blobCharge, setBlobCharge] = useState(0);
  const [isHeroPressed, setIsHeroPressed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    document.body.dataset.scene = document.body.dataset.scene || "hero";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const latest: MotionSnapshot = {
      pointerX: 0,
      pointerY: 0,
      scrollProgress: 0,
    };
    let rafId: number | null = null;

    const flush = () => {
      rafId = null;
      setMotionState({ ...latest });
    };

    const scheduleFlush = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(flush);
    };

    if (prefersReducedMotion.matches) {
      document.documentElement.style.setProperty("--scroll-y", "0px");
      document.documentElement.style.setProperty("--scroll-progress", "0");
      return;
    }

    const updatePointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      latest.pointerX = x;
      latest.pointerY = y;
      document.documentElement.style.setProperty("--pointer-x", x.toFixed(4));
      document.documentElement.style.setProperty("--pointer-y", y.toFixed(4));
      scheduleFlush();
    };

    const updateScroll = () => {
      const scrollY = window.scrollY;
      document.documentElement.style.setProperty("--scroll-y", `${scrollY}px`);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      latest.scrollProgress = progress;
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      scheduleFlush();
    };

    window.addEventListener("pointermove", updatePointer);
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("scroll", updateScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene-id]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sceneId = entry.target.getAttribute("data-scene-id");
          if (!sceneId) return;
          document.body.dataset.scene = sceneId;
          setActiveScene(sceneId);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (blobCharge <= 0 || isHeroPressed) return;
    const raf = window.requestAnimationFrame(() =>
      setBlobCharge((prev) => Math.max(0, prev - 0.02))
    );
    return () => window.cancelAnimationFrame(raf);
  }, [blobCharge, isHeroPressed]);

  const handleWaitlistSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
  };

  const pointerVector = { x: motionState.pointerX, y: motionState.pointerY };
  const scrollProgress = motionState.scrollProgress;

  const energizeBlob = (boost = 0.2) => {
    setBlobCharge((prev) => Math.min(1, Math.max(prev, boost)));
  };

  const handleHeroPointerEnter = () => {
    energizeBlob(0.2);
  };

  const handleHeroPointerLeave = () => {
    setIsHeroPressed(false);
    setBlobCharge(0);
  };

  const handleHeroPointerDown = () => {
    setIsHeroPressed(true);
    energizeBlob(1);
  };

  const handleHeroPointerUp = () => {
    setIsHeroPressed(false);
    energizeBlob(0.15);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <section
        className="parallax-hero text-white"
        data-scene-id="hero"
        onPointerEnter={handleHeroPointerEnter}
        onPointerLeave={handleHeroPointerLeave}
        onPointerDown={handleHeroPointerDown}
        onPointerUp={handleHeroPointerUp}
      >
        <div className="hero-glow" aria-hidden="true" />
        <ThreeParallax
          pointer={pointerVector}
          scrollProgress={scrollProgress}
          charge={blobCharge}
        />
        <div className="orbit-field" aria-hidden="true">
          {orbitNodes.map((node) => {
            const orbStyle: WithCustomProps = {
              width: node.size,
              height: node.size,
              background: node.color,
              filter: `blur(${node.blur}px)`,
              top: node.top,
              left: node.left,
              opacity: 0.7,
              "--orbit-duration": `${node.duration}s`,
              "--parallax-depth": node.depth,
            };
            return <span key={node.id} className="orbit-node" style={orbStyle} />;
          })}
        </div>

        <header className="mx-auto flex w-full max-w-6xl items-center justify-center px-6 pt-10 lg:px-0">
          <Link href="/" className="text-lg font-semibold tracking-wide text-white">
            Arivu-IQ
          </Link>
        </header>

        <motion.div
          className="hero-content relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-32 pt-14 text-center sm:text-left lg:px-0 lg:pb-48 lg:pt-24"
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.6em] text-slate-300"
            variants={fadeUp}
            custom={0}
          >
            AI Transformation Partner
          </motion.p>
          <motion.h1
            className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
            variants={fadeUp}
            custom={1}
          >
            The AI transformation partner for growth minded companies.
          </motion.h1>
          <motion.p className="max-w-3xl text-base text-slate-200 sm:text-lg" variants={fadeUp} custom={2}>
            AIQ's solutions and people combine strategic consulting, technical expertise and Industry knowledge to create affordable, scalable business value. We help companies make the strategic pivot into AI to drive top line revenue and efficiencies.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 sm:justify-start"
            variants={fadeUp}
            custom={3}
          >
            <Link
              href="#platform"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-slate-900 shadow-lg shadow-cyan-500/30"
            >
              Explore Our Solutions
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white/90 transition hover:border-white"
            >
              Let's Talk
            </Link>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {heroStats.map((stat, index) => {
              const cardStyle: WithCustomProps = { "--parallax-depth": 0.15 + index * 0.02 };
              return (
                <motion.div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-xl"
                  data-parallax
                  style={cardStyle}
                  variants={fadeUp}
                  custom={4 + index}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{stat.value}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerWords, ...tickerWords].map((word, index) => (
            <span key={`${word}-${index}`} className="ticker-item">
              {word}
            </span>
          ))}
        </div>
      </div>

      <section id="platform" className="relative z-10 -mt-12 px-6 pb-24 lg:-mt-24 lg:px-10" data-scene-id="platform">
        <div className="glass-panel grid-lines px-6 py-10 sm:px-10 sm:py-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">AIQ Transformation Playbook</p>
              <h2 className="mt-2 text-3xl font-semibold text-white lg:text-4xl">Enabling and empowering human potential.</h2>
            </div>
            <p className="max-w-xl text-base text-slate-300">
              At Arivu IQ, we believe in the power of intelligence—both human and artificial. Our AIQ Transformation Playbook is designed to harness this power through innovative and effective solutions.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {signalStacks.map((stack, index) => {
              const style: WithCustomProps = { "--parallax-depth": stack.depth };
              return (
                <motion.article
                  key={stack.title}
                  className={`signal-card glass-panel bg-gradient-to-br ${stack.accent} p-6 lg:p-8`}
                  data-parallax
                  style={style}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                  custom={index * 0.15}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                >
                  <motion.p 
                    className="text-xs uppercase tracking-[0.4em] text-white/80"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 + 0.2 }}
                  >
                    {stack.footer}
                  </motion.p>
                  <motion.h3 
                    className="mt-3 text-2xl font-semibold text-white lg:text-3xl"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                  >
                    {stack.title}
                  </motion.h3>
                  <motion.p 
                    className="mt-4 text-sm leading-relaxed text-white/90 lg:text-base"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 + 0.4 }}
                  >
                    {stack.description}
                  </motion.p>
                  <motion.div 
                    className="mt-6 flex items-center justify-between text-sm font-semibold text-white"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                  >
                    <span>{stack.stat}</span>
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      Learn More ↗
                    </motion.span>
                  </motion.div>
              </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="studios" className="relative z-10 px-6 pb-24 lg:px-10" data-scene-id="studios">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-800/50 to-slate-900/80 p-8 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 blur-3xl" />
              
              <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="inline-block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-sm uppercase tracking-[0.4em] text-transparent">Our Approach</p>
                </motion.div>
              <motion.h2
                className="mt-4 bg-gradient-to-br from-white via-slate-100 to-slate-300 bg-clip-text text-4xl font-bold leading-tight text-transparent lg:text-5xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Strategic AI transformation for lasting impact.
              </motion.h2>
              <motion.p
                className="mt-6 text-base leading-relaxed text-slate-300 lg:text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                We combine strategic consulting, technical expertise and industry knowledge to create affordable, scalable business value for growth-minded companies.
              </motion.p>
            <motion.ul className="mt-10 space-y-6 text-base text-slate-200" variants={fadeUp} custom={1}>
              {[
                { text: "Fusion of Human Intelligence and Artificial Intelligence.", gradient: "from-orange-500 to-pink-500" },
                { text: "Configurable, flexible components that keep costs down.", gradient: "from-cyan-500 to-teal-500" },
                { text: "AI agents that autonomously solve complex problems.", gradient: "from-purple-500 to-indigo-500" },
                { text: "Easy-to-use solutions with organizational training.", gradient: "from-blue-500 to-sky-500" }
              ].map(
                (item, idx) => (
                  <motion.li 
                    key={item.text} 
                    className="group/item flex items-center gap-4 rounded-2xl p-3 transition-all duration-300 hover:bg-white/5" 
                    variants={fadeUp} 
                    custom={idx / 10}
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className={`inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-sm font-bold text-white shadow-lg transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-2xl`}>
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="font-medium leading-relaxed transition-colors duration-300 group-hover/item:text-white">{item.text}</span>
                  </motion.li>
                )
              )}
            </motion.ul>
              </div>
            </motion.div>

          <motion.div
            className="grid gap-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={2}
          >
            <motion.div 
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-800/70 to-slate-900/90 p-8 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/20"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-orange-500/30 to-pink-600/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
              <motion.div 
                className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl group-hover:shadow-orange-500/50"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <svg className="h-7 w-7 text-white transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                  </motion.div>
              <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent">Rapid Deployment</h3>
              <p className="mt-3 leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-200">From concept to implementation in weeks, not months. Our proven frameworks accelerate your AI journey.</p>
              </div>
              </motion.div>

            <motion.div 
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-800/70 to-slate-900/90 p-8 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/30 to-emerald-600/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
              <motion.div 
                className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl group-hover:shadow-cyan-500/50"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <svg className="h-7 w-7 text-white transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                  </motion.div>
              <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 group-hover:bg-clip-text group-hover:text-transparent">Enterprise-Ready</h3>
              <p className="mt-3 leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-200">Built with security, scalability, and compliance in mind. Seamlessly integrate with your existing systems.</p>
              </div>
        </motion.div>

            <motion.div 
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-800/70 to-slate-900/90 p-8 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/30 to-indigo-600/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
              <motion.div 
                className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl group-hover:shadow-purple-500/50"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <svg className="h-7 w-7 text-white transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                  </motion.div>
              <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-indigo-400 group-hover:bg-clip-text group-hover:text-transparent">Measurable ROI</h3>
              <p className="mt-3 leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-200">Track impact with clear metrics. Our solutions deliver quantifiable business value and cost savings.</p>
              </div>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-6 pb-24 lg:px-10" data-scene-id="beta">
        <div className="cta-panel">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-200">Contact Us</p>
              <h2 className="mt-3 text-4xl font-semibold text-white lg:text-5xl">We are curious by nature. Let's talk about your business and see where we can help.</h2>
              <p className="mt-4 text-base text-slate-100">
                At AIQ, our curiosity drives us to understand the unique challenges and opportunities within your business. We believe that every conversation is a chance to uncover insights and create tailored solutions that propel your business forward. Let's connect and explore how our expertise can support your goals and help you achieve success.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-200">Global Reach</p>
                  <p className="mt-2 text-2xl font-semibold text-white">U.S, India, Europe, Malaysia</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-200">Headquarters</p>
                  <p className="mt-2 text-2xl font-semibold text-white">Atlanta, Georgia</p>
                </div>
              </div>
            </div>
            <div className="glass-panel border-white/10 bg-slate-900/60 p-6">
              <form className="space-y-4" onSubmit={handleWaitlistSubmit}>
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-[0.4em] text-slate-400">
                    First name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Maya"
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-[0.4em] text-slate-400">
                    Company email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@arivu.io"
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="mission" className="text-xs uppercase tracking-[0.4em] text-slate-400">
                    Your Message
                  </label>
                  <textarea
                    id="mission"
                    name="mission"
                    rows={3}
                    placeholder="Tell us about your AI transformation needs..."
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900 shadow-lg shadow-cyan-500/30 transition hover:scale-[1.01]"
                >
                  Get In Touch
                </button>
                <p className="text-center text-xs text-slate-400">
                  We'll get back to you within 24 hours to discuss your AI transformation journey.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-16 text-center text-xs uppercase tracking-[0.4em] text-slate-500">
        © {new Date().getFullYear()} Arivu-IQ — Crafted with layered parallax love.
      </footer>
    </div>
  );
}
