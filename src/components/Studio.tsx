export default function Studio() {
  return (
    <section
      className="py-[clamp(3.2rem,8vw,6rem)] overflow-hidden"
      id="studio"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-[clamp(24px,4vw,52px)] items-center">
          <div>
            <p className="text-[clamp(1.4rem,2.6vw,1.85rem)] leading-[1.3] tracking-[-0.01em] font-bold m-0">
              We&rsquo;re the product team behind these apps — and we build
              products for <span className="text-clay">other companies</span>,
              too.
            </p>
            <div className="mt-5 text-ink-soft max-w-[50ch]">
              <p className="mt-2">
                From a rough idea to a shipped, profitable product: strategy,
                design, and engineering, by a team that has done it end-to-end,
                many times over.
              </p>
              <p className="mt-2">
                Short engagements or embedded sprints. We bring the taste and
                the speed of a consumer app studio; you keep the IP and the
                roadmap.
              </p>
            </div>
          </div>
          <aside
            className="bg-ink text-surface rounded-[14px] p-7 flex flex-col gap-3.5"
            aria-label="Engagement enquiry"
          >
            <span className="font-mono text-[0.72rem] tracking-[0.12em] uppercase text-[#cdbfa6]">
              Product development, for hire
            </span>
            <p className="text-[1.15rem] leading-[1.4] m-0">
              Got something useful (or amusing) you want built? Tell us about
              it.
            </p>
            <a
              href="mailto:hi@traveler.dev?subject=Product%20development"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-bold text-[0.98rem] bg-clay text-surface hover:bg-clay-ink transition-colors self-start active:translate-y-px active:scale-[0.99]"
            >
              Get in touch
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
            <span className="flex items-center gap-2 font-mono text-[0.72rem] text-[#cdbfa6] tracking-[0.04em]">
              hi@traveler.dev &middot; London, England
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}
