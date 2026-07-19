import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-6">
      <div className="max-w-[1180px] mx-auto px-6 flex items-center gap-4 flex-wrap">
        <svg
          className="w-[26px] h-[26px] text-ink-soft"
          viewBox="0 0 120 120"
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
        <span className="text-[0.82rem] text-muted">
          &copy; Traveler Dev Ltd (Registered England 13120175)
        </span>
        <span className="ml-auto flex items-center gap-4">
          <Link
            to="/support"
            className="text-muted text-[0.86rem] hover:text-clay"
          >
            Support
          </Link>
          <a
            href="https://www.twitter.com/travelerdev"
            className="text-muted text-[0.86rem] hover:text-clay"
          >
            Twitter
          </a>
          <a
            href="mailto:hi@traveler.dev"
            className="text-muted text-[0.86rem] hover:text-clay"
          >
            hi@traveler.dev
          </a>
        </span>
      </div>
    </footer>
  );
}
