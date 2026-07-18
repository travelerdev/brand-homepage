export default function Hero() {
  return (
    <header className="pt-[clamp(2.4rem,5vw,3.4rem)] pb-[clamp(2.4rem,5vw,3.6rem)]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-[clamp(24px,4vw,56px)] items-center">
          <div>
            <span className="font-mono text-[0.72rem] tracking-[0.18em] uppercase text-clay inline-block">
              Software studio &middot; London
            </span>
            <h1 className="text-[clamp(2.4rem,5.2vw,3.6rem)] leading-[1.04] tracking-[-0.02em] font-bold mt-3 mb-0">
              Software products for the world.
              <br />
              <span className="text-clay">Product development</span> for
              companies.
            </h1>
            <p className="mt-5 max-w-[46ch] text-ink-soft text-[1.1rem] leading-[1.55]">
              Small, useful, slightly amusing apps — and the product team behind
              them, for hire.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              <a
                href="mailto:hi@traveler.dev"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-bold text-[0.98rem] bg-ink text-surface hover:bg-clay hover:text-surface transition-colors active:translate-y-px active:scale-[0.99]"
              >
                Start a project
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-bold text-[0.98rem] bg-transparent text-ink border border-line-strong hover:border-clay hover:text-clay transition-colors active:translate-y-px active:scale-[0.99]"
              >
                See the products
              </a>
            </div>
          </div>
          <div
            className="flex justify-center items-center relative order-first md:order-last"
            aria-hidden="true"
          >
            <span className="absolute rounded-full bg-radial-[at_50%_45%] from-clay-tint to-transparent to-62% w-[78%] h-[78%] -z-10 blur-sm" />
            <svg
              viewBox="0 0 120 120"
              className="w-[min(280px,62vw)] md:w-[min(360px,40vw)] h-auto text-ink animate-bob duration-[6000ms]"
            >
              <ellipse
                cx="60"
                cy="62"
                rx="58"
                ry="22"
                fill="none"
                stroke="var(--color-clay)"
                strokeWidth="1.6"
                strokeDasharray="3 6"
                opacity="0.55"
                transform="rotate(-18 60 62)"
              />
              <circle cx="104" cy="40" r="3.4" fill="var(--color-clay)" />
              <circle
                cx="60"
                cy="62"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
              <ellipse
                cx="60"
                cy="62"
                rx="13"
                ry="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <line
                x1="20"
                y1="62"
                x2="100"
                y2="62"
                stroke="currentColor"
                strokeWidth="3"
              />
              <ellipse
                cx="60"
                cy="44"
                rx="30"
                ry="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              />
              <ellipse
                cx="60"
                cy="80"
                rx="30"
                ry="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              />
              <circle cx="49" cy="58" r="2.4" fill="currentColor" />
              <circle cx="68" cy="58" r="2.4" fill="currentColor" />
              <path
                d="M50 68 Q58.5 76 67 68"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
