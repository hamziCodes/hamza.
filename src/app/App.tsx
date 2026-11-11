import { useEffect, useState, useRef, useCallback, createContext, useContext } from "react";
import { motion, useInView } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Copy,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  ArrowDown,
  FileDown,
  Code2,
  Brain,
  Database,
  ExternalLink,
  Apple,
  X,
  Cpu,
  Globe,
  Instagram,
  Sun,
  Moon,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════ */
interface Metric { label: string; value: string }
interface Project {
  number: string;
  title: string;
  subtitle: string;
  pitch: string;
  stack: string[];
  metrics: Metric[];
  pipeline: string[];
  accent: string;
  github?: string;
  appStore?: string;
  live?: string;
  tags: string[];
}

type ThemeMode = "light" | "dark";

const ThemeContext = createContext<{ theme: ThemeMode; toggleTheme: () => void }>({
  theme: "light",
  toggleTheme: () => undefined,
});

function useTheme() {
  return useContext(ThemeContext);
}

/** Convert hex / CSS color + alpha into a usable CSS color (supports theme CSS vars). */
function withAlpha(color: string, alpha: number): string {
  const pct = Math.max(0, Math.min(100, Math.round(alpha * 100)));
  if (color.startsWith("var(") || color.startsWith("rgb") || color === "transparent") {
    return `color-mix(in srgb, ${color} ${pct}%, transparent)`;
  }
  if (color.startsWith("#") && (color.length === 7 || color.length === 4)) {
    const hex = color.length === 4
      ? `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`
      : color;
    const a = Math.round(alpha * 255).toString(16).padStart(2, "0");
    return `${hex}${a}`;
  }
  return color;
}

/** Light-mode accents stay readable on pale surfaces; dark keeps neon brand hues. */
const LIGHT_ACCENTS: Record<string, string> = {
  "#4AFFD4": "#0F766E",
  "#7B61FF": "#5B45D1",
  "#FF6B6B": "#E11D48",
  "#FFD166": "#B45309",
};

