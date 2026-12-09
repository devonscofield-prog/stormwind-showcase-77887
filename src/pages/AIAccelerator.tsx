import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Compass,
  FileText,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/PageLayout";
import { FeatureListItem } from "@/components/FeatureListItem";
import { AcceleratorGrowthScene } from "@/components/AcceleratorGrowthScene";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const LIBRARY_URL = "https://bootcamp.stormwindstudios.com/guide-library";

const gradientCard =
  "rounded-lg bg-gradient-to-br from-card to-card/50 border-2 border-primary/20 transition-all duration-300 hover:border-primary/40";
const amber = "text-[#B7791F] dark:text-[#F0B45E]";

type Tier = "Foundation" | "Advanced" | "Mastery";

const tierStyles: Record<Tier, string> = {
  Foundation:
    "bg-[hsl(var(--accent-green)/0.16)] text-[hsl(166_100%_28%)] dark:text-[hsl(156_62%_60%)]",
  Advanced:
    "bg-[hsl(var(--accent-teal)/0.16)] text-[hsl(177_70%_33%)] dark:text-[hsl(177_60%_58%)]",
  Mastery: "bg-primary text-primary-foreground",
};

const sessions: {
  n: number;
  tier: Tier;
  date: string;
  title: string;
  lead: string;
  securityFocus?: boolean;
  covers: string[];
  guardrail?: string;
  piece: string;
  upgrade: string;
}[] = [
  {
    n: 1,
    tier: "Foundation",
    date: "Tue, Jan 19",
    title: "Build an Agent That Knows Your Work and Your Style",
    lead: "Leave session one with an agent that knows your job and sounds like you.",
    covers: [
      "See it: generic AI vs. your agent",
      "The Context Sandwich",
      "Learn your voice from real examples",
      "Safe-use ground rules",
    ],
    piece: "Profile + Style Guide",
    upgrade: "It knows my job and sounds like me.",
  },
  {
    n: 2,
    tier: "Advanced",
    date: "Tue, Jan 26",
    title: "Feed It Your Information, Safely",
    lead: "The deep-dive session on safe, secure AI use.",
    securityFocus: true,
    covers: [
      "Public, internal, and sensitive",
      "Redaction and safe handling",
      "Facts vs. assumptions vs. advice",
      "What never gets entered",
    ],
    piece: "Safety & Security Rules",
    upgrade: "It works safely with my information.",
  },
  {
    n: 3,
    tier: "Advanced",
    date: "Tue, Feb 2",
    title: "Teach Your Agent How You Work",
    lead: "Turn recurring work into reusable instructions.",
    covers: [
      "Trigger + input: when to use it, what it needs",
      "Steps: what it should follow",
      "Standard + output: what good looks like",
      "Review: what a person checks",
    ],
    piece: "Reusable Workflow Card",
    upgrade: "It follows my process.",
  },
  {
    n: 4,
    tier: "Mastery",
    date: "Tue, Feb 9",
    title: "Deliver Results and Launch Your Agent",
    lead: "Point your agent at a business result, then launch it.",
    covers: [
      "The business result to improve",
      "Where AI drafts, where you decide",
      "Final test across every asset",
      "A 30-day adoption plan",
    ],
    guardrail: "Approval required on anything customer-facing, financial, or high-impact.",
    piece: "Agent Playbook",
    upgrade: "It delivers results I can rely on.",
  },
];

const samples: { name: string; rows: [string, string][] }[] = [
  {
    name: "Profile + Style Guide",
    rows: [
      ["My role", "Regional sales manager, eight reps, Midwest territory"],
      ["Who I sell to", "IT directors at companies between 200 and 2,000 seats"],
      ["Our words", "We say program, never solution. We say seats, never licenses."],
      ["My voice", "Direct and warm. Three short paragraphs, one ask at the end."],
      ["Learn it from", "My last five sent emails, not marketing copy"],
    ],
  },
  {
    name: "Safety & Security Rules",
    rows: [
      ["Public", "Product docs, published pricing. Safe to paste."],
      ["Internal", "Forecast, headcount. Summarize only, strip names."],
      ["Sensitive", "Customer contacts, contracts, anything PII. Never paste."],
      ["Redact first", "Account names become Customer A, Customer B"],
      ["Label every claim", "Fact, assumption, or recommendation. No blending."],
    ],
  },
  {
    name: "Reusable Workflow Card",
    rows: [
      ["Trigger", "After every discovery call, before I forget the details"],
      ["Input", "My raw notes plus the recording summary"],
      [
        "Steps",
        "Pull their pain in their words, list agreed next steps with owners, flag what I did not confirm",
      ],
      ["Standard", "Under 150 words, ends with one open question"],
      ["Review", "I check every name, date and dollar figure before it sends"],
    ],
  },
  {
    name: "Agent Playbook",
    rows: [
      ["Result to improve", "Proposal turnaround, from three days down to one"],
      ["AI drafts", "The scope section and the pricing summary"],
      ["I decide", "Discount level, payment terms, anything legal"],
      ["Final test", "Run all four assets against one real piece of work"],
      [
        "First 30 days",
        "Week one the profile and style guide, week two the rules, then one workflow a week",
      ],
    ],
  },
];

