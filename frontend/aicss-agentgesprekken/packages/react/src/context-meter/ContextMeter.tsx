"use client";

import { forwardRef, useEffect, useState, type ButtonHTMLAttributes } from "react";
import { Tip, TipScope } from "./cues";
import { Count } from "./TextSwap";
import s from "./ContextMeter.module.css";

export type ContextMeterTone = "neutral" | "warn" | "danger";

/** 84000 becomes "84k", 950 stays "950". */
export function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${Math.round(n / 100_000) / 10}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}k`;
  return String(Math.round(n));
}

/** Neutral until 70%, a warning from 80%, danger from 95%. */
export function contextTone(fraction: number): ContextMeterTone {
  if (fraction >= 0.95) return "danger";
  if (fraction >= 0.8) return "warn";
  return "neutral";
}

export type ContextMeterProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Tokens in the context right now. */
  used: number;
  /** Size of the context window. */
  limit: number;
  /** Tooltip text. Defaults to "84k/200k tokens". */
  format?: (used: number, limit: number) => string;
  /** Show the percentage next to the ring. */
  showValue?: boolean;
  /** Colours the ring. Off by default; pass `contextTone(used / limit)` to warn as it fills. */
  tone?: ContextMeterTone;
  /** Hides the tooltip, e.g. while a popover from this meter is open. */
  quiet?: boolean;
};

const R = 5.25;
const STROKE = 1.5;

/** The ring on its own, 14px, starting at 12 o'clock. */
export function ContextMeterRing({ fraction }: { fraction: number }) {
  const f = Math.max(0, Math.min(1, fraction));
  return (
    <svg className={s.ring} width={14} height={14} viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle className={s.track} cx={7} cy={7} r={R} strokeWidth={STROKE} />
      <circle
        className={s.arc}
        cx={7}
        cy={7}
        r={R}
        strokeWidth={STROKE}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100 100"
        // A sliver stays visible at 0 so the ring never reads as broken.
        strokeDashoffset={100 - Math.max(f * 100, 0.01)}
      />
    </svg>
  );
}

/**
 * How full the context window is, as a 22px ring for a toolbar. Hover or focus
 * shows the exact token count; the arc eases and the digits roll when it changes.
 */
export const ContextMeter = forwardRef<HTMLButtonElement, ContextMeterProps>(function ContextMeter(
  { used, limit, format, showValue = false, tone = "neutral", quiet = false, className, ...rest },
  ref,
) {
  const fraction = limit > 0 ? used / limit : 0;
  const pct = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
  const label = format ? format(used, limit) : `${formatTokens(used)}/${formatTokens(limit)} tokens`;
  return (
    <Tip label={label} quiet={quiet} keep>
      <button
        ref={ref}
        type="button"
        className={[s.scope, s.meter, className].filter(Boolean).join(" ")}
        aria-label={`Context: ${pct}% used, ${label}`}
        data-tone={tone}
        data-value={showValue || undefined}
        {...rest}
      >
        <ContextMeterRing fraction={fraction} />
        {showValue && (
          <span className={s.value}>
            <Count value={pct} />%
          </span>
        )}
      </button>
    </Tip>
  );
});

/** Usage that creeps up while a conversation runs, then starts over. */
export function useSimulatedUsage({
  from,
  to,
  limit,
  step = 3_200,
  every = 2200,
}: {
  from: number;
  to: number;
  limit: number;
  step?: number;
  every?: number;
}) {
  const [used, setUsed] = useState(from);
  useEffect(() => {
    const t = setInterval(() => {
      setUsed((u) => (u + step > Math.min(to, limit) ? from : u + step + Math.round(Math.random() * step * 0.6)));
    }, every);
    return () => clearInterval(t);
  }, [from, to, limit, step, every]);
  return used;
}

export function ContextMeterDemo() {
  const limit = 200_000;
  const used = useSimulatedUsage({ from: 84_000, to: 132_000, limit });
  return (
    <div className={s.demo}>
      <TipScope>
        <ContextMeter used={used} limit={limit} showValue />
      </TipScope>
    </div>
  );
}
