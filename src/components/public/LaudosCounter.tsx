import { useEffect, useState } from "react";

const STORAGE_KEY = "serclin_laudos_counter_v1";
const BASE_COUNT = 2500;
const MAX_COUNT = 3500;

function readStoredCount(): number {
  if (typeof window === "undefined") return BASE_COUNT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return BASE_COUNT;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= BASE_COUNT && parsed <= MAX_COUNT
      ? parsed
      : BASE_COUNT;
  } catch {
    return BASE_COUNT;
  }
}

interface LaudosCounterProps {
  className?: string;
  intervalMs?: number;
}

export function LaudosCounter({
  className = "",
  intervalMs = 2400,
}: LaudosCounterProps) {
  const [count, setCount] = useState<number>(() => readStoredCount());
  const [ticking, setTicking] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCount((prev) => {
        const next = prev >= MAX_COUNT ? BASE_COUNT : prev + 1;
        try {
          window.localStorage.setItem(STORAGE_KEY, String(next));
        } catch {
          // ignore storage quota/privacy errors
        }
        return next;
      });
      if (!mq.matches) {
        setTicking(true);
        window.setTimeout(() => setTicking(false), 320);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return (
    <span
      className={`inline-block tabular-nums font-semibold transition-transform duration-300 ease-out ${
        ticking ? "-translate-y-0.5 text-[#f3d382]" : ""
      } ${className}`}
      aria-live="off"
    >
      {count.toLocaleString("pt-BR")}
    </span>
  );
}
