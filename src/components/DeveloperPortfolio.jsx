import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Package,
  ServerCog,
  Sparkles,
  Sun,
  TerminalSquare,
  Trophy,
  Users,
  X,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const education = [
  {
    year: "Present",
    degree: "B.Tech in Computer Science & Engineering (CSE)",
    school: "Balaji Institute of Technology and Science, Warangal",
    detail:
      "Pursuing a degree with a strong focus on full stack development, data analytics, and building scalable real-world applications through coursework and hands-on projects.",
    highlights: ["CGPA: 8.5", "Expected Graduation: 2027"],
  },
];

const skillGroups = [
  {
    label: "Languages",
    icon: Code2,
    skills: ["Java", "Python"],
  },
  {
    label: "Frontend",
    icon: Layers,
    skills: ["HTML", "CSS", "React.js"],
  },
  {
    label: "Backend",
    icon: ServerCog,
    skills: ["SQL", "Node.js", "Spring Boot", "REST APIs"],
  },
  {
    label: "Tools & Infra",
    icon: TerminalSquare,
    skills: ["Docker", "Git", "Linux", "Supabase", "MySQL", "Power BI"],
  },
];

const projects = [
  {
    title: "Teamspace — SaaS Team Workspace",
    icon: Users,
    accent: "from-blue-500 to-cyan-400",
    glow: "group-hover:shadow-blue-500/25",
    tag: "Team Project",
    description:
      "Collaborative SaaS platform with glassmorphism dashboards, real-time team messaging via WebSockets, project & task management, and automated SMTP email notifications for assignments and updates.",
    stack: ["React", "Spring Boot", "PostgreSQL", "WebSocket", "JWT"],
    links: {
      demo: "https://words-citron-86487537.figma.site/",
      github: "https://github.com/Bhavyanth/Saas_team_workspace",
    },
  },
  {
    title: "Smart Inventory Management System",
    icon: Package,
    accent: "from-emerald-500 to-teal-400",
    glow: "group-hover:shadow-emerald-500/25",
    tag: "Full-Stack Project",
    description:
      "Enterprise inventory platform for tracking stock levels, managing suppliers and warehouses, importing/exporting stock data, and monitoring sales analytics with real-time low-stock alerts.",
    stack: ["TypeScript", "React", "Spring Boot", "MySQL", "Firebase"],
    links: {
      demo: "https://fragrant-nexus-stock-flow.base44.app",
      github: "https://github.com/Bhavyanth/smart_inventory_management_system",
    },
  },
  {
    title: "CampusX — Event Registration Portal",
    icon: Calendar,
    accent: "from-violet-500 to-fuchsia-500",
    glow: "group-hover:shadow-violet-500/25",
    tag: "University Project",
    description:
      "Full-stack campus event system where students browse, register, wishlist events, download certificates, and pay online. Admins manage events and approve payments via a JWT-secured REST API.",
    stack: ["Java", "Spring Boot", "MySQL", "JWT", "HTML/CSS/JS"],
    links: {
      demo: "https://campus-whimsical-event-pulse.base44.app",
      github: "https://github.com/Bhavyanth/campus_event_registration",
    },
  },
];

const stats = [
  { value: "3", label: "Major projects" },
  { value: "8.5", label: "Current CGPA" },
  { value: "2027", label: "Graduation year" },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}

function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );

      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, [sectionIds]);

  return active;
}

function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 transition-transform duration-150"
      style={{ transform: `scaleX(${progress / 100})` }}
      aria-hidden="true"
    />
  );
}

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      type="button"
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setDarkMode((value) => !value)}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:border-white/35 dark:hover:text-white dark:focus-visible:ring-offset-slate-950"
    >
      {darkMode ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}

