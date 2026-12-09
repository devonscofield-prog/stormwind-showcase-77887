import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const AI_PAGE_PATHS = new Set([
  "/ai-pro",
  "/ai-accelerator",
  "/stormai-learning",
  "/stormai-tutor",
  "/phishing",
]);

export const AIAcceleratorBanner = () => {
  const { pathname } = useLocation();

  if (!AI_PAGE_PATHS.has(pathname)) return null;

  return (
    <section className="mb-10" aria-label="AI Accelerator program">
      <Link to="/ai-accelerator" className="group block">
        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/15 via-card to-primary/5 shadow-sm transition-all duration-200 hover:border-primary/45 hover:shadow-[0_0_30px_hsl(var(--primary)/0.18)]">
          <div className="relative flex items-center gap-4 px-5 py-4 md:gap-6 md:px-7 md:py-5">
            <div className="hidden h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary sm:flex">
              <Sparkles className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Badge className="bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  New
                </Badge>
                <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5 text-primary" />
                  Four live 90-minute sessions
                </span>
              </div>
              <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
                AI Accelerator
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                Build your own personal AI agent with Raymond Lacoste. No coding required.
              </p>
            </div>

            <div className="flex flex-shrink-0 items-center gap-2 text-sm font-semibold text-primary">
              <span className="hidden whitespace-nowrap md:inline">Explore the program</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
};

export default AIAcceleratorBanner;
