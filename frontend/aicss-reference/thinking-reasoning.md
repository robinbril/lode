# Thinking + Reasoning

An animated, collapsible thinking block: a shimmering label expands to reveal the agent's reasoning, then folds into a “Thought for Ns” summary.

- Category: Thinking & Reasoning
- Source: AICSS (https://www.aicss.dev/components/thinking-reasoning)
- Author: @kvnkld (https://x.com/kvnkld)
- Styling: Self-contained CSS with CSS custom properties (design tokens). Theme-aware via [data-theme] (light/dark).

## Instructions

Add this component to the project. Keep the styling self-contained. Map the design tokens (CSS custom properties) to the project's theme if they are not already defined.

## Code

### React - `ThinkingReasoning.tsx`

```tsx
"use client";

import styles from "./ThinkingReasoning.module.css";
import { useEffect, useRef, useState } from "react";

const SENTENCES = [
  "Reading the request and the current selection, then locating the jwt.verify call inside the auth middleware.",
  "The verify call sets no algorithms allowlist, so a token signed with 'none' or a weak cipher could be accepted.",
  "Tracing where the signing secret is loaded from and confirming it is never logged or sent back to the client.",
  "Planning to pin the algorithm to HS256 and to validate the issuer and audience claims on every incoming request.",
  "Scanning the existing tests around the middleware so the fix stays covered and nothing downstream regresses.",
  "Drafting the patch with a focused regression test that rejects tampered, expired, and unsigned tokens.",
];

// Per-sentence reveal cadence (ms). Sums to ~5s of "thinking".
const DELAYS = [700, 900, 800, 850, 800, 900];
const DEFAULT_DELAY = 800;
const COLLAPSE_BEAT = 360;

// Geometry - keep in sync with the CSS below.
const SENT_H = 40; // 2 lines × 20px
const GAP = 4;
const MAX_H = 180; // viewport grows with content up to this, then scrolls
const FADE = 16; // top/bottom fade once the viewport is capped

export type ThinkingReasoningProps = {
  /** Reasoning steps, one per line. Defaults to a demo trace. */
  steps?: string[];
  /** Reveal cadence per step in ms when the component plays itself. */
  delays?: number[];
  /**
   * Controlled mode. While true, every step in `steps` shows as soon as it
   * arrives; once false the trace folds into the summary.
   */
  thinking?: boolean;
  /** Seconds shown in "Thought for Ns". Measured or derived when omitted. */
  duration?: number;
  /** Replaces the whole "Thought for Ns" summary. */
  label?: string;
  /** Replaces "Thinking…" while the trace streams. */
  thinkingLabel?: string;
};

export function ThinkingReasoning({
  steps,
  delays,
  thinking,
  duration,
  label,
  thinkingLabel = "Thinking…",
}: ThinkingReasoningProps = {}) {
  const lines = steps ?? SENTENCES;
  const controlled = thinking !== undefined;
  const timings = delays ?? (steps ? lines.map(() => DEFAULT_DELAY) : DELAYS);
  const playKey = lines.join("\n") + "|" + timings.join(",");
  // "thinking" | "done"
  const [phase, setPhase] = useState(controlled && !thinking ? "done" : "thinking");
  const [revealed, setRevealed] = useState(0);
  const [measured, setMeasured] = useState<number | null>(null);
  const startedAt = useRef(0);
  // While thinking the reasoning is always open; once done it folds into
  // the summary and the user can toggle it back open.
  const [open, setOpen] = useState(false);
  // Which soft fades to show while scrolling the unfolded reasoning.
  const [fade, setFade] = useState({ top: false, bottom: true });
  const viewportRef = useRef<HTMLDivElement>(null);

  // Self-playing demo: reveal each step on its own beat, then fold.
  useEffect(() => {
    if (controlled) return;
    setPhase("thinking");
    setRevealed(0);
    setOpen(false);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(lines.length);
      setPhase("done");
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    let t = 0;
    lines.forEach((_, i) => {
      t += timings[i] ?? DEFAULT_DELAY;
      at(t, () => setRevealed(i + 1));
    });
    at(t + COLLAPSE_BEAT, () => setPhase("done"));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controlled, playKey]);

  // Controlled: stream while `thinking`, measure the run, fold when it ends.
  useEffect(() => {
    if (!controlled) return;
    if (thinking) {
      startedAt.current = performance.now();
      setMeasured(null);
      setOpen(false);
      setPhase("thinking");
      return;
    }
    if (!startedAt.current) return;
    setMeasured((performance.now() - startedAt.current) / 1000);
    const id = setTimeout(() => setPhase("done"), COLLAPSE_BEAT);
    return () => clearTimeout(id);
  }, [controlled, thinking]);

  const done = phase === "done";
  const expanded = done ? open : true;
  const count = done || controlled ? lines.length : revealed;
  const totalMs = timings.slice(0, lines.length).reduce((a, b) => a + b, 0);
  const elapsed = Math.max(1, Math.round(duration ?? measured ?? totalMs / 1000));
  const contentH = count > 0 ? count * SENT_H + (count - 1) * GAP : 0;
  const capped = contentH > MAX_H;
  const viewH = capped ? MAX_H : contentH;
  const scrollable = done && open;
  const translate = scrollable ? 0 : capped ? MAX_H - FADE - contentH : 0;

  const showTop = scrollable ? fade.top : capped;
  const showBottom = scrollable ? fade.bottom : capped;
  const mask = capped
    ? `linear-gradient(to bottom, transparent 0, #000 ${showTop ? FADE : 0}px, #000 calc(100% - ${showBottom ? FADE : 0}px), transparent 100%)`
    : "none";

  const onScroll = () => {
    const el = viewportRef.current;
    if (!el) return;
    setFade({
      top: el.scrollTop > 1,
      bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 1,
    });
  };

  const toggle = () => {
    const next = !open;
    if (next) {
      setFade({ top: false, bottom: true });
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
    }
    setOpen(next);
  };

  return (
    <div className={styles.tr}>
      <button
        type="button"
        className={styles.trHeader + (done ? " " + styles.isClickable : "")}
        aria-expanded={expanded}
        aria-label="Toggle thought"
        onClick={done ? toggle : undefined}
      >
        {done ? (
          <span className={styles.trLabel}>
            {label ?? (
              <>
                <span className={styles.trVerb}>Thought</span> for {elapsed}s
              </>
            )}
          </span>
        ) : (
          <span className={styles.trLabel + " " + styles.trShimmer}>{thinkingLabel}</span>
        )}
        {done && (
          <svg className={styles.trChevron} viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path d="m4.5 15.75 7.5-7.5 7.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className={styles.trCollapsible + (expanded ? "" : " " + styles.isCollapsed)}>
        <div className={styles.trInner}>
          <div
            ref={viewportRef}
            className={styles.trViewport + (scrollable ? " " + styles.isScroll : "")}
            style={{ height: `${viewH}px`, WebkitMaskImage: mask, maskImage: mask }}
            onScroll={scrollable ? onScroll : undefined}
          >
            <div className={styles.trStream} style={{ transform: `translateY(${translate}px)` }}>
              {lines.slice(0, count).map((line, i) => (
                <p key={i} className={styles.trSentence}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

```

### React - `ThinkingReasoning.module.css`

```css
.tr {
  display: flex;
  flex-direction: column;
  width: 360px;
  max-width: 100%;
  /* anchor the header: header (20) + viewport margin (6) + max viewport (180) */
  min-height: 206px;
  font-family: "Inter", system-ui, sans-serif;
  /* soft fade-in on (re)mount */
  animation: tr-block-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-block-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.trHeader {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  min-height: 20px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: default;
}
.trHeader.isClickable { cursor: pointer; }
.trHeader:focus-visible {
  outline: 1.5px solid var(--tre-focus, #006aff);
  outline-offset: 1.5px;
  border-radius: 4px;
}
.trLabel {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  /* softer than "Thought" so "for Ns" matches the dark-mode hierarchy */
  color: var(--tre-label, color-mix(in srgb, #a1a1a1 68%, transparent));
  letter-spacing: -0.005em;
}
.trVerb { color: var(--tre-verb, #a1a1a1); }
.trChevron {
  color: var(--tre-chevron, #a1a1a1);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  /* base path is an up caret; collapsed summary points down */
  transform: rotate(180deg);
}
.trHeader[aria-expanded="true"] .trChevron { transform: rotate(0deg); }
.trHeader.isClickable:hover .trChevron { color: var(--tre-hover, #a1a1a1); }
.trCollapsible {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 320ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.trCollapsible.isCollapsed {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}
.trInner { min-height: 0; overflow: hidden; }
/* viewport: grows with the content, then caps at MAX_H. While thinking
   the stream auto-scrolls behind a soft fade; once unfolded by the user
   it becomes natively scrollable and the fades follow the scroll position. */
.trViewport {
  margin-top: 6px;
  overflow: hidden;
  transition: height 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.trViewport.isScroll {
  overflow-y: auto;
  scrollbar-width: none;
}
.trViewport.isScroll::-webkit-scrollbar { display: none; }
.trStream {
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.trSentence {
  margin: 0;
  height: 40px;
  line-height: 20px;
  font-size: 13px;
  font-weight: 425;
  color: var(--tre-sentence, #a1a1a1);
  letter-spacing: -0.005em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  animation: tr-sentence-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-sentence-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
/* label-shine: a soft brightness valley sweeps through the text */
.trShimmer {
  color: transparent;
  -webkit-text-fill-color: transparent;
  background: linear-gradient(
    90deg,
    #a1a1a1 0%, #a1a1a1 30%,
    rgba(161, 161, 161, 0.45) 45%, rgba(161, 161, 161, 0.45) 55%,
    #a1a1a1 70%, #a1a1a1 100%
  );
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: tr-shine 2.25s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
}
@keyframes tr-shine {
  0%, 18% { background-position: 100% 0; }
  82%, 100% { background-position: 0% 0; }
}
:global(:root),
:global([data-theme="light"]) {
  --tre-label: color-mix(in srgb, #a1a1a1 68%, transparent);
  --tre-verb: #a1a1a1;
  --tre-chevron: #a1a1a1;
  --tre-sentence: #a1a1a1;
  --tre-hover: #a1a1a1;
  --tre-focus: #006aff;
}
:global([data-theme="dark"]),
:global(.dark) {
  --tre-label: #737373;
  --tre-verb: #a3a3a3;
  --tre-chevron: #737373;
  --tre-sentence: #737373;
  --tre-hover: #a3a3a3;
  --tre-focus: #3d8bff;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
    --tre-label: #737373;
    --tre-verb: #a3a3a3;
    --tre-chevron: #737373;
    --tre-sentence: #737373;
    --tre-hover: #a3a3a3;
    --tre-focus: #3d8bff;
  }
}

```

### Vue - `ThinkingReasoning.vue`

```vue
<template>
  <div class="tr">
    <button
      type="button"
      class="tr-header"
      :class="{ 'is-clickable': done }"
      :aria-expanded="expanded"
      aria-label="Toggle thought"
      @click="done && toggle()"
    >
      <span v-if="done" class="tr-label">
        <span class="tr-verb">Thought</span> for {{ ELAPSED_S }}s
      </span>
      <span v-else class="tr-label tr-shimmer">Thinking…</span>
      <svg v-if="done" class="tr-chevron" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
        <path d="m4.5 15.75 7.5-7.5 7.5 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div class="tr-collapsible" :class="{ 'is-collapsed': !expanded }">
      <div class="tr-inner">
        <div
          ref="viewportRef"
          class="tr-viewport"
          :class="{ 'is-scroll': scrollable }"
          :style="{ height: `${viewH}px`, maskImage: mask, WebkitMaskImage: mask }"
          @scroll="onScroll"
        >
          <div class="tr-stream" :style="{ transform: `translateY(${translate}px)` }">
            <p v-for="(line, i) in SENTENCES.slice(0, count)" :key="i" class="tr-sentence">{{ line }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from "vue";

const SENTENCES = [
  "Reading the request and the current selection, then locating the jwt.verify call inside the auth middleware.",
  "The verify call sets no algorithms allowlist, so a token signed with 'none' or a weak cipher could be accepted.",
  "Tracing where the signing secret is loaded from and confirming it is never logged or sent back to the client.",
  "Planning to pin the algorithm to HS256 and to validate the issuer and audience claims on every incoming request.",
  "Scanning the existing tests around the middleware so the fix stays covered and nothing downstream regresses.",
  "Drafting the patch with a focused regression test that rejects tampered, expired, and unsigned tokens.",
];

// Per-sentence reveal cadence (ms). Sums to ~5s of "thinking".
const DELAYS = [700, 900, 800, 850, 800, 900];
const THINK_MS = DELAYS.reduce((a, b) => a + b, 0);
const ELAPSED_S = Math.max(1, Math.round(THINK_MS / 1000));
const COLLAPSE_BEAT = 360;

// Geometry - keep in sync with the CSS below.
const SENT_H = 40; // 2 lines × 20px
const GAP = 4;
const MAX_H = 180; // viewport grows with content up to this, then scrolls
const FADE = 16; // top/bottom fade once the viewport is capped

const phase = ref("thinking");
const revealed = ref(0);
const open = ref(false);
const fade = reactive({ top: false, bottom: true });
const viewportRef = ref(null);

const done = computed(() => phase.value === "done");
const expanded = computed(() => (done.value ? open.value : true));
const count = computed(() => (done.value ? SENTENCES.length : revealed.value));
const contentH = computed(() => (count.value > 0 ? count.value * SENT_H + (count.value - 1) * GAP : 0));
const capped = computed(() => contentH.value > MAX_H);
const viewH = computed(() => (capped.value ? MAX_H : contentH.value));
const scrollable = computed(() => done.value && open.value);
const translate = computed(() => (scrollable.value ? 0 : capped.value ? MAX_H - FADE - contentH.value : 0));
const showTop = computed(() => (scrollable.value ? fade.top : capped.value));
const showBottom = computed(() => (scrollable.value ? fade.bottom : capped.value));
const mask = computed(() =>
  capped.value
    ? `linear-gradient(to bottom, transparent 0, #000 ${showTop.value ? FADE : 0}px, #000 calc(100% - ${showBottom.value ? FADE : 0}px), transparent 100%)`
    : "none"
);

function onScroll() {
  const el = viewportRef.value;
  if (!el) return;
  fade.top = el.scrollTop > 1;
  fade.bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
}

function toggle() {
  const next = !open.value;
  if (next) {
    fade.top = false;
    fade.bottom = true;
    if (viewportRef.value) viewportRef.value.scrollTop = 0;
  }
  open.value = next;
}

let timers = [];

onMounted(() => {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    revealed.value = SENTENCES.length;
    phase.value = "done";
    return;
  }
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  let t = 0;
  DELAYS.forEach((d, i) => {
    t += d;
    at(t, () => (revealed.value = i + 1));
  });
  at(THINK_MS + COLLAPSE_BEAT, () => (phase.value = "done"));
});

onUnmounted(() => timers.forEach(clearTimeout));
</script>

<style scoped>
.tr {
  display: flex;
  flex-direction: column;
  width: 360px;
  max-width: 100%;
  /* anchor the header: header (20) + viewport margin (6) + max viewport (180) */
  min-height: 206px;
  font-family: "Inter", system-ui, sans-serif;
  /* soft fade-in on (re)mount */
  animation: tr-block-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-block-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.tr-header {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  min-height: 20px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: default;
}
.tr-header.is-clickable { cursor: pointer; }
.tr-label {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  /* softer than "Thought" so "for Ns" matches the dark-mode hierarchy */
  color: var(--tre-label, color-mix(in srgb, #a1a1a1 68%, transparent));
  letter-spacing: -0.005em;
}
.tr-verb { color: var(--tre-verb, #a1a1a1); }
.tr-chevron {
  color: var(--tre-chevron, #a1a1a1);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  /* base path is an up caret; collapsed summary points down */
  transform: rotate(180deg);
}
.tr-header[aria-expanded="true"] .tr-chevron { transform: rotate(0deg); }
.tr-header.is-clickable:hover .tr-chevron { color: var(--tre-hover, #a1a1a1); }
.tr-collapsible {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 320ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms ease;
}
.tr-collapsible.is-collapsed {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}
.tr-inner { min-height: 0; overflow: hidden; }
/* viewport: grows with the content, then caps at MAX_H. While thinking
   the stream auto-scrolls behind a soft fade; once unfolded by the user
   it becomes natively scrollable and the fades follow the scroll position. */
.tr-viewport {
  margin-top: 6px;
  overflow: hidden;
  transition: height 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tr-viewport.is-scroll {
  overflow-y: auto;
  scrollbar-width: none;
}
.tr-viewport.is-scroll::-webkit-scrollbar { display: none; }
.tr-stream {
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.tr-sentence {
  margin: 0;
  height: 40px;
  line-height: 20px;
  font-size: 13px;
  font-weight: 425;
  color: var(--tre-sentence, #a1a1a1);
  letter-spacing: -0.005em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  animation: tr-sentence-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-sentence-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
/* label-shine: a soft brightness valley sweeps through the text */
.tr-shimmer {
  color: transparent;
  -webkit-text-fill-color: transparent;
  background: linear-gradient(
    90deg,
    #a1a1a1 0%, #a1a1a1 30%,
    rgba(161, 161, 161, 0.45) 45%, rgba(161, 161, 161, 0.45) 55%,
    #a1a1a1 70%, #a1a1a1 100%
  );
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: tr-shine 2.25s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
}
@keyframes tr-shine {
  0%, 18% { background-position: 100% 0; }
  82%, 100% { background-position: 0% 0; }
}
:global(:root),
:global([data-theme="light"]) {
  --tre-label: color-mix(in srgb, #a1a1a1 68%, transparent);
  --tre-verb: #a1a1a1;
  --tre-chevron: #a1a1a1;
  --tre-sentence: #a1a1a1;
  --tre-hover: #a1a1a1;
}
:global([data-theme="dark"]),
:global(.dark) {
  --tre-label: #737373;
  --tre-verb: #a3a3a3;
  --tre-chevron: #737373;
  --tre-sentence: #737373;
  --tre-hover: #a3a3a3;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
    --tre-label: #737373;
    --tre-verb: #a3a3a3;
    --tre-chevron: #737373;
    --tre-sentence: #737373;
    --tre-hover: #a3a3a3;
  }
}
</style>
```

### Svelte - `ThinkingReasoning.svelte`

```svelte
<script>
  import { onMount, onDestroy } from "svelte";

const SENTENCES = [
  "Reading the request and the current selection, then locating the jwt.verify call inside the auth middleware.",
  "The verify call sets no algorithms allowlist, so a token signed with 'none' or a weak cipher could be accepted.",
  "Tracing where the signing secret is loaded from and confirming it is never logged or sent back to the client.",
  "Planning to pin the algorithm to HS256 and to validate the issuer and audience claims on every incoming request.",
  "Scanning the existing tests around the middleware so the fix stays covered and nothing downstream regresses.",
  "Drafting the patch with a focused regression test that rejects tampered, expired, and unsigned tokens.",
];

// Per-sentence reveal cadence (ms). Sums to ~5s of "thinking".
const DELAYS = [700, 900, 800, 850, 800, 900];
const THINK_MS = DELAYS.reduce((a, b) => a + b, 0);
const ELAPSED_S = Math.max(1, Math.round(THINK_MS / 1000));
const COLLAPSE_BEAT = 360;

// Geometry - keep in sync with the CSS below.
const SENT_H = 40; // 2 lines × 20px
const GAP = 4;
const MAX_H = 180; // viewport grows with content up to this, then scrolls
const FADE = 16; // top/bottom fade once the viewport is capped

  let phase = "thinking";
  let revealed = 0;
  let open = false;
  let fade = { top: false, bottom: true };
  let viewportEl;

  $: done = phase === "done";
  $: expanded = done ? open : true;
  $: count = done ? SENTENCES.length : revealed;
  $: contentH = count > 0 ? count * SENT_H + (count - 1) * GAP : 0;
  $: capped = contentH > MAX_H;
  $: viewH = capped ? MAX_H : contentH;
  $: scrollable = done && open;
  $: translate = scrollable ? 0 : capped ? MAX_H - FADE - contentH : 0;
  $: showTop = scrollable ? fade.top : capped;
  $: showBottom = scrollable ? fade.bottom : capped;
  $: mask = capped
    ? `linear-gradient(to bottom, transparent 0, #000 ${showTop ? FADE : 0}px, #000 calc(100% - ${showBottom ? FADE : 0}px), transparent 100%)`
    : "none";

  function onScroll() {
    if (!viewportEl) return;
    fade = {
      top: viewportEl.scrollTop > 1,
      bottom: viewportEl.scrollTop + viewportEl.clientHeight < viewportEl.scrollHeight - 1,
    };
  }

  function toggle() {
    const next = !open;
    if (next) {
      fade = { top: false, bottom: true };
      if (viewportEl) viewportEl.scrollTop = 0;
    }
    open = next;
  }

  let timers = [];

  onMount(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      revealed = SENTENCES.length;
      phase = "done";
      return;
    }
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let t = 0;
    DELAYS.forEach((d, i) => {
      t += d;
      at(t, () => (revealed = i + 1));
    });
    at(THINK_MS + COLLAPSE_BEAT, () => (phase = "done"));
  });

  onDestroy(() => timers.forEach(clearTimeout));
</script>

<div class="tr">
  <button
    type="button"
    class="tr-header"
    class:is-clickable={done}
    aria-expanded={expanded}
    aria-label="Toggle thought"
    on:click={() => done && toggle()}
  >
    {#if done}
      <span class="tr-label"><span class="tr-verb">Thought</span> for {ELAPSED_S}s</span>
    {:else}
      <span class="tr-label tr-shimmer">Thinking…</span>
    {/if}
    {#if done}
      <svg class="tr-chevron" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
        <path d="m4.5 15.75 7.5-7.5 7.5 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    {/if}
  </button>

  <div class="tr-collapsible" class:is-collapsed={!expanded}>
    <div class="tr-inner">
      <div
        class="tr-viewport"
        class:is-scroll={scrollable}
        bind:this={viewportEl}
        style="height: {viewH}px; mask-image: {mask}; -webkit-mask-image: {mask};"
        on:scroll={onScroll}
      >
        <div class="tr-stream" style="transform: translateY({translate}px)">
          {#each SENTENCES.slice(0, count) as line, i (i)}
            <p class="tr-sentence">{line}</p>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
.tr {
  display: flex;
  flex-direction: column;
  width: 360px;
  max-width: 100%;
  /* anchor the header: header (20) + viewport margin (6) + max viewport (180) */
  min-height: 206px;
  font-family: "Inter", system-ui, sans-serif;
  /* soft fade-in on (re)mount */
  animation: tr-block-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-block-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.tr-header {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  min-height: 20px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: default;
}
.tr-header.is-clickable { cursor: pointer; }
.tr-label {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  /* softer than "Thought" so "for Ns" matches the dark-mode hierarchy */
  color: var(--tre-label, color-mix(in srgb, #a1a1a1 68%, transparent));
  letter-spacing: -0.005em;
}
.tr-verb { color: var(--tre-verb, #a1a1a1); }
.tr-chevron {
  color: var(--tre-chevron, #a1a1a1);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  /* base path is an up caret; collapsed summary points down */
  transform: rotate(180deg);
}
.tr-header[aria-expanded="true"] .tr-chevron { transform: rotate(0deg); }
.tr-header.is-clickable:hover .tr-chevron { color: var(--tre-hover, #a1a1a1); }
.tr-collapsible {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 320ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms ease;
}
.tr-collapsible.is-collapsed {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}
.tr-inner { min-height: 0; overflow: hidden; }
/* viewport: grows with the content, then caps at MAX_H. While thinking
   the stream auto-scrolls behind a soft fade; once unfolded by the user
   it becomes natively scrollable and the fades follow the scroll position. */
.tr-viewport {
  margin-top: 6px;
  overflow: hidden;
  transition: height 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tr-viewport.is-scroll {
  overflow-y: auto;
  scrollbar-width: none;
}
.tr-viewport.is-scroll::-webkit-scrollbar { display: none; }
.tr-stream {
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.tr-sentence {
  margin: 0;
  height: 40px;
  line-height: 20px;
  font-size: 13px;
  font-weight: 425;
  color: var(--tre-sentence, #a1a1a1);
  letter-spacing: -0.005em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  animation: tr-sentence-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes tr-sentence-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
/* label-shine: a soft brightness valley sweeps through the text */
.tr-shimmer {
  color: transparent;
  -webkit-text-fill-color: transparent;
  background: linear-gradient(
    90deg,
    #a1a1a1 0%, #a1a1a1 30%,
    rgba(161, 161, 161, 0.45) 45%, rgba(161, 161, 161, 0.45) 55%,
    #a1a1a1 70%, #a1a1a1 100%
  );
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: tr-shine 2.25s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
}
@keyframes tr-shine {
  0%, 18% { background-position: 100% 0; }
  82%, 100% { background-position: 0% 0; }
}
:global(:root),
:global([data-theme="light"]) {
  --tre-label: color-mix(in srgb, #a1a1a1 68%, transparent);
  --tre-verb: #a1a1a1;
  --tre-chevron: #a1a1a1;
  --tre-sentence: #a1a1a1;
  --tre-hover: #a1a1a1;
}
:global([data-theme="dark"]),
:global(.dark) {
  --tre-label: #737373;
  --tre-verb: #a3a3a3;
  --tre-chevron: #737373;
  --tre-sentence: #737373;
  --tre-hover: #a3a3a3;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
    --tre-label: #737373;
    --tre-verb: #a3a3a3;
    --tre-chevron: #737373;
    --tre-sentence: #737373;
    --tre-hover: #a3a3a3;
  }
}
</style>
```