function useResolvedAccent(accent: string) {
  const { theme } = useTheme();
  if (theme === "light") return LIGHT_ACCENTS[accent] ?? accent;
  return accent;
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
      return "dark";
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

const CONTACT_EMAIL = "hamza05sultan@gmail.com";
const GITHUB_URL = "https://github.com/hamziCodes";
const LINKEDIN_URL = "https://www.linkedin.com/in/hamzasultan-dev/";
const WAVIA_URL = "https://wavia.vertexdevstudio.tech";
const CINQ_URL = "https://cinqstudios.com";
const INSTAGRAM_URL = "https://www.instagram.com/hamzicodes.dev/";
const PHONE_NUMBER = "+92 320 2929511";
const WHATSAPP_URL = "https://wa.me/923202929511";

/* ═══════════════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════════════ */
const FEATURED_PROJECTS: Project[] = [
  {
    number: "01",
    title: "Wavia — Real-time Voice AI Engine",
    subtitle: "WebSockets · VAD · STT · LLM · TTS",
    tags: ["WebSockets", "LLMs", "STT", "TTS", "VAD"],
    pitch:
      "A proprietary real-time voice AI engine: VAD → streaming STT → LLM → neural TTS, under 283ms full-duplex and interruptible, in English, Urdu, Arabic and Malay. Telephony voice agents for inbound / outbound calls, appointment booking and CRM sync — with a no-code Agent Studio and a full SDK.",
    stack: ["WebSockets", "LLMs", "STT", "TTS", "VAD"],
    metrics: [
      { label: "Languages", value: "4" },
      { label: "Latency", value: "<283ms" },
      { label: "Mode", value: "Full-Duplex" },
      { label: "Status", value: "Active" },
    ],
    pipeline: ["Audio Stream", "VAD", "Streaming STT", "LLM Turn", "Neural TTS"],
    live: "https://wavia.vertexdevstudio.tech",
    accent: "#7B61FF",
  },
  {
    number: "02",
    title: "Awaaz Khata",
    subtitle: "Python · Voice + Document · Offline-First",
    tags: ["Python", "Speech", "Document AI", "Offline-First"],
    pitch:
      "My Final Year Project (with Sameer Hassan): a voice + document ledger for Pakistani kiryana micro-retailers. Code-switched Urdu / English / Roman Urdu speech and photographed bills become verified, auditable entries — zero typing by default, one-tap confirmation, offline-first. Industrial partner: Maalik Creative Engineers.",
    stack: ["Python", "Speech", "Document AI", "Offline-First"],
    metrics: [
      { label: "Input", value: "Voice + Bills" },
      { label: "Languages", value: "Urdu / EN" },
      { label: "Mode", value: "Offline-First" },
      { label: "Type", value: "FYP" },
    ],
    pipeline: ["Voice / Bill Photo", "Speech + Extraction", "Verification", "Ledger Entry", "Reconciliation"],
    accent: "#4AFFD4",
  },
  {
    number: "03",
    title: "Spice Hut Mobile Ecosystem",
    subtitle: "Flutter · iOS · POS · AI-Assisted Dev",
    tags: ["Flutter", "iOS", "POS", "AI-Assisted Dev"],
    pitch:
      "End-to-end system for Spice Hut, a ~10-branch Canadian restaurant chain — customer app, website and POS — built Mar–May 2026 at CINQ Studios and deployed to the Apple App Store.",
    stack: ["Flutter", "iOS", "POS", "AI-Assisted Dev"],
    metrics: [
      { label: "Platform", value: "iOS" },
      { label: "Scope", value: "App + Web + POS" },
      { label: "Type", value: "Commercial" },
      { label: "Status", value: "Completed" },
    ],
    pipeline: ["Mobile App", "POS System", "Ordering Flow", "Backend Sync", "App Store"],
    accent: "#FF6B6B",
    appStore: "https://apps.apple.com/pk/app/spice-hut/id6759828497",
    live: "https://spicehutcanada.com/",
  },
  {
    number: "04",
    title: "IDS — Requirements Cleaning & Classification",
    subtitle: "Python · FastAPI · NLP · Flutter",
    tags: ["Python", "FastAPI", "NLP", "Flutter"],
    pitch:
      "An end-to-end ML pipeline using TF-IDF and Logistic Regression to classify Software Requirement Specifications, deployed with a scalable FastAPI backend and a cross-platform iOS app.",
    stack: ["Python", "FastAPI", "NLP", "Flutter"],
    metrics: [
      { label: "Models", value: "TF-IDF + LR" },
      { label: "Backend", value: "FastAPI" },
      { label: "Client", value: "Flutter" },
      { label: "Status", value: "Completed" },
    ],
    pipeline: ["SRS Input", "Text Cleaning", "TF-IDF", "Classification", "API + App"],
    accent: "#FFD166",
    github: "https://github.com/hamziCodes/IDS_PROJECT-SRS_CLASSIFICATION",
    live: "https://vertexclassifyweb.vercel.app/",
  },
  {
    number: "05",
    title: "CTXbank — Memory Bank for AI Agents",
    subtitle: "Go · CLI · AI Agents · Local-First",
    tags: ["Go", "CLI", "AI Agents", "Local-First"],
    pitch:
      "A local-first, deterministic memory bank and project lifecycle engine for AI coding agents — persistent project context that survives sessions, built in Go as an open-source CLI.",
    stack: ["Go", "CLI", "AI Agents", "Local-First"],
    metrics: [
      { label: "Type", value: "Open Source" },
      { label: "Language", value: "Go" },
      { label: "Storage", value: "Local-First" },
      { label: "Status", value: "Active" },
    ],
    pipeline: ["Project Context", "Deterministic Store", "Lifecycle State", "Agent Retrieval"],
    accent: "#4AFFD4",
    github: "https://github.com/hamziCodes/CTXbank",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   SHARED PRIMITIVES
═══════════════════════════════════════════════════════════════════ */

/** Gradient border wrapper — 1px gradient outline */
function GradientBorder({
  children,
  from = "#4AFFD4",
  via = "#7B61FF",
  to = "transparent",
  className = "",
}: {
  children: React.ReactNode;
  from?: string;
  via?: string;
  to?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative p-px ${className}`}
      style={{
        background: `linear-gradient(135deg, ${withAlpha(from, 0.5)}, ${withAlpha(via, 0.31)}, ${to})`,
      }}
    >
      {children}
    </div>
  );
}

/** Cursor-tracking glow overlay — add this as first child of a `relative` container */
function CursorGlow({
  mouse,
  hovered,
  accent = "#4AFFD4",
  size = 500,
}: {
  mouse: { x: number; y: number };
  hovered: boolean;
  accent?: string;
  size?: number;
}) {
  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-500"
      style={{
        opacity: hovered ? 1 : 0,
        background: `radial-gradient(${size}px circle at ${mouse.x * 100}% ${mouse.y * 100}%, ${withAlpha(accent, 0.08)}, transparent 55%)`,
      }}
    />
  );
}

/** Hook: track mouse position normalised [0,1] within a ref element */
function useMouseTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setMouse({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  }, []);

  const onEnter = useCallback(() => setHovered(true), []);
  const onLeave = useCallback(() => { setHovered(false); setMouse({ x: 0.5, y: 0.5 }); }, []);

  return { ref, mouse, hovered, onMove, onEnter, onLeave };
}

function PipelineLoop({
  nodes,
  accent,
  compact = false,
}: {
  nodes: string[];
  accent: string;
  compact?: boolean;
}) {
  const loopNodes = [...nodes, ...nodes];

  return (
    <div className="relative overflow-hidden min-w-0">
      <div
        className="absolute left-0 top-0 bottom-0 w-8 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, var(--pipeline-fade), transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-8 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, var(--pipeline-fade), transparent)" }}
      />

      <motion.div
        className="flex items-center w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {loopNodes.map((node, i) => (
          <div key={`${node}-${i}`} className="flex items-center flex-shrink-0">
            <div
              className={`${compact ? "px-2.5 py-1 text-[11px]" : "px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs"} border font-['DM_Mono'] whitespace-nowrap`}
              style={{
                borderColor: withAlpha(accent, 0.21),
                color: accent,
                backgroundColor: withAlpha(accent, 0.04),
              }}
            >
              {node}
            </div>
            {i < loopNodes.length - 1 && <div className={`${compact ? "w-4" : "w-4 sm:w-6"} h-px bg-[var(--border)] flex-shrink-0`} />}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════════════════ */
export default function App() {
  const [typewriterText, setTypewriterText] = useState("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const fullText = "Full Stack AI Developer | CEO @ CINQ Studios | Founder @ Wavia";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= fullText.length) { setTypewriterText(fullText.slice(0, i)); i++; }
      else clearInterval(t);
    }, 50);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || resumeOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject, resumeOpen]);

  const openResumeModal = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => setResumeOpen(true), 450);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] overflow-x-hidden transition-colors duration-300">
        {/* Global layout flow: top nav -> landing -> content sections -> overlays */}
        <Nav onResumeClick={openResumeModal} />

        {/* Primary content sections */}
        <HeroSection typewriterText={typewriterText} />
        <AboutSection />
        <FeaturedProjects onOpen={setActiveProject} />
        <OtherProjects />
        <SkillsCarousel />
        <ExperienceSection />
        <ContactSection />

        {/* Global overlays */}
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
        {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      </div>
    </ThemeProvider>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════════════════════ */
function Nav({ onResumeClick }: { onResumeClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About", "Projects", "Skills", "Experience", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? "bg-[var(--nav-bg)] backdrop-blur-sm border-b border-[var(--border)]" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-16 h-14 sm:h-16 flex items-center justify-between gap-3 min-w-0">
        <a href="#" className="font-['Syne'] font-extrabold text-[var(--fg)] text-lg tracking-tight hover:text-[var(--accent)] transition-colors shrink-0">
          hamza<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-8 min-w-0">
          {links.map((item, i) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="font-['DM_Mono'] text-xs text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors tracking-wider whitespace-nowrap">
              <span className="text-[var(--accent)] mr-1">{String(i + 1).padStart(2, "0")}.</span>{item}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="flex items-center justify-center w-9 h-9 border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button type="button" onClick={onResumeClick} className="flex items-center gap-2 px-4 py-2 border border-[var(--accent)] text-[var(--accent)] font-['DM_Mono'] text-xs hover:bg-[var(--accent-soft-bg)] transition-colors">
            <FileDown className="w-3 h-3" />Resume
          </button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="flex items-center justify-center w-9 h-9 border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button className="flex flex-col gap-1.5 p-2 text-[var(--fg-secondary)]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[28rem] border-b border-[var(--border)]" : "max-h-0"}`}>
        <div className="bg-[var(--bg)] px-5 py-5 space-y-1">
          {links.map((item, i) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 py-3 font-['DM_Mono'] text-sm text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors border-b border-[var(--border)] last:border-0">
              <span className="text-[var(--accent)] text-xs">{String(i + 1).padStart(2, "0")}.</span>{item}
            </a>
          ))}
          <div className="pt-3">
            <button type="button" onClick={() => { setMobileOpen(false); onResumeClick(); }} className="flex items-center gap-2 px-4 py-2.5 border border-[var(--accent)] text-[var(--accent)] font-['DM_Mono'] text-xs hover:bg-[var(--accent-soft-bg)] transition-colors w-fit">
              <FileDown className="w-3 h-3" />Download Resume
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════════════ */
function HeroSection({ typewriterText }: { typewriterText: string }) {
  const [heroPhoneMenuOpen, setHeroPhoneMenuOpen] = useState(false);
  const heroPhoneMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (heroPhoneMenuRef.current && !heroPhoneMenuRef.current.contains(event.target as Node)) {
        setHeroPhoneMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const copyHeroPhoneNumber = useCallback(async () => {
    await navigator.clipboard.writeText(PHONE_NUMBER);
    setHeroPhoneMenuOpen(false);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-14 sm:pt-16 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid lg:grid-cols-[1fr_minmax(28rem,1.15fr)] xl:grid-cols-[1fr_minmax(32rem,1.2fr)] gap-16 xl:gap-24 items-center py-16 lg:py-0">

          {/* ── Left column ── */}
          <div className="space-y-6 sm:space-y-8 min-w-0 lg:pr-4 xl:pr-8">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="font-['Space_Mono'] text-[var(--accent)] text-sm sm:text-base tracking-widest uppercase">
              Hi, my name is
            </motion.div>

            {/* 3-line name */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
              <h1 className="font-['Syne'] font-extrabold leading-[0.95] tracking-tight text-[var(--fg)]">
                <span className="block text-[clamp(2rem,10vw,5.5rem)] whitespace-nowrap">Syed M.</span>
                <span className="block text-[clamp(2rem,10vw,5.5rem)] text-[var(--accent)]">Hamza</span>
                <span className="block text-[clamp(2rem,10vw,5.5rem)]">Sultan</span>
              </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="font-['DM_Mono'] text-sm sm:text-base md:text-lg text-[var(--fg-secondary)] min-h-[2.5rem] sm:min-h-[2rem] flex items-start sm:items-center flex-wrap break-words max-w-full">
              <span className="break-words">{typewriterText}</span>
              <motion.span
                aria-hidden="true"
                className="inline-block w-0.5 h-5 bg-[var(--accent-fill)] ml-1 shrink-0"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a href="#projects" className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[var(--accent-fill)] text-[var(--accent-on-fill)] font-['DM_Mono'] text-xs sm:text-sm font-medium hover:bg-[var(--accent-fill-hover)] transition-colors">
                View Work<ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a href="#contact" className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 border border-[var(--accent)] text-[var(--accent)] font-['DM_Mono'] text-xs sm:text-sm hover:bg-[var(--accent-soft-bg)] transition-colors">
                Get In Touch
              </a>
              <div className="flex items-center gap-4 pl-1 flex-wrap">
                {[{ Icon: Github, href: GITHUB_URL }, { Icon: Linkedin, href: LINKEDIN_URL }, { Icon: Instagram, href: INSTAGRAM_URL }, { Icon: Globe, href: WAVIA_URL }, { Icon: Mail, href: `mailto:${CONTACT_EMAIL}` }].map(({ Icon, href }, i) => (
                  <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"><Icon className="w-5 h-5" /></a>
                ))}
                <div ref={heroPhoneMenuRef} className="relative">
                  <button type="button" onClick={() => setHeroPhoneMenuOpen((value) => !value)} className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors">
                    <Phone className="w-5 h-5" />
                  </button>
                  {heroPhoneMenuOpen && (
                    <div className="absolute left-1/2 top-[calc(100%+0.75rem)] -translate-x-1/2 w-56 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.55)] z-20">
                      <button type="button" onClick={copyHeroPhoneNumber} className="w-full flex items-center gap-2 px-4 py-3 text-left text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px] border-b border-[var(--border)]">
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Number</span>
                      </button>
                      <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="w-full flex items-center gap-2 px-4 py-3 text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px] border-b border-[var(--border)]">
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Make a Phone Call</span>
                      </a>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-2 px-4 py-3 text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px]">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Drop a WhatsApp Message</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Right column: floating terminal ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden lg:block w-full min-w-0"
          >
            <FloatingTerminal />
          </motion.div>
        </div>
      </div>

      <motion.div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
        <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent)]/40" />
      </motion.div>
    </section>
  );
}

function FloatingTerminal() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-none"
    >
      {/* Drop shadow */}
      <div className="absolute inset-0 translate-y-4 bg-[var(--accent-fill)]/10 blur-2xl rounded-none" />
      {/* Gradient border */}
      <GradientBorder from="#4AFFD4" via="#7B61FF" to="transparent">
        {/* Terminal inner */}
        <div
          className="relative overflow-hidden"
          style={{
            background: "radial-gradient(ellipse at top right, var(--terminal-rad-a) 0%, transparent 60%), radial-gradient(ellipse at bottom left, var(--terminal-rad-b) 0%, transparent 60%), var(--surface)",
          }}
        >
          {/* Dot grid */}
          <div className="absolute inset-0 opacity-40"
            style={{ backgroundImage: "radial-gradient(circle, var(--terminal-dot-grid) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

          {/* Window chrome */}
          <div className="relative flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[var(--accent-3)]/60" />
              <div className="w-3 h-3 rounded-full bg-[var(--accent-4)]/60" />
              <div className="w-3 h-3 rounded-full bg-[var(--accent-fill)]/60" />
            </div>
            <span className="ml-2 font-['DM_Mono'] text-xs text-[var(--fg-faint)]">hamza.config.js</span>
          </div>

          {/* Code body */}
          <div className="relative p-6 sm:p-8 xl:p-9 font-['DM_Mono'] text-sm sm:text-[15px] leading-7 xl:leading-8">
            <div><span className="text-[var(--accent-2)]">const </span><span className="text-[var(--accent)]">hamza</span><span className="text-[var(--code-punct)]"> = </span><span className="text-[var(--fg-secondary)]">{"{"}</span></div>
            <div className="pl-5 space-y-0.5">
              <CL k="role" v={`"Full Stack AI Developer"`} />
              <CL k="company" v={`"CEO @ CINQ Studios · Founder @ Wavia"`} />
              <CL k="university" v={`"Bahria University"`} />
              <div><span className="text-[var(--code-key)]">shipped</span><span className="text-[var(--code-punct)]">: [</span></div>
              <div className="pl-5 space-y-0.5">
                {[`"Wavia - Real-time Voice AI Engine"`, `"Awaaz Khata - Voice + Document Ledger (FYP)"`, `"Spice Hut - App + Web + POS Ecosystem"`, `"CTXbank - Memory Bank for AI Agents"`].map((v, i, a) => (
                  <div key={i}><span className="text-[var(--accent-code)]">{v}</span>{i < a.length - 1 && <span className="text-[var(--code-punct)]">,</span>}</div>
                ))}
              </div>
              <div><span className="text-[var(--code-punct)]">],</span></div>
              <CL k="openTo" v={`"Collaborations & Impact Work"`} last />
            </div>
            <div><span className="text-[var(--fg-secondary)]">{"}"}</span></div>
            <div className="pt-4 space-y-1">
              <div><span className="text-[var(--fg-subtle)]">// </span><span className="text-[var(--accent)]/50">currently building Wavia + Awaaz Khata</span></div>
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[var(--fg-subtle)]">// </span>
                <span className="text-[var(--accent)]/50">real-time AI voice architectures</span>
                <span className="inline-flex items-center gap-0.5 text-[var(--accent)]/50" aria-hidden="true">
                  <motion.span animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}>.</motion.span>
                  <motion.span animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}>.</motion.span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </GradientBorder>
    </motion.div>
  );
}

function CL({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div>
      <span className="text-[var(--code-key)]">{k}</span>
      <span className="text-[var(--code-punct)]">: </span>
      <span className="text-[var(--accent-code)]">{v}</span>
      {!last && <span className="text-[var(--code-punct)]">,</span>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ABOUT
═══════════════════════════════════════════════════════════════════ */
function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const learningItems = ["LLMs", "RAG Systems", "Voice AI", "STT/TTS Pipelines", "VAD", "Telephony Agents", "Real-time Streaming"];

  return (
    <section id="about" ref={ref} className="py-20 sm:py-32 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12">
          <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3 mb-2">
            <span>01.</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
          </div>
          <div className="font-['Syne'] font-extrabold text-[60px] sm:text-[80px] leading-none select-none" style={{ color: "var(--section-watermark)" }}>About</div>
        </motion.div>

        {/* Two-column layout — stacks naturally on mobile */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Body text — always flows below heading */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 space-y-4 sm:space-y-5 font-['DM_Mono'] text-sm sm:text-[15px] text-[#14120b] dark:text-[var(--fg-body)] leading-7">
            <p>
              Innovative Full Stack AI Developer specializing in scalable web, mobile, and low-latency AI voice architectures. I build production systems that connect modern LLMs with real-world products — from bilingual conversational agents to end-to-end digital platforms.
            </p>
            <p>
              CEO of CINQ Studios — a digital design and custom software agency co-founded with four partners — where I lead outreach, demos and client delivery. Founder of Wavia, a real-time voice AI engine.
            </p>
            <p>
              Fellow Consultant at Dev Solve, Bahria University's student consultation firm, running the CS wing's client work end to end — and a Full Stack AI Developer Intern at Finova Solutions, National Incubation Center, Islamabad.
            </p>
            <p>
              My work spans full-stack engineering, AI voice pipelines (STT/TTS/VAD), and shipping polished web and mobile experiences that move from prototype to production.
            </p>
          </motion.div>

          {/* Sidebar: education card + ticker */}
          <div className="lg:w-80 xl:w-96 space-y-6 sm:space-y-7 flex-shrink-0">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="border border-[var(--border)] bg-[var(--surface-2)] p-5 flex items-start gap-4">
                <div className="w-px self-stretch bg-[var(--accent-fill)] min-h-[2.5rem] flex-shrink-0" />
                <div>
                  <div className="font-['Space_Mono'] text-[10px] text-[var(--accent)] uppercase tracking-widest mb-1">Education</div>
                  <div className="font-['DM_Mono'] text-sm text-[var(--fg)]">BS Computer Science · Bahria University Islamabad</div>
                  <div className="font-['DM_Mono'] text-xs text-[var(--fg-muted)] mt-0.5">Final Year · Data Science & ML · Full Stack AI, Web, Mobile & Voice Systems</div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }}>
              <div className="font-['Space_Mono'] text-[10px] text-[var(--fg-muted)] uppercase tracking-widest mb-3">Currently Learning</div>
              <div className="overflow-hidden">
                <motion.div className="flex gap-3 w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
                  {[...learningItems, ...learningItems].map((item, i) => (
                    <div key={i} className="px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-2)] font-['DM_Mono'] text-xs text-[var(--fg-muted)] whitespace-nowrap hover:border-[var(--accent)]/40 hover:text-[var(--accent)] transition-colors cursor-default">
                      {item}
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FEATURED PROJECTS
═══════════════════════════════════════════════════════════════════ */
function FeaturedProjects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projects" className="py-20 sm:py-32 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3 mb-12 sm:mb-20">
          <span>02.</span><span>Featured Projects</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
        </div>
        <div className="space-y-px">
          {FEATURED_PROJECTS.map((p, i) => (
            <ProjectRow key={i} project={p} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const track = useMouseTrack();
  const accent = useResolvedAccent(project.accent);

  const tiltX = track.hovered ? (track.mouse.y - 0.5) * -4 : 0;
  const tiltY = track.hovered ? (track.mouse.x - 0.5) * 4 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={track.ref}
        onMouseMove={track.onMove}
        onMouseEnter={track.onEnter}
        onMouseLeave={track.onLeave}
        className="relative group border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
        style={{
          transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transition: track.hovered ? "transform 0.12s ease" : "transform 0.5s ease",
        }}
      >
        <CursorGlow mouse={track.mouse} hovered={track.hovered} accent={accent} size={600} />

        <div className="relative z-10 grid lg:grid-cols-12">
          {/* Visual panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.12 + 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative min-h-[160px] sm:min-h-[200px] lg:min-h-[280px] overflow-hidden border-b border-[var(--border)] lg:border-b-0"
            style={{ background: `radial-gradient(ellipse at 30% 50%, ${withAlpha(accent, 0.08)} 0%, transparent 70%)` }}
          >
            <div className="absolute inset-0 opacity-25"
              style={{ backgroundImage: `radial-gradient(circle, ${withAlpha(accent, 0.21)} 1px, transparent 1px)`, backgroundSize: "22px 22px" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="font-['Syne'] font-extrabold text-[80px] sm:text-[100px] leading-none select-none transition-transform duration-500 group-hover:scale-105"
                style={{ color: withAlpha(accent, 0.12) }}>{project.number}</div>
            </div>
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
              <div className="font-['Space_Mono'] text-[9px] sm:text-[10px] uppercase tracking-widest" style={{ color: accent }}>
                {project.subtitle}
              </div>
            </div>
          </motion.div>

          {/* Content panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.12 + 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 p-5 sm:p-7 lg:p-10 lg:border-l border-[var(--border)] min-w-0 w-full"
          >
            <div className="flex items-start justify-between mb-3 sm:mb-4 gap-3">
              <h3 className="font-['Syne'] font-extrabold text-xl sm:text-2xl md:text-3xl text-[var(--fg)] leading-tight break-words min-w-0">
                {project.title}
              </h3>
              <button onClick={() => onOpen(project)}
                className="p-2 text-[var(--fg-faint)] hover:text-[var(--accent)] transition-colors flex-shrink-0 border border-transparent hover:border-[var(--border-strong)]">
                <ExternalLink className="w-4 h-4" style={{ color: track.hovered ? accent : undefined }} />
              </button>
            </div>

            <p className="font-['DM_Mono'] text-xs sm:text-sm text-[var(--fg-secondary)] leading-6 mb-5 sm:mb-6">{project.pitch}</p>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px mb-5 sm:mb-6 border border-[var(--border)] bg-[var(--grid-line)] w-full">
              {project.metrics.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.12 + 0.3 + i * 0.06 }}
                  className="p-3 sm:p-3.5 bg-[var(--bg)] min-w-0">
                  <div className="font-['Syne'] font-extrabold text-base sm:text-lg text-[var(--fg)] transition-colors duration-300 break-words"
                    style={{ color: track.hovered ? accent : "var(--fg)" }}>{m.value}</div>
                  <div className="font-['DM_Mono'] text-[9px] sm:text-[10px] text-[var(--fg-muted)] uppercase tracking-wider mt-0.5">{m.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Pipeline */}
            <div className="mb-5 sm:mb-6 w-full min-w-0">
              <PipelineLoop nodes={project.pipeline} accent={accent} />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PROJECT MODAL
═══════════════════════════════════════════════════════════════════ */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const accent = useResolvedAccent(project.accent);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-md" onClick={onClose} />

      {/* Modal panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ boxShadow: `var(--shadow-card), 0 0 60px ${withAlpha(accent, 0.1)}` }}
      >
        <GradientBorder from={accent} via="#7B61FF" to="transparent">
          <div
            style={{ background: `radial-gradient(ellipse at top right, ${withAlpha(accent, 0.03)} 0%, transparent 50%), var(--surface)` }}>

            {/* Header */}
            <div className="flex items-start justify-between p-5 sm:p-6 border-b border-[var(--border)] gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 border font-['Space_Mono'] text-[9px] uppercase tracking-widest"
                      style={{ borderColor: withAlpha(accent, 0.25), color: accent, backgroundColor: withAlpha(accent, 0.06) }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="font-['Syne'] font-extrabold text-2xl sm:text-3xl text-[var(--fg)] break-words">{project.title}</h2>
                <p className="font-['DM_Mono'] text-xs text-[var(--fg-muted)] mt-1">{project.subtitle}</p>
              </div>
              <button onClick={onClose} className="p-2 text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors border border-transparent hover:border-[var(--border-strong)] flex-shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual placeholder */}
            <div className="mx-5 sm:mx-6 mt-5 sm:mt-6 relative h-44 sm:h-56 overflow-hidden border border-[var(--border)]"
              style={{ background: `radial-gradient(ellipse at 30% 50%, ${withAlpha(accent, 0.06)} 0%, transparent 70%)` }}>
              <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: `radial-gradient(circle, ${withAlpha(accent, 0.25)} 1px, transparent 1px)`, backgroundSize: "20px 20px" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-['Syne'] font-extrabold text-[120px] leading-none select-none"
                  style={{ color: withAlpha(accent, 0.08) }}>{project.number}</span>
              </div>
              <div className="absolute bottom-3 left-4 font-['Space_Mono'] text-[10px] uppercase tracking-widest" style={{ color: accent }}>
                Project Preview
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Description */}
              <p className="font-['DM_Mono'] text-sm text-[var(--fg-secondary)] leading-6">{project.pitch}</p>

              {/* Metrics */}
              <div>
                <div className="font-['Space_Mono'] text-[10px] text-[var(--fg-subtle)] uppercase tracking-widest mb-3">Metrics</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-px border border-[var(--border)] bg-[var(--grid-line)]">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="p-3 bg-[var(--bg)] min-w-0">
                      <div className="font-['Syne'] font-extrabold text-lg break-words" style={{ color: accent }}>{m.value}</div>
                      <div className="font-['DM_Mono'] text-[9px] text-[var(--fg-muted)] uppercase tracking-wider mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="font-['Space_Mono'] text-[10px] text-[var(--fg-subtle)] uppercase tracking-widest mb-3">Tech Stack</div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--surface-2)] font-['DM_Mono'] text-xs text-[var(--code-punct)]">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Pipeline */}
              <div>
                <div className="font-['Space_Mono'] text-[10px] text-[var(--fg-subtle)] uppercase tracking-widest mb-3">Architecture</div>
                <PipelineLoop nodes={project.pipeline} accent={accent} compact />
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 pt-2">
                {project.appStore && (
                  <a href={project.appStore} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border font-['DM_Mono'] text-xs hover:bg-[var(--grid-line)] transition-colors"
                    style={{ borderColor: withAlpha(accent, 0.31), color: accent }}>
                    <Apple className="w-3.5 h-3.5" />App Download
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border font-['DM_Mono'] text-xs hover:bg-[var(--grid-line)] transition-colors"
                    style={{ borderColor: withAlpha(accent, 0.31), color: accent }}>
                    <ExternalLink className="w-3.5 h-3.5" />Live Website
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border font-['DM_Mono'] text-xs hover:bg-[var(--grid-line)] transition-colors"
                    style={{ borderColor: withAlpha(accent, 0.31), color: accent }}>
                    <Github className="w-3.5 h-3.5" />GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </GradientBorder>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   OTHER PROJECTS
═══════════════════════════════════════════════════════════════════ */
// Compact project cards rendered in the "Other Projects" grid section.
interface OtherProject {
  title: string;
  type: string;
  description: string;
  stack: string[];
  repo?: string;
}

const OTHER_PROJECTS: OtherProject[] = [
  { title: "Food Image Classification", type: "Academic · Computer Vision", description: "CNN (ResNet50) transfer-learning system that classifies food images, with real-time predictions served through Gradio/Streamlit.", stack: ["Python", "ResNet50", "Transfer Learning", "Gradio"] },
  { title: "Compiler Construction", type: "Semester Project · Systems", description: "Compiler pipeline implementation covering lexical analysis, syntax parsing, AST generation, and backend fundamentals.", stack: ["C++", "Compiler Design", "Parsing", "x86"] },
  { title: "HCI Analysis System", type: "Semester Project · HCI", description: "Human-Computer Interaction analysis project focused on usability evaluation, interaction patterns, and design recommendations.", stack: ["HCI", "Usability", "UX Research", "Evaluation"] },
  { title: "Flappy Bird Clone", type: "Semester Project · OOP", description: "Object-Oriented Programming project with gameplay loop, collision detection, and persistent score records using SFML.", stack: ["C++", "SFML", "OOP", "Game Loop"], repo: "https://github.com/hamziCodes/Flappy-Bird-SFML_Project" },
  { title: "Plate & Fork", type: "Semester Project · CP Lab", description: "Desktop recipe and inventory manager developed as the Computer Programming Lab semester project at Bahria University.", stack: ["C++", "Qt Widgets", "File I/O", "Cook Timer"], repo: "https://github.com/hamziCodes/Plate-Fork-QT_Project" },
  { title: "Qt Compression App (ZIPIFY)", type: "Semester Project · DSA", description: "Data Structures and Algorithms project implementing Huffman coding with compression/decompression and tree visualization.", stack: ["C++", "Qt", "Huffman Coding", "Priority Queue"], repo: "https://github.com/hamziCodes/Huffman-Compression-QT_Project" },
];

function OtherProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-16 sm:py-20 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3 mb-10 sm:mb-12">
          <span>03.</span><span>Academic Projects</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--grid-line)]">
          {OTHER_PROJECTS.map((project, index) => (
            <OtherProjectCard key={index} project={project} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OtherProjectCard({ project, index, isInView }: { project: OtherProject; index: number; isInView: boolean }) {
  const track = useMouseTrack();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div
        ref={track.ref}
        onMouseMove={track.onMove}
        onMouseEnter={track.onEnter}
        onMouseLeave={track.onLeave}
        className="relative group transition-colors overflow-hidden h-full bg-[var(--surface)]"
        style={{
          background:
            "radial-gradient(160% 120% at 12% -10%, var(--card-rad-a) 0%, transparent 32%, var(--surface) 76%), linear-gradient(140deg, var(--surface-2) 0%, var(--surface) 55%, var(--bg) 100%)",
        }}
      >
        {/* Gradient border glow on hover */}
        <div className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: track.hovered ? 1 : 0,
            background: `radial-gradient(420px circle at ${track.mouse.x * 100}% ${track.mouse.y * 100}%, var(--card-rad-a), transparent 62%)`,
          }} />
        {/* Hover top-border accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent transition-opacity duration-500"
          style={{ opacity: track.hovered ? 1 : 0 }} />

        <div className="relative z-10 p-5 sm:p-6 flex flex-col h-full min-h-[200px]">
          <div className="flex items-start justify-between mb-4">
            <span className="font-['Space_Mono'] text-[9px] text-[var(--fg-subtle)] uppercase tracking-widest border border-[var(--border)] px-2 py-1">
              {project.type}
            </span>
          </div>
          <h3 className="font-['Syne'] font-extrabold text-base sm:text-lg text-[var(--fg)] mb-2 sm:mb-3">{project.title}</h3>
          <p className="font-['DM_Mono'] text-xs text-[var(--fg-muted)] leading-5 mb-4 sm:mb-5 flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-x-2 gap-y-1">
            {project.stack.map((t, i) => <span key={i} className="font-['Space_Mono'] text-[10px] text-[var(--fg-faint)]">{t}</span>)}
          </div>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 self-start font-['Space_Mono'] text-[10px] uppercase tracking-widest text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
            >
              <Github className="w-3 h-3" />
              Git Repo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   SKILLS CAROUSEL
═══════════════════════════════════════════════════════════════════ */
const SKILL_GROUPS = [
  {
    title: "Languages",
    Icon: Code2,
    accent: "#4AFFD4",
    skills: ["Python", "TypeScript", "JavaScript", "Go", "C++", "Java", "SQL (MySQL, PostgreSQL)", "Dart"],
  },
  {
    title: "AI/ML",
    Icon: Brain,
    accent: "#7B61FF",
    skills: ["LLMs", "RAG Systems", "Prompt Engineering", "NLP", "Machine Learning", "Scikit-learn", "Pandas", "Voice Activity Detection (VAD)"],
  },
  {
    title: "Backend & Voice",
    Icon: Cpu,
    accent: "#FF6B6B",
    skills: ["WebSockets", "STT (Gladia, Groq)", "TTS (Uplift AI, ElevenLabs)", "FastAPI", "Node.js", "Express.js"],
  },
  {
    title: "Frameworks & Cloud",
    Icon: Database,
    accent: "#FFD166",
    skills: ["Flutter", "React", "Tailwind CSS", "Streamlit", "Supabase", "Firebase", "Docker", "Vercel", "n8n", "PlantUML"],
  },
];

function SkillsCarousel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  // Duplicate for seamless loop
  const cards = [...SKILL_GROUPS, ...SKILL_GROUPS];

  return (
    <section id="skills" ref={ref} className="py-20 sm:py-32">
      {/* Section header */}
      <div className="px-5 sm:px-8 md:px-16 lg:px-24 max-w-6xl mx-auto mb-12 sm:mb-16">
        <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3">
          <span>04.</span><span>Skills & Technologies</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
        </div>
      </div>

      {/* Carousel — full-bleed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--pipeline-fade), transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--pipeline-fade), transparent)" }} />

        <motion.div
          className="flex gap-4 sm:gap-5 w-max py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {cards.map((group, i) => (
            <SkillCard key={i} group={group} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function SkillCard({ group }: { group: typeof SKILL_GROUPS[0] }) {
  const track = useMouseTrack();
  const accent = useResolvedAccent(group.accent);

  return (
    <div
      ref={track.ref}
      onMouseMove={track.onMove}
      onMouseEnter={track.onEnter}
      onMouseLeave={track.onLeave}
      className="relative w-[min(18rem,80vw)] sm:w-72 flex-shrink-0 border border-[var(--border)] bg-[var(--surface)] overflow-hidden transition-colors duration-300"
      style={{
        borderColor: track.hovered ? withAlpha(accent, 0.25) : undefined,
        boxShadow: track.hovered ? `0 8px 40px ${withAlpha(accent, 0.08)}, var(--shadow-card)` : undefined,
        transform: `perspective(800px) rotateX(${track.hovered ? (track.mouse.y - 0.5) * -3 : 0}deg) rotateY(${track.hovered ? (track.mouse.x - 0.5) * 3 : 0}deg)`,
        transition: track.hovered ? "transform 0.12s ease, border-color 0.3s, box-shadow 0.3s" : "transform 0.5s ease, border-color 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Cursor glow */}
      <CursorGlow mouse={track.mouse} hovered={track.hovered} accent={accent} size={350} />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, transparent, ${withAlpha(accent, 0.5)}, transparent)`, opacity: track.hovered ? 1 : 0 }} />

      <div className="relative z-10 p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-5">
          <group.Icon className="w-4 h-4 flex-shrink-0" style={{ color: accent }} />
          <h3 className="font-['Syne'] font-extrabold text-xs text-[var(--fg)] uppercase tracking-wide">{group.title}</h3>
        </div>
        <div className="space-y-2">
          {group.skills.map((skill, si) => (
            <div key={si} className="flex items-center gap-2 min-w-0">
              <div className="w-1 h-1 flex-shrink-0 transition-colors duration-200"
                style={{ backgroundColor: track.hovered ? accent : "var(--fg-faint)" }} />
              <span className="font-['DM_Mono'] text-xs text-[var(--fg-muted)] transition-colors duration-200 break-words"
                style={{ color: track.hovered ? "var(--fg-secondary)" : undefined }}>{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   EXPERIENCE
═══════════════════════════════════════════════════════════════════ */
const TIMELINE = [
  {
    date: "Sep 2025 – Present",
    title: "CEO",
    org: "CINQ Studios",
    description: "CEO of a five-founder digital design and custom software agency. I lead outreach, demos, closing and client onboarding — including the Spice Hut ecosystem for a ~10-branch Canadian restaurant chain.",
    tags: ["Agency", "Client Delivery", "Web", "Mobile"],
  },
  {
    date: "Sep 2025 – Present",
    title: "Founder",
    org: "Wavia",
    description: "Building a proprietary real-time voice AI engine — VAD to streaming STT to LLM to neural TTS, under 283ms full-duplex — plus the no-code Agent Studio and telephony voice agents.",
    tags: ["Voice AI", "Real-time", "Telephony", "SDK"],
  },
  {
    date: "Sep 2026 – Present",
    title: "Fellow Consultant",
    org: "Dev Solve — Bahria Student Solve",
    description: "Running the CS wing's client work end to end at Bahria University's student consultation firm.",
    tags: ["Consulting", "Client Work", "CS Wing"],
  },
  {
    date: "2026",
    title: "Full Stack AI Developer Intern",
    org: "Finova Solutions / National Incubation Center",
    description: "Engineered real-time AI conversational pipelines and multi-tenant B2B client dashboards. Optimized backend latency across STT/TTS and resolved Voice Activity Detection (VAD) edge cases.",
    tags: ["AI Voice", "STT/TTS", "VAD", "Dashboards"],
  },
];

function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" ref={ref} className="py-20 sm:py-32 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3 mb-12 sm:mb-16">
          <span>05.</span><span>Experience</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
        </div>

        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)]/50 to-transparent" />

          <div className="space-y-px">
            {TIMELINE.map((item, index) => (
              <ExperienceCard key={index} item={item} index={index} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ item, index, isInView }: { item: typeof TIMELINE[0]; index: number; isInView: boolean }) {
  const track = useMouseTrack();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative group mb-px"
    >
      {/* Timeline dot */}
      <div className="absolute left-[-1.55rem] sm:left-[-2.6rem] top-5 w-2.5 h-2.5 border-2 border-[var(--accent)] bg-[var(--bg)] group-hover:bg-[var(--accent-fill)] transition-colors" />

      <div
        ref={track.ref}
        onMouseMove={track.onMove}
        onMouseEnter={track.onEnter}
        onMouseLeave={track.onLeave}
        className="relative border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
        style={{
          transform: track.hovered ? "scale(1.01)" : "scale(1)",
          boxShadow: track.hovered ? "var(--shadow-hover)" : "none",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <CursorGlow mouse={track.mouse} hovered={track.hovered} accent="var(--accent)" size={400} />
        {/* Hover accent border */}
        <div className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
          style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--accent) 60%, transparent), transparent)", opacity: track.hovered ? 1 : 0 }} />

        <div className="relative z-10 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2 sm:mb-3">
            <div>
              <h3 className="font-['Syne'] font-extrabold text-base sm:text-lg text-[var(--fg)]">{item.title}</h3>
              <div className="font-['DM_Mono'] text-xs sm:text-sm text-[var(--accent)] mt-0.5">{item.org}</div>
            </div>
            <div className="font-['Space_Mono'] text-[10px] sm:text-xs text-[var(--fg-subtle)] sm:text-right flex-shrink-0">{item.date}</div>
          </div>
          <p className="font-['DM_Mono'] text-xs sm:text-sm text-[var(--fg-muted)] leading-5 sm:leading-6 mb-4">{item.description}</p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag, i) => (
              <span key={i} className="px-2 py-0.5 border border-[var(--border)] font-['Space_Mono'] text-[9px] sm:text-[10px] text-[var(--fg-subtle)] uppercase tracking-wider">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CONTACT
═══════════════════════════════════════════════════════════════════ */
function ContactSection() {
  const [blink, setBlink] = useState(true);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);
  const phoneMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setBlink(v => !v), 530);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (phoneMenuRef.current && !phoneMenuRef.current.contains(event.target as Node)) {
        setPhoneMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const copyPhoneNumber = useCallback(async () => {
    await navigator.clipboard.writeText(PHONE_NUMBER);
    setPhoneMenuOpen(false);
  }, []);

  return (
    <section id="contact" className="py-20 sm:py-32 px-5 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="font-['Space_Mono'] text-xs text-[var(--accent)] uppercase tracking-widest flex items-center gap-3 mb-10 sm:mb-12">
          <span>06.</span><span>Get In Touch</span><div className="flex-1 h-px bg-[var(--grid-line)]" />
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="space-y-10 sm:space-y-12">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 xl:gap-16 items-start">
            <div className="space-y-6 sm:space-y-8 pr-0 xl:pr-8">
              <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl md:text-5xl text-[var(--fg)] leading-tight">
                {"Let's build\nsomething."}
              </h2>
              <p className="font-['DM_Mono'] text-xs sm:text-sm text-[var(--fg-muted)] leading-6 max-w-sm">
                Open to contract work and select collaborations — a project through CINQ Studios, voice AI with Wavia, or something of your own. No pressure either way; if you have something in mind, reach out.
              </p>
            </div>

            {/* Floating terminal — matches hero style */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative lg:justify-self-end w-full max-w-[460px] xl:max-w-[540px]"
            >
              <div className="absolute inset-0 translate-y-3 bg-[var(--accent-fill)]/10 blur-xl" />
              <GradientBorder from="#4AFFD4" via="#7B61FF" to="transparent">
                <div className="relative overflow-hidden"
                  style={{ background: "radial-gradient(ellipse at top right, var(--terminal-rad-a) 0%, transparent 60%), radial-gradient(ellipse at bottom left, var(--terminal-rad-b) 0%, transparent 60%), var(--surface)" }}>
                  <div className="absolute inset-0 opacity-30"
                    style={{ backgroundImage: "radial-gradient(circle, var(--terminal-dot-grid) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

                  <div className="relative flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-[var(--border)]">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-3)]/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-4)]/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-fill)]/50" />
                    </div>
                    <span className="font-['DM_Mono'] text-[10px] text-[var(--fg-faint)] ml-2">terminal</span>
                  </div>
                  <div className="relative p-5 sm:p-6 xl:p-7 font-['DM_Mono'] text-xs sm:text-sm space-y-2 leading-6">
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--accent-2)]">➜</span>
                      <span className="text-[var(--accent)]">hamza.</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      <span className="text-[var(--code-key)]">status</span>
                      <span className="text-[var(--code-punct)]">:</span>
                      <span className="text-[var(--accent-code)] break-all">open to contract work & collaborations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--code-key)]">location</span>
                      <span className="text-[var(--code-punct)]">:</span>
                      <span className="text-[var(--accent-code)]">Islamabad, PK</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      <span className="text-[var(--code-key)]">email</span>
                      <span className="text-[var(--code-punct)]">:</span>
                      <span className="text-[var(--accent-code)]">{CONTACT_EMAIL}</span>
                      <span className={`inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[var(--accent-fill)] flex-shrink-0 transition-opacity ${blink ? "opacity-100" : "opacity-0"}`} />
                    </div>
                  </div>
                </div>
              </GradientBorder>
            </motion.div>
          </div>

          {/* Social row */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>GitHub</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>LinkedIn</span>
            </a>
            <a href={WAVIA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Wavia</span>
            </a>
            <a href={CINQ_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>CINQ</span>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Instagram</span>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Email</span>
            </a>
            <div ref={phoneMenuRef} className="relative">
              <button type="button" onClick={() => setPhoneMenuOpen((value) => !value)} className="flex items-center gap-2 px-4 py-3 border border-[var(--border)] text-[var(--fg-subtle)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 hover:bg-[var(--accent-soft-bg)] transition-all font-['DM_Mono'] text-[10px] sm:text-xs">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Phone Number</span>
              </button>
              {phoneMenuOpen && (
                <div className="absolute left-1/2 bottom-[calc(100%+0.75rem)] -translate-x-1/2 w-56 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.55)] z-20">
                  <button type="button" onClick={copyPhoneNumber} className="w-full flex items-center gap-2 px-4 py-3 text-left text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px] border-b border-[var(--border)]">
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Number</span>
                  </button>
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="w-full flex items-center gap-2 px-4 py-3 text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px] border-b border-[var(--border)]">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Make a Phone Call</span>
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-2 px-4 py-3 text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft-bg)] transition-colors font-['DM_Mono'] text-[11px]">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Drop a WhatsApp Message</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <div className="mt-16 sm:mt-24 pt-6 sm:pt-8 border-t border-[var(--border)]">
          <p className="font-['DM_Mono'] text-[10px] sm:text-xs text-[var(--fg-faint)] text-center">
            © 2026 Syed Muhammad Hamza Sultan. CINQ Studios · Wavia.
          </p>
          <p className="font-['DM_Mono'] text-[10px] text-[var(--fg-faint)]/70 text-center mt-2">
            Voice AI work previously under VERTEX/studio now lives on as Wavia.
          </p>
        </div>
      </div>
    </section>
  );
}

function ResumeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-xl" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl h-[88vh] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-2xl shadow-[0_40px_100px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[var(--border-strong)] bg-[var(--surface-soft)]">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-3)]/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-4)]/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-fill)]/60" />
          </div>
          <div className="font-['DM_Mono'] text-[10px] sm:text-xs text-[var(--fg-muted)]">Hamza_CV.pdf</div>
          <button type="button" onClick={onClose} className="p-2 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="h-[calc(88vh-49px)] bg-[var(--bg)]">
          <iframe
            title="Resume PDF"
            src="/Hamza_CV.pdf#view=FitH"
            className="h-full w-full border-0"
          />
        </div>
      </motion.div>
    </div>
  );
}
