import { DateTime } from "luxon";
import { useEffect, useState } from "react";

function computeStatus(milTime: number): [string, string] {
  if (milTime >= 0 && milTime <= 30)
    return ["Exploring outer space…", "var(--color-st-tea)"];
  if (milTime > 30 && milTime < 845)
    return ["Probably asleep", "var(--color-st-asleep)"];
  if (milTime >= 845 && milTime < 930)
    return ["Breakfast!", "var(--color-st-meal)"];
  if (milTime >= 1245 && milTime < 1315)
    return ["Lunch!", "var(--color-st-meal)"];
  if (milTime >= 1530 && milTime < 1550)
    return ["Tea time!", "var(--color-st-tea)"];
  if (milTime >= 1930 && milTime < 2030)
    return ["Dinner!", "var(--color-st-meal)"];
  if (milTime >= 2300) return ["Relaxing", "var(--color-st-relax)"];
  return ["Probably working", "var(--color-st-working)"];
}

export default function StatusStrip() {
  const tz = "Europe/London";
  const [status, setStatus] = useState("Exploring outer space…");
  const [dotColor, setDotColor] = useState("var(--color-st-tea)");
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    function tick() {
      const now = DateTime.local().setZone(tz);
      const time = now.toLocaleString({
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      });
      const milTime = now.hour * 100 + now.minute;
      const [label, color] = computeStatus(milTime);
      setClock(time);
      setStatus(label);
      setDotColor(color);
    }
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="border-t border-b border-line bg-surface"
      aria-label="Studio status"
    >
      <div className="max-w-[1180px] mx-auto px-6 flex items-center gap-3.5 flex-wrap py-3">
        <span className="font-mono text-[0.72rem] tracking-[0.06em] text-muted">
          STATUS
        </span>
        <span className="font-mono text-[0.82rem] text-ink">
          London, England
        </span>
        <span className="text-line-strong">&middot;</span>
        <span className="font-mono text-[0.82rem] text-ink">{clock}</span>
        <span className="text-line-strong">&middot;</span>
        <span className="ml-auto flex items-center gap-2">
          <span
            className="inline-block w-[11px] h-[11px] rounded-full animate-pulse-dot duration-[2200ms]"
            style={{
              background: dotColor,
              boxShadow: "0 0 0 3px rgba(0,0,0,.04)"
            }}
          />
          <span className="font-mono text-[0.82rem] text-ink">{status}</span>
        </span>
      </div>
    </div>
  );
}
