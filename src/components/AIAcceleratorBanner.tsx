import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const AI_PAGE_PATHS = new Set([
  "/ai-pro",
]);

const TICKER_ITEMS = [
  "Build Your Own Personal AI Agent",
  "4 Live 90-Minute Sessions",
  "Taught Live by Raymond Lacoste",
  "Starts Tue, Jan 19, 2027",
  "No Coding Required",
  "65 Step-by-Step Guides Included",
];

export const AIAcceleratorBanner = () => {
  const { pathname } = useLocation();

  if (!AI_PAGE_PATHS.has(pathname)) return null;

  return (
    <section className="mb-10" aria-label="AI Accelerator program">
      <Link to="/ai-accelerator" className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[1.125rem]">
        <div className="ai-acc-banner">
          <div className="ai-acc-inner">
            <div className="ai-acc-aurora" aria-hidden="true" />
            <div className="ai-acc-sheen" aria-hidden="true" />

            <div className="relative flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:gap-5 md:px-7 md:py-5">
              <div className="hidden h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/15 text-primary shadow-inner sm:flex">
                <Sparkles className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/12 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-primary">
                    <span className="ai-acc-pulse-dot relative inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    Live Cohort · New
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    Starts Tue, Jan 19, 2027
                  </span>
                </div>
                <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
                  AI Accelerator
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                  Learn to securely build your own personal AI agent in four live sessions with Raymond Lacoste.
                </p>
              </div>

              <div className="flex-shrink-0">
                <span className="ai-acc-cta inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-transform duration-200 group-hover:scale-[1.03] sm:text-sm">
                  <span>Explore Program</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            <div className="ai-acc-ticker py-2" aria-hidden="true">
              <div className="ai-acc-ticker-track">
                {[0, 1].map((loop) => (
                  <div key={loop} className="flex shrink-0 items-center">
                    {TICKER_ITEMS.map((item) => (
                      <span
                        key={`${loop}-${item}`}
                        className="inline-flex items-center gap-3 px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground whitespace-nowrap"
                      >
                        <span className="text-primary">✦</span>
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
};

export default AIAcceleratorBanner;
