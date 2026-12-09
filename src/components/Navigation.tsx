import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Menu, X, Moon, Sun, ChevronDown, Type, Calendar,
  // Topic Icons
  Monitor, Cloud, Shield, Network, GitBranch, Code2, Headphones, 
  AppWindow, Brain, Lock, Briefcase, ClipboardList, Fish, Users, FileCheck, Database,
  // Platform Feature Icons
  UserCheck, Bot, Zap, Map, Target, Video, BarChart3, GraduationCap, Award, Sparkles
} from "lucide-react";
import { useTheme } from "next-themes";
import { useTextSize } from "@/contexts/TextSizeContext";
import { MegaMenu } from "@/components/MegaMenu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import stormwindLogo from "@/assets/stormwind-logo.png";

// Topics menu items - grouped by category
const topicsMenuItems = [
  { label: "Microsoft", to: "/microsoft", icon: Monitor, description: "Azure, M365, Windows Server", group: "Infrastructure & Cloud" },
  { label: "Cloud", to: "/cloud", icon: Cloud, description: "AWS, Azure, GCP certifications", group: "Infrastructure & Cloud" },
  { label: "Networking", to: "/networking", icon: Network, description: "Network+, CCNA, CCNP", group: "Infrastructure & Cloud" },
  { label: "DevOps", to: "/devops", icon: GitBranch, description: "Docker, Kubernetes, Terraform", group: "Infrastructure & Cloud" },
  { label: "Cybersecurity", to: "/cybersecurity", icon: Shield, description: "Sec+, CISM, CISSP", group: "Security" },
  { label: "Security Awareness", to: "/security-awareness", icon: Lock, description: "Phishing, social engineering", group: "Security" },
  { label: "StormAI Phishing", to: "/phishing", icon: Fish, description: "AI-driven phishing tests", group: "Security" },
  { label: "Full Stack Dev", to: "/fullstack-developer", icon: Code2, description: "React, Node.js, Python, APIs", group: "Development & Data" },
  {
    label: "AI & ML",
    to: "/ai-pro",
    icon: Brain,
    description: "ChatGPT, Copilot, ML fundamentals",
    group: "Development & Data",
    subItems: [
      {
        label: "AI Accelerator",
        to: "/ai-accelerator",
        icon: Sparkles,
        eyebrow: "Featured Program",
        description: "4 live sessions to build your own personal AI agent.",
      },
    ],
  },
  { label: "Data Science Pro", to: "/data-science-pro", icon: Database, description: "SQL Server, Power BI, Azure Data", group: "Development & Data" },
  { label: "Project Management", to: "/project-management", icon: ClipboardList, description: "PMP, CAPM, Scrum, Agile", group: "Business & Productivity" },
  { label: "Help Desk", to: "/help-desk", icon: Headphones, description: "A+, Network+, troubleshooting", group: "Business & Productivity" },
  { label: "Enterprise End User", to: "/enterprise-end-user", icon: Users, description: "Microsoft apps, AI, security, and business skills", group: "Business & Productivity" },
  { label: "Desktop Applications", to: "/desktop-apps", icon: AppWindow, description: "Microsoft 365, productivity tools, AI assistants", group: "Business & Productivity" },
  { label: "Business Skills", to: "/business-skills", icon: Briefcase, description: "Communication, productivity, and leadership", group: "Business & Productivity" },
  { label: "HR Compliance", to: "/hr-compliance", icon: FileCheck, description: "Harassment prevention, safety, and ethics training", group: "Business & Productivity" },

];

// Platform features menu items - flat array sorted logically
const platformMenuItems = [
  { label: "StormAI Learning", to: "/stormai-learning", icon: Sparkles, description: "Personalized experience" },
  { label: "Mentoring", to: "/mentoring", icon: UserCheck, description: "1:1 expert guidance" },
  { label: "StormAI Tutor", to: "/stormai-tutor", icon: Bot, description: "AI-powered learning" },
  { label: "Microlearning (Bytes)", to: "/bytes", icon: Zap, description: "Quick skill bursts" },
  { label: "Learning Paths", to: "/learning-paths", icon: Map, description: "Structured curricula" },
  { label: "Certification Prep", to: "/certification-prep", icon: Award, description: "Exam prep resources" },
  { label: "Skills Assessments", to: "/skills-assessments", icon: Target, description: "Measure competency" },
  { label: "Live Instructor Led", to: "/live-instructor-led", icon: Video, description: "Virtual classrooms" },
  { label: "Training Samples", to: "/training-samples", icon: GraduationCap, description: "Preview courses" },
  { label: "Enterprise Reporting", to: "/enterprise-reporting", icon: BarChart3, description: "Analytics dashboard" },
];