const stairHeights = [64, 98, 132, 166];

const riskStats = [
  {
    n: "48%",
    text: "have put company financial, sales or customer data into public AI tools.",
    source: "Melbourne / KPMG 2025",
  },
  {
    n: "67%",
    text: "are on personal accounts security cannot see.",
    source: "Verizon DBIR 2026",
  },
  {
    n: "18.5%",
    text: "of employees can say what their company's AI policy is.",
    source: "KnowBe4 / Censuswide, 12,037 employees",
  },
];

const zones = [
  { time: "11:00 AM", zone: "Pacific" },
  { time: "12:00 PM", zone: "Mountain & Arizona" },
  { time: "1:00 PM", zone: "Central" },
  { time: "2:00 PM", zone: "Eastern" },
];

const commitments = [
  {
    title: "Nothing sensitive leaves your control",
    description: "Students set what may never be entered, before they build.",
  },
  {
    title: "People approve what matters",
    description: "Every workflow names a human check; high-impact work stops for sign-off.",
  },
  {
    title: "Personal rules meet company policy",
    description: "Students align their agent to the rules they already work under.",
  },
  {
    title: "Accuracy is verified, not assumed",
    description: "Sources, uncertainty, and verification steps are part of the build.",
  },
];

const neverAsksFor = [
  "Customer or employee records",
  "Credentials or system access",
  "Confidential or regulated data",
  "Anything policy prohibits",
];

const libraryFigures = [
  { n: "65", label: "step-by-step guides" },
  { n: "130", label: "copy-ready prompt cards" },
  { n: "1,100+", label: "prepared answers to common problems" },
  { n: "35", label: "glossary terms, explained where they appear" },
];

const libraryChips: { icon: LucideIcon; label: string; free?: boolean }[] = [
  { icon: BookOpen, label: "Session Companions" },
  { icon: Sparkles, label: "Upgrades" },
  { icon: Video, label: "Agent Workshops (21)" },
  { icon: Compass, label: "Field Guides (32)" },
  { icon: FileText, label: "Templates & practice files" },
  { icon: ClipboardCheck, label: "AI Readiness Survey", free: true },
  { icon: FileText, label: "AI Use Policy Builder", free: true },
  { icon: Target, label: "AI Use Case Finder", free: true },
];

const quotes = [
  {
    text: "The framework idea is very useful to move from AI answering questions to using AI for production tasks.",
    name: "Tom",
    score: "9/10",
  },
  {
    text: "If you are unsure of how to start using AI this provides foundational context to get you started.",
    name: "Josh",
    score: "9/10",
  },
];

const faqs = [
  { q: "Is this on-demand?", a: "No. It's four live sessions. Replays are included if you miss one." },
  { q: "Do I need to code or already know AI?", a: "No coding, and no AI expertise needed." },
  {
    q: "Who teaches it?",
    a: "Raymond Lacoste, StormWind Senior Instructor, leads all four sessions.",
  },
  {
    q: "What will it never ask me to paste?",
    a: "Customer or employee records, credentials, confidential or regulated data, or anything your policy prohibits.",
  },
  {
    q: "How is this different from StormWind's certification courses?",
    a: "Cert courses teach your tech stack. This covers everyday AI work: writing, summaries, follow-ups and recurring tasks.",
  },
  {
    q: "What if I miss a session?",
    a: "Replays are included. Catching up the same week is recommended.",
  },
  { q: "How much homework is there?", a: "Take-home activities are optional." },
];

