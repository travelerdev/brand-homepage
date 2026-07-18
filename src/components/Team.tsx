export default function Team() {
  return (
    <section
      className="border-t border-line bg-surface py-[clamp(3.2rem,8vw,6rem)]"
      id="team"
    >
      <div className="max-w-[1180px] mx-auto px-6 flex items-center gap-5 flex-wrap">
        <div
          className="w-16 h-16 rounded-full flex-none bg-clay-tint border border-clay-soft flex items-center justify-center text-clay font-bold text-[1.3rem]"
          aria-hidden="true"
        >
          Z
        </div>
        <div>
          <p className="text-ink-soft m-0 text-[1.15rem] text-ink font-bold">
            Right now it&rsquo;s just Zack here.{" "}
            <a href="https://zack.computer" className="text-clay">
              Who&rsquo;s Zack?
            </a>
          </p>
          <p className="font-mono text-[0.72rem] text-muted tracking-[0.04em] mt-1">
            Solo founder &middot; plus a small network of trusted collaborators
            when a project needs it
          </p>
        </div>
      </div>
    </section>
  );
}