export const Navigation = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [overHomeHero, setOverHomeHero] = useState(pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { textSize, toggleTextSize } = useTextSize();

  useEffect(() => {
    const updateContrast = () => {
      const hero = document.querySelector(".home-scope .hero-bg");
      const bounds = hero?.getBoundingClientRect();
      setOverHomeHero(pathname === "/" && Boolean(bounds && bounds.top < 40 && bounds.bottom > 96));
      setScrolled(window.scrollY > 8);
      const header = headerRef.current;
      if (!header) return;
      let surface = header.parentElement;
      while (surface) {
        const computed = getComputedStyle(surface);
        if (computed.backgroundColor !== "rgba(0, 0, 0, 0)" || computed.backgroundImage !== "none") {
          const color = computed.backgroundColor === "rgba(0, 0, 0, 0)"
            ? "hsl(var(--background))" : computed.backgroundColor;
          header.style.setProperty("--navigation-surface", computed.backgroundImage === "none"
            ? color : `${computed.backgroundImage}, linear-gradient(${color}, ${color})`);
          break;
        }
        surface = surface.parentElement;
      }
    };
    updateContrast();
    window.addEventListener("scroll", updateContrast, { passive: true });
    window.addEventListener("resize", updateContrast);
    return () => {
      window.removeEventListener("scroll", updateContrast);
      window.removeEventListener("resize", updateContrast);
    };
  }, [pathname, resolvedTheme]);

  return (
    <header ref={headerRef} data-scrolled={scrolled} data-over-home-hero={overHomeHero} data-dark-surface={pathname === "/ranges"} className="site-header fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <img 
            src={stormwindLogo} 
            alt="StormWind Studios" 
            className="h-10 sm:h-12 w-auto object-contain cursor-pointer hover:scale-105 hover:brightness-110 transition-all duration-200 flex-shrink-0" 
            onClick={() => navigate('/')}
            width={150}
            height={48}
            {...{ fetchpriority: "high" }}
          />
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 flex-shrink-0 ml-auto">
            {/* Topics Mega Menu */}
            <MegaMenu trigger="Topics" items={topicsMenuItems} columns={3} />

            {/* Platform Features Mega Menu */}
            <MegaMenu trigger="Platform Features" items={platformMenuItems} columns={2} />

            <Link to="/courses">
              <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                Courses
              </Button>
            </Link>
            <Link to="/training-samples">
              <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                Training Samples
              </Button>
            </Link>
            <a href="https://stormwindstudios.com/calendar" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                <Calendar className="w-4 h-4 mr-2" />
                Live Calendar
              </Button>
            </a>
            <Link to="/ranges">
              <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                Ranges
              </Button>
            </Link>
            <Link to="/roi-case-studies">
              <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                ROI & Case Studies
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTextSize}
              className="text-foreground hover:text-primary transition-colors"
              title="Toggle text size"
            >
              <Type className={`h-5 w-5 transition-all ${textSize === "large" ? "scale-125" : "scale-100"}`} />
              <span className="sr-only">Toggle text size</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-foreground hover:text-primary transition-colors"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <a href="https://stormwindstudios.com/#request-demo" target="_blank" rel="noopener noreferrer">
              <Button variant="default">
                Contact Us
              </Button>
            </a>
          </nav>

          {/* Mobile Hamburger Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-accent rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <nav className={`md:hidden mt-4 pb-4 flex flex-col gap-3 bg-card border-t border-border pt-4 transition-all duration-200 ease-in-out origin-top ${mobileMenuOpen ? 'opacity-100 max-h-[2000px] scale-y-100' : 'opacity-0 max-h-0 scale-y-95 pointer-events-none overflow-hidden'}`}>
            {/* Technologies Collapsible */}
            <Collapsible open={techOpen} onOpenChange={setTechOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-foreground hover:text-primary hover:bg-muted transition-colors"
                >
                  Topics
                  <ChevronDown className={`h-4 w-4 transition-transform ${techOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-4 mt-2 space-y-1">
                {(() => {
                  let lastGroup = "";
                  return topicsMenuItems.map((item) => {
                    const showGroupLabel = item.group && item.group !== lastGroup;
                    if (item.group) lastGroup = item.group;
                    return (
                      <div key={item.to}>
                        {showGroupLabel && (
                          <div className="text-xs uppercase text-muted-foreground font-semibold mt-3 mb-1 px-4 tracking-wider">
                            {item.group}
                          </div>
                        )}
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block"
                        >
                          <Button variant="ghost" className="w-full justify-start text-foreground hover:text-primary hover:bg-muted">
                            <item.icon className="w-4 h-4 mr-2 text-primary" />
                            {item.label}
                          </Button>
                        </Link>
                        {item.subItems?.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className="ml-6 block border-l border-border/60 pl-2"
                          >
                            <Button variant="ghost" className="w-full justify-start text-foreground hover:text-primary hover:bg-muted">
                              <sub.icon className="w-4 h-4 mr-2 text-primary" />
                              {sub.label}
                            </Button>
                          </Link>
                        ))}
                      </div>
                    );
                  });
                })()}
              </CollapsibleContent>

            </Collapsible>

            {/* Platform Features Collapsible */}
            <Collapsible open={platformOpen} onOpenChange={setPlatformOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-foreground hover:text-primary hover:bg-muted transition-colors"
                >
                  Platform Features
                  <ChevronDown className={`h-4 w-4 transition-transform ${platformOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-4 mt-2 space-y-1">
                {platformMenuItems.map((item) => (
                  <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-foreground hover:text-primary hover:bg-muted">
                      <item.icon className="w-4 h-4 mr-2 text-primary" />
                      {item.label}
                    </Button>
                  </Link>
                ))}
              </CollapsibleContent>
            </Collapsible>

            <Link to="/courses" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Courses
              </Button>
            </Link>
            <Link to="/training-samples" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Training Samples
              </Button>
            </Link>
            <a href="https://stormwindstudios.com/calendar" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Live Calendar
              </Button>
            </a>
            <Link to="/ranges" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Ranges
              </Button>
            </Link>
            <Link to="/roi-case-studies" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                ROI & Case Studies
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={toggleTextSize}
              className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
            >
              <Type className={`h-5 w-5 mr-2 transition-all ${textSize === "large" ? "scale-125" : "scale-100"}`} />
              Toggle Text Size
            </Button>
            <Button
              variant="ghost"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-full justify-start text-foreground hover:text-primary hover:bg-muted transition-colors"
            >
              <Sun className="h-5 w-5 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 ml-2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              Toggle Theme
            </Button>
            <a href="https://stormwindstudios.com/#request-demo" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
              <Button 
                variant="default" 
                className="w-full justify-start"
              >
                Contact Us
              </Button>
            </a>
          </nav>
      </div>
    </header>
  );
};