const AIAccelerator = () => {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % 4), 4200);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const pick = (i: number) => {
    setAutoPlay(false);
    setActive(i);
  };

  const sample = samples[active];

  return (
    <PageLayout
      title="AI Accelerator"
      description="Learn to securely build your own personal agent. Four live 90-minute sessions with Raymond Lacoste, starting Tuesday, January 19, 2027. No coding required."
      breadcrumbs={[{ label: "AI & ML Training", href: "/ai-pro" }, { label: "AI Accelerator" }]}
      hideHero
    >
      {/* HERO */}
      <section className="mb-20 grid items-center gap-10 pt-2 animate-fade-in lg:grid-cols-[minmax(0,1.05fr)_minmax(0,540px)]">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gradient-brand leading-tight pb-2">
            AI Accelerator
          </h1>
          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            Learn to securely build your own personal agent. Four live 90-minute sessions with
            Raymond Lacoste, starting Tuesday, January 19, 2027. No coding required.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <AcceleratorGrowthScene />
        </div>
      </section>

      {/* WHAT YOU BUILD: interactive staircase */}
      <div className="mb-24 animate-fade-in">
        <div className={cn(gradientCard, "grid items-center gap-10 p-8 lg:grid-cols-2")}>
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Layers className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">An agent that knows your work</h2>
            </div>
            <p className="mb-6 text-lg text-muted-foreground">
              Every session adds a rung. Nothing you learn gets left behind. Click a rung to see what
              gets built.
            </p>
            <div className="flex h-[210px] items-end gap-3.5">
              {stairHeights.map((h, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => pick(i)}
                    className="group flex w-[92px] flex-col items-center gap-2.5"
                    aria-label={`Session ${i + 1}`}
                  >
                    <span
                      className={cn(
                        "block w-full rounded-b-md rounded-t-2xl border-2 bg-primary/[0.08] transition-transform duration-300 group-hover:-translate-y-1.5",
                        on
                          ? "-translate-y-2.5 border-primary shadow-[0_0_20px_hsl(166_58%_40%/0.3)]"
                          : "border-primary/20",
                      )}
                      style={{ height: h }}
                    >
                      <span
                        className={cn(
                          "grid h-10 place-items-center rounded-t-[14px] text-lg font-extrabold transition-colors",
                          on
                            ? "bg-primary text-primary-foreground"
                            : done
                              ? "bg-primary/35 text-primary"
                              : "bg-primary/15 text-primary",
                        )}
                      >
                        {i + 1}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        on ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {sessions[i].tier}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[20px] border border-border bg-card p-[22px] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]">
            <div className="mb-2 flex items-baseline justify-between gap-2.5">
              <span className="text-[15px] font-bold">✦ {sample.name}</span>
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">
                Session {active + 1}
              </span>
            </div>
            <dl key={active} className="grid grid-cols-[128px_1fr] text-[13.5px]">
              {sample.rows.map(([label, value], k) => (
                <div key={label} className="contents">
                  <dt
                    className="animate-fade-in border-t border-border py-[9px] font-semibold text-muted-foreground"
                    style={{ animationDelay: `${k * 80}ms`, animationFillMode: "both" }}
                  >
                    {label}
                  </dt>
                  <dd
                    className="animate-fade-in border-t border-border py-[9px]"
                    style={{ animationDelay: `${k * 80 + 40}ms`, animationFillMode: "both" }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[11.5px] text-muted-foreground">
              Example built live in the session
            </p>
            <div className="mt-3.5 rounded-[14px] bg-primary/10 px-4 py-3 font-bold text-primary">
              “{sessions[active].upgrade}”
            </div>
          </div>
        </div>
      </div>

      {/* WHY NOW */}
      <div className="mb-24 animate-fade-in">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">
            Your people are probably leaking company data right now.
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            The risk isn't that your people use AI. It's that nobody taught them how to do it safely.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {riskStats.map((s) => (
            <div key={s.n} className={cn(gradientCard, "p-8 text-center")}>
              <div className="text-gradient-brand text-6xl font-bold leading-tight">{s.n}</div>
              <p className="mt-3 text-[17px] font-semibold">{s.text}</p>
              <p className="mt-2.5 text-[13px] text-muted-foreground">{s.source}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOUR SESSIONS */}
      <div className="mb-24 animate-fade-in">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">Four Sessions, Four Upgrades</h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            One asset, built session by session. Every Tuesday:{" "}
            {zones.map((z, i) => (
              <span key={z.zone}>
                <b className="text-foreground">{z.time}</b> {z.zone}
                {i < zones.length - 1 ? " · " : ""}
              </span>
            ))}
            . Replays included.
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {sessions.map((s) => (
            <article key={s.n} className={cn(gradientCard, "flex flex-col p-7")}>
              <div className="mb-3.5 flex items-center justify-between gap-2.5">
                <span
                  className={cn(
                    "rounded-full px-[11px] py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]",
                    tierStyles[s.tier],
                  )}
                >
                  {s.tier}
                </span>
                <code className="font-mono text-[11px] font-semibold tracking-[0.06em] text-muted-foreground">
                  SESSION {s.n} · {s.date.toUpperCase()}
                </code>
              </div>
              <h3 className="text-[21px] font-bold leading-[1.25] tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-1.5 text-[14.5px] font-semibold text-primary">
                {s.securityFocus && <b className={amber}>Security focus · </b>}
                {s.lead}
              </p>
              <ul className="mb-1 mt-3.5 grid gap-x-[18px] gap-y-2 sm:grid-cols-2">
                {s.covers.map((c) => (
                  <li key={c} className="relative pl-4 text-sm leading-relaxed text-muted-foreground">
                    <span className="absolute left-0 top-2 h-[7px] w-[7px] rounded-full bg-gradient-to-br from-primary to-[hsl(var(--accent-teal))]" />
                    {c}
                  </li>
                ))}
              </ul>
              {s.guardrail && (
                <p className={cn("mt-2.5 text-[13.5px] font-semibold", amber)}>{s.guardrail}</p>
              )}
              <div className="mt-auto pt-[18px]">
                <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-[13px] font-bold text-primary">✦ {s.piece}</span>
                  <span className="text-right text-[15.5px] font-bold">“{s.upgrade}”</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className={cn(
            gradientCard,
            "mx-auto mt-5 flex max-w-7xl flex-col gap-3 px-8 py-6 sm:flex-row sm:items-center sm:gap-7",
          )}
        >
          <span className="w-[120px] flex-none text-xs font-bold uppercase tracking-[0.2em] text-primary">
            The final takeaway
          </span>
          <p className="text-[23px] font-bold leading-[1.3] tracking-[-0.02em]">
            “I built a Personalized AI Agent that understands my work and helps me get it done.”
          </p>
        </div>
      </div>

      {/* SAFETY & SECURITY */}
      <div className="mb-24 animate-fade-in">
        <div className="mx-auto max-w-5xl">
          <div className={cn(gradientCard, "p-8")}>
            <div className="mb-6 flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Built for Organizations That Can't Afford a Mistake</h2>
            </div>
            <p className="mb-6 text-lg text-muted-foreground">
              Safety isn't a single session. Session 2 goes deep on it, and every session after applies
              it.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {commitments.map((c) => (
                <FeatureListItem key={c.title} title={c.title} description={c.description} />
              ))}
            </div>
            <div className="mt-7 border-t border-border pt-6">
              <h3 className="mb-3 text-[17px] font-bold">What this course never asks for</h3>
              <div className="grid gap-2.5 md:grid-cols-2">
                {neverAsksFor.map((n) => (
                  <div key={n} className="flex items-start gap-3">
                    <X className={cn("mt-1 h-5 w-5 flex-shrink-0", amber)} />
                    <span className="text-muted-foreground">{n}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 border-l-[3px] border-primary pl-3 text-sm font-semibold text-primary">
                Students build with their own low-risk material. The agent is theirs, and every rule in
                it is one they wrote.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* GUIDE LIBRARY */}
      <div className="mb-24 animate-fade-in">
        <div className="mx-auto max-w-5xl">
          <div className={cn(gradientCard, "p-8")}>
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Included: The Guide Library</h2>
            </div>
            <p className="text-lg text-muted-foreground">
              Build the agent live with Raymond, then use the library to finish it and get unstuck
              between sessions. Works with ChatGPT, Claude, Microsoft 365 Copilot Chat and Gemini.
            </p>
            <div className="my-7 grid grid-cols-2 gap-4 md:grid-cols-4">
              {libraryFigures.map((f) => (
                <div key={f.label}>
                  <div className="text-gradient-brand text-4xl font-bold leading-tight">{f.n}</div>
                  <div className="text-sm text-muted-foreground">{f.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {libraryChips.map((c) => (
                <span
                  key={c.label}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3.5 py-2 text-[13.5px] font-semibold",
                    c.free && "border-dashed",
                  )}
                >
                  <c.icon className="h-[15px] w-[15px] text-primary" />
                  {c.label}
                </span>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-6">
              <a href={LIBRARY_URL} target="_blank" rel="noopener noreferrer">
                Explore the Guide Library
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* RAYMOND + COHORT FEEDBACK */}
      <div className="mb-24 animate-fade-in">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">Taught Live by Raymond Lacoste</h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            <b className="mr-1 text-[28px] text-primary">9.0</b> average weekly rating from
            end-of-session surveys across the October 2026 bootcamp
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          {quotes.map((q) => (
            <div key={q.name} className={cn(gradientCard, "p-8")}>
              <Quote className="h-7 w-7 text-primary/50" />
              <blockquote className="my-3 text-lg font-medium leading-relaxed">{q.text}</blockquote>
              <p className="text-muted-foreground">
                {q.name} · rated it {q.score}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-24 animate-fade-in">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-4xl font-bold">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* Related Topics */}
      <div className="mt-8 border-t border-border pt-12">
        <h3 className="mb-6 text-lg font-semibold text-muted-foreground">Related Topics</h3>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to="/ai-pro">AI &amp; ML Training</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/live-instructor-led">Live Instructor-Led</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/security-awareness">Security Awareness</Link>
          </Button>
        </div>
      </div>
    </PageLayout>
  );
};

export default AIAccelerator;
