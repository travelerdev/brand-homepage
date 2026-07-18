import { useState } from "react";

type ProductStatus = "live" | "building" | "concept";

interface Product {
  name: string;
  job: string;
  status: ProductStatus;
  href?: string;
  icon: React.ReactNode;
}

const products: Product[] = [
  {
    name: "Photo Tamer",
    job: "Convert and resize images to JPG or PNG — quickly, in your browser, without the upload.",
    status: "live",
    href: "https://www.phototamer.app",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="11" r="2" />
        <path d="M3 17l5-4 4 3 4-5 5 6" />
      </svg>
    )
  },
  {
    name: "QReatures",
    job: "Scan a QR code to hatch a virtual pet; scan barcodes to feed it. A pocket monster game hiding in every shop window.",
    status: "building",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  },
  {
    name: "Stick With Me",
    job: "Sticker charts to motivate yourself — or your kids — one small win at a time.",
    status: "building",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 4h14v16l-7-4-7 4z" />
      </svg>
    )
  },
  {
    name: "LieTimer",
    job: "A visual timer that quietly fibs about how long it actually runs. Honest dishonesty.",
    status: "building",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2" />
        <path d="M9 3h6" />
      </svg>
    )
  },
  {
    name: "Lunapaw",
    job: "In development — details soon. (We'll tell you when it's ready.)",
    status: "building",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 12c4 0 4-6 8-6s4 6 8 6" />
        <path d="M3 18c4 0 4-6 8-6s4 6 8 6" />
      </svg>
    )
  },
  {
    name: "MahjongLand",
    job: "American mahjong, online, with friends and family. Tile up.",
    status: "concept",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 6h18M3 12h18M3 18h18" />
        <path d="M8 3v18" />
      </svg>
    )
  },
  {
    name: "BumpSwipe",
    job: "A Tinder-style swiping game for couples hunting a baby name they both like.",
    status: "concept",
    icon: (
      <svg
        className="mini-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
      </svg>
    )
  }
];

const pillStyles: Record<ProductStatus, string> = {
  live: "text-[#3c7a4d] border-[#bcd9c2] bg-[#eef6f0]",
  building: "text-clay border-clay-soft bg-clay-tint",
  concept: "text-muted border-line bg-surface"
};

const pillLabels: Record<ProductStatus, string> = {
  live: "Live",
  building: "Building",
  concept: "Concept"
};

export default function ProductsBento() {
  const [hofOpen, setHofOpen] = useState(false);

  return (
    <section
      className="bg-surface border-t border-b border-line py-[clamp(3.2rem,8vw,6rem)]"
      id="products"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[60ch] mb-9">
          <h2 className="text-[clamp(1.6rem,3.1vw,2.1rem)] leading-[1.08] tracking-[-0.01em] font-bold mt-2 mb-0">
            The products
          </h2>
          <p className="mt-3 text-ink-soft max-w-[54ch]">
            Mostly small, mostly playful, all useful. A few are out in the
            world; the rest are in the workshop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {products.map((p) => (
            <article
              key={p.name}
              className={`bg-paper border border-line rounded-[14px] p-5 flex flex-col gap-2.5 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_10px_24px_-18px_rgba(28,27,25,0.32)] ${
                p.status === "live"
                  ? "md:col-span-3 lg:col-span-3"
                  : "md:col-span-1 lg:col-span-2"
              }`}
            >
              <div className="flex items-center justify-between gap-2.5">
                <span className="text-clay opacity-85 mb-0.5 w-[30px] h-[30px] [&_.mini-ico]:w-[30px] [&_.mini-ico]:h-[30px]">
                  {p.icon}
                </span>
                <span
                  className={`font-mono text-[0.72rem] tracking-[0.05em] uppercase px-2 py-1 rounded-full border whitespace-nowrap ${pillStyles[p.status]}`}
                >
                  {pillLabels[p.status]}
                </span>
              </div>
              <h3 className="text-[1.12rem] font-bold tracking-[-0.01em] m-0">
                {p.name}
              </h3>
              <p
                className={`text-ink-soft leading-[1.5] m-0 ${p.status === "live" ? "text-[1rem] max-w-[38ch]" : "text-[0.95rem]"}`}
              >
                {p.job}
              </p>
              {p.href && (
                <a
                  href={p.href}
                  className="mt-auto text-[0.85rem] font-bold text-clay inline-flex items-center gap-1.5"
                >
                  {new URL(p.href).hostname.replace("www.", "")}
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="mt-7 border border-dashed border-line-strong rounded-[14px] p-5 bg-[repeating-linear-gradient(45deg,transparent,transparent_14px,rgba(28,27,25,0.015)_14px,rgba(28,27,25,0.015)_15px)]">
          <h3 className="text-[1.05rem] font-bold flex items-center gap-2 m-0 mb-3">
            Hall of Fame{" "}
            <span className="font-mono text-[0.72rem] tracking-[0.06em] uppercase text-muted font-normal">
              — products we loved and let go
            </span>
          </h3>
          {!hofOpen ? (
            <button
              className="text-clay font-semibold text-left"
              onClick={() => setHofOpen(true)}
            >
              Show Hall of Fame…
            </button>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <p className="font-bold text-ink-soft">Tweet Sweep</p>
                <p className="text-[0.9rem] text-muted mt-0.5">
                  Delete your old tweets and keep your feed clean.
                </p>
                <p className="text-[0.86rem] italic text-muted mt-0">
                  Retired after the 2023 Twitter API changes.
                </p>
              </div>
              <div>
                <p className="font-bold text-ink-soft">Watch That Name</p>
                <p className="text-[0.9rem] text-muted mt-0.5">
                  Maintain a wishlist of your favorite domains.
                </p>
                <p className="text-[0.86rem] italic text-muted mt-0">
                  Shuttered in favor of Instant Domain Search.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