function Navbar({ darkMode, setDarkMode, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-[3px] z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-900/5 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="group inline-flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 transition group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-950 dark:text-white">
              Poluri Bhavyanth
            </span>
            <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
              CSE Student · Full Stack Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeSection === id;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition duration-200",
                  isActive
                    ? "text-indigo-600 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />
                )}
              </a>
            );
          })}
          <div className="ml-2">
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-900/5 bg-white/95 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, copy, inverted = false }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <p
        className={cn(
          "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]",
          inverted ? "text-cyan-300" : "text-indigo-600 dark:text-cyan-300",
        )}
      >
        <span className={cn("h-px w-6", inverted ? "bg-cyan-300/60" : "bg-indigo-400/60")} />
        {eyebrow}
        <span className={cn("h-px w-6", inverted ? "bg-cyan-300/60" : "bg-indigo-400/60")} />
      </p>
      <h2
        className={cn(
          "text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight",
          inverted ? "text-white" : "text-slate-950 dark:text-white",
        )}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={cn(
            "mt-5 text-base leading-7 sm:text-lg",
            inverted ? "text-slate-300" : "text-slate-600 dark:text-slate-300",
          )}
        >
          {copy}
        </p>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl shadow-slate-950/10 backdrop-blur-md transition duration-500 ease-out",
        "hover:-translate-y-2 hover:scale-[1.02] hover:border-white/45 hover:shadow-2xl",
        project.glow,
        "dark:border-white/15 dark:bg-white/[0.07] dark:shadow-black/30 dark:hover:border-white/30",
      )}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-70" />

      <div className="mb-4 flex items-start justify-between gap-3">
        <div
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition duration-500 group-hover:rotate-3 group-hover:scale-110",
            project.accent,
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-300">
          {project.tag}
        </span>
      </div>

      <h3 className="text-xl font-bold tracking-tight text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-sm transition group-hover:border-white/25"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200 hover:shadow-lg hover:shadow-cyan-400/20"
        >
          Live Demo <ExternalLink className="h-4 w-4" />
        </a>
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15"
        >
          GitHub <Github className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function DeveloperPortfolio() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    const stored = localStorage.getItem("portfolio-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const sectionIds = useMemo(
    () => ["home", "about", "education", "skills", "projects", "contact"],
    [],
  );
  const activeSection = useActiveSection(sectionIds);

  const persistTheme = useCallback((isDark) => {
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode);
    persistTheme(darkMode);
  }, [darkMode, persistTheme]);

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-500 selection:text-white dark:bg-slate-950 dark:text-slate-100">
      <ScrollProgressBar />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} activeSection={activeSection} />

      <main>
        {/* ── HERO ── */}
        <section
          id="home"
          className="relative overflow-hidden px-5 pb-24 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:px-8"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]" />
            <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-600/20" />
            <div className="absolute -right-24 top-40 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl dark:bg-purple-600/15" />
            <div className="absolute inset-x-0 top-0 h-[28rem] bg-gradient-to-b from-blue-50 via-indigo-50/50 to-transparent dark:from-blue-950/50 dark:via-indigo-950/20 dark:to-transparent" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-4 py-2 text-sm font-semibold text-indigo-800 shadow-sm backdrop-blur-sm dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                <GraduationCap className="h-4 w-4" />
                B.Tech CSE · BITS Warangal · Class of 2027
              </div>

              <h1 className="max-w-4xl text-[2.6rem] font-black leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
                Building scalable apps &amp;{" "}
                <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent animate-shimmer">
                  data-driven solutions.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
                Computer Science student skilled in Java, Spring Boot, React, SQL, Python, and
                Power BI. Passionate about full stack development and turning ideas into
                production-ready applications.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-7 py-3.5 text-sm font-bold text-slate-800 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-white/30"
                >
                  View Projects <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-purple-500/30"
                >
                  Download Resume <Download className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06]"
                  >
                    <p className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-2xl font-black text-transparent dark:from-blue-400 dark:to-purple-400">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="animate-float overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:shadow-black/40">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                  alt="Student studying with laptop"
                  className="h-[380px] w-full rounded-xl object-cover sm:h-[460px] lg:h-[500px]"
                />
              </div>

              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/40 bg-white/80 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/80 dark:shadow-black/30 sm:left-6 sm:right-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-950 dark:text-white">
                      Currently learning
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Java · Spring Boot · React
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30">
                    <BookOpen className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="absolute -right-4 top-8 hidden rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/90 lg:block">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Status</p>
                <p className="mt-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  Open to internships
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="About Me"
              title="Full stack developer in the making."
              copy="A Computer Science student with a strong foundation in full stack development and data analytics, focused on building scalable applications and data-driven business solutions."
            />

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                  Hi, I&apos;m <strong className="text-slate-950 dark:text-white">Poluri Bhavyanth</strong> — a
                  Computer Science student at Balaji Institute of Technology and Science, Warangal.
                  I specialize in building full stack web applications with Java, Spring Boot, React,
                  and MySQL, alongside data analytics with Python and Power BI.
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
                  I&apos;m seeking opportunities to build scalable applications, analyze data-driven
                  insights, and contribute to innovative business solutions as an intern or junior developer.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  { icon: Trophy, label: "Team Lead", detail: "Led a full-stack project team" },
                  { icon: BookOpen, label: "Event Organizer", detail: "Organized technical events & coding contests" },
                  { icon: Code2, label: "Power BI", detail: "Built interactive analytics dashboards" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-950 dark:text-white">{item.label}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section id="education" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Education"
              title="Academic journey and milestones."
              copy="A clear record of my studies, achievements, and the coursework shaping my technical foundation."
            />

            <div className="relative mx-auto max-w-3xl">
              <div className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent" />
              <div className="space-y-10">
                {education.map((item) => (
                  <div
                    key={item.degree}
                    className="relative rounded-2xl border border-slate-200/80 bg-white p-7 pl-14 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="absolute left-4 top-8 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 ring-4 ring-slate-50 dark:ring-slate-950">
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                      {item.year}
                    </p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {item.school}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="relative px-5 py-24 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-indigo-50/60 to-transparent dark:via-indigo-950/15" />

          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Skills"
              title="Technologies I work with."
              copy="A snapshot of the languages, frameworks, and tools I've picked up through coursework, projects, and self-study."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <div
                    key={group.label}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-indigo-500/30"
                  >
                    <div className="mb-6 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 transition group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                        {group.label}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-indigo-100 hover:text-indigo-700 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-indigo-500/20 dark:hover:text-indigo-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { skill: "React & Full Stack", level: 85 },
                { skill: "Java & Spring Boot", level: 85 },
                { skill: "SQL & Databases", level: 80 },
                { skill: "Python & Power BI", level: 75 },
              ].map((item) => (
                <div
                  key={item.skill}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {item.skill}
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      {item.level}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 transition-all duration-700"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="relative overflow-hidden px-5 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-slate-900 dark:bg-[#070b14]" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />

          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Projects"
              title="What I've been building."
              copy="A selection of personal, academic, and team projects that showcase my growth as a developer."
              inverted
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="relative px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-10 text-center shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20 sm:p-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-300">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Let&apos;s connect!
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
                I&apos;m open to internship opportunities, freelance projects, hackathon teams,
                and mentorship. Feel free to reach out — I&apos;d love to hear from you.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="mailto:pbhavyanth17@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:from-indigo-600 hover:to-purple-600 hover:shadow-indigo-500/25 dark:from-white dark:to-slate-100 dark:text-slate-950 dark:hover:from-cyan-200 dark:hover:to-indigo-200"
                >
                  <Mail className="h-4 w-4" /> pbhavyanth17@gmail.com
                </a>
                <a
                  href="https://github.com/Bhavyanth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-white/25"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/poluri-bhavyanth-6245b9290"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-white/25"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 px-5 py-8 dark:border-white/10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} Poluri Bhavyanth. Built with React, Tailwind CSS &amp; Lucide.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#home"
              className="font-semibold transition hover:text-indigo-600 dark:hover:text-white"
            >
              Back to top
            </a>
            <a
              href="mailto:pbhavyanth17@gmail.com"
              className="font-semibold transition hover:text-indigo-600 dark:hover:text-white"
            >
              Get in touch
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
