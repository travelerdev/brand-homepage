export default function BrandDirection() {
  return (
    <section
      className="bg-surface border-t border-line py-[clamp(3.2rem,8vw,6rem)]"
      id="brand"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[60ch] mb-9">
          <span className="font-mono text-[0.72rem] tracking-[0.18em] uppercase text-clay inline-block">
            Brand direction
          </span>
          <h2 className="text-[clamp(1.6rem,3.1vw,2.1rem)] leading-[1.08] tracking-[-0.01em] font-bold mt-2 mb-0">
            The identity, refreshed
          </h2>
          <p className="mt-3 text-ink-soft max-w-[54ch]">
            A note on the look this proposal moves toward — mascot, color, type,
            and voice. Full reasoning in the brand-thinking write-up.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-center">
          <div className="border border-line rounded-[14px] bg-paper p-6 flex flex-col gap-2.5">
            <span className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-clay">
              Mascot — refreshed &ldquo;Globey&rdquo;
            </span>
            <img
              src="/globe-mascot-refresh.png"
              alt="Refreshed happy-globe mascot concept: friendly line-art globe with a smile and an orbiting satellite, warm clay on off-white."
              className="w-full rounded-[10px] border border-line block bg-white"
            />
            <span className="text-[0.86rem] text-muted">
              Proposed evolution of the existing happy-globe mark — same smile
              and meridians, plus a satellite on a dashed orbit to nod to
              &ldquo;Exploring outer space…&rdquo; and the Traveler name.
            </span>
          </div>
          <div className="border border-line rounded-[14px] bg-paper p-6 flex flex-col gap-2.5">
            <span className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-clay">
              System at a glance
            </span>
            <div className="flex gap-2 flex-wrap">
              {[
                { bg: "#f6f4ef", label: "paper" },
                { bg: "#fffdf9", label: "surface" },
                { bg: "#1c1b19", label: "ink" },
                { bg: "#b15a39", label: "clay" },
                { bg: "#f1e4db", label: "clay-soft" }
              ].map((sw) => (
                <span key={sw.label} className="flex flex-col gap-1.5">
                  <span
                    className="w-[34px] h-[34px] rounded-[8px] border border-line-strong block"
                    style={{ background: sw.bg }}
                  />
                  <span className="font-mono text-[0.62rem] text-muted">
                    {sw.label}
                  </span>
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[1.5rem] font-bold tracking-[-0.01em]">
                PT Sans &middot; Display &amp; body
              </span>
              <span className="font-mono text-[0.8rem] text-ink-soft">
                PT Mono &middot; labels, status, eyebrows
              </span>
            </div>
            <span className="text-[0.86rem] text-muted">
              One accent (warm clay) locked across the page. Neutral warm-paper
              base. PT Sans + PT Mono — the existing wordmark family, kept and
              formalised into a scale.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
