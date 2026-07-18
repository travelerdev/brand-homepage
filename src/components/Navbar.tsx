import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 h-16 bg-paper/82 backdrop-blur-md backdrop-saturate-[140%] border-b border-line"
      aria-label="Primary"
    >
      <div className="max-w-[1180px] mx-auto px-6 h-full flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-[1.02rem] text-ink"
          aria-label="Traveler Dev home"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-[26px] h-[26px] text-ink flex-none"
            aria-hidden="true"
          >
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
          Traveler&nbsp;Dev
        </Link>
        <div className="flex items-center gap-6">
          <a
            href="#products"
            className="text-ink-soft text-[0.95rem] hover:text-clay hidden md:inline"
          >
            Products
          </a>
          <a
            href="#studio"
            className="text-ink-soft text-[0.95rem] hover:text-clay hidden md:inline"
          >
            Studio
          </a>
          <a
            href="#team"
            className="text-ink-soft text-[0.95rem] hover:text-clay hidden md:inline"
          >
            Team
          </a>
          <a
            href="mailto:hi@traveler.dev"
            className="text-surface bg-ink px-4 py-2 rounded-[10px] text-[0.92rem] hover:bg-clay hover:text-surface transition-colors"
          >
            Start a project
          </a>
        </div>
      </div>
    </nav>
  );
}
