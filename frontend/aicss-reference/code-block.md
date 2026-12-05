# Code Block

A code block with a language label and one-click copy button.

- Category: Text Outputs
- Source: AICSS (https://www.aicss.dev/components/code-block)
- Author: @kvnkld (https://x.com/kvnkld)
- Styling: Self-contained CSS with CSS custom properties (design tokens). Theme-aware via [data-theme] (light/dark).

## Instructions

Add this component to the project. Keep the styling self-contained. Map the design tokens (CSS custom properties) to the project's theme if they are not already defined.

## Code

### React - `CodeBlock.tsx`

```tsx
"use client";

import styles from "./CodeBlock.module.css";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CopyState = "idle" | "copied" | "failed";

/** Writes text to the clipboard, falling back to execCommand where the
    async Clipboard API is missing or blocked (insecure origins, iframes). */
export async function copyCodeText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Scroll cue for a horizontally scrolling code body. Only marks the element
    once its code is wider than the card, then sets how far each edge fades
    (up to 16px, shrinking as that edge is reached). Writes straight to the
    element, so scrolling never re-renders the block. */
export function useCodeScrollFade(ref: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 1) {
        el.removeAttribute("data-overflow");
        return;
      }
      const x = Math.max(0, Math.min(max, el.scrollLeft));
      el.style.setProperty("--cb-fl", `${Math.min(16, x)}px`);
      el.style.setProperty("--cb-fr", `${Math.min(16, max - x)}px`);
      el.setAttribute("data-overflow", "");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    ro?.observe(el);
    if (el.firstElementChild) ro?.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", schedule);
      ro?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

const LABELS: Record<CopyState, string> = { idle: "Copy", copied: "Copied", failed: "Failed" };

/** The header copy action. The label column animates its width between
    "Copy", "Copied" and "Failed", so the button grows to the left only. */
export function CodeBlockCopy({
  text,
  disabled = false,
  label = "Copy code",
}: {
  text: string | (() => string);
  disabled?: boolean;
  label?: string;
}) {
  const [state, setState] = useState<CopyState>("idle");
  const [width, setWidth] = useState<number | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const labels = useRef<HTMLSpanElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = labels.current?.querySelector<HTMLElement>(`[data-key="${state}"]`);
      if (el) setWidth(el.offsetWidth);
    };
    measure();
    // Web fonts can land after the first measure and change the width.
    document.fonts?.ready.then(measure).catch(() => {});
  }, [state]);

  const copy = async () => {
    if (disabled) return;
    const ok = await copyCodeText(typeof text === "function" ? text() : text);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), ok ? 1200 : 2000);
  };

  return (
    <button
      type="button"
      className={styles.cbCopy}
      data-state={state}
      disabled={disabled}
      onClick={copy}
      aria-label={state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}
    >
      <span className={styles.cbCopyIcons} aria-hidden="true">
        <svg data-on={state === "idle"} viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" /></svg>
        <svg data-on={state === "copied"} viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4.5 12.75 6 6 9-13.5" /></svg>
        <svg data-on={state === "failed"} viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.25M12 16.25v.25" /></svg>
      </span>
      <span ref={labels} className={styles.cbCopyLabel} style={{ width }} aria-hidden="true">
        {(Object.keys(LABELS) as CopyState[]).map((k) => (
          <span key={k} data-key={k} data-on={state === k}>{LABELS[k]}</span>
        ))}
      </span>
      <span className={styles.cbSrOnly} role="status">
        {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Copy failed" : ""}
      </span>
    </button>
  );
}

export function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const lines = code.split("\n");
  const bodyRef = useRef<HTMLDivElement>(null);
  useCodeScrollFade(bodyRef, [code]);
  return (
    <div className={styles.cb}>
      <div className={styles.cbHead}>
        <span className={styles.cbFile}>
          <svg className={styles.cbIcon} viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className={styles.cbLang}>{lang}</span>
        </span>
        <CodeBlockCopy text={code} />
      </div>
      <div ref={bodyRef} className={styles.cbBody}>
        <div className={styles.cbLines}>
          {lines.map((line, i) => (
            <div className={styles.cbRow} key={i}>
              <span className={styles.cbLn}>{i + 1}</span>
              <code className={styles.cbCode}>{line || " "}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

```

### React - `CodeBlock.module.css`

```css
/* Theme follows the nearest [data-theme] ancestor (preview switch),
   then .dark, then the OS when no data-theme is set. */
:global(:root),
:global([data-theme="light"]) {
  --cb-bg: #fff;
  --cb-ring: #ebebeb;
  --cb-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05),
    0 2px 4px rgba(0, 0, 0, 0.02);
  --cb-fg: #1a1a1a;
  --cb-focus: #006aff;
  --cb-bad: #e11d48;
}
:global([data-theme="dark"]),
:global(.dark) {
  --cb-bg: #1a1a1a;
  --cb-ring: #303030;
  --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12),
    0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
  --cb-fg: #f5f5f5;
  --cb-focus: #3d8bff;
  --cb-bad: #f87171;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
    --cb-bg: #1a1a1a;
    --cb-ring: #303030;
    --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12),
      0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
    --cb-fg: #f5f5f5;
    --cb-focus: #3d8bff;
    --cb-bad: #f87171;
  }
}

.cb { width: 100%; max-width: 100%; border-radius: 12px; background: var(--cb-bg, #fff); box-shadow: var(--cb-shadow); padding: 12px 16px 16px; overflow: hidden; }
.cbHead { display: flex; align-items: center; gap: 8px; margin: -12px -16px 0; padding: 10px 7px 10px 10px; background: transparent; border-bottom: 0.5px solid var(--cb-ring, #ebebeb); }
.cbFile { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
.cbIcon { display: block; width: 15px; height: 15px; color: #a1a1a1; flex: none; }
.cbLang { font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 16px; margin: -0.5px 0; color: var(--cb-fg, #1a1a1a); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Copy: a ghost button in the small pill size (22px). No fill at rest, a
   soft fill on hover; the fill sits on ::before, so the press scales only
   the background, never the label. Inset 7px from the top and the right. */
.cbCopy { position: relative; z-index: 0; margin: -3.25px 0 -3.25px auto; display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px 3px 8px; border: 0; border-radius: 999px; background: transparent; color: var(--cb-fg, #1a1a1a); font: inherit; font-size: 12px; font-weight: 500; line-height: 16px; white-space: nowrap; cursor: pointer; flex: none; }
.cbCopy::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 999px; background: transparent; transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 150ms cubic-bezier(0.22, 1, 0.36, 1); }
.cbCopy:hover::before { background: color-mix(in srgb, var(--cb-fg, #1a1a1a) 6%, transparent); }
.cbBody { position: relative; margin: 0 -16px -16px; padding: 10px 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; -ms-overflow-style: none; font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 20px; }
.cbBody::-webkit-scrollbar { display: none; }
.cbLines { position: relative; width: max-content; min-width: 100%; }
.cbLines::before { content: ""; position: absolute; top: 0; bottom: 0; left: 32px; width: 0.5px; background: var(--cb-ring, #ebebeb); pointer-events: none; }
.cbRow { display: grid; grid-template-columns: 32px 1fr; }
.cbLn { user-select: none; text-align: right; padding: 0 7px; color: #a1a1a1; font-size: 11px; }
.cbCode { white-space: pre; padding: 0 12px 0 8px; color: var(--cb-fg, #1a1a1a); }

/* Copy action: icon and label crossfade in place; the label column animates
   its width so the button only ever grows to the left. */
.cbCopy { transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms cubic-bezier(0.22, 1, 0.36, 1); }
.cbCopy:active:not(:disabled)::before { transform: scale(0.99); }
.cbCopy:focus-visible { outline: 1.5px solid var(--cb-focus, #006aff); outline-offset: 1.5px; }
.cbCopy:disabled { cursor: default; opacity: 0.5; }
.cbCopy:disabled:hover::before { background: transparent; }
.cbCopy[data-state="failed"] { color: var(--cb-bad, #e11d48); }
.cbCopyIcons { display: inline-grid; flex: none; }
.cbCopyIcons > svg { grid-area: 1 / 1; display: block; opacity: 0; transform: scale(0.8); filter: blur(1px); transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), filter 150ms cubic-bezier(0.22, 1, 0.36, 1); }
.cbCopyIcons > svg[data-on="true"] { opacity: 1; transform: none; filter: none; }
.cbCopyLabel { display: inline-grid; overflow: hidden; transition: width 200ms cubic-bezier(0.22, 1, 0.36, 1); }
.cbCopyLabel > span { grid-area: 1 / 1; justify-self: start; white-space: nowrap; opacity: 0; transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1); }
.cbCopyLabel > span[data-on="true"] { opacity: 1; }
.cbSrOnly { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
/* Scroll cue: once the code is wider than the card, the edge that hides
   more code fades out over up to 16px. The fade grows with the distance
   left to scroll, so it eases in and out instead of switching. */
.cbBody[data-overflow] {
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--cb-fl, 0px), #000 calc(100% - var(--cb-fr, 0px)), transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, #000 var(--cb-fl, 0px), #000 calc(100% - var(--cb-fr, 0px)), transparent 100%);
}
@media (prefers-reduced-motion: reduce) {
  .cbCopy, .cbCopy::before, .cbCopyIcons > svg, .cbCopyLabel, .cbCopyLabel > span { transition-duration: 1ms; }
}

```

### Vue - `CodeBlock.vue`

```vue
<template>
  <div class="cb">
    <div class="cb-head">
      <span class="cb-file">
        <svg class="cb-icon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
        <span class="cb-lang">{{ lang }}</span>
      </span>
      <button class="cb-copy" @click="copy" :aria-label="copied ? 'Copied' : 'Copy code'">
        <svg v-if="copied" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.75 6 6 9-13.5" /></svg>
        <svg v-else viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" /></svg>
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
    </div>
    <div class="cb-body">
    <div class="cb-lines">
      <div class="cb-row" v-for="(line, i) in lines" :key="i">
        <span class="cb-ln">{{ i + 1 }}</span>
        <code class="cb-code">{{ line || '\u00A0' }}</code>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
const props = defineProps({ lang: String, code: String });
const copied = ref(false);
const lines = computed(() => (props.code ?? "").split("\n"));
function copy() {
  navigator.clipboard.writeText(props.code);
  copied.value = true;
  setTimeout(() => (copied.value = false), 1200);
}
</script>

<style scoped>
/* Theme follows the nearest [data-theme] ancestor, then .dark, then the OS. */
:global(:root),
:global([data-theme="light"]) {
  --cb-bg: #fff;
  --cb-ring: #e6e8ec;
  --cb-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02);
  --cb-fg: #1a1a1a;
  --cb-copy-hover-fg: #1a1a1a;
  --cb-copy-hover-bg: #f4f5f7;
}
:global([data-theme="dark"]),
:global(.dark) {
  --cb-bg: #1a1a1a;
  --cb-ring: #303030;
  --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
  --cb-fg: #f5f5f5;
  --cb-copy-hover-fg: #f5f5f5;
  --cb-copy-hover-bg: #242424;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
  --cb-bg: #1a1a1a;
  --cb-ring: #303030;
  --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
  --cb-fg: #f5f5f5;
  --cb-copy-hover-fg: #f5f5f5;
  --cb-copy-hover-bg: #242424;
  }
}
.cb { width: 100%; max-width: 100%; border-radius: 12px; background: var(--cb-bg, #fff); box-shadow: var(--cb-shadow, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02)); padding: 12px 16px 16px; overflow: hidden; }
.cb-head { display: flex; align-items: center; gap: 8px; margin: -12px -16px 0; padding: 10px 12px 10px 16px; background: transparent; border-bottom: 0.5px solid var(--cb-ring, #e6e8ec); }
.cb-file { display: inline-flex; align-items: center; gap: 7px; }
.cb-icon { display: block; width: 15px; height: 15px; color: #a1a1a1; flex: none; }
.cb-lang { font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 1; color: var(--cb-fg, #1a1a1a); }
.cb-copy { margin-left: auto; margin-top: -7px; margin-bottom: -7px; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: #a1a1a1; border: 0; background: none; padding: 3px 3px 3px 7px; border-radius: 7px; cursor: pointer; }
.cb-copy:hover { color: var(--cb-copy-hover-fg, #1a1a1a); background: var(--cb-copy-hover-bg, #f4f5f7); }
.cb-body { position: relative; margin: 0 -16px -16px; padding: 10px 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; -ms-overflow-style: none; font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 20px; }
.cb-body::-webkit-scrollbar { display: none; }
.cb-lines { position: relative; width: max-content; min-width: 100%; }
.cb-lines::before { content: ""; position: absolute; top: 0; bottom: 0; left: 32px; width: 0.5px; background: var(--cb-ring, #e6e8ec); pointer-events: none; }
.cb-row { display: grid; grid-template-columns: 32px 1fr; }
.cb-ln { user-select: none; text-align: right; padding: 0 7px; color: #a1a1a1; font-size: 11px; }
.cb-code { white-space: pre; padding: 0 12px 0 8px; color: var(--cb-fg, #1a1a1a); }

</style>
```

### Svelte - `CodeBlock.svelte`

```svelte
<script>
  export let lang = "";
  export let code = "";
  let copied = false;
  $: lines = code.split("\n");
  function copy() {
    navigator.clipboard.writeText(code);
    copied = true;
    setTimeout(() => (copied = false), 1200);
  }
</script>

<div class="cb">
  <div class="cb-head">
    <span class="cb-file">
      <svg class="cb-icon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
      <span class="cb-lang">{lang}</span>
    </span>
    <button class="cb-copy" on:click={copy} aria-label={copied ? 'Copied' : 'Copy code'}>
      {#if copied}
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.75 6 6 9-13.5" /></svg>
      {:else}
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" /></svg>
      {/if}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  </div>
  <div class="cb-body">
  <div class="cb-lines">
    {#each lines as line, i (i)}
      <div class="cb-row">
        <span class="cb-ln">{i + 1}</span>
        <code class="cb-code">{line || '\u00A0'}</code>
      </div>
    {/each}
  </div>
</div>

<style>
/* Theme follows the nearest [data-theme] ancestor, then .dark, then the OS. */
:global(:root),
:global([data-theme="light"]) {
  --cb-bg: #fff;
  --cb-ring: #e6e8ec;
  --cb-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02);
  --cb-fg: #1a1a1a;
  --cb-copy-hover-fg: #1a1a1a;
  --cb-copy-hover-bg: #f4f5f7;
}
:global([data-theme="dark"]),
:global(.dark) {
  --cb-bg: #1a1a1a;
  --cb-ring: #303030;
  --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
  --cb-fg: #f5f5f5;
  --cb-copy-hover-fg: #f5f5f5;
  --cb-copy-hover-bg: #242424;
}
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) {
  --cb-bg: #1a1a1a;
  --cb-ring: #303030;
  --cb-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3);
  --cb-fg: #f5f5f5;
  --cb-copy-hover-fg: #f5f5f5;
  --cb-copy-hover-bg: #242424;
  }
}
.cb { width: 100%; max-width: 100%; border-radius: 12px; background: var(--cb-bg, #fff); box-shadow: var(--cb-shadow, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02)); padding: 12px 16px 16px; overflow: hidden; }
.cb-head { display: flex; align-items: center; gap: 8px; margin: -12px -16px 0; padding: 10px 12px 10px 16px; background: transparent; border-bottom: 0.5px solid var(--cb-ring, #e6e8ec); }
.cb-file { display: inline-flex; align-items: center; gap: 7px; }
.cb-icon { display: block; width: 15px; height: 15px; color: #a1a1a1; flex: none; }
.cb-lang { font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 1; color: var(--cb-fg, #1a1a1a); }
.cb-copy { margin-left: auto; margin-top: -7px; margin-bottom: -7px; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: #a1a1a1; border: 0; background: none; padding: 3px 3px 3px 7px; border-radius: 7px; cursor: pointer; }
.cb-copy:hover { color: var(--cb-copy-hover-fg, #1a1a1a); background: var(--cb-copy-hover-bg, #f4f5f7); }
.cb-body { position: relative; margin: 0 -16px -16px; padding: 10px 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; -ms-overflow-style: none; font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 20px; }
.cb-body::-webkit-scrollbar { display: none; }
.cb-lines { position: relative; width: max-content; min-width: 100%; }
.cb-lines::before { content: ""; position: absolute; top: 0; bottom: 0; left: 32px; width: 0.5px; background: var(--cb-ring, #e6e8ec); pointer-events: none; }
.cb-row { display: grid; grid-template-columns: 32px 1fr; }
.cb-ln { user-select: none; text-align: right; padding: 0 7px; color: #a1a1a1; font-size: 11px; }
.cb-code { white-space: pre; padding: 0 12px 0 8px; color: var(--cb-fg, #1a1a1a); }

</style>
```
