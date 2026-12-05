# Message Actions

The action row under an assistant message: good response, bad response, copy, an emoji reaction, reply, and more.

- Category: Rich & Interactive
- Source: AICSS (https://www.aicss.dev/components/message-actions)
- Author: @kvnkld (https://x.com/kvnkld)
- Styling: Self-contained CSS with CSS custom properties (design tokens). Theme-aware via [data-theme] (light/dark).

## Instructions

Add this component to the project. Keep the styling self-contained. Map the design tokens (CSS custom properties) to the project's theme if they are not already defined.

## Code

### React - `MessageActions.tsx`

```tsx
"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Cue, CueRoot, RowCues, useIsoLayoutEffect } from "./cues";
import { EMOJI_GROUPS } from "./emojis";
import { messageActionIcons, type MessageActionIcons } from "./icons";
import styles from "./MessageActions.module.css";

const REACTIONS = ["👍", "❤️", "😄", "🎉", "🤔", "👀"] as const;

type Vote = "up" | "down" | null;

const ROLL_MS = 400;

function elapsedMinutes(date: Date, now: number) {
  return Math.max(0, Math.round((now - date.getTime()) / 60000));
}

function formatAgo(date: Date, now = Date.now()) {
  const minutes = elapsedMinutes(date, now);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function MinuteRoll({ value }: { value: string }) {
  const prevRef = useRef(value);
  const [oldVal, setOldVal] = useState(value);
  const [newVal, setNewVal] = useState(value);
  const [rolling, setRolling] = useState(false);
  const [shifted, setShifted] = useState(false);
  const [dir, setDir] = useState<"up" | "down">("up");

  useEffect(() => {
    if (prevRef.current === value) return;
    const from = prevRef.current;
    prevRef.current = value;
    const fromN = parseInt(from, 10);
    const toN = parseInt(value, 10);
    setDir(Number.isFinite(fromN) && Number.isFinite(toN) && toN < fromN ? "down" : "up");
    setOldVal(from);
    setNewVal(value);
    setRolling(true);
    setShifted(false);

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setShifted(true));
    });
    const done = window.setTimeout(() => {
      setRolling(false);
      setOldVal(value);
      setShifted(false);
    }, ROLL_MS);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(done);
    };
  }, [value]);

  const chars = rolling ? newVal : oldVal;

  return (
    <span className={styles.minRolls}>
      {Array.from({ length: chars.length }, (_, i) => {
        const previous = oldVal[i] ?? "";
        const next = chars[i] ?? "";
        if (!rolling || previous === next) {
          return (
            <span key={`${i}-${next}`} className={styles.minStatic}>
              {next}
            </span>
          );
        }
        const top = dir === "down" ? next : previous;
        const bottom = dir === "down" ? previous : next;
        return (
          <span key={`${i}-${previous}-${next}-${dir}`} className={styles.minRoll}>
            <span
              className={styles.minRollInner}
              data-dir={dir}
              data-shifted={shifted ? "true" : undefined}
            >
              <span>{top}</span>
              <span>{bottom}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}

function formatAbsolute(date: Date) {
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function MessageActions({
  text = "Thanks, that answered it.",
  sentAt,
  onCopy,
  onVote,
  onReact,
  onReply,
  onFork,
  icons,
}: {
  text?: string;
  sentAt?: Date;
  onCopy?: (text: string) => void;
  onVote?: (vote: Vote) => void;
  onReact?: (emoji: string | null) => void;
  onReply?: () => void;
  onFork?: () => void;
  icons?: Partial<MessageActionIcons>;
}) {
  const [vote, setVote] = useState<Vote>(null);
  const [copied, setCopied] = useState(false);
  const [panel, setPanel] = useState<"react" | "more" | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [reaction, setReaction] = useState<string | null>(null);
  const [extra, setExtra] = useState<string | null>(null);
  const [extraOut, setExtraOut] = useState(false);
  const [upN, setUpN] = useState(0);
  const [downN, setDownN] = useState(0);
  const [smileN, setSmileN] = useState(0);
  const [replyN, setReplyN] = useState(0);
  const icon = { ...messageActionIcons, ...icons };
  const Good = icon.good;
  const Bad = icon.bad;
  const Copy = icon.copy;
  const Copied = icon.copied;
  const Smile = icon.smile;
  const Reply = icon.reply;
  const More = icon.more;
  const Aloud = icon.aloud;
  const Fork = icon.fork;
  const Report = icon.report;
  const Search = icon.search;
  const AddEmoji = icon.addEmoji;
  const rootRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const popId = useId();
  const menuId = useId();
  const [postedAt] = useState(() => sentAt ?? new Date(Date.now() - 3 * 60 * 1000));
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 900);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!panel) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || pickerRef.current?.contains(target)) return;
      setPanel(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  useEffect(() => {
    if (panel === "react") return;
    setPickerOpen(false);
    setQuery("");
  }, [panel]);

  useEffect(() => {
    if (panel === "react" || !extraOut) return;
    setExtra(null);
    setExtraOut(false);
  }, [panel, extraOut]);

  useEffect(() => {
    if (!pickerOpen) return;
    searchRef.current?.focus();
  }, [pickerOpen]);

  const choose = (next: Vote) => {
    const value = vote === next ? null : next;
    setVote(value);
    onVote?.(value);
    if (next === "up") setUpN((n) => n + 1);
    if (next === "down") setDownN((n) => n + 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* preview still shows the drawn check */
    }
    setCopied(true);
    onCopy?.(text);
  };

  const react = (emoji: string) => {
    const value = reaction === emoji ? null : emoji;
    const preset = (REACTIONS as readonly string[]).includes(emoji);
    const fromRow = panel === "react" && !pickerOpen;
    setReaction(value);
    onReact?.(value);
    setPickerOpen(false);
    setQuery("");

    if (!preset && value) {
      setExtra(emoji);
      setExtraOut(false);
      setPanel(null);
      return;
    }

    const leaveExtra =
      extra !== null && (value === null && emoji === extra || (value !== null && value !== extra));
    if (leaveExtra && fromRow && emoji === extra) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setExtra(null);
        setExtraOut(false);
      } else {
        setExtraOut(true);
      }
      return;
    }
    if (leaveExtra) {
      setExtra(null);
      setExtraOut(false);
    }
    setPanel(null);
  };

  const emojiGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EMOJI_GROUPS;
    return EMOJI_GROUPS.map((group) => ({
      label: group.label,
      items: group.items.filter(([, keywords]) => keywords.includes(q)),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  const placePicker = useCallback(() => {
    const anchor = rootRef.current;
    const picker = pickerRef.current;
    if (!anchor || !picker) return;
    const rect = anchor.getBoundingClientRect();
    const width = picker.offsetWidth;
    const height = picker.offsetHeight;
    let left = rect.left;
    let top = rect.top - height - 8;
    if (top < 8) top = rect.bottom + 8;
    left = Math.min(Math.max(8, left), window.innerWidth - width - 8);
    picker.style.left = `${Math.round(left)}px`;
    picker.style.top = `${Math.round(top)}px`;
  }, []);

  useIsoLayoutEffect(() => {
    if (!pickerOpen) return;
    placePicker();
    window.addEventListener("scroll", placePicker, true);
    window.addEventListener("resize", placePicker);
    return () => {
      window.removeEventListener("scroll", placePicker, true);
      window.removeEventListener("resize", placePicker);
    };
  }, [pickerOpen, query, placePicker]);

  const reply = () => {
    setReplyN((n) => n + 1);
    setPanel(null);
    onReply?.();
  };

  const more = (action: "aloud" | "fork" | "report") => {
    if (action === "fork") onFork?.();
    setPanel(null);
  };

  return (
    <RowCues>
    <CueRoot rootRef={rootRef} className={styles.root}>
      <Cue label="Good response">
      <button
        type="button"
        className={styles.btn}
        data-on={vote === "up"}
        aria-pressed={vote === "up"}
        aria-label="Good response"
        onClick={() => choose("up")}
      >
        <Good
          key={upN}
          className={`${styles.glyph} ${styles.voteUp} ${upN ? styles.bumpUp : ""}`}
          size={12}
        />
      </button>
      </Cue>

      <Cue label="Bad response">
      <button
        type="button"
        className={styles.btn}
        data-on={vote === "down"}
        aria-pressed={vote === "down"}
        aria-label="Bad response"
        onClick={() => choose("down")}
      >
        <Bad
          key={downN}
          className={`${styles.glyph} ${styles.glyphDown} ${styles.voteDown} ${downN ? styles.bumpDown : ""}`}
          size={12}
        />
      </button>
      </Cue>

      <Cue label={copied ? "Copied" : "Copy message"}>
      <button
        type="button"
        className={styles.btn}
        aria-label={copied ? "Copied" : "Copy message"}
        onClick={copy}
      >
        <span className={styles.copySwap} data-on={copied ? "true" : "false"}>
          <Copy className={`${styles.glyph} ${styles.copyMark}`} size={12} />
          <Copied className={`${styles.glyph} ${styles.check}`} size={12} />
        </span>
      </button>
      </Cue>

      <Cue label={reaction ? `Reaction ${reaction}` : "Add reaction"} quiet={panel === "react"}>
      <button
        type="button"
        className={styles.btn}
        data-on={panel === "react" || reaction !== null}
        aria-expanded={panel === "react"}
        aria-controls={popId}
        aria-label={reaction ? `Reaction ${reaction}` : "Add reaction"}
        onClick={() => {
          setSmileN((n) => n + 1);
          setPanel((value) => (value === "react" ? null : "react"));
        }}
      >
        {reaction ? (
          <span key={reaction} className={`${styles.reaction} ${styles.mark}`} aria-hidden="true">{reaction}</span>
        ) : (
          <Smile
            key={smileN}
            className={`${styles.glyph} ${styles.smile} ${smileN ? styles.smilePlay : ""}`}
            size={12}
          />
        )}
      </button>
      </Cue>

      <Cue label="Reply">
      <button type="button" className={styles.btn} aria-label="Reply" onClick={reply}>
        <Reply
          key={replyN}
          className={`${styles.glyph} ${styles.reply} ${replyN ? styles.replyPlay : ""}`}
          size={12}
        />
      </button>
      </Cue>

      <span className={styles.slot}>
        <Cue label="More actions" quiet={panel === "more"}>
        <button
          type="button"
          className={styles.btn}
          data-on={panel === "more"}
          aria-expanded={panel === "more"}
          aria-controls={menuId}
          aria-haspopup="menu"
          aria-label="More actions"
          onClick={() => setPanel((value) => (value === "more" ? null : "more"))}
        >
          <More className={styles.glyph} size={12} />
        </button>
        </Cue>
        {panel === "more" ? (
          <div id={menuId} className={styles.menu} role="menu">
            <button type="button" className={styles.item} role="menuitem" onClick={() => more("aloud")}>
              <Aloud size={12} />
              Read aloud
            </button>
            <button type="button" className={styles.item} role="menuitem" onClick={() => more("fork")}>
              <Fork size={12} />
              Fork chat
            </button>
            <div className={styles.rule} role="separator" />
            <button type="button" className={`${styles.item} ${styles.danger}`} role="menuitem" onClick={() => more("report")}>
              <Report size={12} />
              Report
            </button>
          </div>
        ) : null}
      </span>

      {panel === "react" && !pickerOpen ? (
        <div id={popId} ref={popRef} className={styles.pop} role="menu">
          {REACTIONS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              className={styles.emoji}
              role="menuitem"
              data-on={reaction === emoji}
              aria-label={emoji}
              onClick={() => react(emoji)}
            >
              <span className={styles.mark}>{emoji}</span>
            </button>
          ))}
          {extra ? (
            <button
              type="button"
              className={`${styles.emoji} ${extraOut ? styles.emojiOut : ""}`}
              role="menuitem"
              data-on={!extraOut && reaction === extra}
              aria-label={extra}
              onClick={() => react(extra)}
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget || !extraOut) return;
                setExtra(null);
                setExtraOut(false);
              }}
            >
              <span className={styles.mark}>{extra}</span>
            </button>
          ) : null}
          <button
            type="button"
            className={styles.moreEmoji}
            data-on={pickerOpen}
            aria-expanded={pickerOpen}
            aria-label="Search emoji"
            onClick={() => setPickerOpen((open) => !open)}
          >
            <AddEmoji size={16} />
          </button>
        </div>
      ) : null}

      {panel === "react" && pickerOpen
        ? createPortal(
            <div
              ref={pickerRef}
              className={styles.picker}
              data-theme={rootRef.current?.closest("[data-theme]")?.getAttribute("data-theme") === "dark" ? "dark" : "light"}
              role="dialog"
              aria-label="Search emoji"
            >
              <label className={styles.search}>
                <Search size={16} />
                <input
                  ref={searchRef}
                  value={query}
                  placeholder="Search emoji"
                  aria-label="Search emoji"
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <div className={styles.pickerScroll}>
                {emojiGroups.length === 0 ? (
                  <p className={styles.empty}>No emoji found</p>
                ) : (
                  emojiGroups.map((group) => (
                    <section key={group.label}>
                      <p className={styles.groupLabel}>{group.label}</p>
                      <div className={styles.grid}>
                        {group.items.map(([emoji]) => (
                          <button
                            key={emoji}
                            type="button"
                            className={styles.cell}
                            data-on={reaction === emoji}
                            aria-label={emoji}
                            onClick={() => react(emoji)}
                          >
                            <span className={styles.mark}>{emoji}</span>
                          </button>
                        ))}
                      </div>
                    </section>
                  ))
                )}
              </div>
            </div>,
            document.body,
          )
        : null}

      <Cue label={formatAbsolute(postedAt)}>
        <time className={styles.ago} dateTime={postedAt.toISOString()}>
          {elapsedMinutes(postedAt, now) >= 1 && elapsedMinutes(postedAt, now) < 60 ? (
            <>
              <MinuteRoll value={String(elapsedMinutes(postedAt, now))} />
              m ago
            </>
          ) : (
            formatAgo(postedAt, now)
          )}
        </time>
      </Cue>
    </CueRoot>
    </RowCues>
  );
}

```

### React - `icons.tsx`

```tsx
import type { ReactNode } from "react";
import styles from "./MessageActions.module.css";

export type MessageActionIconProps = {
  className?: string;
  size?: number;
};

/** Render function so a set can be Lucide, Heroicons, or plain SVG. */
export type MessageActionIcon = (props: MessageActionIconProps) => ReactNode;

export type MessageActionIcons = {
  good: MessageActionIcon;
  bad: MessageActionIcon;
  copy: MessageActionIcon;
  copied: MessageActionIcon;
  smile: MessageActionIcon;
  reply: MessageActionIcon;
  more: MessageActionIcon;
  aloud: MessageActionIcon;
  fork: MessageActionIcon;
  report: MessageActionIcon;
  search: MessageActionIcon;
  addEmoji: MessageActionIcon;
};

export function MessageActionGlyph({
  className,
  size = 12,
  strokeWidth = 1.125,
  children,
}: MessageActionIconProps & { strokeWidth?: number; children: ReactNode }) {
  return (
    <svg
      className={[styles.icon, className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function good({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      <path d="M7 10v12" />
    </MessageActionGlyph>
  );
}

function bad({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
      <path d="M17 14V2" />
    </MessageActionGlyph>
  );
}

function copy({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </MessageActionGlyph>
  );
}

function copied({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M4 12 9 17 20 6" />
    </MessageActionGlyph>
  );
}

function smile({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <circle cx="12" cy="12" r="10" />
      <path className={styles.mouthRest} d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path className={styles.mouthHappy} d="M8 13.5c.9 1.7 2.3 2.5 4 2.5s3.1-.8 4-2.5" />
      <line className={styles.eye} x1="9" x2="9.01" y1="9" y2="9" />
      <line className={styles.eyeShut} x1="15" x2="15.01" y1="9" y2="9" />
      <line className={styles.eyeWink} x1="13.8" x2="16.2" y1="9.15" y2="9.15" />
    </MessageActionGlyph>
  );
}

function reply({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M20 18v-2a4 4 0 0 0-4-4" />
      <line className={styles.replyShaft} x1="16" y1="12" x2="4" y2="12" />
      <path className={styles.replyHead} d="m9 17-5-5 5-5" />
    </MessageActionGlyph>
  );
}

function more({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </MessageActionGlyph>
  );
}

function aloud({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <path d="M16 9a5 5 0 0 1 0 6" />
      <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
    </MessageActionGlyph>
  );
}

function fork({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
      <path d="M12 12v3" />
    </MessageActionGlyph>
  );
}

function report({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
    </MessageActionGlyph>
  );
}

function search({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.34-4.34" />
    </MessageActionGlyph>
  );
}

function addEmoji({ className, size }: MessageActionIconProps) {
  return (
    <MessageActionGlyph className={className} size={size}>
      <path d="M22 11v1a10 10 0 1 1-9-10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
      <path d="M16 5h6" />
      <path d="M19 2v6" />
    </MessageActionGlyph>
  );
}

/** Lucide stroke set. Replace any key via the `icons` prop. */
export const messageActionIcons: MessageActionIcons = {
  good,
  bad,
  copy,
  copied,
  smile,
  reply,
  more,
  aloud,
  fork,
  report,
  search,
  addEmoji,
};

```

### React - `emojis.ts`

```tsx
export type EmojiEntry = readonly [emoji: string, keywords: string];

export type EmojiGroup = {
  label: string;
  items: readonly EmojiEntry[];
};

export const EMOJI_GROUPS: readonly EmojiGroup[] = [
  {
    label: "Smileys & emotion",
    items: [
      ["😀", "grinning face cheerful cheery face grin grinning happy laugh nice smile smiling teeth"],
      ["😃", "grinning face with big eyes awesome big eyes face grin grinning happy mouth open smile smiling teeth yay"],
      ["😄", "grinning face with smiling eyes eye eyes face grin grinning happy laugh lol mouth open smile smiling"],
      ["😁", "beaming face with smiling eyes beaming eye eyes face grin grinning happy nice smile smiling teeth"],
      ["😆", "grinning squinting face closed eyes face grinning haha hahaha happy laugh lol mouth open rofl smile smiling squinting"],
      ["😅", "grinning face with sweat cold dejected excited face grinning mouth nervous open smile smiling stress stressed sweat"],
      ["🤣", "rolling on the floor laughing crying face floor funny haha happy hehe hilarious joy laugh lmao lol rofl roflmao rolling tear"],
      ["😂", "face with tears of joy crying face feels funny haha happy hehe hilarious joy laugh lmao lol rofl roflmao tear"],
      ["🙂", "slightly smiling face face happy slightly smile smiling"],
      ["🙃", "upside-down face face hehe smile upside-down"],
      ["🫠", "melting face disappear dissolve embarrassed face haha heat hot liquid lol melt melting sarcasm sarcastic"],
      ["😉", "winking face face flirt heartbreaker sexy slide tease wink winking winks"],
      ["😊", "smiling face with smiling eyes blush eye eyes face glad satisfied smile smiling"],
      ["😇", "smiling face with halo angel angelic angels blessed face fairy fairytale fantasy halo happy innocent peaceful smile smiling spirit tale"],
      ["🥰", "smiling face with hearts 3 adore crush face heart hearts ily love romance smile smiling you"],
      ["😍", "smiling face with heart-eyes 143 bae eye face feels heart-eyes hearts ily kisses love romance romantic smile xoxo"],
      ["🤩", "star-struck excited eyes face grinning smile star starry-eyed wow"],
      ["😘", "face blowing a kiss adorbs bae blowing face flirt heart ily kiss love lover miss muah romantic smooch xoxo you"],
      ["😗", "kissing face 143 date dating face flirt ily kiss love smooch smooches xoxo you"],
      ["☺️", "smiling face face happy outlined relaxed smile smiling"],
      ["😚", "kissing face with closed eyes 143 bae blush closed date dating eye eyes face flirt ily kisses kissing smooches xoxo"],
      ["😙", "kissing face with smiling eyes 143 closed date dating eye eyes face flirt ily kiss kisses kissing love night smile smiling"],
      ["🥲", "smiling face with tear face glad grateful happy joy pain proud relieved smile smiley smiling tear touched"],
      ["😋", "face savoring food delicious eat face food full hungry savor smile smiling tasty um yum yummy"],
      ["😛", "face with tongue awesome cool face nice party stuck-out sweet tongue"],
      ["😜", "winking face with tongue crazy epic eye face funny joke loopy nutty party stuck-out tongue wacky weirdo wink winking yolo"],
      ["🤪", "zany face crazy eye eyes face goofy large small zany"],
      ["😝", "squinting face with tongue closed eye eyes face gross horrible omg squinting stuck-out taste tongue whatever yolo"],
      ["🤑", "money-mouth face face money money-mouth mouth paid"],
      ["🤗", "smiling face with open hands face hands hug hugging open smiling"],
      ["🤭", "face with hand over mouth face giggle giggling hand mouth oops realization secret shock sudden surprise whoops"],
      ["🫢", "face with open eyes and hand over mouth amazement awe disbelief embarrass eyes face gasp hand mouth omg open over quiet scared shock surprise"],
      ["🫣", "face with peeking eye captivated embarrass eye face hide hiding peek peeking peep scared shy stare"],
      ["🤫", "shushing face face quiet shh shush shushing"],
      ["🤔", "thinking face chin consider face hmm ponder pondering thinking wondering"],
      ["🫡", "saluting face face good luck ma’am ok respect salute saluting sir troops yes"],
      ["🤐", "zipper-mouth face face keep mouth quiet secret shut zip zipper zipper-mouth"],
      ["🤨", "face with raised eyebrow disapproval disbelief distrust emoji eyebrow face hmm mild raised skeptic skeptical skepticism surprise what"],
      ["😐️", "neutral face awkward blank deadpan expressionless face fine jealous meh neutral oh shade straight unamused unhappy unimpressed whatever"],
      ["😑", "expressionless face awkward dead expressionless face fine inexpressive jealous meh not oh omg straight uh unhappy unimpressed whatever"],
      ["😶", "face without mouth awkward blank expressionless face mouth mouthless mute quiet secret silence silent speechless"],
      ["🫥", "dotted line face depressed disappear dotted face hidden hide introvert invisible line meh whatever wtv"],
      ["😶‍🌫️", "face in clouds absentminded clouds face fog head"],
      ["😏", "smirking face boss dapper face flirt homie kidding leer shade slick sly smirk smug snicker suave suspicious swag"],
      ["😒", "unamused face ... bored face fine jealous jel jelly pissed smh ugh uhh unamused unhappy weird whatever"],
      ["🙄", "face with rolling eyes eyeroll eyes face rolling shade ugh whatever"],
      ["😬", "grimacing face awk awkward dentist face grimace grimacing grinning smile smiling"],
      ["😮‍💨", "face exhaling blow blowing exhale exhaling exhausted face gasp groan relief sigh smiley smoke whisper whistle"],
      ["🤥", "lying face face liar lie lying pinocchio"],
      ["🫨", "shaking face crazy daze earthquake face omg panic shaking shock surprise vibrate whoa wow"],
      ["🙂‍↔️", "head shaking horizontally head horizontally no shake shaking"],
      ["🙂‍↕️", "head shaking vertically head nod shaking vertically yes"],
      ["😌", "relieved face calm face peace relief relieved zen"],
      ["😔", "pensive face awful bored dejected died disappointed face losing lost pensive sad sucks"],
      ["😪", "sleepy face crying face good night sad sleep sleeping sleepy tired"],
      ["🤤", "drooling face drooling face"],
      ["😴", "sleeping face bed bedtime face good goodnight nap night sleep sleeping tired whatever yawn zzz"],
      ["🫩", "face with bags under eyes bags bored exhausted eyes face fatigued late sleepy tired weary"],
      ["😷", "face with medical mask cold dentist dermatologist doctor dr face germs mask medical medicine sick"],
      ["🤒", "face with thermometer face ill sick thermometer"],
      ["🤕", "face with head-bandage bandage face head-bandage hurt injury ouch"],
      ["🤢", "nauseated face face gross nasty nauseated sick vomit"],
      ["🤮", "face vomiting barf ew face gross puke sick spew throw up vomit vomiting"],
      ["🤧", "sneezing face face fever flu gesundheit sick sneeze sneezing"],
      ["🥵", "hot face dying face feverish heat hot panting red-faced stroke sweating tongue"],
      ["🥶", "cold face blue blue-faced cold face freezing frostbite icicles subzero teeth"],
      ["🥴", "woozy face dizzy drunk eyes face intoxicated mouth tipsy uneven wavy woozy"],
      ["😵", "face with crossed-out eyes crossed-out dead dizzy eyes face feels knocked out sick tired"],
      ["😵‍💫", "face with spiral eyes confused dizzy eyes face hypnotized omg smiley spiral trouble whoa woah woozy"],
      ["🤯", "exploding head blown explode exploding head mind mindblown no shocked way"],
      ["🤠", "cowboy hat face cowboy cowgirl face hat"],
      ["🥳", "partying face bday birthday celebrate celebration excited face happy hat hooray horn party partying"],
      ["🥸", "disguised face disguise eyebrow face glasses incognito moustache mustache nose person spy tache tash"],
      ["😎", "smiling face with sunglasses awesome beach bright bro chilling cool face rad relaxed shades slay smile style sunglasses swag win"],
      ["🤓", "nerd face brainy clever expert face geek gifted glasses intelligent nerd smart"],
      ["🧐", "face with monocle classy face fancy monocle rich stuffy wealthy"],
      ["😕", "confused face befuddled confused confusing dunno face frown hm meh not sad sorry sure"],
      ["🫤", "face with diagonal mouth confused confusion diagonal disappointed doubt doubtful face frustrated frustration meh mouth skeptical unsure whatever wtv"],
      ["😟", "worried face anxious butterflies face nerves nervous sad stress stressed surprised worried worry"],
      ["🙁", "slightly frowning face face frown frowning sad slightly"],
      ["☹️", "frowning face face frown frowning sad"],
      ["😮", "face with open mouth believe face forgot mouth omg open shocked surprised sympathy unbelievable unreal whoa wow you"],
      ["😯", "hushed face epic face hushed omg stunned surprised whoa woah"],
      ["😲", "astonished face astonished cost face no omg shocked totally way"],
      ["😳", "flushed face amazed awkward crazy dazed dead disbelief embarrassed face flushed geez heat hot impressed jeez what wow"],
      ["🥺", "pleading face begging big eyes face mercy not pleading please pretty puppy sad why"],
      ["🥹", "face holding back tears admiration aww back cry embarrassed face feelings grateful gratitude holding joy please proud resist sad tears"],
      ["😦", "frowning face with open mouth caught face frown frowning guard mouth open scared scary surprise what wow"],
      ["😧", "anguished face anguished face forgot scared scary stressed surprise unhappy what wow"],
      ["😨", "fearful face afraid anxious blame face fear fearful scared worried"],
      ["😰", "anxious face with sweat anxious blue cold eek face mouth nervous open rushed scared sweat yikes"],
      ["😥", "sad but relieved face anxious call close complicated disappointed face not relieved sad sweat time whew"],
      ["😢", "crying face awful cry crying face feels miss sad tear triste unhappy"],
      ["😭", "loudly crying face bawling cry crying face loudly sad sob tear tears unhappy"],
      ["😱", "face screaming in fear epic face fear fearful munch scared scream screamer screaming shocked surprised woah"],
      ["😖", "confounded face annoyed confounded confused cringe distraught face feels frustrated mad sad"],
      ["😣", "persevering face concentrate concentration face focus headache persevere persevering"],
      ["😞", "disappointed face awful blame dejected disappointed face fail losing sad unhappy"],
      ["😓", "downcast face with sweat close cold downcast face feels headache nervous sad scared sweat yikes"],
      ["😩", "weary face crying face fail feels hungry mad nooo sad sleepy tired unhappy weary"],
      ["😫", "tired face cost face feels nap sad sneeze tired"],
      ["🥱", "yawning face bedtime bored face goodnight nap night sleep sleepy tired whatever yawn yawning zzz"],
      ["😤", "face with steam from nose anger angry face feels fume fuming furious fury mad nose steam triumph unhappy won"],
      ["😡", "enraged face anger angry enraged face feels mad maddening pouting rage red shade unhappy upset"],
      ["😠", "angry face anger angry blame face feels frustrated mad maddening rage shade unhappy upset"],
      ["🤬", "face with symbols on mouth censor cursing cussing face mad mouth pissed swearing symbols"],
      ["😈", "smiling face with horns demon devil evil face fairy fairytale fantasy horns purple shade smile smiling tale"],
      ["👿", "angry face with horns angry demon devil evil face fairy fairytale fantasy horns imp mischievous purple shade tale"],
      ["💀", "skull body dead death face fairy fairytale i’m lmao monster tale yolo"],
      ["☠️", "skull and crossbones bone crossbones dead death face monster skull"],
      ["💩", "pile of poo bs comic doo dung face fml monster pile poo poop smelly smh stink stinks stinky turd"],
      ["🤡", "clown face clown face"],
      ["👹", "ogre creature devil face fairy fairytale fantasy mask monster scary tale"],
      ["👺", "goblin angry creature face fairy fairytale fantasy mask mean monster tale"],
      ["👻", "ghost boo creature excited face fairy fairytale fantasy halloween haunting monster scary silly tale"],
      ["👽️", "alien creature extraterrestrial face fairy fairytale fantasy monster space tale ufo"],
      ["👾", "alien monster alien creature extraterrestrial face fairy fairytale fantasy game gamer games monster pixelated space tale ufo"],
      ["🤖", "robot face monster"],
      ["😺", "grinning cat animal cat face grinning mouth open smile smiling"],
      ["😸", "grinning cat with smiling eyes animal cat eye eyes face grin grinning smile smiling"],
      ["😹", "cat with tears of joy animal cat face joy laugh laughing lol tear tears"],
      ["😻", "smiling cat with heart-eyes animal cat eye face heart heart-eyes love smile smiling"],
      ["😼", "cat with wry smile animal cat face ironic smile wry"],
      ["😽", "kissing cat animal cat closed eye eyes face kiss kissing"],
      ["🙀", "weary cat animal cat face oh surprised weary"],
      ["😿", "crying cat animal cat cry crying face sad tear"],
      ["😾", "pouting cat animal cat face pouting"],
      ["🙈", "see-no-evil monkey embarrassed evil face forbidden forgot gesture hide monkey no omg prohibited scared secret smh watch"],
      ["🙉", "hear-no-evil monkey animal ears evil face forbidden gesture hear listen monkey no not prohibited secret shh tmi"],
      ["🙊", "speak-no-evil monkey animal evil face forbidden gesture monkey no not oops prohibited quiet secret speak stealth"],
      ["💌", "love letter heart letter love mail romance valentine"],
      ["💘", "heart with arrow 143 adorbs arrow cupid date emotion heart ily love romance valentine"],
      ["💝", "heart with ribbon 143 anniversary emotion heart ily kisses ribbon valentine xoxo"],
      ["💖", "sparkling heart 143 emotion excited good heart ily kisses morning night sparkle sparkling xoxo"],
      ["💗", "growing heart 143 emotion excited growing heart heartpulse ily kisses muah nervous pulse xoxo"],
      ["💓", "beating heart 143 beating cardio emotion heart heartbeat ily love pulsating pulse"],
      ["💞", "revolving hearts 143 adorbs anniversary emotion heart hearts revolving"],
      ["💕", "two hearts 143 anniversary date dating emotion heart hearts ily kisses love loving two xoxo"],
      ["💟", "heart decoration 143 decoration emotion heart hearth purple white"],
      ["❣️", "heart exclamation exclamation heart heavy mark punctuation"],
      ["💔", "broken heart break broken crushed emotion heart heartbroken lonely sad"],
      ["❤️‍🔥", "heart on fire burn fire heart love lust sacred"],
      ["❤️‍🩹", "mending heart healthier heart improving mending recovering recuperating well"],
      ["❤️", "red heart emotion heart love red"],
      ["🩷", "pink heart 143 adorable cute emotion heart ily like love pink special sweet"],
      ["🧡", "orange heart 143 heart orange"],
      ["💛", "yellow heart 143 cardiac emotion heart ily love yellow"],
      ["💚", "green heart 143 emotion green heart ily love romantic"],
      ["💙", "blue heart 143 blue emotion heart ily love romance"],
      ["🩵", "light blue heart 143 blue cute cyan emotion heart ily light like love sky special teal"],
      ["💜", "purple heart 143 bestest emotion heart ily love purple"],
      ["🤎", "brown heart 143 brown heart"],
      ["🖤", "black heart black evil heart wicked"],
      ["🩶", "grey heart 143 emotion gray grey heart ily love silver slate special"],
      ["🤍", "white heart 143 heart white"],
      ["💋", "kiss mark dating emotion heart kiss kissing lips mark romance sexy"],
      ["💯", "hundred points 100 a+ agree clearly definitely faithful fleek full hundred keep perfect point score true truth yup"],
      ["💢", "anger symbol anger angry comic mad symbol upset"],
      ["💥", "collision bomb boom collide comic explode"],
      ["💫", "dizzy comic shining shooting star stars"],
      ["💦", "sweat droplets comic drip droplet droplets drops splashing squirt sweat water wet work workout"],
      ["💨", "dashing away away cloud comic dash dashing fart fast go gone gotta running smoke"],
      ["🕳️", "hole hole"],
      ["💬", "speech balloon balloon bubble comic dialog message sms speech talk text typing"],
      ["👁️‍🗨️", "eye in speech bubble balloon bubble eye speech witness"],
      ["🗨️", "left speech bubble balloon bubble dialog left speech"],
      ["🗯️", "right anger bubble anger angry balloon bubble mad right"],
      ["💭", "thought balloon balloon bubble cartoon cloud comic daydream decisions dream idea invent invention realize think thoughts wonder"],
      ["💤", "ZZZ comic good goodnight night sleep sleeping sleepy tired zzz"],
    ],
  },
  {
    label: "People & body",
    items: [
      ["👋", "waving hand bye cya g2g greetings gtg hand hello hey hi later outtie ttfn ttyl wave yo you"],
      ["🤚", "raised back of hand back backhand hand raised"],
      ["🖐️", "hand with fingers splayed finger fingers hand raised splayed stop"],
      ["✋️", "raised hand 5 five hand high raised stop"],
      ["🖖", "vulcan salute finger hand hands salute vulcan"],
      ["🫱", "rightwards hand hand handshake hold reach right rightward rightwards shake"],
      ["🫲", "leftwards hand hand handshake hold left leftward leftwards reach shake"],
      ["🫳", "palm down hand dismiss down drop dropped hand palm pick shoo up"],
      ["🫴", "palm up hand beckon catch come hand hold know lift me offer palm tell"],
      ["🫷", "leftwards pushing hand block five halt hand high hold leftward leftwards pause push pushing refuse slap stop wait"],
      ["🫸", "rightwards pushing hand block five halt hand high hold pause push pushing refuse rightward rightwards slap stop wait"],
      ["👌", "OK hand awesome bet dope fleek fosho got gotcha hand legit ok okay pinch rad sure sweet three"],
      ["🤌", "pinched fingers fingers gesture hand hold huh interrogation patience pinched relax sarcastic ugh what zip"],
      ["🤏", "pinching hand amount bit fingers hand little pinching small sort"],
      ["✌️", "victory hand hand peace v victory"],
      ["🤞", "crossed fingers cross crossed finger fingers hand luck"],
      ["🫰", "hand with index finger and thumb crossed <3 crossed expensive finger hand heart index love money snap thumb"],
      ["🤟", "love-you gesture fingers gesture hand ily love love-you three you"],
      ["🤘", "sign of the horns finger hand horns rock-on sign"],
      ["🤙", "call me hand call hand hang loose me shaka"],
      ["👈️", "backhand index pointing left backhand finger hand index left point pointing"],
      ["👉️", "backhand index pointing right backhand finger hand index point pointing right"],
      ["👆️", "backhand index pointing up backhand finger hand index point pointing up"],
      ["🖕", "middle finger finger hand middle"],
      ["👇️", "backhand index pointing down backhand down finger hand index point pointing"],
      ["☝️", "index pointing up finger hand index point pointing this up"],
      ["🫵", "index pointing at the viewer at finger hand index pointing poke viewer you"],
      ["👍️", "thumbs up +1 good hand like thumb up yes"],
      ["👎️", "thumbs down -1 bad dislike down good hand no nope thumb thumbs"],
      ["✊️", "raised fist clenched fist hand punch raised solidarity"],
      ["👊", "oncoming fist absolutely agree boom bro bruh bump clenched correct fist hand knuckle oncoming pound punch rock ttyl"],
      ["🤛", "left-facing fist fist left-facing leftwards"],
      ["🤜", "right-facing fist fist right-facing rightwards"],
      ["👏", "clapping hands applause approval awesome clap congrats congratulations excited good great hand homie job nice prayed well yay"],
      ["🙌", "raising hands celebration gesture hand hands hooray praise raised raising"],
      ["🫶", "heart hands <3 hands heart love you"],
      ["👐", "open hands hand hands hug jazz open swerve"],
      ["🤲", "palms up together cupped dua hands palms pray prayer together up wish"],
      ["🤝", "handshake agreement deal hand meeting shake"],
      ["🙏", "folded hands appreciate ask beg blessed bow cmon five folded gesture hand high please pray thanks thx"],
      ["✍️", "writing hand hand write writing"],
      ["💅", "nail polish bored care cosmetics done makeup manicure nail polish whatever"],
      ["🤳", "selfie camera phone"],
      ["💪", "flexed biceps arm beast bench biceps bodybuilder bro curls flex gains gym jacked muscle press ripped strong weightlift"],
      ["🦾", "mechanical arm accessibility arm mechanical prosthetic"],
      ["🦿", "mechanical leg accessibility leg mechanical prosthetic"],
      ["🦵", "leg bent foot kick knee limb"],
      ["🦶", "foot ankle feet kick stomp"],
      ["👂️", "ear body ears hear hearing listen listening sound"],
      ["🦻", "ear with hearing aid accessibility aid ear hard hearing"],
      ["👃", "nose body noses nosey odor smell smells"],
      ["🧠", "brain intelligent smart"],
      ["🫀", "anatomical heart anatomical beat cardiology heart heartbeat organ pulse real red"],
      ["🫁", "lungs breath breathe exhalation inhalation lung organ respiration"],
      ["🦷", "tooth dentist pearly teeth white"],
      ["🦴", "bone bones dog skeleton wishbone"],
      ["👀", "eyes body eye face googly look looking omg peep see seeing"],
      ["👁️", "eye 1 body one"],
      ["👅", "tongue body lick slurp"],
      ["👄", "mouth beauty body kiss kissing lips lipstick"],
      ["🫦", "biting lip anxious bite biting fear flirt flirting kiss lip lipstick nervous sexy uncomfortable worried worry"],
      ["👶", "baby babies children goo infant newborn pregnant young"],
      ["🧒", "child bright-eyed grandchild kid young younger"],
      ["👦", "boy bright-eyed child grandson kid son young younger"],
      ["👧", "girl bright-eyed child daughter granddaughter kid virgo young younger zodiac"],
      ["🧑", "person adult"],
      ["👱", "person: blond hair blond blond-haired human person"],
      ["👨", "man adult bro"],
      ["🧔", "person: beard beard bearded person whiskers"],
      ["🧔‍♂️", "man: beard beard bearded man whiskers"],
      ["🧔‍♀️", "woman: beard beard bearded whiskers woman"],
      ["👨‍🦰", "man: red hair adult bro man red hair"],
      ["👨‍🦱", "man: curly hair adult bro curly hair man"],
      ["👨‍🦳", "man: white hair adult bro man white hair"],
      ["👨‍🦲", "man: bald adult bald bro man"],
      ["👩", "woman adult lady"],
      ["👩‍🦰", "woman: red hair adult lady red hair woman"],
      ["🧑‍🦰", "person: red hair adult person red hair"],
      ["👩‍🦱", "woman: curly hair adult curly hair lady woman"],
      ["🧑‍🦱", "person: curly hair adult curly hair person"],
      ["👩‍🦳", "woman: white hair adult lady white hair woman"],
      ["🧑‍🦳", "person: white hair adult person white hair"],
      ["👩‍🦲", "woman: bald adult bald lady woman"],
      ["🧑‍🦲", "person: bald adult bald person"],
      ["👱‍♀️", "woman: blond hair blond blond-haired blonde hair woman"],
      ["👱‍♂️", "man: blond hair blond blond-haired hair man"],
      ["🧓", "older person adult elderly grandparent old person wise"],
      ["👴", "old man adult bald elderly gramps grandfather grandpa man old wise"],
      ["👵", "old woman adult elderly grandma grandmother granny lady old wise woman"],
      ["🙍", "person frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated person upset"],
      ["🙍‍♂️", "man frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated man upset"],
      ["🙍‍♀️", "woman frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated upset woman"],
      ["🙎", "person pouting disappointed downtrodden frown grimace person pouting scowl sulk upset whine"],
      ["🙎‍♂️", "man pouting disappointed downtrodden frown grimace man pouting scowl sulk upset whine"],
      ["🙎‍♀️", "woman pouting disappointed downtrodden frown grimace pouting scowl sulk upset whine woman"],
      ["🙅", "person gesturing NO forbidden gesture hand no not person prohibit"],
      ["🙅‍♂️", "man gesturing NO forbidden gesture hand man no not prohibit"],
      ["🙅‍♀️", "woman gesturing NO forbidden gesture hand no not prohibit woman"],
      ["🙆", "person gesturing OK exercise gesture gesturing hand ok omg person"],
      ["🙆‍♂️", "man gesturing OK exercise gesture gesturing hand man ok omg"],
      ["🙆‍♀️", "woman gesturing OK exercise gesture gesturing hand ok omg woman"],
      ["💁", "person tipping hand fetch flick flip gossip hand person sarcasm sarcastic sassy seriously tipping whatever"],
      ["💁‍♂️", "man tipping hand fetch flick flip gossip hand man sarcasm sarcastic sassy seriously tipping whatever"],
      ["💁‍♀️", "woman tipping hand fetch flick flip gossip hand sarcasm sarcastic sassy seriously tipping whatever woman"],
      ["🙋", "person raising hand gesture hand here know me person pick question raise raising"],
      ["🙋‍♂️", "man raising hand gesture hand here know man me pick question raise raising"],
      ["🙋‍♀️", "woman raising hand gesture hand here know me pick question raise raising woman"],
      ["🧏", "deaf person accessibility deaf ear gesture hear person"],
      ["🧏‍♂️", "deaf man accessibility deaf ear gesture hear man"],
      ["🧏‍♀️", "deaf woman accessibility deaf ear gesture hear woman"],
      ["🙇", "person bowing apology ask beg bow bowing favor forgive gesture meditate meditation person pity regret sorry"],
      ["🙇‍♂️", "man bowing apology ask beg bow bowing favor forgive gesture man meditate meditation pity regret sorry"],
      ["🙇‍♀️", "woman bowing apology ask beg bow bowing favor forgive gesture meditate meditation pity regret sorry woman"],
      ["🤦", "person facepalming again bewilder disbelief exasperation facepalm no not oh omg person shock smh"],
      ["🤦‍♂️", "man facepalming again bewilder disbelief exasperation facepalm man no not oh omg shock smh"],
      ["🤦‍♀️", "woman facepalming again bewilder disbelief exasperation facepalm no not oh omg shock smh woman"],
      ["🤷", "person shrugging doubt dunno guess idk ignorance indifference knows maybe person shrug shrugging whatever who"],
      ["🤷‍♂️", "man shrugging doubt dunno guess idk ignorance indifference knows man maybe shrug shrugging whatever who"],
      ["🤷‍♀️", "woman shrugging doubt dunno guess idk ignorance indifference knows maybe shrug shrugging whatever who woman"],
      ["🧑‍⚕️", "health worker doctor health healthcare nurse therapist worker"],
      ["👨‍⚕️", "man health worker doctor health healthcare man nurse therapist worker"],
      ["👩‍⚕️", "woman health worker doctor health healthcare nurse therapist woman worker"],
      ["🧑‍🎓", "student graduate"],
      ["👨‍🎓", "man student graduate man student"],
      ["👩‍🎓", "woman student graduate student woman"],
      ["🧑‍🏫", "teacher instructor lecturer professor"],
      ["👨‍🏫", "man teacher instructor lecturer man professor teacher"],
      ["👩‍🏫", "woman teacher instructor lecturer professor teacher woman"],
      ["🧑‍⚖️", "judge justice law scales"],
      ["👨‍⚖️", "man judge judge justice law man scales"],
      ["👩‍⚖️", "woman judge judge justice law scales woman"],
      ["🧑‍🌾", "farmer gardener rancher"],
      ["👨‍🌾", "man farmer farmer gardener man rancher"],
      ["👩‍🌾", "woman farmer farmer gardener rancher woman"],
      ["🧑‍🍳", "cook chef"],
      ["👨‍🍳", "man cook chef cook man"],
      ["👩‍🍳", "woman cook chef cook woman"],
      ["🧑‍🔧", "mechanic electrician plumber tradesperson"],
      ["👨‍🔧", "man mechanic electrician man mechanic plumber tradesperson"],
      ["👩‍🔧", "woman mechanic electrician mechanic plumber tradesperson woman"],
      ["🧑‍🏭", "factory worker assembly factory industrial worker"],
      ["👨‍🏭", "man factory worker assembly factory industrial man worker"],
      ["👩‍🏭", "woman factory worker assembly factory industrial woman worker"],
      ["🧑‍💼", "office worker architect business manager office white-collar worker"],
      ["👨‍💼", "man office worker architect business man manager office white-collar worker"],
      ["👩‍💼", "woman office worker architect business manager office white-collar woman worker"],
      ["🧑‍🔬", "scientist biologist chemist engineer mathematician physicist"],
      ["👨‍🔬", "man scientist biologist chemist engineer man mathematician physicist scientist"],
      ["👩‍🔬", "woman scientist biologist chemist engineer mathematician physicist scientist woman"],
      ["🧑‍💻", "technologist coder computer developer inventor software"],
      ["👨‍💻", "man technologist coder computer developer inventor man software technologist"],
      ["👩‍💻", "woman technologist coder computer developer inventor software technologist woman"],
      ["🧑‍🎤", "singer actor entertainer rock rockstar star"],
      ["👨‍🎤", "man singer actor entertainer man rock rockstar singer star"],
      ["👩‍🎤", "woman singer actor entertainer rock rockstar singer star woman"],
      ["🧑‍🎨", "artist palette"],
      ["👨‍🎨", "man artist artist man palette"],
      ["👩‍🎨", "woman artist artist palette woman"],
      ["🧑‍✈️", "pilot plane"],
      ["👨‍✈️", "man pilot man pilot plane"],
      ["👩‍✈️", "woman pilot pilot plane woman"],
      ["🧑‍🚀", "astronaut rocket space"],
      ["👨‍🚀", "man astronaut astronaut man rocket space"],
      ["👩‍🚀", "woman astronaut astronaut rocket space woman"],
      ["🧑‍🚒", "firefighter fire firetruck"],
      ["👨‍🚒", "man firefighter fire firefighter firetruck man"],
      ["👩‍🚒", "woman firefighter fire firefighter firetruck woman"],
      ["👮", "police officer apprehend arrest citation cop law officer over police pulled undercover"],
      ["👮‍♂️", "man police officer apprehend arrest citation cop law man officer over police pulled undercover"],
      ["👮‍♀️", "woman police officer apprehend arrest citation cop law officer over police pulled undercover woman"],
      ["🕵️", "detective sleuth spy"],
      ["🕵️‍♂️", "man detective detective man sleuth spy"],
      ["🕵️‍♀️", "woman detective detective sleuth spy woman"],
      ["💂", "guard buckingham helmet london palace"],
      ["💂‍♂️", "man guard buckingham guard helmet london man palace"],
      ["💂‍♀️", "woman guard buckingham guard helmet london palace woman"],
      ["🥷", "ninja assassin fight fighter hidden person secret skills sly soldier stealth war"],
      ["👷", "construction worker build construction fix hardhat hat man person rebuild remodel repair work worker"],
      ["👷‍♂️", "man construction worker build construction fix hardhat hat man rebuild remodel repair work worker"],
      ["👷‍♀️", "woman construction worker build construction fix hardhat hat man rebuild remodel repair woman work worker"],
      ["🫅", "person with crown crown monarch noble person regal royal royalty"],
      ["🤴", "prince crown fairy fairytale fantasy king royal royalty tale"],
      ["👸", "princess crown fairy fairytale fantasy queen royal royalty tale"],
      ["👳", "person wearing turban person turban wearing"],
      ["👳‍♂️", "man wearing turban man turban wearing"],
      ["👳‍♀️", "woman wearing turban turban wearing woman"],
      ["👲", "person with skullcap cap chinese gua guapi hat mao person pi skullcap"],
      ["🧕", "woman with headscarf bandana head headscarf hijab kerchief mantilla tichel woman"],
      ["🤵", "person in tuxedo formal person tuxedo wedding"],
      ["🤵‍♂️", "man in tuxedo formal groom man tuxedo wedding"],
      ["🤵‍♀️", "woman in tuxedo formal tuxedo wedding woman"],
      ["👰", "person with veil person veil wedding"],
      ["👰‍♂️", "man with veil man veil wedding"],
      ["👰‍♀️", "woman with veil bride veil wedding woman"],
      ["🤰", "pregnant woman pregnant woman"],
      ["🫃", "pregnant man belly bloated full man overeat pregnant"],
      ["🫄", "pregnant person belly bloated full overeat person pregnant stuffed"],
      ["🤱", "breast-feeding baby breast feeding mom mother nursing woman"],
      ["👩‍🍼", "woman feeding baby baby feed feeding mom mother nanny newborn nursing woman"],
      ["👨‍🍼", "man feeding baby baby dad father feed feeding man nanny newborn nursing"],
      ["🧑‍🍼", "person feeding baby baby feed feeding nanny newborn nursing parent"],
      ["👼", "baby angel angel baby church face fairy fairytale fantasy tale"],
      ["🎅", "Santa Claus celebration christmas claus fairy fantasy father holiday merry santa tale xmas"],
      ["🤶", "Mrs. Claus celebration christmas claus fairy fantasy holiday merry mother mrs santa tale xmas"],
      ["🧑‍🎄", "Mx Claus celebration christmas claus fairy fantasy holiday merry mx santa tale xmas"],
      ["🦸", "superhero good hero superpower"],
      ["🦸‍♂️", "man superhero good hero man superhero superpower"],
      ["🦸‍♀️", "woman superhero good hero heroine superhero superpower woman"],
      ["🦹", "supervillain bad criminal evil superpower villain"],
      ["🦹‍♂️", "man supervillain bad criminal evil man superpower supervillain villain"],
      ["🦹‍♀️", "woman supervillain bad criminal evil superpower supervillain villain woman"],
      ["🧙", "mage fantasy magic play sorcerer sorceress sorcery spell summon witch wizard"],
      ["🧙‍♂️", "man mage fantasy mage magic man play sorcerer sorceress sorcery spell summon witch wizard"],
      ["🧙‍♀️", "woman mage fantasy mage magic play sorcerer sorceress sorcery spell summon witch wizard woman"],
      ["🧚", "fairy fairytale fantasy myth person pixie tale wings"],
      ["🧚‍♂️", "man fairy fairy fairytale fantasy man myth oberon person pixie puck tale wings"],
      ["🧚‍♀️", "woman fairy fairy fairytale fantasy myth person pixie tale titania wings woman"],
      ["🧛", "vampire blood dracula fangs halloween scary supernatural teeth undead"],
      ["🧛‍♂️", "man vampire blood fangs halloween man scary supernatural teeth undead vampire"],
      ["🧛‍♀️", "woman vampire blood fangs halloween scary supernatural teeth undead vampire woman"],
      ["🧜", "merperson creature fairytale folklore ocean sea siren trident"],
      ["🧜‍♂️", "merman creature fairytale folklore neptune ocean poseidon sea siren trident triton"],
      ["🧜‍♀️", "mermaid creature fairytale folklore merwoman ocean sea siren trident"],
      ["🧝", "elf elves enchantment fantasy folklore magic magical myth"],
      ["🧝‍♂️", "man elf elf elves enchantment fantasy folklore magic magical man myth"],
      ["🧝‍♀️", "woman elf elf elves enchantment fantasy folklore magic magical myth woman"],
      ["🧞", "genie djinn fantasy jinn lamp myth rub wishes"],
      ["🧞‍♂️", "man genie djinn fantasy genie jinn lamp man myth rub wishes"],
      ["🧞‍♀️", "woman genie djinn fantasy genie jinn lamp myth rub wishes woman"],
      ["🧟", "zombie apocalypse dead halloween horror scary undead walking"],
      ["🧟‍♂️", "man zombie apocalypse dead halloween horror man scary undead walking zombie"],
      ["🧟‍♀️", "woman zombie apocalypse dead halloween horror scary undead walking woman zombie"],
      ["🧌", "troll fairy fantasy monster tale trolling"],
      ["💆", "person getting massage face getting headache massage person relax relaxing salon soothe spa tension therapy treatment"],
      ["💆‍♂️", "man getting massage face getting headache man massage relax relaxing salon soothe spa tension therapy treatment"],
      ["💆‍♀️", "woman getting massage face getting headache massage relax relaxing salon soothe spa tension therapy treatment woman"],
      ["💇", "person getting haircut barber beauty chop cosmetology cut groom hair haircut parlor person shears style"],
      ["💇‍♂️", "man getting haircut barber beauty chop cosmetology cut groom hair haircut man parlor person shears style"],
      ["💇‍♀️", "woman getting haircut barber beauty chop cosmetology cut groom hair haircut parlor person shears style woman"],
      ["🚶", "person walking amble gait hike man pace pedestrian person stride stroll walk walking"],
      ["🚶‍♂️", "man walking amble gait hike man pace pedestrian stride stroll walk walking"],
      ["🚶‍♀️", "woman walking amble gait hike man pace pedestrian stride stroll walk walking woman"],
      ["🚶‍➡️", "person walking facing right amble gait hike man pace pedestrian person stride stroll walk walking"],
      ["🚶‍♀️‍➡️", "woman walking facing right amble gait hike man pace pedestrian stride stroll walk walking woman"],
      ["🚶‍♂️‍➡️", "man walking facing right amble gait hike man pace pedestrian stride stroll walk walking"],
      ["🧍", "person standing person stand standing"],
      ["🧍‍♂️", "man standing man stand standing"],
      ["🧍‍♀️", "woman standing stand standing woman"],
      ["🧎", "person kneeling kneel kneeling knees person"],
      ["🧎‍♂️", "man kneeling kneel kneeling knees man"],
      ["🧎‍♀️", "woman kneeling kneel kneeling knees woman"],
      ["🧎‍➡️", "person kneeling facing right kneel kneeling knees person"],
      ["🧎‍♀️‍➡️", "woman kneeling facing right kneel kneeling knees woman"],
      ["🧎‍♂️‍➡️", "man kneeling facing right kneel kneeling knees man"],
      ["🧑‍🦯", "person with white cane accessibility blind cane person probing white"],
      ["🧑‍🦯‍➡️", "person with white cane facing right accessibility blind cane person probing white"],
      ["👨‍🦯", "man with white cane accessibility blind cane man probing white"],
      ["👨‍🦯‍➡️", "man with white cane facing right accessibility blind cane man probing white"],
      ["👩‍🦯", "woman with white cane accessibility blind cane probing white woman"],
      ["👩‍🦯‍➡️", "woman with white cane facing right accessibility blind cane probing white woman"],
      ["🧑‍🦼", "person in motorized wheelchair accessibility motorized person wheelchair"],
      ["🧑‍🦼‍➡️", "person in motorized wheelchair facing right accessibility motorized person wheelchair"],
      ["👨‍🦼", "man in motorized wheelchair accessibility man motorized wheelchair"],
      ["👨‍🦼‍➡️", "man in motorized wheelchair facing right accessibility man motorized wheelchair"],
      ["👩‍🦼", "woman in motorized wheelchair accessibility motorized wheelchair woman"],
      ["👩‍🦼‍➡️", "woman in motorized wheelchair facing right accessibility motorized wheelchair woman"],
      ["🧑‍🦽", "person in manual wheelchair accessibility manual person wheelchair"],
      ["🧑‍🦽‍➡️", "person in manual wheelchair facing right accessibility manual person wheelchair"],
      ["👨‍🦽", "man in manual wheelchair accessibility man manual wheelchair"],
      ["👨‍🦽‍➡️", "man in manual wheelchair facing right accessibility man manual wheelchair"],
      ["👩‍🦽", "woman in manual wheelchair accessibility manual wheelchair woman"],
      ["👩‍🦽‍➡️", "woman in manual wheelchair facing right accessibility manual wheelchair woman"],
      ["🏃", "person running fast hurry marathon move person quick race racing run rush speed"],
      ["🏃‍♂️", "man running fast hurry man marathon move quick race racing run rush speed"],
      ["🏃‍♀️", "woman running fast hurry marathon move quick race racing run rush speed woman"],
      ["🏃‍➡️", "person running facing right fast hurry marathon move person quick race racing run rush speed"],
      ["🏃‍♀️‍➡️", "woman running facing right fast hurry marathon move quick race racing run rush speed woman"],
      ["🏃‍♂️‍➡️", "man running facing right fast hurry man marathon move quick race racing run rush speed"],
      ["💃", "woman dancing dance dancer dancing elegant festive flair flamenco groove let’s salsa tango woman"],
      ["🕺", "man dancing dance dancer dancing elegant festive flair flamenco groove let’s man salsa tango"],
      ["🕴️", "person in suit levitating business levitating person suit"],
      ["👯", "people with bunny ears bestie bff bunny counterpart dancer double ear identical pair party partying people soulmate twin twinsies"],
      ["👯‍♂️", "men with bunny ears bestie bff bunny counterpart dancer double ear identical men pair party partying people soulmate twin twinsies"],
      ["👯‍♀️", "women with bunny ears bestie bff bunny counterpart dancer double ear identical pair party partying people soulmate twin twinsies women"],
      ["🧖", "person in steamy room day luxurious pamper person relax room sauna spa steam steambath unwind"],
      ["🧖‍♂️", "man in steamy room day luxurious man pamper relax room sauna spa steam steambath unwind"],
      ["🧖‍♀️", "woman in steamy room day luxurious pamper relax room sauna spa steam steambath unwind woman"],
      ["🧗", "person climbing climb climber climbing mountain person rock scale up"],
      ["🧗‍♂️", "man climbing climb climber climbing man mountain rock scale up"],
      ["🧗‍♀️", "woman climbing climb climber climbing mountain rock scale up woman"],
      ["🤺", "person fencing fencer fencing person sword"],
      ["🏇", "horse racing horse jockey racehorse racing riding sport"],
      ["⛷️", "skier ski snow"],
      ["🏂️", "snowboarder ski snow snowboard sport"],
      ["🏌️", "person golfing ball birdie caddy driving golf golfing green person pga putt range tee"],
      ["🏌️‍♂️", "man golfing ball birdie caddy driving golf golfing green man pga putt range tee"],
      ["🏌️‍♀️", "woman golfing ball birdie caddy driving golf golfing green pga putt range tee woman"],
      ["🏄️", "person surfing beach ocean person sport surf surfer surfing swell waves"],
      ["🏄‍♂️", "man surfing beach man ocean sport surf surfer surfing swell waves"],
      ["🏄‍♀️", "woman surfing beach ocean person sport surf surfer surfing swell waves"],
      ["🚣", "person rowing boat boat canoe cruise fishing lake oar paddle person raft river row rowboat rowing"],
      ["🚣‍♂️", "man rowing boat boat canoe cruise fishing lake man oar paddle raft river row rowboat rowing"],
      ["🚣‍♀️", "woman rowing boat boat canoe cruise fishing lake oar paddle raft river row rowboat rowing woman"],
      ["🏊️", "person swimming freestyle person sport swim swimmer swimming triathlon"],
      ["🏊‍♂️", "man swimming freestyle man sport swim swimmer swimming triathlon"],
      ["🏊‍♀️", "woman swimming freestyle man sport swim swimmer swimming triathlon"],
      ["⛹️", "person bouncing ball athletic ball basketball bouncing championship dribble net person player throw"],
      ["⛹️‍♂️", "man bouncing ball athletic ball basketball bouncing championship dribble man net player throw"],
      ["⛹️‍♀️", "woman bouncing ball athletic ball basketball bouncing championship dribble net player throw woman"],
      ["🏋️", "person lifting weights barbell bodybuilder deadlift lifter lifting person powerlifting weight weightlifter weights workout"],
      ["🏋️‍♂️", "man lifting weights barbell bodybuilder deadlift lifter lifting man powerlifting weight weightlifter weights workout"],
      ["🏋️‍♀️", "woman lifting weights barbell bodybuilder deadlift lifter lifting powerlifting weight weightlifter weights woman workout"],
      ["🚴", "person biking bicycle bicyclist bike biking cycle cyclist person riding sport"],
      ["🚴‍♂️", "man biking bicycle bicyclist bike biking cycle cyclist man riding sport"],
      ["🚴‍♀️", "woman biking bicycle bicyclist bike biking cycle cyclist riding sport woman"],
      ["🚵", "person mountain biking bicycle bicyclist bike biking cycle cyclist mountain person riding sport"],
      ["🚵‍♂️", "man mountain biking bicycle bicyclist bike biking cycle cyclist man mountain riding sport"],
      ["🚵‍♀️", "woman mountain biking bicycle bicyclist bike biking cycle cyclist mountain riding sport woman"],
      ["🤸", "person cartwheeling active cartwheel cartwheeling excited flip gymnastics happy person somersault"],
      ["🤸‍♂️", "man cartwheeling active cartwheel cartwheeling excited flip gymnastics happy man somersault"],
      ["🤸‍♀️", "woman cartwheeling active cartwheel cartwheeling excited flip gymnastics happy somersault woman"],
      ["🤼", "people wrestling combat duel grapple people ring tournament wrestle wrestling"],
      ["🤼‍♂️", "men wrestling combat duel grapple men ring tournament wrestle wrestling"],
      ["🤼‍♀️", "women wrestling combat duel grapple ring tournament women wrestle wrestling"],
      ["🤽", "person playing water polo person playing polo sport swimming water waterpolo"],
      ["🤽‍♂️", "man playing water polo man playing polo sport swimming water waterpolo"],
      ["🤽‍♀️", "woman playing water polo playing polo sport swimming water waterpolo woman"],
      ["🤾", "person playing handball athletics ball catch chuck handball hurl lob person pitch playing sport throw toss"],
      ["🤾‍♂️", "man playing handball athletics ball catch chuck handball hurl lob man pitch playing sport throw toss"],
      ["🤾‍♀️", "woman playing handball athletics ball catch chuck handball hurl lob pitch playing sport throw toss woman"],
      ["🤹", "person juggling act balance balancing handle juggle juggling manage multitask person skill"],
      ["🤹‍♂️", "man juggling act balance balancing handle juggle juggling man manage multitask skill"],
      ["🤹‍♀️", "woman juggling act balance balancing handle juggle juggling manage multitask skill woman"],
      ["🧘", "person in lotus position cross legged legs lotus meditation peace person position relax serenity yoga yogi zen"],
      ["🧘‍♂️", "man in lotus position cross legged legs lotus man meditation peace position relax serenity yoga yogi zen"],
      ["🧘‍♀️", "woman in lotus position cross legged legs lotus meditation peace position relax serenity woman yoga yogi zen"],
      ["🛀", "person taking bath bath bathtub person taking tub"],
      ["🛌", "person in bed bed bedtime good goodnight hotel nap night person sleep tired zzz"],
      ["🧑‍🤝‍🧑", "people holding hands bae bestie bff couple dating flirt friends hand hold people twins"],
      ["👭", "women holding hands bae bestie bff couple dating flirt friends girls hand hold sisters twins women"],
      ["👫", "woman and man holding hands bae bestie bff couple dating flirt friends hand hold man twins woman"],
      ["👬", "men holding hands bae bestie bff boys brothers couple dating flirt friends hand hold men twins"],
      ["💏", "kiss anniversary babe bae couple date dating heart love mwah person romance together xoxo"],
      ["👩‍❤️‍💋‍👨", "kiss: woman, man anniversary babe bae couple date dating heart kiss love man mwah person romance together woman xoxo"],
      ["👨‍❤️‍💋‍👨", "kiss: man, man anniversary babe bae couple date dating heart kiss love man mwah person romance together xoxo"],
      ["👩‍❤️‍💋‍👩", "kiss: woman, woman anniversary babe bae couple date dating heart kiss love mwah person romance together woman xoxo"],
      ["💑", "couple with heart anniversary babe bae couple dating heart kiss love person relationship romance together you"],
      ["👩‍❤️‍👨", "couple with heart: woman, man anniversary babe bae couple dating heart kiss love man person relationship romance together woman you"],
      ["👨‍❤️‍👨", "couple with heart: man, man anniversary babe bae couple dating heart kiss love man person relationship romance together you"],
      ["👩‍❤️‍👩", "couple with heart: woman, woman anniversary babe bae couple dating heart kiss love person relationship romance together woman you"],
      ["👨‍👩‍👦", "family: man, woman, boy boy child family man woman"],
      ["👨‍👩‍👧", "family: man, woman, girl child family girl man woman"],
      ["👨‍👩‍👧‍👦", "family: man, woman, girl, boy boy child family girl man woman"],
      ["👨‍👩‍👦‍👦", "family: man, woman, boy, boy boy child family man woman"],
      ["👨‍👩‍👧‍👧", "family: man, woman, girl, girl child family girl man woman"],
      ["👨‍👨‍👦", "family: man, man, boy boy child family man"],
      ["👨‍👨‍👧", "family: man, man, girl child family girl man"],
      ["👨‍👨‍👧‍👦", "family: man, man, girl, boy boy child family girl man"],
      ["👨‍👨‍👦‍👦", "family: man, man, boy, boy boy child family man"],
      ["👨‍👨‍👧‍👧", "family: man, man, girl, girl child family girl man"],
      ["👩‍👩‍👦", "family: woman, woman, boy boy child family woman"],
      ["👩‍👩‍👧", "family: woman, woman, girl child family girl woman"],
      ["👩‍👩‍👧‍👦", "family: woman, woman, girl, boy boy child family girl woman"],
      ["👩‍👩‍👦‍👦", "family: woman, woman, boy, boy boy child family woman"],
      ["👩‍👩‍👧‍👧", "family: woman, woman, girl, girl child family girl woman"],
      ["👨‍👦", "family: man, boy boy child family man"],
      ["👨‍👦‍👦", "family: man, boy, boy boy child family man"],
      ["👨‍👧", "family: man, girl child family girl man"],
      ["👨‍👧‍👦", "family: man, girl, boy boy child family girl man"],
      ["👨‍👧‍👧", "family: man, girl, girl child family girl man"],
      ["👩‍👦", "family: woman, boy boy child family woman"],
      ["👩‍👦‍👦", "family: woman, boy, boy boy child family woman"],
      ["👩‍👧", "family: woman, girl child family girl woman"],
      ["👩‍👧‍👦", "family: woman, girl, boy boy child family girl woman"],
      ["👩‍👧‍👧", "family: woman, girl, girl child family girl woman"],
      ["🗣️", "speaking head face head silhouette speak speaking"],
      ["👤", "bust in silhouette bust mysterious shadow silhouette"],
      ["👥", "busts in silhouette bff bust busts everyone friend friends people silhouette"],
      ["🫂", "people hugging comfort embrace farewell friendship goodbye hello hug hugging love people thanks"],
      ["👪️", "family child"],
      ["🧑‍🧑‍🧒", "family: adult, adult, child adult child family"],
      ["🧑‍🧑‍🧒‍🧒", "family: adult, adult, child, child adult child family"],
      ["🧑‍🧒", "family: adult, child adult child family"],
      ["🧑‍🧒‍🧒", "family: adult, child, child adult child family"],
      ["👣", "footprints barefoot clothing footprint omw print walk"],
      ["🫆", "fingerprint clue crime detective forensics identity mystery print safety trace"],
    ],
  },
  {
    label: "Animals & nature",
    items: [
      ["🐵", "monkey face animal banana face monkey"],
      ["🐒", "monkey animal banana"],
      ["🦍", "gorilla animal"],
      ["🦧", "orangutan animal ape monkey"],
      ["🐶", "dog face adorbs animal dog face pet puppies puppy"],
      ["🐕️", "dog animal animals dogs pet"],
      ["🦮", "guide dog accessibility animal blind dog guide"],
      ["🐕‍🦺", "service dog accessibility animal assistance dog service"],
      ["🐩", "poodle animal dog fluffy"],
      ["🐺", "wolf animal face"],
      ["🦊", "fox animal face"],
      ["🦝", "raccoon animal curious sly"],
      ["🐱", "cat face animal cat face kitten kitty pet"],
      ["🐈️", "cat animal animals cats kitten pet"],
      ["🐈‍⬛", "black cat animal black cat feline halloween meow unlucky"],
      ["🦁", "lion alpha animal face leo mane order rawr roar safari strong zodiac"],
      ["🐯", "tiger face animal big cat face predator tiger"],
      ["🐅", "tiger animal big cat predator zoo"],
      ["🐆", "leopard animal big cat predator zoo"],
      ["🐴", "horse face animal dressage equine face farm horse horses"],
      ["🫎", "moose alces animal antlers elk mammal"],
      ["🫏", "donkey animal ass burro hinny mammal mule stubborn"],
      ["🐎", "horse animal equestrian farm racehorse racing"],
      ["🦄", "unicorn face"],
      ["🦓", "zebra animal stripe"],
      ["🦌", "deer animal"],
      ["🦬", "bison animal buffalo herd wisent"],
      ["🐮", "cow face animal cow face farm milk moo"],
      ["🐂", "ox animal animals bull farm taurus zodiac"],
      ["🐃", "water buffalo animal buffalo water zoo"],
      ["🐄", "cow animal animals farm milk moo"],
      ["🐷", "pig face animal bacon face farm pig pork"],
      ["🐖", "pig animal bacon farm pork sow"],
      ["🐗", "boar animal pig"],
      ["🐽", "pig nose animal face farm nose pig smell snout"],
      ["🐏", "ram animal aries horns male sheep zodiac zoo"],
      ["🐑", "ewe animal baa farm female fluffy lamb sheep wool"],
      ["🐐", "goat animal capricorn farm milk zodiac"],
      ["🐪", "camel animal desert dromedary hump one"],
      ["🐫", "two-hump camel animal bactrian camel desert hump two two-hump"],
      ["🦙", "llama alpaca animal guanaco vicuña wool"],
      ["🦒", "giraffe animal spots"],
      ["🐘", "elephant animal"],
      ["🦣", "mammoth animal extinction large tusk wooly"],
      ["🦏", "rhinoceros animal"],
      ["🦛", "hippopotamus animal hippo"],
      ["🐭", "mouse face animal face mouse"],
      ["🐁", "mouse animal animals"],
      ["🐀", "rat animal"],
      ["🐹", "hamster animal face pet"],
      ["🐰", "rabbit face animal bunny face pet rabbit"],
      ["🐇", "rabbit animal bunny pet"],
      ["🐿️", "chipmunk animal squirrel"],
      ["🦫", "beaver animal dam teeth"],
      ["🦔", "hedgehog animal spiny"],
      ["🦇", "bat animal vampire"],
      ["🐻", "bear animal face grizzly growl honey"],
      ["🐻‍❄️", "polar bear animal arctic bear polar white"],
      ["🐨", "koala animal australia bear down face marsupial under"],
      ["🐼", "panda animal bamboo face"],
      ["🦥", "sloth lazy slow"],
      ["🦦", "otter animal fishing playful"],
      ["🦨", "skunk animal stink"],
      ["🦘", "kangaroo animal joey jump marsupial"],
      ["🦡", "badger animal honey pester"],
      ["🐾", "paw prints feet paw paws print prints"],
      ["🦃", "turkey bird gobble thanksgiving"],
      ["🐔", "chicken animal bird ornithology"],
      ["🐓", "rooster animal bird ornithology"],
      ["🐣", "hatching chick animal baby bird chick egg hatching"],
      ["🐤", "baby chick animal baby bird chick ornithology"],
      ["🐥", "front-facing baby chick animal baby bird chick front-facing newborn ornithology"],
      ["🐦️", "bird animal ornithology"],
      ["🐧", "penguin animal antarctica bird ornithology"],
      ["🕊️", "dove bird fly ornithology peace"],
      ["🦅", "eagle animal bird ornithology"],
      ["🦆", "duck animal bird ornithology"],
      ["🦢", "swan animal bird cygnet duckling ornithology ugly"],
      ["🦉", "owl animal bird ornithology wise"],
      ["🦤", "dodo animal bird extinction large ornithology"],
      ["🪶", "feather bird flight light plumage"],
      ["🦩", "flamingo animal bird flamboyant ornithology tropical"],
      ["🦚", "peacock animal bird colorful ornithology ostentatious peahen pretty proud"],
      ["🦜", "parrot animal bird ornithology pirate talk"],
      ["🪽", "wing angelic ascend aviation bird fly flying heavenly mythology soar"],
      ["🐦‍⬛", "black bird animal beak bird black caw corvid crow ornithology raven rook"],
      ["🪿", "goose animal bird duck flock fowl gaggle gander geese honk ornithology silly"],
      ["🐦‍🔥", "phoenix ascend ascension emerge fantasy firebird glory immortal rebirth reincarnation reinvent renewal revival revive rise transform"],
      ["🐸", "frog animal face"],
      ["🐊", "crocodile animal zoo"],
      ["🐢", "turtle animal terrapin tortoise"],
      ["🦎", "lizard animal reptile"],
      ["🐍", "snake animal bearer ophiuchus serpent zodiac"],
      ["🐲", "dragon face animal dragon face fairy fairytale tale"],
      ["🐉", "dragon animal fairy fairytale knights tale"],
      ["🦕", "sauropod brachiosaurus brontosaurus dinosaur diplodocus"],
      ["🦖", "T-Rex dinosaur rex t t-rex tyrannosaurus"],
      ["🐳", "spouting whale animal beach face ocean spouting whale"],
      ["🐋", "whale animal beach ocean"],
      ["🐬", "dolphin animal beach flipper ocean"],
      ["🦭", "seal animal lion ocean sea"],
      ["🐟️", "fish animal dinner fishes fishing pisces zodiac"],
      ["🐠", "tropical fish animal fish fishes tropical"],
      ["🐡", "blowfish animal fish"],
      ["🦈", "shark animal fish"],
      ["🐙", "octopus animal creature ocean"],
      ["🐚", "spiral shell animal beach conch sea shell spiral"],
      ["🪸", "coral change climate ocean reef sea"],
      ["🪼", "jellyfish animal aquarium burn invertebrate jelly life marine ocean ouch plankton sea sting stinger tentacles"],
      ["🦀", "crab cancer zodiac"],
      ["🦞", "lobster animal bisque claws seafood"],
      ["🦐", "shrimp food shellfish small"],
      ["🦑", "squid animal food mollusk"],
      ["🦪", "oyster diving pearl"],
      ["🐌", "snail animal escargot garden nature slug"],
      ["🦋", "butterfly insect pretty"],
      ["🐛", "bug animal garden insect"],
      ["🐜", "ant animal garden insect"],
      ["🐝", "honeybee animal bee bumblebee honey insect nature spring"],
      ["🪲", "beetle animal bug insect"],
      ["🐞", "lady beetle animal beetle garden insect lady ladybird ladybug nature"],
      ["🦗", "cricket animal bug grasshopper insect orthoptera"],
      ["🪳", "cockroach animal insect pest roach"],
      ["🕷️", "spider animal insect"],
      ["🕸️", "spider web spider web"],
      ["🦂", "scorpion scorpio scorpius zodiac"],
      ["🦟", "mosquito bite disease fever insect malaria pest virus"],
      ["🪰", "fly animal disease insect maggot pest rotting"],
      ["🪱", "worm animal annelid earthworm parasite"],
      ["🦠", "microbe amoeba bacteria science virus"],
      ["💐", "bouquet anniversary birthday date flower love plant romance"],
      ["🌸", "cherry blossom blossom cherry flower plant spring springtime"],
      ["💮", "white flower flower white"],
      ["🪷", "lotus beauty buddhism calm flower hinduism peace purity serenity"],
      ["🏵️", "rosette plant"],
      ["🌹", "rose beauty elegant flower love plant red valentine"],
      ["🥀", "wilted flower dying flower wilted"],
      ["🌺", "hibiscus flower plant"],
      ["🌻", "sunflower flower outdoors plant sun"],
      ["🌼", "blossom buttercup dandelion flower plant"],
      ["🌷", "tulip blossom flower growth plant"],
      ["🪻", "hyacinth bloom bluebonnet flower indigo lavender lilac lupine plant purple shrub snapdragon spring violet"],
      ["🌱", "seedling plant sapling sprout young"],
      ["🪴", "potted plant decor grow house nurturing plant pot potted"],
      ["🌲", "evergreen tree christmas evergreen forest pine tree"],
      ["🌳", "deciduous tree deciduous forest green habitat shedding tree"],
      ["🌴", "palm tree beach palm plant tree tropical"],
      ["🌵", "cactus desert drought nature plant"],
      ["🌾", "sheaf of rice ear grain grains plant rice sheaf"],
      ["🌿", "herb leaf plant"],
      ["☘️", "shamrock irish plant"],
      ["🍀", "four leaf clover 4 clover four four-leaf irish leaf lucky plant"],
      ["🍁", "maple leaf falling leaf maple"],
      ["🍂", "fallen leaf autumn fall fallen falling leaf"],
      ["🍃", "leaf fluttering in wind blow flutter fluttering leaf wind"],
      ["🪹", "empty nest branch empty home nest nesting"],
      ["🪺", "nest with eggs bird branch egg eggs nest nesting"],
      ["🍄", "mushroom fungus toadstool"],
      ["🪾", "leafless tree bare barren branches dead drought leafless tree trunk winter wood"],
    ],
  },
  {
    label: "Food & drink",
    items: [
      ["🍇", "grapes dionysus fruit grape"],
      ["🍈", "melon cantaloupe fruit"],
      ["🍉", "watermelon fruit"],
      ["🍊", "tangerine c citrus fruit nectarine orange vitamin"],
      ["🍋", "lemon citrus fruit sour"],
      ["🍋‍🟩", "lime acidity citrus cocktail fruit garnish key margarita mojito refreshing salsa sour tangy tequila tropical zest"],
      ["🍌", "banana fruit potassium"],
      ["🍍", "pineapple colada fruit pina tropical"],
      ["🥭", "mango food fruit tropical"],
      ["🍎", "red apple apple diet food fruit health red ripe"],
      ["🍏", "green apple apple fruit green"],
      ["🍐", "pear fruit"],
      ["🍑", "peach fruit"],
      ["🍒", "cherries berries cherry fruit red"],
      ["🍓", "strawberry berry fruit"],
      ["🫐", "blueberries berries berry bilberry blue blueberry food fruit"],
      ["🥝", "kiwi fruit food fruit kiwi"],
      ["🍅", "tomato food fruit vegetable"],
      ["🫒", "olive food"],
      ["🥥", "coconut colada palm piña"],
      ["🥑", "avocado food fruit"],
      ["🍆", "eggplant aubergine vegetable"],
      ["🥔", "potato food vegetable"],
      ["🥕", "carrot food vegetable"],
      ["🌽", "ear of corn corn crops ear farm maize maze"],
      ["🌶️", "hot pepper hot pepper"],
      ["🫑", "bell pepper bell capsicum food pepper vegetable"],
      ["🥒", "cucumber food pickle vegetable"],
      ["🥬", "leafy green bok burgers cabbage choy green kale leafy lettuce salad"],
      ["🥦", "broccoli cabbage wild"],
      ["🧄", "garlic flavoring"],
      ["🧅", "onion flavoring"],
      ["🥜", "peanuts food nut peanut vegetable"],
      ["🫘", "beans food kidney legume small"],
      ["🌰", "chestnut almond plant"],
      ["🫚", "ginger root beer ginger health herb natural root spice"],
      ["🫛", "pea pod beans beanstalk edamame legume pea pod soybean vegetable veggie"],
      ["🍄‍🟫", "brown mushroom food fungi fungus mushroom nature pizza portobello shiitake shroom spore sprout toppings truffle vegetable vegetarian veggie"],
      ["🫜", "root vegetable beet food garden radish root salad turnip vegetable vegetarian"],
      ["🍞", "bread carbs food grain loaf restaurant toast wheat"],
      ["🥐", "croissant bread breakfast crescent food french roll"],
      ["🥖", "baguette bread baguette bread food french"],
      ["🫓", "flatbread arepa bread food gordita lavash naan pita"],
      ["🥨", "pretzel convoluted twisted"],
      ["🥯", "bagel bakery bread breakfast schmear"],
      ["🥞", "pancakes breakfast crêpe food hotcake pancake"],
      ["🧇", "waffle breakfast indecisive iron"],
      ["🧀", "cheese wedge cheese wedge"],
      ["🍖", "meat on bone bone meat"],
      ["🍗", "poultry leg bone chicken drumstick hungry leg poultry turkey"],
      ["🥩", "cut of meat chop cut lambchop meat porkchop red steak"],
      ["🥓", "bacon breakfast food meat"],
      ["🍔", "hamburger burger eat fast food hungry"],
      ["🍟", "french fries fast food french fries"],
      ["🍕", "pizza cheese food hungry pepperoni slice"],
      ["🌭", "hot dog dog frankfurter hot hotdog sausage"],
      ["🥪", "sandwich bread"],
      ["🌮", "taco mexican"],
      ["🌯", "burrito mexican wrap"],
      ["🫔", "tamale food mexican pamonha wrapped"],
      ["🥙", "stuffed flatbread falafel flatbread food gyro kebab stuffed"],
      ["🧆", "falafel chickpea meatball"],
      ["🥚", "egg breakfast food"],
      ["🍳", "cooking breakfast easy egg fry frying over pan restaurant side sunny up"],
      ["🥘", "shallow pan of food casserole food paella pan shallow"],
      ["🍲", "pot of food food pot soup stew"],
      ["🫕", "fondue cheese chocolate food melted pot ski"],
      ["🥣", "bowl with spoon bowl breakfast cereal congee oatmeal porridge spoon"],
      ["🥗", "green salad food green salad"],
      ["🍿", "popcorn corn movie pop"],
      ["🧈", "butter dairy"],
      ["🧂", "salt condiment flavor mad salty shaker taste upset"],
      ["🥫", "canned food can canned food"],
      ["🍱", "bento box bento box food"],
      ["🍘", "rice cracker cracker food rice"],
      ["🍙", "rice ball ball food japanese rice"],
      ["🍚", "cooked rice cooked food rice"],
      ["🍛", "curry rice curry food rice"],
      ["🍜", "steaming bowl bowl chopsticks food noodle pho ramen soup steaming"],
      ["🍝", "spaghetti food meatballs pasta restaurant"],
      ["🍠", "roasted sweet potato food potato roasted sweet"],
      ["🍢", "oden food kebab restaurant seafood skewer stick"],
      ["🍣", "sushi food"],
      ["🍤", "fried shrimp fried prawn shrimp tempura"],
      ["🍥", "fish cake with swirl cake fish food pastry restaurant swirl"],
      ["🥮", "moon cake autumn cake festival moon yuèbǐng"],
      ["🍡", "dango dessert japanese skewer stick sweet"],
      ["🥟", "dumpling empanada gyōza jiaozi pierogi potsticker"],
      ["🥠", "fortune cookie cookie fortune prophecy"],
      ["🥡", "takeout box box chopsticks delivery food oyster pail takeout"],
      ["🍦", "soft ice cream cream dessert food ice icecream restaurant serve soft sweet"],
      ["🍧", "shaved ice dessert ice restaurant shaved sweet"],
      ["🍨", "ice cream cream dessert food ice restaurant sweet"],
      ["🍩", "doughnut breakfast dessert donut food sweet"],
      ["🍪", "cookie chip chocolate dessert sweet"],
      ["🎂", "birthday cake bday birthday cake celebration dessert happy pastry sweet"],
      ["🍰", "shortcake cake dessert pastry slice sweet"],
      ["🧁", "cupcake bakery dessert sprinkles sugar sweet treat"],
      ["🥧", "pie apple filling fruit meat pastry pumpkin slice"],
      ["🍫", "chocolate bar bar candy chocolate dessert halloween sweet tooth"],
      ["🍬", "candy cavities dessert halloween restaurant sweet tooth wrapper"],
      ["🍭", "lollipop candy dessert food restaurant sweet"],
      ["🍮", "custard dessert pudding sweet"],
      ["🍯", "honey pot barrel bear food honey honeypot jar pot sweet"],
      ["🍼", "baby bottle babies baby birth born bottle drink infant milk newborn"],
      ["🥛", "glass of milk drink glass milk"],
      ["☕️", "hot beverage beverage cafe caffeine chai coffee drink hot morning steaming tea"],
      ["🫖", "teapot brew drink food pot tea"],
      ["🍵", "teacup without handle beverage cup drink handle oolong tea teacup"],
      ["🍶", "sake bar beverage bottle cup drink restaurant"],
      ["🍾", "bottle with popping cork bar bottle cork drink popping"],
      ["🍷", "wine glass alcohol bar beverage booze club drink drinking drinks glass restaurant wine"],
      ["🍸️", "cocktail glass alcohol bar booze club cocktail drink drinking drinks glass mad martini men"],
      ["🍹", "tropical drink alcohol bar booze club cocktail drink drinking drinks drunk mai party tai tropical tropics"],
      ["🍺", "beer mug alcohol ale bar beer booze drink drinking drinks mug octoberfest oktoberfest pint stein summer"],
      ["🍻", "clinking beer mugs alcohol bar beer booze bottoms cheers clink clinking drinking drinks mugs"],
      ["🥂", "clinking glasses celebrate clink clinking drink glass glasses"],
      ["🥃", "tumbler glass glass liquor scotch shot tumbler whiskey whisky"],
      ["🫗", "pouring liquid accident drink empty glass liquid oops pour pouring spill water"],
      ["🥤", "cup with straw cup drink juice malt soda soft straw water"],
      ["🧋", "bubble tea boba bubble food milk pearl tea"],
      ["🧃", "beverage box beverage box juice straw sweet"],
      ["🧉", "mate drink"],
      ["🧊", "ice cold cube iceberg"],
      ["🥢", "chopsticks hashi jeotgarak kuaizi"],
      ["🍽️", "fork and knife with plate cooking dinner eat fork knife plate"],
      ["🍴", "fork and knife breakfast breaky cooking cutlery delicious dinner eat feed food fork hungry knife lunch restaurant yum yummy"],
      ["🥄", "spoon eat tableware"],
      ["🔪", "kitchen knife chef cooking hocho kitchen knife tool weapon"],
      ["🫙", "jar condiment container empty nothing sauce store"],
      ["🏺", "amphora aquarius cooking drink jug tool weapon zodiac"],
    ],
  },
  {
    label: "Travel & places",
    items: [
      ["🌍️", "globe showing Europe-Africa africa earth europe europe-africa globe showing world"],
      ["🌎️", "globe showing Americas americas earth globe showing world"],
      ["🌏️", "globe showing Asia-Australia asia asia-australia australia earth globe showing world"],
      ["🌐", "globe with meridians earth globe internet meridians web world worldwide"],
      ["🗺️", "world map map world"],
      ["🗾", "map of Japan japan map"],
      ["🧭", "compass direction magnetic navigation orienteering"],
      ["🏔️", "snow-capped mountain cold mountain snow snow-capped"],
      ["⛰️", "mountain mountain"],
      ["🌋", "volcano eruption mountain nature"],
      ["🗻", "mount fuji fuji mount mountain nature"],
      ["🏕️", "camping camping"],
      ["🏖️", "beach with umbrella beach umbrella"],
      ["🏜️", "desert desert"],
      ["🏝️", "desert island desert island"],
      ["🏞️", "national park national park"],
      ["🏟️", "stadium stadium"],
      ["🏛️", "classical building building classical"],
      ["🏗️", "building construction building construction crane"],
      ["🧱", "brick bricks clay mortar wall"],
      ["🪨", "rock boulder heavy solid stone tough"],
      ["🪵", "wood log lumber timber"],
      ["🛖", "hut home house roundhouse shelter yurt"],
      ["🏘️", "houses house"],
      ["🏚️", "derelict house derelict home house"],
      ["🏠️", "house building country heart home ranch settle simple suburban suburbia where"],
      ["🏡", "house with garden building country garden heart home house ranch settle simple suburban suburbia where"],
      ["🏢", "office building building city cubical job office"],
      ["🏣", "Japanese post office building japanese office post"],
      ["🏤", "post office building european office post"],
      ["🏥", "hospital building doctor medicine"],
      ["🏦", "bank building"],
      ["🏨", "hotel building"],
      ["🏩", "love hotel building hotel love"],
      ["🏪", "convenience store 24 building convenience hours store"],
      ["🏫", "school building"],
      ["🏬", "department store building department store"],
      ["🏭️", "factory building"],
      ["🏯", "Japanese castle building castle japanese"],
      ["🏰", "castle building european"],
      ["💒", "wedding chapel hitched nuptials romance"],
      ["🗼", "Tokyo tower tokyo tower"],
      ["🗽", "Statue of Liberty liberty new ny nyc statue york"],
      ["⛪️", "church bless chapel christian cross religion"],
      ["🕌", "mosque islam masjid muslim religion"],
      ["🛕", "hindu temple hindu temple"],
      ["🕍", "synagogue jew jewish judaism religion temple"],
      ["⛩️", "shinto shrine religion shinto shrine"],
      ["🕋", "kaaba hajj islam muslim religion umrah"],
      ["⛲️", "fountain fountain"],
      ["⛺️", "tent camping"],
      ["🌁", "foggy fog"],
      ["🌃", "night with stars night star stars"],
      ["🏙️", "cityscape city"],
      ["🌄", "sunrise over mountains morning mountains over sun sunrise"],
      ["🌅", "sunrise morning nature sun"],
      ["🌆", "cityscape at dusk at building city cityscape dusk evening landscape sun sunset"],
      ["🌇", "sunset building dusk sun"],
      ["🌉", "bridge at night at bridge night"],
      ["♨️", "hot springs hot hotsprings springs steaming"],
      ["🎠", "carousel horse carousel entertainment horse"],
      ["🛝", "playground slide amusement park play playground playing slide sliding theme"],
      ["🎡", "ferris wheel amusement ferris park theme wheel"],
      ["🎢", "roller coaster amusement coaster park roller theme"],
      ["💈", "barber pole barber cut fresh haircut pole shave"],
      ["🎪", "circus tent circus tent"],
      ["🚂", "locomotive caboose engine railway steam train trains travel"],
      ["🚃", "railway car car electric railway train tram travel trolleybus"],
      ["🚄", "high-speed train high-speed railway shinkansen speed train"],
      ["🚅", "bullet train bullet high-speed nose railway shinkansen speed train travel"],
      ["🚆", "train arrived choo railway"],
      ["🚇️", "metro subway travel"],
      ["🚈", "light rail arrived light monorail rail railway"],
      ["🚉", "station railway train"],
      ["🚊", "tram trolleybus"],
      ["🚝", "monorail vehicle"],
      ["🚞", "mountain railway car mountain railway trip"],
      ["🚋", "tram car bus car tram trolley trolleybus"],
      ["🚌", "bus school vehicle"],
      ["🚍️", "oncoming bus bus cars oncoming"],
      ["🚎", "trolleybus bus tram trolley"],
      ["🚐", "minibus bus drive van vehicle"],
      ["🚑️", "ambulance emergency vehicle"],
      ["🚒", "fire engine engine fire truck"],
      ["🚓", "police car 5–0 car cops patrol police"],
      ["🚔️", "oncoming police car car oncoming police"],
      ["🚕", "taxi cab cabbie car drive vehicle yellow"],
      ["🚖", "oncoming taxi cab cabbie cars drove hail oncoming taxi yellow"],
      ["🚗", "automobile car driving vehicle"],
      ["🚘️", "oncoming automobile automobile car cars drove oncoming vehicle"],
      ["🚙", "sport utility vehicle car drive recreational sport sportutility utility vehicle"],
      ["🛻", "pickup truck automobile car flatbed pick-up pickup transportation truck"],
      ["🚚", "delivery truck car delivery drive truck vehicle"],
      ["🚛", "articulated lorry articulated car drive lorry move semi truck vehicle"],
      ["🚜", "tractor vehicle"],
      ["🏎️", "racing car car racing zoom"],
      ["🏍️", "motorcycle racing"],
      ["🛵", "motor scooter motor scooter"],
      ["🦽", "manual wheelchair accessibility manual wheelchair"],
      ["🦼", "motorized wheelchair accessibility motorized wheelchair"],
      ["🛺", "auto rickshaw auto rickshaw tuk"],
      ["🚲️", "bicycle bike class cycle cycling cyclist gang ride spin spinning"],
      ["🛴", "kick scooter kick scooter"],
      ["🛹", "skateboard board skate skater wheels"],
      ["🛼", "roller skate blades roller skate skates sport"],
      ["🚏", "bus stop bus busstop stop"],
      ["🛣️", "motorway highway road"],
      ["🛤️", "railway track railway track train"],
      ["🛢️", "oil drum drum oil"],
      ["⛽️", "fuel pump diesel fuel fuelpump gas gasoline pump station"],
      ["🛞", "wheel car circle tire turn vehicle"],
      ["🚨", "police car light alarm alert beacon car emergency light police revolving siren"],
      ["🚥", "horizontal traffic light horizontal intersection light signal stop stoplight traffic"],
      ["🚦", "vertical traffic light drove intersection light signal stop stoplight traffic vertical"],
      ["🛑", "stop sign octagonal sign stop"],
      ["🚧", "construction barrier"],
      ["⚓️", "anchor ship tool"],
      ["🛟", "ring buoy buoy float life lifesaver preserver rescue ring safety save saver swim"],
      ["⛵️", "sailboat boat resort sailing sea yacht"],
      ["🛶", "canoe boat"],
      ["🚤", "speedboat billionaire boat lake luxury millionaire summer travel"],
      ["🛳️", "passenger ship passenger ship"],
      ["⛴️", "ferry boat passenger"],
      ["🛥️", "motor boat boat motor motorboat"],
      ["🚢", "ship boat passenger travel"],
      ["✈️", "airplane aeroplane fly flying jet plane travel"],
      ["🛩️", "small airplane aeroplane airplane plane small"],
      ["🛫", "airplane departure aeroplane airplane check-in departure departures plane"],
      ["🛬", "airplane arrival aeroplane airplane arrival arrivals arriving landing plane"],
      ["🪂", "parachute hang-glide parasail skydive"],
      ["💺", "seat chair"],
      ["🚁", "helicopter copter roflcopter travel vehicle"],
      ["🚟", "suspension railway railway suspension"],
      ["🚠", "mountain cableway cable cableway gondola lift mountain ski"],
      ["🚡", "aerial tramway aerial cable car gondola ropeway tramway"],
      ["🛰️", "satellite space"],
      ["🚀", "rocket launch rockets space travel"],
      ["🛸", "flying saucer aliens extra flying saucer terrestrial ufo"],
      ["🛎️", "bellhop bell bell bellhop hotel"],
      ["🧳", "luggage bag packing roller suitcase travel"],
      ["⌛️", "hourglass done done hourglass sand time timer"],
      ["⏳️", "hourglass not done done flowing hourglass hours not sand timer waiting yolo"],
      ["⌚️", "watch clock time"],
      ["⏰️", "alarm clock alarm clock hours hrs late time waiting"],
      ["⏱️", "stopwatch clock time"],
      ["⏲️", "timer clock clock timer"],
      ["🕰️", "mantelpiece clock clock mantelpiece time"],
      ["🕛️", "twelve o’clock 12 12:00 clock o’clock time twelve"],
      ["🕧️", "twelve-thirty 12 12:30 30 clock thirty time twelve"],
      ["🕐️", "one o’clock 1 1:00 clock one o’clock time"],
      ["🕜️", "one-thirty 1 1:30 30 clock one thirty time"],
      ["🕑️", "two o’clock 2 2:00 clock o’clock time two"],
      ["🕝️", "two-thirty 2 2:30 30 clock thirty time two"],
      ["🕒️", "three o’clock 3 3:00 clock o’clock three time"],
      ["🕞️", "three-thirty 3 30 3:30 clock thirty three time"],
      ["🕓️", "four o’clock 4 4:00 clock four o’clock time"],
      ["🕟️", "four-thirty 30 4 4:30 clock four thirty time"],
      ["🕔️", "five o’clock 5 5:00 clock five o’clock time"],
      ["🕠️", "five-thirty 30 5 5:30 clock five thirty time"],
      ["🕕️", "six o’clock 6 6:00 clock o’clock six time"],
      ["🕡️", "six-thirty 30 6 6:30 clock six thirty"],
      ["🕖️", "seven o’clock 0 7 7:00 clock o’clock seven"],
      ["🕢️", "seven-thirty 30 7 7:30 clock seven thirty"],
      ["🕗️", "eight o’clock 8 8:00 clock eight o’clock time"],
      ["🕣️", "eight-thirty 30 8 8:30 clock eight thirty time"],
      ["🕘️", "nine o’clock 9 9:00 clock nine o’clock time"],
      ["🕤️", "nine-thirty 30 9 9:30 clock nine thirty time"],
      ["🕙️", "ten o’clock 0 10 10:00 clock o’clock ten"],
      ["🕥️", "ten-thirty 10 10:30 30 clock ten thirty time"],
      ["🕚️", "eleven o’clock 11 11:00 clock eleven o’clock time"],
      ["🕦️", "eleven-thirty 11 11:30 30 clock eleven thirty time"],
      ["🌑", "new moon dark moon new space"],
      ["🌒", "waxing crescent moon crescent dreams moon space waxing"],
      ["🌓", "first quarter moon first moon quarter space"],
      ["🌔", "waxing gibbous moon gibbous moon space waxing"],
      ["🌕️", "full moon full moon space"],
      ["🌖", "waning gibbous moon gibbous moon space waning"],
      ["🌗", "last quarter moon last moon quarter space"],
      ["🌘", "waning crescent moon crescent moon space waning"],
      ["🌙", "crescent moon crescent moon ramadan space"],
      ["🌚", "new moon face face moon new space"],
      ["🌛", "first quarter moon face face first moon quarter space"],
      ["🌜️", "last quarter moon face dreams face last moon quarter"],
      ["🌡️", "thermometer weather"],
      ["☀️", "sun bright rays space sunny weather"],
      ["🌝", "full moon face bright face full moon"],
      ["🌞", "sun with face beach bright day face heat shine sun sunny sunshine weather"],
      ["🪐", "ringed planet planet ringed saturn saturnine"],
      ["⭐️", "star astronomy medium stars white"],
      ["🌟", "glowing star glittery glow glowing night shining sparkle star win"],
      ["🌠", "shooting star falling night shooting space star"],
      ["🌌", "milky way milky space way"],
      ["☁️", "cloud weather"],
      ["⛅️", "sun behind cloud behind cloud cloudy sun weather"],
      ["⛈️", "cloud with lightning and rain cloud lightning rain thunder thunderstorm"],
      ["🌤️", "sun behind small cloud behind cloud sun weather"],
      ["🌥️", "sun behind large cloud behind cloud sun weather"],
      ["🌦️", "sun behind rain cloud behind cloud rain sun weather"],
      ["🌧️", "cloud with rain cloud rain weather"],
      ["🌨️", "cloud with snow cloud cold snow weather"],
      ["🌩️", "cloud with lightning cloud lightning weather"],
      ["🌪️", "tornado cloud weather whirlwind"],
      ["🌫️", "fog cloud weather"],
      ["🌬️", "wind face blow cloud face wind"],
      ["🌀", "cyclone dizzy hurricane twister typhoon weather"],
      ["🌈", "rainbow gay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia nature pride queer rain trans transgender weather"],
      ["🌂", "closed umbrella closed clothing rain umbrella"],
      ["☂️", "umbrella clothing rain"],
      ["☔️", "umbrella with rain drops clothing drop drops rain umbrella weather"],
      ["⛱️", "umbrella on ground ground rain sun umbrella"],
      ["⚡️", "high voltage danger electric electricity high lightning nature thunder thunderbolt voltage zap"],
      ["❄️", "snowflake cold snow weather"],
      ["☃️", "snowman cold man snow"],
      ["⛄️", "snowman without snow cold man snow snowman"],
      ["☄️", "comet space"],
      ["🔥", "fire af burn flame hot lit litaf tool"],
      ["💧", "droplet cold comic drop nature sad sweat tear water weather"],
      ["🌊", "water wave nature ocean surf surfer surfing water wave"],
    ],
  },
  {
    label: "Activities",
    items: [
      ["🎃", "jack-o-lantern celebration halloween jack lantern pumpkin"],
      ["🎄", "Christmas tree celebration christmas tree"],
      ["🎆", "fireworks boom celebration entertainment yolo"],
      ["🎇", "sparkler boom celebration fireworks sparkle"],
      ["🧨", "firecracker dynamite explosive fire fireworks light pop popping spark"],
      ["✨️", "sparkles * magic sparkle star"],
      ["🎈", "balloon birthday celebrate celebration"],
      ["🎉", "party popper awesome birthday celebrate celebration excited hooray party popper tada woohoo"],
      ["🎊", "confetti ball ball celebrate celebration confetti party woohoo"],
      ["🎋", "tanabata tree banner celebration japanese tanabata tree"],
      ["🎍", "pine decoration bamboo celebration decoration japanese pine plant"],
      ["🎎", "Japanese dolls celebration doll dolls festival japanese"],
      ["🎏", "carp streamer carp celebration streamer"],
      ["🎐", "wind chime bell celebration chime wind"],
      ["🎑", "moon viewing ceremony celebration ceremony moon viewing"],
      ["🧧", "red envelope envelope gift good hóngbāo lai luck money red see"],
      ["🎀", "ribbon celebration"],
      ["🎁", "wrapped gift birthday bow box celebration christmas gift present surprise wrapped"],
      ["🎗️", "reminder ribbon celebration reminder ribbon"],
      ["🎟️", "admission tickets admission ticket tickets"],
      ["🎫", "ticket admission stub"],
      ["🎖️", "military medal award celebration medal military"],
      ["🏆️", "trophy champion champs prize slay sport victory win winning"],
      ["🏅", "sports medal award gold medal sports winner"],
      ["🥇", "1st place medal 1st first gold medal place"],
      ["🥈", "2nd place medal 2nd medal place second silver"],
      ["🥉", "3rd place medal 3rd bronze medal place third"],
      ["⚽️", "soccer ball ball football futbol soccer sport"],
      ["⚾️", "baseball ball sport"],
      ["🥎", "softball ball glove sports underarm"],
      ["🏀", "basketball ball hoop sport"],
      ["🏐", "volleyball ball game"],
      ["🏈", "american football american ball bowl football sport super"],
      ["🏉", "rugby football ball football rugby sport"],
      ["🎾", "tennis ball racquet sport"],
      ["🥏", "flying disc disc flying ultimate"],
      ["🎳", "bowling ball game sport strike"],
      ["🏏", "cricket game ball bat cricket game"],
      ["🏑", "field hockey ball field game hockey stick"],
      ["🏒", "ice hockey game hockey ice puck stick"],
      ["🥍", "lacrosse ball goal sports stick"],
      ["🏓", "ping pong ball bat game paddle ping pingpong pong table tennis"],
      ["🏸", "badminton birdie game racquet shuttlecock"],
      ["🥊", "boxing glove boxing glove"],
      ["🥋", "martial arts uniform arts judo karate martial taekwondo uniform"],
      ["🥅", "goal net goal net"],
      ["⛳️", "flag in hole flag golf hole sport"],
      ["⛸️", "ice skate ice skate skating"],
      ["🎣", "fishing pole entertainment fish fishing pole sport"],
      ["🤿", "diving mask diving mask scuba snorkeling"],
      ["🎽", "running shirt athletics running sash shirt"],
      ["🎿", "skis ski snow sport"],
      ["🛷", "sled luge sledge sleigh snow toboggan"],
      ["🥌", "curling stone curling game rock stone"],
      ["🎯", "bullseye bull dart direct entertainment game hit target"],
      ["🪀", "yo-yo fluctuate toy"],
      ["🪁", "kite fly soar"],
      ["🔫", "water pistol gun handgun pistol revolver tool water weapon"],
      ["🎱", "pool 8 ball 8 8ball ball billiard eight game pool"],
      ["🔮", "crystal ball ball crystal fairy fairytale fantasy fortune future magic tale tool"],
      ["🪄", "magic wand magic magician wand witch wizard"],
      ["🎮️", "video game controller entertainment game video"],
      ["🕹️", "joystick game video videogame"],
      ["🎰", "slot machine casino gamble gambling game machine slot slots"],
      ["🎲", "game die dice die entertainment game"],
      ["🧩", "puzzle piece clue interlocking jigsaw piece puzzle"],
      ["🧸", "teddy bear bear plaything plush stuffed teddy toy"],
      ["🪅", "piñata candy celebrate celebration cinco de festive mayo party pinada pinata"],
      ["🪩", "mirror ball ball dance disco glitter mirror party"],
      ["🪆", "nesting dolls babooshka baboushka babushka doll dolls matryoshka nesting russia"],
      ["♠️", "spade suit card game spade suit"],
      ["♥️", "heart suit card emotion game heart hearts suit"],
      ["♦️", "diamond suit card diamond game suit"],
      ["♣️", "club suit card club clubs game suit"],
      ["♟️", "chess pawn chess dupe expendable pawn"],
      ["🃏", "joker card game wildcard"],
      ["🀄️", "mahjong red dragon dragon game mahjong red"],
      ["🎴", "flower playing cards card cards flower game japanese playing"],
      ["🎭️", "performing arts actor actress art arts entertainment mask performing theater theatre thespian"],
      ["🖼️", "framed picture art frame framed museum painting picture"],
      ["🎨", "artist palette art artist artsy arty colorful creative entertainment museum painter painting palette"],
      ["🧵", "thread needle sewing spool string"],
      ["🪡", "sewing needle embroidery needle sew sewing stitches sutures tailoring thread"],
      ["🧶", "yarn ball crochet knit"],
      ["🪢", "knot cord rope tangled tie twine twist"],
    ],
  },
  {
    label: "Objects",
    items: [
      ["👓️", "glasses clothing eye eyeglasses eyewear"],
      ["🕶️", "sunglasses dark eye eyewear glasses"],
      ["🥽", "goggles dive eye protection scuba swimming welding"],
      ["🥼", "lab coat clothes coat doctor dr experiment jacket lab scientist white"],
      ["🦺", "safety vest emergency safety vest"],
      ["👔", "necktie clothing employed serious shirt tie"],
      ["👕", "t-shirt blue casual clothes clothing collar dressed shirt shopping tshirt weekend"],
      ["👖", "jeans blue casual clothes clothing denim dressed pants shopping trousers weekend"],
      ["🧣", "scarf bundle cold neck up"],
      ["🧤", "gloves hand"],
      ["🧥", "coat brr bundle cold jacket up"],
      ["🧦", "socks stocking"],
      ["👗", "dress clothes clothing dressed fancy shopping"],
      ["👘", "kimono clothing comfortable"],
      ["🥻", "sari clothing dress"],
      ["🩱", "one-piece swimsuit bathing one-piece suit swimsuit"],
      ["🩲", "briefs bathing one-piece suit swimsuit underwear"],
      ["🩳", "shorts bathing pants suit swimsuit underwear"],
      ["👙", "bikini bathing beach clothing pool suit swim"],
      ["👚", "woman’s clothes blouse clothes clothing collar dress dressed lady shirt shopping woman woman’s"],
      ["🪭", "folding hand fan clack clap cool cooling dance fan flirt flutter folding hand hot shy"],
      ["👛", "purse clothes clothing coin dress fancy handbag shopping"],
      ["👜", "handbag bag clothes clothing dress lady purse shopping"],
      ["👝", "clutch bag bag clothes clothing clutch dress handbag pouch purse"],
      ["🛍️", "shopping bags bag bags hotel shopping"],
      ["🎒", "backpack backpacking bag bookbag education rucksack satchel school"],
      ["🩴", "thong sandal beach flip flop sandal sandals shoe thong thongs zōri"],
      ["👞", "man’s shoe brown clothes clothing feet foot kick man man’s shoe shoes shopping"],
      ["👟", "running shoe athletic clothes clothing fast kick running shoe shoes shopping sneaker tennis"],
      ["🥾", "hiking boot backpacking boot brown camping hiking outdoors shoe"],
      ["🥿", "flat shoe ballet comfy flat flats shoe slip-on slipper"],
      ["👠", "high-heeled shoe clothes clothing dress fashion heel heels high-heeled shoe shoes shopping stiletto woman"],
      ["👡", "woman’s sandal clothing sandal shoe woman woman’s"],
      ["🩰", "ballet shoes ballet dance shoes"],
      ["👢", "woman’s boot boot clothes clothing dress shoe shoes shopping woman woman’s"],
      ["🪮", "hair pick afro comb groom hair pick"],
      ["👑", "crown clothing family king medieval queen royal royalty win"],
      ["👒", "woman’s hat clothes clothing garden hat hats party woman woman’s"],
      ["🎩", "top hat clothes clothing fancy formal hat magic top tophat"],
      ["🎓️", "graduation cap cap celebration clothing education graduation hat scholar"],
      ["🧢", "billed cap baseball bent billed cap dad hat"],
      ["🪖", "military helmet army helmet military soldier war warrior"],
      ["⛑️", "rescue worker’s helmet aid cross face hat helmet rescue worker’s"],
      ["📿", "prayer beads beads clothing necklace prayer religion"],
      ["💄", "lipstick cosmetics date makeup"],
      ["💍", "ring diamond engaged engagement married romance shiny sparkling wedding"],
      ["💎", "gem stone diamond engagement gem jewel money romance stone wedding"],
      ["🔇", "muted speaker mute muted quiet silent sound speaker"],
      ["🔈️", "speaker low volume low soft sound speaker volume"],
      ["🔉", "speaker medium volume medium sound speaker volume"],
      ["🔊", "speaker high volume high loud music sound speaker volume"],
      ["📢", "loudspeaker address communication loud public sound"],
      ["📣", "megaphone cheering sound"],
      ["📯", "postal horn horn post postal"],
      ["🔔", "bell break church sound"],
      ["🔕", "bell with slash bell forbidden mute no not prohibited quiet silent slash sound"],
      ["🎼", "musical score music musical note score"],
      ["🎵", "musical note music musical note sound"],
      ["🎶", "musical notes music musical note notes sound"],
      ["🎙️", "studio microphone mic microphone music studio"],
      ["🎚️", "level slider level music slider"],
      ["🎛️", "control knobs control knobs music"],
      ["🎤", "microphone karaoke mic music sing sound"],
      ["🎧️", "headphone earbud sound"],
      ["📻️", "radio entertainment tbt video"],
      ["🎷", "saxophone instrument music sax"],
      ["🪗", "accordion box concertina instrument music squeeze squeezebox"],
      ["🎸", "guitar instrument music strat"],
      ["🎹", "musical keyboard instrument keyboard music musical piano"],
      ["🎺", "trumpet instrument music"],
      ["🎻", "violin instrument music"],
      ["🪕", "banjo music stringed"],
      ["🥁", "drum drumsticks music"],
      ["🪘", "long drum beat conga drum instrument long rhythm"],
      ["🪇", "maracas cha dance instrument music party percussion rattle shake shaker"],
      ["🪈", "flute band fife flautist instrument marching music orchestra piccolo pipe recorder woodwind"],
      ["🪉", "harp cupid instrument love music orchestra"],
      ["📱", "mobile phone cell communication mobile phone telephone"],
      ["📲", "mobile phone with arrow arrow build call cell communication mobile phone receive telephone"],
      ["☎️", "telephone phone"],
      ["📞", "telephone receiver communication phone receiver telephone voip"],
      ["📟️", "pager communication"],
      ["📠", "fax machine communication fax machine"],
      ["🔋", "battery battery"],
      ["🪫", "low battery battery drained electronic energy low power"],
      ["🔌", "electric plug electric electricity plug"],
      ["💻️", "laptop computer office pc personal"],
      ["🖥️", "desktop computer computer desktop monitor"],
      ["🖨️", "printer computer"],
      ["⌨️", "keyboard computer"],
      ["🖱️", "computer mouse computer mouse"],
      ["🖲️", "trackball computer"],
      ["💽", "computer disk computer disk minidisk optical"],
      ["💾", "floppy disk computer disk floppy"],
      ["💿️", "optical disk blu-ray cd computer disk dvd optical"],
      ["📀", "dvd blu-ray cd computer disk optical"],
      ["🧮", "abacus calculation calculator"],
      ["🎥", "movie camera bollywood camera cinema film hollywood movie record"],
      ["🎞️", "film frames cinema film frames movie"],
      ["📽️", "film projector cinema film movie projector video"],
      ["🎬️", "clapper board action board clapper movie"],
      ["📺️", "television tv video"],
      ["📷️", "camera photo selfie snap tbt trip video"],
      ["📸", "camera with flash camera flash video"],
      ["📹️", "video camera camcorder camera tbt video"],
      ["📼", "videocassette old school tape vcr vhs video"],
      ["🔍️", "magnifying glass tilted left glass lab left left-pointing magnifying science search tilted tool"],
      ["🔎", "magnifying glass tilted right contact glass lab magnifying right right-pointing science search tilted tool"],
      ["🕯️", "candle light"],
      ["💡", "light bulb bulb comic electric idea light"],
      ["🔦", "flashlight electric light tool torch"],
      ["🏮", "red paper lantern bar lantern light paper red restaurant"],
      ["🪔", "diya lamp diya lamp light oil"],
      ["📔", "notebook with decorative cover book cover decorated decorative education notebook school writing"],
      ["📕", "closed book book closed education"],
      ["📖", "open book book education fantasy knowledge library novels open reading"],
      ["📗", "green book book education fantasy green library reading"],
      ["📘", "blue book blue book education fantasy library reading"],
      ["📙", "orange book book education fantasy library orange reading"],
      ["📚️", "books book education fantasy knowledge library novels reading school study"],
      ["📓", "notebook notebook"],
      ["📒", "ledger notebook"],
      ["📃", "page with curl curl document page paper"],
      ["📜", "scroll paper"],
      ["📄", "page facing up document facing page paper up"],
      ["📰", "newspaper communication news paper"],
      ["🗞️", "rolled-up newspaper news newspaper paper rolled rolled-up"],
      ["📑", "bookmark tabs bookmark mark marker tabs"],
      ["🔖", "bookmark mark"],
      ["🏷️", "label tag"],
      ["💰️", "money bag bag bank bet billion cash cost dollar gold million money moneybag paid paying pot rich win"],
      ["🪙", "coin dollar euro gold metal money rich silver treasure"],
      ["💴", "yen banknote bank banknote bill currency money note yen"],
      ["💵", "dollar banknote bank banknote bill currency dollar money note"],
      ["💶", "euro banknote 100 bank banknote bill currency euro money note rich"],
      ["💷", "pound banknote bank banknote bill billion cash currency money note pound pounds"],
      ["💸", "money with wings bank banknote bill billion cash dollar fly million money note pay wings"],
      ["💳️", "credit card bank card cash charge credit money pay"],
      ["🧾", "receipt accounting bookkeeping evidence invoice proof"],
      ["💹", "chart increasing with yen bank chart currency graph growth increasing market money rise trend upward yen"],
      ["✉️", "envelope e-mail email letter"],
      ["📧", "e-mail email letter mail"],
      ["📨", "incoming envelope delivering e-mail email envelope incoming letter mail receive sent"],
      ["📩", "envelope with arrow arrow communication down e-mail email envelope letter mail outgoing send sent"],
      ["📤️", "outbox tray box email letter mail outbox sent tray"],
      ["📥️", "inbox tray box email inbox letter mail receive tray zero"],
      ["📦️", "package box communication delivery parcel shipping"],
      ["📫️", "closed mailbox with raised flag closed communication flag mail mailbox postbox raised"],
      ["📪️", "closed mailbox with lowered flag closed flag lowered mail mailbox postbox"],
      ["📬️", "open mailbox with raised flag flag mail mailbox open postbox raised"],
      ["📭️", "open mailbox with lowered flag flag lowered mail mailbox open postbox"],
      ["📮", "postbox mail mailbox"],
      ["🗳️", "ballot box with ballot ballot box"],
      ["✏️", "pencil pencil"],
      ["✒️", "black nib black nib pen"],
      ["🖋️", "fountain pen fountain pen"],
      ["🖊️", "pen ballpoint"],
      ["🖌️", "paintbrush painting"],
      ["🖍️", "crayon crayon"],
      ["📝", "memo communication media notes pencil"],
      ["💼", "briefcase office"],
      ["📁", "file folder file folder"],
      ["📂", "open file folder file folder open"],
      ["🗂️", "card index dividers card dividers index"],
      ["📅", "calendar date"],
      ["📆", "tear-off calendar calendar tear-off"],
      ["🗒️", "spiral notepad note notepad pad spiral"],
      ["🗓️", "spiral calendar calendar pad spiral"],
      ["📇", "card index card index old rolodex school"],
      ["📈", "chart increasing chart data graph growth increasing right trend up upward"],
      ["📉", "chart decreasing chart data decreasing down downward graph negative trend"],
      ["📊", "bar chart bar chart data graph"],
      ["📋️", "clipboard do list notes"],
      ["📌", "pushpin collage pin"],
      ["📍", "round pushpin location map pin pushpin round"],
      ["📎", "paperclip paperclip"],
      ["🖇️", "linked paperclips link linked paperclip paperclips"],
      ["📏", "straight ruler angle edge math ruler straight straightedge"],
      ["📐", "triangular ruler angle math rule ruler set slide triangle triangular"],
      ["✂️", "scissors cut cutting paper tool"],
      ["🗃️", "card file box box card file"],
      ["🗄️", "file cabinet cabinet file filing paper"],
      ["🗑️", "wastebasket can garbage trash waste"],
      ["🔒️", "locked closed lock private"],
      ["🔓️", "unlocked cracked lock open unlock"],
      ["🔏", "locked with pen ink lock locked nib pen privacy"],
      ["🔐", "locked with key bike closed key lock locked secure"],
      ["🔑", "key keys lock major password unlock"],
      ["🗝️", "old key clue key lock old"],
      ["🔨", "hammer home improvement repairs tool"],
      ["🪓", "axe ax chop hatchet split wood"],
      ["⛏️", "pick hammer mining tool"],
      ["⚒️", "hammer and pick hammer pick tool"],
      ["🛠️", "hammer and wrench hammer spanner tool wrench"],
      ["🗡️", "dagger knife weapon"],
      ["⚔️", "crossed swords crossed swords weapon"],
      ["💣️", "bomb boom comic dangerous explosion hot"],
      ["🪃", "boomerang rebound repercussion weapon"],
      ["🏹", "bow and arrow archer archery arrow bow sagittarius tool weapon zodiac"],
      ["🛡️", "shield weapon"],
      ["🪚", "carpentry saw carpenter carpentry cut lumber saw tool trim"],
      ["🔧", "wrench home improvement spanner tool"],
      ["🪛", "screwdriver flathead handy screw tool"],
      ["🔩", "nut and bolt bolt home improvement nut tool"],
      ["⚙️", "gear cog cogwheel tool"],
      ["🗜️", "clamp compress tool vice"],
      ["⚖️", "balance scale balance justice libra scale scales tool weight zodiac"],
      ["🦯", "white cane accessibility blind cane probing white"],
      ["🔗", "link links"],
      ["⛓️‍💥", "broken chain break breaking broken chain cuffs freedom"],
      ["⛓️", "chains chain"],
      ["🪝", "hook catch crook curve ensnare point selling"],
      ["🧰", "toolbox box chest mechanic red tool"],
      ["🧲", "magnet attraction horseshoe magnetic negative positive shape u"],
      ["🪜", "ladder climb rung step"],
      ["🪏", "shovel bury dig garden hole plant scoop snow spade"],
      ["⚗️", "alembic chemistry tool"],
      ["🧪", "test tube chemist chemistry experiment lab science test tube"],
      ["🧫", "petri dish bacteria biologist biology culture dish lab petri"],
      ["🧬", "dna biologist evolution gene genetics life"],
      ["🔬", "microscope experiment lab science tool"],
      ["🔭", "telescope contact extraterrestrial science tool"],
      ["📡", "satellite antenna aliens antenna contact dish satellite science"],
      ["💉", "syringe doctor flu medicine needle shot sick tool vaccination"],
      ["🩸", "drop of blood bleed blood donation drop injury medicine menstruation"],
      ["💊", "pill doctor drugs medicated medicine pills sick vitamin"],
      ["🩹", "adhesive bandage adhesive bandage"],
      ["🩼", "crutch aid cane disability help hurt injured mobility stick"],
      ["🩺", "stethoscope doctor heart medicine"],
      ["🩻", "x-ray bones doctor medical skeleton skull xray"],
      ["🚪", "door back closet front"],
      ["🛗", "elevator accessibility hoist lift"],
      ["🪞", "mirror makeup reflection reflector speculum"],
      ["🪟", "window air frame fresh opening transparent view"],
      ["🛏️", "bed hotel sleep"],
      ["🛋️", "couch and lamp couch hotel lamp"],
      ["🪑", "chair seat sit"],
      ["🚽", "toilet bathroom"],
      ["🪠", "plunger cup force plumber poop suction toilet"],
      ["🚿", "shower water"],
      ["🛁", "bathtub bath"],
      ["🪤", "mouse trap bait cheese lure mouse mousetrap snare trap"],
      ["🪒", "razor sharp shave"],
      ["🧴", "lotion bottle bottle lotion moisturizer shampoo sunscreen"],
      ["🧷", "safety pin diaper pin punk rock safety"],
      ["🧹", "broom cleaning sweeping witch"],
      ["🧺", "basket farming laundry picnic"],
      ["🧻", "roll of paper paper roll toilet towels"],
      ["🪣", "bucket cask pail vat"],
      ["🧼", "soap bar bathing clean cleaning lather soapdish"],
      ["🫧", "bubbles bubble burp clean floating pearl soap underwater"],
      ["🪥", "toothbrush bathroom brush clean dental hygiene teeth toiletry"],
      ["🧽", "sponge absorbing cleaning porous soak"],
      ["🧯", "fire extinguisher extinguish extinguisher fire quench"],
      ["🛒", "shopping cart cart shopping trolley"],
      ["🚬", "cigarette smoking"],
      ["⚰️", "coffin dead death vampire"],
      ["🪦", "headstone cemetery dead grave graveyard memorial rip tomb tombstone"],
      ["⚱️", "funeral urn ashes death funeral urn"],
      ["🧿", "nazar amulet amulet bead blue charm evil-eye nazar talisman"],
      ["🪬", "hamsa amulet fatima fortune guide hand mary miriam palm protect protection"],
      ["🗿", "moai face moyai statue stoneface travel"],
      ["🪧", "placard card demonstration notice picket plaque protest sign"],
      ["🪪", "identification card card credentials document id identification license security"],
    ],
  },
  {
    label: "Symbols",
    items: [
      ["🏧", "ATM sign atm automated bank cash money sign teller"],
      ["🚮", "litter in bin sign bin litter litterbin sign"],
      ["🚰", "potable water drinking potable water"],
      ["♿️", "wheelchair symbol access handicap symbol wheelchair"],
      ["🚹️", "men’s room bathroom lavatory man men’s restroom room toilet wc"],
      ["🚺️", "women’s room bathroom lavatory restroom room toilet wc woman women’s"],
      ["🚻", "restroom bathroom lavatory toilet wc"],
      ["🚼️", "baby symbol baby changing symbol"],
      ["🚾", "water closet bathroom closet lavatory restroom toilet water wc"],
      ["🛂", "passport control control passport"],
      ["🛃", "customs packing"],
      ["🛄", "baggage claim arrived baggage bags case checked claim journey packing plane ready travel trip"],
      ["🛅", "left luggage baggage case left locker luggage"],
      ["⚠️", "warning caution"],
      ["🚸", "children crossing child children crossing pedestrian traffic"],
      ["⛔️", "no entry do entry fail forbidden no not pass prohibited traffic"],
      ["🚫", "prohibited entry forbidden no not smoke"],
      ["🚳", "no bicycles bicycle bicycles bike forbidden no not prohibited"],
      ["🚭️", "no smoking forbidden no not prohibited smoke smoking"],
      ["🚯", "no littering forbidden litter littering no not prohibited"],
      ["🚱", "non-potable water dry non-drinking non-potable prohibited water"],
      ["🚷", "no pedestrians forbidden no not pedestrian pedestrians prohibited"],
      ["📵", "no mobile phones cell forbidden mobile no not phone phones prohibited telephone"],
      ["🔞", "no one under eighteen 18 age eighteen forbidden no not one prohibited restriction underage"],
      ["☢️", "radioactive sign"],
      ["☣️", "biohazard sign"],
      ["⬆️", "up arrow arrow cardinal direction north up"],
      ["↗️", "up-right arrow arrow direction intercardinal northeast up-right"],
      ["➡️", "right arrow arrow cardinal direction east right"],
      ["↘️", "down-right arrow arrow direction down-right intercardinal southeast"],
      ["⬇️", "down arrow arrow cardinal direction down south"],
      ["↙️", "down-left arrow arrow direction down-left intercardinal southwest"],
      ["⬅️", "left arrow arrow cardinal direction left west"],
      ["↖️", "up-left arrow arrow direction intercardinal northwest up-left"],
      ["↕️", "up-down arrow arrow up-down"],
      ["↔️", "left-right arrow arrow left-right"],
      ["↩️", "right arrow curving left arrow curving left right"],
      ["↪️", "left arrow curving right arrow curving left right"],
      ["⤴️", "right arrow curving up arrow curving right up"],
      ["⤵️", "right arrow curving down arrow curving down right"],
      ["🔃", "clockwise vertical arrows arrow arrows clockwise refresh reload vertical"],
      ["🔄", "counterclockwise arrows button again anticlockwise arrow arrows button counterclockwise deja refresh rewindershins vu"],
      ["🔙", "BACK arrow arrow back"],
      ["🔚", "END arrow arrow end"],
      ["🔛", "ON! arrow arrow mark on!"],
      ["🔜", "SOON arrow arrow brb omw soon"],
      ["🔝", "TOP arrow arrow homie top up"],
      ["🛐", "place of worship place pray religion worship"],
      ["⚛️", "atom symbol atheist atom symbol"],
      ["🕉️", "om hindu religion"],
      ["✡️", "star of David david jew jewish judaism religion star"],
      ["☸️", "wheel of dharma buddhist dharma religion wheel"],
      ["☯️", "yin yang difficult lives religion tao taoist total yang yin yinyang"],
      ["✝️", "latin cross christ christian cross latin religion"],
      ["☦️", "orthodox cross christian cross orthodox religion"],
      ["☪️", "star and crescent crescent islam muslim ramadan religion star"],
      ["☮️", "peace symbol healing peace peaceful symbol"],
      ["🕎", "menorah candelabrum candlestick hanukkah jewish judaism religion"],
      ["🔯", "dotted six-pointed star dotted fortune jewish judaism six-pointed star"],
      ["🪯", "khanda deg fateh khalsa religion sikh sikhism tegh"],
      ["♈️", "Aries aries horoscope ram zodiac"],
      ["♉️", "Taurus bull horoscope ox taurus zodiac"],
      ["♊️", "Gemini gemini horoscope twins zodiac"],
      ["♋️", "Cancer cancer crab horoscope zodiac"],
      ["♌️", "Leo horoscope leo lion zodiac"],
      ["♍️", "Virgo horoscope virgo zodiac"],
      ["♎️", "Libra balance horoscope justice libra scales zodiac"],
      ["♏️", "Scorpio horoscope scorpio scorpion scorpius zodiac"],
      ["♐️", "Sagittarius archer horoscope sagittarius zodiac"],
      ["♑️", "Capricorn capricorn goat horoscope zodiac"],
      ["♒️", "Aquarius aquarius bearer horoscope water zodiac"],
      ["♓️", "Pisces fish horoscope pisces zodiac"],
      ["⛎️", "Ophiuchus bearer ophiuchus serpent snake zodiac"],
      ["🔀", "shuffle tracks button arrow button crossed shuffle tracks"],
      ["🔁", "repeat button arrow button clockwise repeat"],
      ["🔂", "repeat single button arrow button clockwise once repeat single"],
      ["▶️", "play button arrow button play right triangle"],
      ["⏩️", "fast-forward button arrow button double fast fast-forward forward"],
      ["⏭️", "next track button arrow button next scene track triangle"],
      ["⏯️", "play or pause button arrow button pause play right triangle"],
      ["◀️", "reverse button arrow button left reverse triangle"],
      ["⏪️", "fast reverse button arrow button double fast reverse rewind"],
      ["⏮️", "last track button arrow button last previous scene track triangle"],
      ["🔼", "upwards button arrow button red up upwards"],
      ["⏫️", "fast up button arrow button double fast up"],
      ["🔽", "downwards button arrow button down downwards red"],
      ["⏬️", "fast down button arrow button double down fast"],
      ["⏸️", "pause button bar button double pause vertical"],
      ["⏹️", "stop button button square stop"],
      ["⏺️", "record button button circle record"],
      ["⏏️", "eject button button eject"],
      ["🎦", "cinema camera film movie"],
      ["🔅", "dim button brightness button dim low"],
      ["🔆", "bright button bright brightness button light"],
      ["📶", "antenna bars antenna bar bars cell communication mobile phone signal telephone"],
      ["🛜", "wireless broadband computer connectivity hotspot internet network router smartphone wi-fi wifi wlan"],
      ["📳", "vibration mode cell communication mobile mode phone telephone vibration"],
      ["📴", "mobile phone off cell mobile off phone telephone"],
      ["♀️", "female sign female sign woman"],
      ["♂️", "male sign male man sign"],
      ["⚧️", "transgender symbol symbol transgender"],
      ["✖️", "multiply cancel multiplication sign x ×"],
      ["➕️", "plus +"],
      ["➖️", "minus - heavy math sign −"],
      ["➗️", "divide division heavy math sign ÷"],
      ["🟰", "heavy equals sign answer equal equality equals heavy math sign"],
      ["♾️", "infinity forever unbounded universal"],
      ["‼️", "double exclamation mark ! !! bangbang double exclamation mark punctuation"],
      ["⁉️", "exclamation question mark ! !? ? exclamation interrobang mark punctuation question"],
      ["❓️", "red question mark ? mark punctuation question red"],
      ["❔️", "white question mark ? mark outlined punctuation question white"],
      ["❕️", "white exclamation mark ! exclamation mark outlined punctuation white"],
      ["❗️", "red exclamation mark ! exclamation mark punctuation red"],
      ["〰️", "wavy dash dash punctuation wavy"],
      ["💱", "currency exchange bank currency exchange money"],
      ["💲", "heavy dollar sign billion cash charge currency dollar heavy million money pay sign"],
      ["⚕️", "medical symbol aesculapius medical medicine staff symbol"],
      ["♻️", "recycling symbol recycle recycling symbol"],
      ["⚜️", "fleur-de-lis knights"],
      ["🔱", "trident emblem anchor emblem poseidon ship tool trident"],
      ["📛", "name badge badge name"],
      ["🔰", "Japanese symbol for beginner beginner chevron green japanese leaf symbol tool yellow"],
      ["⭕️", "hollow red circle circle heavy hollow large o red"],
      ["✅️", "check mark button button check checked checkmark complete completed done fixed mark tick ✓"],
      ["☑️", "check box with check ballot box check checked done off tick ✓"],
      ["✔️", "check mark check checked checkmark done heavy mark tick ✓"],
      ["❌️", "cross mark cancel cross mark multiplication multiply x ×"],
      ["❎️", "cross mark button button cross mark multiplication multiply square x ×"],
      ["➰️", "curly loop curl curly loop"],
      ["➿️", "double curly loop curl curly double loop"],
      ["〽️", "part alternation mark alternation mark part"],
      ["✳️", "eight-spoked asterisk * asterisk eight-spoked"],
      ["✴️", "eight-pointed star * eight-pointed star"],
      ["❇️", "sparkle *"],
      ["©️", "copyright c"],
      ["®️", "registered r"],
      ["™️", "trade mark mark tm trade trademark"],
      ["🫟", "splatter drip holi ink liquid mess paint spill stain"],
      ["#️⃣", "keycap: # keycap"],
      ["*️⃣", "keycap: * keycap"],
      ["0️⃣", "keycap: 0 keycap"],
      ["1️⃣", "keycap: 1 keycap"],
      ["2️⃣", "keycap: 2 keycap"],
      ["3️⃣", "keycap: 3 keycap"],
      ["4️⃣", "keycap: 4 keycap"],
      ["5️⃣", "keycap: 5 keycap"],
      ["6️⃣", "keycap: 6 keycap"],
      ["7️⃣", "keycap: 7 keycap"],
      ["8️⃣", "keycap: 8 keycap"],
      ["9️⃣", "keycap: 9 keycap"],
      ["🔟", "keycap: 10 keycap"],
      ["🔠", "input latin uppercase abcd input latin letters uppercase"],
      ["🔡", "input latin lowercase abcd input latin letters lowercase"],
      ["🔢", "input numbers 1234 input numbers"],
      ["🔣", "input symbols % & input symbols ♪ 〒"],
      ["🔤", "input latin letters abc alphabet input latin letters"],
      ["🅰️", "A button (blood type) blood button type"],
      ["🆎", "AB button (blood type) ab blood button type"],
      ["🅱️", "B button (blood type) b blood button type"],
      ["🆑", "CL button button cl"],
      ["🆒", "COOL button button cool"],
      ["🆓", "FREE button button free"],
      ["ℹ️", "information i"],
      ["🆔", "ID button button id identity"],
      ["Ⓜ️", "circled M circle circled m"],
      ["🆕", "NEW button button new"],
      ["🆖", "NG button button ng"],
      ["🅾️", "O button (blood type) blood button o type"],
      ["🆗", "OK button button ok okay"],
      ["🅿️", "P button button p parking"],
      ["🆘", "SOS button button help sos"],
      ["🆙", "UP! button button mark up up!"],
      ["🆚", "VS button button versus vs"],
      ["🈁", "Japanese “here” button button here japanese katakana"],
      ["🈂️", "Japanese “service charge” button button charge japanese katakana service"],
      ["🈷️", "Japanese “monthly amount” button amount button ideograph japanese monthly"],
      ["🈶", "Japanese “not free of charge” button button charge free ideograph japanese not"],
      ["🈯️", "Japanese “reserved” button button ideograph japanese reserved"],
      ["🉐", "Japanese “bargain” button bargain button ideograph japanese"],
      ["🈹", "Japanese “discount” button button discount ideograph japanese"],
      ["🈚️", "Japanese “free of charge” button button charge free ideograph japanese"],
      ["🈲", "Japanese “prohibited” button button ideograph japanese prohibited"],
      ["🉑", "Japanese “acceptable” button acceptable button ideograph japanese"],
      ["🈸", "Japanese “application” button application button ideograph japanese"],
      ["🈴", "Japanese “passing grade” button button grade ideograph japanese passing"],
      ["🈳", "Japanese “vacancy” button button ideograph japanese vacancy"],
      ["㊗️", "Japanese “congratulations” button button congratulations ideograph japanese"],
      ["㊙️", "Japanese “secret” button button ideograph japanese secret"],
      ["🈺", "Japanese “open for business” button business button ideograph japanese open"],
      ["🈵", "Japanese “no vacancy” button button ideograph japanese no vacancy"],
      ["🔴", "red circle circle geometric red"],
      ["🟠", "orange circle circle orange"],
      ["🟡", "yellow circle circle yellow"],
      ["🟢", "green circle circle green"],
      ["🔵", "blue circle blue circle geometric"],
      ["🟣", "purple circle circle purple"],
      ["🟤", "brown circle brown circle"],
      ["⚫️", "black circle black circle geometric"],
      ["⚪️", "white circle circle geometric white"],
      ["🟥", "red square card penalty red square"],
      ["🟧", "orange square orange square"],
      ["🟨", "yellow square card penalty square yellow"],
      ["🟩", "green square green square"],
      ["🟦", "blue square blue square"],
      ["🟪", "purple square purple square"],
      ["🟫", "brown square brown square"],
      ["⬛️", "black large square black geometric large square"],
      ["⬜️", "white large square geometric large square white"],
      ["◼️", "black medium square black geometric medium square"],
      ["◻️", "white medium square geometric medium square white"],
      ["◾️", "black medium-small square black geometric medium-small square"],
      ["◽️", "white medium-small square geometric medium-small square white"],
      ["▪️", "black small square black geometric small square"],
      ["▫️", "white small square geometric small square white"],
      ["🔶", "large orange diamond diamond geometric large orange"],
      ["🔷", "large blue diamond blue diamond geometric large"],
      ["🔸", "small orange diamond diamond geometric orange small"],
      ["🔹", "small blue diamond blue diamond geometric small"],
      ["🔺", "red triangle pointed up geometric pointed red triangle up"],
      ["🔻", "red triangle pointed down down geometric pointed red triangle"],
      ["💠", "diamond with a dot comic diamond dot geometric"],
      ["🔘", "radio button button geometric radio"],
      ["🔳", "white square button button geometric outlined square white"],
      ["🔲", "black square button black button geometric square"],
    ],
  },
  {
    label: "Flags",
    items: [
      ["🏁", "chequered flag checkered chequered finish flag flags game race racing sport win"],
      ["🚩", "triangular flag construction flag golf post triangular"],
      ["🎌", "crossed flags celebration cross crossed flags japanese"],
      ["🏴", "black flag black flag waving"],
      ["🏳️", "white flag flag waving white"],
      ["🏳️‍🌈", "rainbow flag bisexual flag gay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia pride queer rainbow trans transgender"],
      ["🏳️‍⚧️", "transgender flag blue flag light pink transgender white"],
      ["🏴‍☠️", "pirate flag flag jolly pirate plunder roger treasure"],
      ["🇦🇨", "flag: Ascension Island AC flag"],
      ["🇦🇩", "flag: Andorra AD flag"],
      ["🇦🇪", "flag: United Arab Emirates AE flag"],
      ["🇦🇫", "flag: Afghanistan AF flag"],
      ["🇦🇬", "flag: Antigua & Barbuda AG flag"],
      ["🇦🇮", "flag: Anguilla AI flag"],
      ["🇦🇱", "flag: Albania AL flag"],
      ["🇦🇲", "flag: Armenia AM flag"],
      ["🇦🇴", "flag: Angola AO flag"],
      ["🇦🇶", "flag: Antarctica AQ flag"],
      ["🇦🇷", "flag: Argentina AR flag"],
      ["🇦🇸", "flag: American Samoa AS flag"],
      ["🇦🇹", "flag: Austria AT flag"],
      ["🇦🇺", "flag: Australia AU flag"],
      ["🇦🇼", "flag: Aruba AW flag"],
      ["🇦🇽", "flag: Åland Islands AX flag"],
      ["🇦🇿", "flag: Azerbaijan AZ flag"],
      ["🇧🇦", "flag: Bosnia & Herzegovina BA flag"],
      ["🇧🇧", "flag: Barbados BB flag"],
      ["🇧🇩", "flag: Bangladesh BD flag"],
      ["🇧🇪", "flag: Belgium BE flag"],
      ["🇧🇫", "flag: Burkina Faso BF flag"],
      ["🇧🇬", "flag: Bulgaria BG flag"],
      ["🇧🇭", "flag: Bahrain BH flag"],
      ["🇧🇮", "flag: Burundi BI flag"],
      ["🇧🇯", "flag: Benin BJ flag"],
      ["🇧🇱", "flag: St. Barthélemy BL flag"],
      ["🇧🇲", "flag: Bermuda BM flag"],
      ["🇧🇳", "flag: Brunei BN flag"],
      ["🇧🇴", "flag: Bolivia BO flag"],
      ["🇧🇶", "flag: Caribbean Netherlands BQ flag"],
      ["🇧🇷", "flag: Brazil BR flag"],
      ["🇧🇸", "flag: Bahamas BS flag"],
      ["🇧🇹", "flag: Bhutan BT flag"],
      ["🇧🇻", "flag: Bouvet Island BV flag"],
      ["🇧🇼", "flag: Botswana BW flag"],
      ["🇧🇾", "flag: Belarus BY flag"],
      ["🇧🇿", "flag: Belize BZ flag"],
      ["🇨🇦", "flag: Canada CA flag"],
      ["🇨🇨", "flag: Cocos (Keeling) Islands CC flag"],
      ["🇨🇩", "flag: Congo - Kinshasa CD flag"],
      ["🇨🇫", "flag: Central African Republic CF flag"],
      ["🇨🇬", "flag: Congo - Brazzaville CG flag"],
      ["🇨🇭", "flag: Switzerland CH flag"],
      ["🇨🇮", "flag: Côte d’Ivoire CI flag"],
      ["🇨🇰", "flag: Cook Islands CK flag"],
      ["🇨🇱", "flag: Chile CL flag"],
      ["🇨🇲", "flag: Cameroon CM flag"],
      ["🇨🇳", "flag: China CN flag"],
      ["🇨🇴", "flag: Colombia CO flag"],
      ["🇨🇵", "flag: Clipperton Island CP flag"],
      ["🇨🇶", "flag: Sark CQ flag"],
      ["🇨🇷", "flag: Costa Rica CR flag"],
      ["🇨🇺", "flag: Cuba CU flag"],
      ["🇨🇻", "flag: Cape Verde CV flag"],
      ["🇨🇼", "flag: Curaçao CW flag"],
      ["🇨🇽", "flag: Christmas Island CX flag"],
      ["🇨🇾", "flag: Cyprus CY flag"],
      ["🇨🇿", "flag: Czechia CZ flag"],
      ["🇩🇪", "flag: Germany DE flag"],
      ["🇩🇬", "flag: Diego Garcia DG flag"],
      ["🇩🇯", "flag: Djibouti DJ flag"],
      ["🇩🇰", "flag: Denmark DK flag"],
      ["🇩🇲", "flag: Dominica DM flag"],
      ["🇩🇴", "flag: Dominican Republic DO flag"],
      ["🇩🇿", "flag: Algeria DZ flag"],
      ["🇪🇦", "flag: Ceuta & Melilla EA flag"],
      ["🇪🇨", "flag: Ecuador EC flag"],
      ["🇪🇪", "flag: Estonia EE flag"],
      ["🇪🇬", "flag: Egypt EG flag"],
      ["🇪🇭", "flag: Western Sahara EH flag"],
      ["🇪🇷", "flag: Eritrea ER flag"],
      ["🇪🇸", "flag: Spain ES flag"],
      ["🇪🇹", "flag: Ethiopia ET flag"],
      ["🇪🇺", "flag: European Union EU flag"],
      ["🇫🇮", "flag: Finland FI flag"],
      ["🇫🇯", "flag: Fiji FJ flag"],
      ["🇫🇰", "flag: Falkland Islands FK flag"],
      ["🇫🇲", "flag: Micronesia FM flag"],
      ["🇫🇴", "flag: Faroe Islands FO flag"],
      ["🇫🇷", "flag: France FR flag"],
      ["🇬🇦", "flag: Gabon GA flag"],
      ["🇬🇧", "flag: United Kingdom GB flag"],
      ["🇬🇩", "flag: Grenada GD flag"],
      ["🇬🇪", "flag: Georgia GE flag"],
      ["🇬🇫", "flag: French Guiana GF flag"],
      ["🇬🇬", "flag: Guernsey GG flag"],
      ["🇬🇭", "flag: Ghana GH flag"],
      ["🇬🇮", "flag: Gibraltar GI flag"],
      ["🇬🇱", "flag: Greenland GL flag"],
      ["🇬🇲", "flag: Gambia GM flag"],
      ["🇬🇳", "flag: Guinea GN flag"],
      ["🇬🇵", "flag: Guadeloupe GP flag"],
      ["🇬🇶", "flag: Equatorial Guinea GQ flag"],
      ["🇬🇷", "flag: Greece GR flag"],
      ["🇬🇸", "flag: South Georgia & South Sandwich Islands GS flag"],
      ["🇬🇹", "flag: Guatemala GT flag"],
      ["🇬🇺", "flag: Guam GU flag"],
      ["🇬🇼", "flag: Guinea-Bissau GW flag"],
      ["🇬🇾", "flag: Guyana GY flag"],
      ["🇭🇰", "flag: Hong Kong SAR China HK flag"],
      ["🇭🇲", "flag: Heard & McDonald Islands HM flag"],
      ["🇭🇳", "flag: Honduras HN flag"],
      ["🇭🇷", "flag: Croatia HR flag"],
      ["🇭🇹", "flag: Haiti HT flag"],
      ["🇭🇺", "flag: Hungary HU flag"],
      ["🇮🇨", "flag: Canary Islands IC flag"],
      ["🇮🇩", "flag: Indonesia ID flag"],
      ["🇮🇪", "flag: Ireland IE flag"],
      ["🇮🇱", "flag: Israel IL flag"],
      ["🇮🇲", "flag: Isle of Man IM flag"],
      ["🇮🇳", "flag: India IN flag"],
      ["🇮🇴", "flag: British Indian Ocean Territory IO flag"],
      ["🇮🇶", "flag: Iraq IQ flag"],
      ["🇮🇷", "flag: Iran IR flag"],
      ["🇮🇸", "flag: Iceland IS flag"],
      ["🇮🇹", "flag: Italy IT flag"],
      ["🇯🇪", "flag: Jersey JE flag"],
      ["🇯🇲", "flag: Jamaica JM flag"],
      ["🇯🇴", "flag: Jordan JO flag"],
      ["🇯🇵", "flag: Japan JP flag"],
      ["🇰🇪", "flag: Kenya KE flag"],
      ["🇰🇬", "flag: Kyrgyzstan KG flag"],
      ["🇰🇭", "flag: Cambodia KH flag"],
      ["🇰🇮", "flag: Kiribati KI flag"],
      ["🇰🇲", "flag: Comoros KM flag"],
      ["🇰🇳", "flag: St. Kitts & Nevis KN flag"],
      ["🇰🇵", "flag: North Korea KP flag"],
      ["🇰🇷", "flag: South Korea KR flag"],
      ["🇰🇼", "flag: Kuwait KW flag"],
      ["🇰🇾", "flag: Cayman Islands KY flag"],
      ["🇰🇿", "flag: Kazakhstan KZ flag"],
      ["🇱🇦", "flag: Laos LA flag"],
      ["🇱🇧", "flag: Lebanon LB flag"],
      ["🇱🇨", "flag: St. Lucia LC flag"],
      ["🇱🇮", "flag: Liechtenstein LI flag"],
      ["🇱🇰", "flag: Sri Lanka LK flag"],
      ["🇱🇷", "flag: Liberia LR flag"],
      ["🇱🇸", "flag: Lesotho LS flag"],
      ["🇱🇹", "flag: Lithuania LT flag"],
      ["🇱🇺", "flag: Luxembourg LU flag"],
      ["🇱🇻", "flag: Latvia LV flag"],
      ["🇱🇾", "flag: Libya LY flag"],
      ["🇲🇦", "flag: Morocco MA flag"],
      ["🇲🇨", "flag: Monaco MC flag"],
      ["🇲🇩", "flag: Moldova MD flag"],
      ["🇲🇪", "flag: Montenegro ME flag"],
      ["🇲🇫", "flag: St. Martin MF flag"],
      ["🇲🇬", "flag: Madagascar MG flag"],
      ["🇲🇭", "flag: Marshall Islands MH flag"],
      ["🇲🇰", "flag: North Macedonia MK flag"],
      ["🇲🇱", "flag: Mali ML flag"],
      ["🇲🇲", "flag: Myanmar (Burma) MM flag"],
      ["🇲🇳", "flag: Mongolia MN flag"],
      ["🇲🇴", "flag: Macao SAR China MO flag"],
      ["🇲🇵", "flag: Northern Mariana Islands MP flag"],
      ["🇲🇶", "flag: Martinique MQ flag"],
      ["🇲🇷", "flag: Mauritania MR flag"],
      ["🇲🇸", "flag: Montserrat MS flag"],
      ["🇲🇹", "flag: Malta MT flag"],
      ["🇲🇺", "flag: Mauritius MU flag"],
      ["🇲🇻", "flag: Maldives MV flag"],
      ["🇲🇼", "flag: Malawi MW flag"],
      ["🇲🇽", "flag: Mexico MX flag"],
      ["🇲🇾", "flag: Malaysia MY flag"],
      ["🇲🇿", "flag: Mozambique MZ flag"],
      ["🇳🇦", "flag: Namibia NA flag"],
      ["🇳🇨", "flag: New Caledonia NC flag"],
      ["🇳🇪", "flag: Niger NE flag"],
      ["🇳🇫", "flag: Norfolk Island NF flag"],
      ["🇳🇬", "flag: Nigeria NG flag"],
      ["🇳🇮", "flag: Nicaragua NI flag"],
      ["🇳🇱", "flag: Netherlands NL flag"],
      ["🇳🇴", "flag: Norway NO flag"],
      ["🇳🇵", "flag: Nepal NP flag"],
      ["🇳🇷", "flag: Nauru NR flag"],
      ["🇳🇺", "flag: Niue NU flag"],
      ["🇳🇿", "flag: New Zealand NZ flag"],
      ["🇴🇲", "flag: Oman OM flag"],
      ["🇵🇦", "flag: Panama PA flag"],
      ["🇵🇪", "flag: Peru PE flag"],
      ["🇵🇫", "flag: French Polynesia PF flag"],
      ["🇵🇬", "flag: Papua New Guinea PG flag"],
      ["🇵🇭", "flag: Philippines PH flag"],
      ["🇵🇰", "flag: Pakistan PK flag"],
      ["🇵🇱", "flag: Poland PL flag"],
      ["🇵🇲", "flag: St. Pierre & Miquelon PM flag"],
      ["🇵🇳", "flag: Pitcairn Islands PN flag"],
      ["🇵🇷", "flag: Puerto Rico PR flag"],
      ["🇵🇸", "flag: Palestinian Territories PS flag"],
      ["🇵🇹", "flag: Portugal PT flag"],
      ["🇵🇼", "flag: Palau PW flag"],
      ["🇵🇾", "flag: Paraguay PY flag"],
      ["🇶🇦", "flag: Qatar QA flag"],
      ["🇷🇪", "flag: Réunion RE flag"],
      ["🇷🇴", "flag: Romania RO flag"],
      ["🇷🇸", "flag: Serbia RS flag"],
      ["🇷🇺", "flag: Russia RU flag"],
      ["🇷🇼", "flag: Rwanda RW flag"],
      ["🇸🇦", "flag: Saudi Arabia SA flag"],
      ["🇸🇧", "flag: Solomon Islands SB flag"],
      ["🇸🇨", "flag: Seychelles SC flag"],
      ["🇸🇩", "flag: Sudan SD flag"],
      ["🇸🇪", "flag: Sweden SE flag"],
      ["🇸🇬", "flag: Singapore SG flag"],
      ["🇸🇭", "flag: St. Helena SH flag"],
      ["🇸🇮", "flag: Slovenia SI flag"],
      ["🇸🇯", "flag: Svalbard & Jan Mayen SJ flag"],
      ["🇸🇰", "flag: Slovakia SK flag"],
      ["🇸🇱", "flag: Sierra Leone SL flag"],
      ["🇸🇲", "flag: San Marino SM flag"],
      ["🇸🇳", "flag: Senegal SN flag"],
      ["🇸🇴", "flag: Somalia SO flag"],
      ["🇸🇷", "flag: Suriname SR flag"],
      ["🇸🇸", "flag: South Sudan SS flag"],
      ["🇸🇹", "flag: São Tomé & Príncipe ST flag"],
      ["🇸🇻", "flag: El Salvador SV flag"],
      ["🇸🇽", "flag: Sint Maarten SX flag"],
      ["🇸🇾", "flag: Syria SY flag"],
      ["🇸🇿", "flag: Eswatini SZ flag"],
      ["🇹🇦", "flag: Tristan da Cunha TA flag"],
      ["🇹🇨", "flag: Turks & Caicos Islands TC flag"],
      ["🇹🇩", "flag: Chad TD flag"],
      ["🇹🇫", "flag: French Southern Territories TF flag"],
      ["🇹🇬", "flag: Togo TG flag"],
      ["🇹🇭", "flag: Thailand TH flag"],
      ["🇹🇯", "flag: Tajikistan TJ flag"],
      ["🇹🇰", "flag: Tokelau TK flag"],
      ["🇹🇱", "flag: Timor-Leste TL flag"],
      ["🇹🇲", "flag: Turkmenistan TM flag"],
      ["🇹🇳", "flag: Tunisia TN flag"],
      ["🇹🇴", "flag: Tonga TO flag"],
      ["🇹🇷", "flag: Türkiye TR flag"],
      ["🇹🇹", "flag: Trinidad & Tobago TT flag"],
      ["🇹🇻", "flag: Tuvalu TV flag"],
      ["🇹🇼", "flag: Taiwan TW flag"],
      ["🇹🇿", "flag: Tanzania TZ flag"],
      ["🇺🇦", "flag: Ukraine UA flag"],
      ["🇺🇬", "flag: Uganda UG flag"],
      ["🇺🇲", "flag: U.S. Outlying Islands UM flag"],
      ["🇺🇳", "flag: United Nations UN flag"],
      ["🇺🇸", "flag: United States US flag"],
      ["🇺🇾", "flag: Uruguay UY flag"],
      ["🇺🇿", "flag: Uzbekistan UZ flag"],
      ["🇻🇦", "flag: Vatican City VA flag"],
      ["🇻🇨", "flag: St. Vincent & Grenadines VC flag"],
      ["🇻🇪", "flag: Venezuela VE flag"],
      ["🇻🇬", "flag: British Virgin Islands VG flag"],
      ["🇻🇮", "flag: U.S. Virgin Islands VI flag"],
      ["🇻🇳", "flag: Vietnam VN flag"],
      ["🇻🇺", "flag: Vanuatu VU flag"],
      ["🇼🇫", "flag: Wallis & Futuna WF flag"],
      ["🇼🇸", "flag: Samoa WS flag"],
      ["🇽🇰", "flag: Kosovo XK flag"],
      ["🇾🇪", "flag: Yemen YE flag"],
      ["🇾🇹", "flag: Mayotte YT flag"],
      ["🇿🇦", "flag: South Africa ZA flag"],
      ["🇿🇲", "flag: Zambia ZM flag"],
      ["🇿🇼", "flag: Zimbabwe ZW flag"],
      ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "flag: England flag gbeng"],
      ["🏴󠁧󠁢󠁳󠁣󠁴󠁿", "flag: Scotland flag gbsct"],
      ["🏴󠁧󠁢󠁷󠁬󠁳󠁿", "flag: Wales flag gbwls"],
    ],
  },
];

```

### React - `cues.tsx`

```tsx
"use client";

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import styles from "./cues.module.css";
import { TextSwap } from "./TextSwap";

/* Shared tooltip system for the action rows. Internal: not exported from index. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CueApi = {
  aim: (anchor: HTMLElement, label: string) => void;
  hide: () => void;
};

export const CueContext = createContext<CueApi | null>(null);

export function Cue({
  label,
  children,
  quiet = false,
  solo = false,
  className,
}: {
  label: string;
  children: ReactNode;
  quiet?: boolean;
  /** For a lone icon button outside a CueRoot row: the tip hides when the
      pointer or focus leaves this button instead of the row. */
  solo?: boolean;
  className?: string;
}) {
  const cue = useContext(CueContext);
  const ref = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node || !cue) return;
    const hot = node.matches(":hover") || node.contains(document.activeElement);
    if (!hot) return;
    if (quiet) cue.hide();
    else cue.aim(node, label);
  }, [cue, label, quiet]);

  return (
    <span
      ref={ref}
      className={className ? `${styles.hit} ${className}` : styles.hit}
      onMouseLeave={solo ? () => cue?.hide() : undefined}
      onBlur={solo ? () => cue?.hide() : undefined}
      onPointerDown={solo ? () => cue?.hide() : undefined}
      onMouseEnter={(event) => {
        if (quiet) return;
        cue?.aim(event.currentTarget, label);
      }}
      onFocus={(event) => {
        if (quiet) return;
        // A click focuses the button too; a lone tip only follows keyboard focus.
        if (solo && !(event.target as HTMLElement).matches(":focus-visible")) return;
        cue?.aim(event.currentTarget, label);
      }}
    >
      {children}
    </span>
  );
}

export function RowCues({ children }: { children: ReactNode }) {
  const tipId = useId();
  const bubbleRef = useRef<HTMLDivElement>(null);
  const gaugeRef = useRef<HTMLSpanElement>(null);
  const anchorRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef("");
  const openRef = useRef(false);
  const describedRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  // A new key whenever the tip arrives or moves to another button: the label
  // then just appears. A change on the same button swaps the text in place.
  const [swapKey, setSwapKey] = useState(0);
  const hostRef = useRef<HTMLElement | null>(null);
  const [tipTheme, setTipTheme] = useState<"light" | "dark">("light");

  useEffect(() => setMounted(true), []);

  const write = (bubble: HTMLDivElement, x: number, y: number, width: number) => {
    bubble.style.setProperty("--cue-x", `${x}px`);
    bubble.style.setProperty("--cue-y", `${y}px`);
    bubble.style.setProperty("--cue-w", `${width}px`);
  };

  const measure = (anchor: HTMLElement, next: string) => {
    const bubble = bubbleRef.current;
    const gauge = gaugeRef.current;
    if (!bubble || !gauge) return null;
    gauge.textContent = next;
    const host = (anchor.querySelector("button, time") as HTMLElement | null) ?? anchor;
    const rect = host.getBoundingClientRect();
    const width = Math.ceil(gauge.offsetWidth + 10);
    const height = Math.ceil(gauge.offsetHeight + 8);
    return {
      host,
      x: Math.round(rect.left + rect.width / 2 - width / 2),
      y: Math.round(rect.top - height - 6),
      width,
    };
  };

  const place = useCallback((anchor: HTMLElement, next: string, reveal: boolean) => {
    const bubble = bubbleRef.current;
    const spot = measure(anchor, next);
    if (!bubble || !spot) return;
    const arriving = reveal && !openRef.current;
    if (arriving || hostRef.current !== spot.host) setSwapKey((k) => k + 1);
    hostRef.current = spot.host;
    if (arriving) {
      bubble.dataset.hold = "true";
      write(bubble, spot.x, spot.y, spot.width);
      void bubble.offsetWidth;
      delete bubble.dataset.hold;
      openRef.current = true;
      setOpen(true);
    } else if (openRef.current) {
      write(bubble, spot.x, spot.y, spot.width);
    }
    if (describedRef.current && describedRef.current !== spot.host) {
      describedRef.current.removeAttribute("aria-describedby");
    }
    spot.host.setAttribute("aria-describedby", tipId);
    describedRef.current = spot.host;
    const from = anchor.closest("[data-theme]")?.getAttribute("data-theme");
    setTipTheme(from === "dark" ? "dark" : "light");
    setLabel((current) => (current === next ? current : next));
  }, [tipId]);

  const aim = useCallback((anchor: HTMLElement, next: string) => {
    anchorRef.current = anchor;
    labelRef.current = next;
    place(anchor, next, true);
  }, [place]);

  const hide = useCallback(() => {
    openRef.current = false;
    anchorRef.current = null;
    describedRef.current?.removeAttribute("aria-describedby");
    describedRef.current = null;
    setOpen(false);
  }, []);

  useIsoLayoutEffect(() => {
    if (!open) return;
    const follow = () => {
      const anchor = anchorRef.current;
      const bubble = bubbleRef.current;
      if (!anchor || !bubble || !openRef.current) return;
      // The hovered button was swapped out without a mouseleave: let the tip go.
      if (!anchor.isConnected) {
        hide();
        return;
      }
      const spot = measure(anchor, labelRef.current);
      if (!spot) return;
      bubble.dataset.hold = "true";
      write(bubble, spot.x, spot.y, spot.width);
      void bubble.offsetWidth;
      delete bubble.dataset.hold;
    };
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [open]);

  const api = useMemo<CueApi>(() => ({ aim, hide }), [aim, hide]);

  return (
    <CueContext.Provider value={api}>
      {children}
      {mounted
        ? createPortal(
            <>
              <span ref={gaugeRef} className={styles.tipGauge} aria-hidden="true" />
              <div
                ref={bubbleRef}
                id={tipId}
                role="tooltip"
                data-theme={tipTheme}
                data-up={open ? "true" : undefined}
                className={styles.tip}
                aria-hidden={open ? undefined : true}
              >
                <TextSwap key={swapKey} value={label} align="center" />
              </div>
            </>,
            document.body,
          )
        : null}
    </CueContext.Provider>
  );
}

export function CueRoot({
  rootRef,
  className,
  children,
}: {
  rootRef: RefObject<HTMLDivElement | null>;
  className?: string;
  children: ReactNode;
}) {
  const cue = useContext(CueContext);
  return (
    <div
      ref={rootRef}
      className={className}
      onMouseLeave={() => cue?.hide()}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        cue?.hide();
      }}
    >
      {children}
    </div>
  );
}

/*
 * Tip: the one tooltip for lone icon buttons across AICSS. Wrap a group in
 * TipScope (one shared bubble) and each icon button in Tip. Shows on hover and
 * keyboard focus only, hides on press, slides between neighbouring buttons via
 * a short grace period, and stays off on touch screens (aria-labels carry it).
 */
type TipApi = { enter: () => void; leave: () => void };
const TipContext = createContext<TipApi | null>(null);

function TipBridge({ children }: { children: ReactNode }) {
  const cue = useContext(CueContext);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const api = useMemo<TipApi>(
    () => ({
      enter: () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
      },
      leave: () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          timer.current = null;
          cue?.hide();
        }, 120);
      },
    }),
    [cue],
  );
  return <TipContext.Provider value={api}>{children}</TipContext.Provider>;
}

/** Provides one shared tooltip bubble for every `Tip` inside it. */
export function TipScope({ children }: { children: ReactNode }) {
  return (
    <RowCues>
      <TipBridge>{children}</TipBridge>
    </RowCues>
  );
}

/**
 * Shows `label` above the wrapped icon button. `quiet` suppresses it (e.g. while
 * its menu is open). `keep` leaves it up on press, for buttons whose label
 * changes with each click (it then swaps in place).
 */
export function Tip({ label, quiet = false, keep = false, children }: { label: string; quiet?: boolean; keep?: boolean; children: ReactNode }) {
  const api = useContext(TipContext);
  const cue = useContext(CueContext);
  const ref = useRef<HTMLSpanElement>(null);
  const [canHover, setCanHover] = useState(true);
  useEffect(() => {
    if (window.matchMedia?.("(hover: none)").matches) setCanHover(false);
  }, []);
  // Keep a visible tip in sync when its label changes (Send to Stop) or it goes quiet.
  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node || !cue || !canHover) return;
    const hot = node.matches(":hover") || node.querySelector(":focus-visible") !== null;
    if (!hot) return;
    if (quiet) cue.hide();
    else cue.aim(node, label);
  }, [cue, label, quiet, canHover]);
  const leave = () => (api ? api.leave() : cue?.hide());
  return (
    <span
      ref={ref}
      style={{ display: "inline-flex", flex: "none" }}
      onMouseEnter={
        canHover
          ? (e) => {
              api?.enter();
              if (!quiet) cue?.aim(e.currentTarget, label);
            }
          : undefined
      }
      onMouseLeave={canHover ? leave : undefined}
      onFocus={
        canHover
          ? (e) => {
              if (quiet || !(e.target as HTMLElement).matches(":focus-visible")) return;
              api?.enter();
              cue?.aim(e.currentTarget, label);
            }
          : undefined
      }
      onBlur={
        canHover
          ? (e) => {
              if (!e.currentTarget.matches(":hover")) leave();
            }
          : undefined
      }
      onPointerDown={canHover && !keep ? () => cue?.hide() : undefined}
    >
      {children}
    </span>
  );
}

```

### React - `cues.module.css`

```css
/* Shared tooltip for icon rows: one bubble that glides between buttons. */
.hit {
  display: inline-flex;
}

.tip {
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--cue-w, max-content);
  overflow: hidden;
  translate: var(--cue-x, 0px) var(--cue-y, 0px);
  padding: 4px 5px;
  border-radius: 6px;
  background: rgba(29, 29, 29, 0.6);
  color: rgba(255, 255, 255, 0.9);
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
  backdrop-filter: blur(6px);
  opacity: 0;
  transform: translateY(1px);
  filter: blur(2px);
  transition:
    opacity 50ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 50ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 50ms cubic-bezier(0.22, 1, 0.36, 1),
    translate 150ms cubic-bezier(0.22, 1, 0.36, 1),
    width 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.tip[data-theme="dark"] {
  background: rgba(255, 255, 255, 0.12);
}

.tip[data-up="true"] {
  opacity: 1;
  transform: none;
  filter: none;
  transition:
    opacity 150ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,
    transform 150ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,
    filter 150ms cubic-bezier(0.22, 1, 0.36, 1) 80ms,
    translate 150ms cubic-bezier(0.22, 1, 0.36, 1),
    width 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.tip[data-hold="true"] {
  transition: none;
}

.tipGauge {
  position: fixed;
  top: 0;
  left: 0;
  visibility: hidden;
  white-space: nowrap;
  pointer-events: none;
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
}

@media (prefers-reduced-motion: reduce) {
  .tip {
    transition: none;
  }
}

```

### React - `TextSwap.tsx`

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import s from "./TextSwap.module.css";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Item = { key: number; node: ReactNode; out: boolean; dir: "up" | "down" };

/**
 * Swaps text in place: the old value lifts out with a short blur while the
 * new one rises in, and the width eases to the new text so nothing beside it
 * jumps. `value` decides when a swap happens; `children` is what is shown
 * (defaults to the value).
 */
export function TextSwap({
  value,
  children,
  dir = "up",
  align = "start",
  className,
}: {
  value: string | number;
  children?: ReactNode;
  /** "up" lifts the old text out upwards, "down" mirrors it. */
  dir?: "up" | "down";
  /** Which edge stays put while the width eases. */
  align?: "start" | "end" | "center";
  className?: string;
}) {
  const node = children ?? value;
  const [live, setLive] = useState({ key: 0, dir });
  const [outs, setOuts] = useState<Item[]>([]);
  const last = useRef(value);
  const keyRef = useRef(0);
  const lastNode = useRef<ReactNode>(node);
  const liveRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useIsoLayoutEffect(() => {
    if (value === last.current) {
      lastNode.current = node;
      return;
    }
    const old = lastNode.current;
    last.current = value;
    lastNode.current = node;
    const prevKey = keyRef.current;
    keyRef.current += 1;
    // Keep at most two exiting copies, so fast updates do not pile up.
    setOuts((o) => [...o.slice(-1), { key: prevKey, node: old, out: true, dir }]);
    setLive({ key: keyRef.current, dir });
  });

  // Drop exited copies once their animation is over.
  useEffect(() => {
    if (!outs.length) return;
    const t = setTimeout(() => setOuts([]), 300);
    return () => clearTimeout(t);
  }, [outs]);

  // Ease the width towards the live text. Measured, so fonts loading late are fine.
  useIsoLayoutEffect(() => {
    const el = liveRef.current;
    if (!el) return;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [live.key]);

  return (
    <span
      className={[s.swap, className].filter(Boolean).join(" ")}
      data-align={align}
      style={width === null ? undefined : { width }}
    >
      {outs.map((it) => (
        <span key={it.key} className={s.item} data-out data-dir={it.dir} aria-hidden>
          {it.node}
        </span>
      ))}
      <span
        key={live.key}
        ref={liveRef}
        className={s.item}
        data-dir={live.dir}
        data-first={live.key === 0 || undefined}
      >
        {node}
      </span>
    </span>
  );
}

/**
 * A number that rolls up when it grows and down when it shrinks. Each digit
 * swaps on its own, so in 20 to 19 only the changing digits move. Tabular, so
 * the width holds.
 */
export function Count({ value, className }: { value: number; className?: string }) {
  const prev = useRef(value);
  const dir = value < prev.current ? "down" : "up";
  useEffect(() => {
    prev.current = value;
  }, [value]);
  const chars = String(value).split("");
  return (
    <span className={[s.count, className].filter(Boolean).join(" ")} aria-label={String(value)}>
      {chars.map((ch, i) => (
        // Keyed from the right, so a new leading digit does not shift the others.
        <TextSwap key={chars.length - i} value={ch} dir={dir} align="center" />
      ))}
    </span>
  );
}

```

### React - `TextSwap.module.css`

```css
/*
 * Text swap: the old text lifts out with a short blur while the new one rises
 * in from below. Both sit in one grid cell, so nothing reflows mid-swap, and
 * the wrapper eases its width to the new text.
 */
.swap {
  --sw-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --sw-shift: 4px;
  /* Enough blur that the two texts melt into each other instead of crossing. */
  --sw-blur: 4px;
  display: inline-grid;
  vertical-align: bottom;
  justify-items: start;
  white-space: nowrap;
  transition: width 280ms var(--sw-ease);
}

/* While the width eases, the outgoing text may be wider than the box: anchor it to the fixed edge. */
.swap[data-align="end"] {
  justify-items: end;
  justify-content: end;
}

.swap[data-align="center"] {
  justify-items: center;
  justify-content: center;
}

.item {
  grid-area: 1 / 1;
  white-space: nowrap;
  animation: sw-in 280ms var(--sw-ease) 60ms both;
}

/* The first value is just there; only changes animate. */
.item[data-first] {
  animation: none;
}

.item[data-dir="down"] {
  animation-name: sw-in-down;
}

.item[data-out] {
  animation: sw-out 200ms var(--sw-ease) both;
  pointer-events: none;
}

.item[data-out][data-dir="down"] {
  animation-name: sw-out-down;
}

.count {
  font-variant-numeric: tabular-nums;
}

@keyframes sw-in {
  from {
    opacity: 0;
    filter: blur(var(--sw-blur));
    transform: translateY(var(--sw-shift));
  }
}

@keyframes sw-in-down {
  from {
    opacity: 0;
    filter: blur(var(--sw-blur));
    transform: translateY(calc(var(--sw-shift) * -1));
  }
}

@keyframes sw-out {
  to {
    opacity: 0;
    filter: blur(var(--sw-blur));
    transform: translateY(calc(var(--sw-shift) * -1));
  }
}

@keyframes sw-out-down {
  to {
    opacity: 0;
    filter: blur(var(--sw-blur));
    transform: translateY(var(--sw-shift));
  }
}

@media (prefers-reduced-motion: reduce) {
  .swap {
    transition: none;
  }
  .item,
  .item[data-out] {
    animation: none;
  }
  .item[data-out] {
    visibility: hidden;
  }
}

```

### React - `MessageActions.module.css`

```css
.root {
  --ma-fg: #1a1a1a;
  --ma-muted: #a1a1a1;
  --ma-hover: rgba(0, 0, 0, 0.05);
  --ma-selected: rgba(0, 0, 0, 0.07);
  --ma-pop: #ffffff;
  --ma-line: #e0e0e0;
  /* Hairline first so it stays an even 0.5px on every edge. */
  --ma-elevated:
    0 0 0 0.5px #e0e0e0,
    0 4px 8px rgba(0, 0, 0, 0.02),
    0 8px 12px rgba(0, 0, 0, 0.02),
    0 2px 4px rgba(0, 0, 0, 0.02),
    0 1px 2px rgba(0, 0, 0, 0.04);
  --ma-good: #1f9d55;
  --ma-bad: #e11d48;
  --ma-focus: #006aff;

  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-family: inherit;
}

:global([data-theme="dark"]) .root,
:global(.dark) .root {
  --ma-fg: #f5f5f5;
  --ma-muted: #a3a3a3;
  --ma-hover: #2e2e2e;
  --ma-selected: #333333;
  --ma-pop: #1c1c1c;
  --ma-line: #3a3a3a;
  --ma-bad: #f87171;
  --ma-focus: #3d8bff;
  --ma-elevated:
    0 0 0 0.5px #3a3a3a,
    0 4px 8px rgba(0, 0, 0, 0.28),
    0 8px 12px rgba(0, 0, 0, 0.22),
    0 2px 4px rgba(0, 0, 0, 0.24),
    0 1px 2px rgba(0, 0, 0, 0.32);
}

@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme])) .root {
    --ma-fg: #f5f5f5;
    --ma-muted: #a3a3a3;
    --ma-hover: #2e2e2e;
    --ma-selected: #333333;
    --ma-pop: #1c1c1c;
    --ma-line: #3a3a3a;
    --ma-bad: #f87171;
    --ma-focus: #3d8bff;
    --ma-elevated:
      0 0 0 0.5px #3a3a3a,
      0 4px 8px rgba(0, 0, 0, 0.28),
      0 8px 12px rgba(0, 0, 0, 0.22),
      0 2px 4px rgba(0, 0, 0, 0.24),
      0 1px 2px rgba(0, 0, 0, 0.32);
  }
}

.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ma-muted);
  cursor: pointer;
}

.btn:hover {
  background: var(--ma-hover);
  color: var(--ma-fg);
}

/* Keyboard focus: the shared accent outline. Grid cells and menu items sit
   flush inside a clipping surface, so their ring is drawn inside. */
.btn:focus-visible,
.emoji:focus-visible,
.moreEmoji:focus-visible {
  outline: 1.5px solid var(--ma-focus);
  outline-offset: 1.5px;
}

.cell:focus-visible,
.item:focus-visible {
  outline: 1.5px solid var(--ma-focus);
  outline-offset: -1.5px;
}

.btn[data-on="true"] {
  background: var(--ma-selected);
  color: var(--ma-fg);
}

.btn[data-on="true"]:has(.voteUp) {
  color: var(--ma-good);
}

.btn[data-on="true"]:has(.voteDown) {
  color: var(--ma-bad);
}

.icon,
.icon :is(path, circle, line, rect, polyline, polygon) {
  vector-effect: non-scaling-stroke;
}

.glyph {
  display: block;
  width: 12px;
  height: 12px;
  transform-origin: 50% 82%;
}

.reaction {
  font-size: 12px;
  line-height: 1;
  transform-origin: center;
  animation: reactionIn 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes reactionIn {
  from {
    opacity: 0;
    scale: 1.2;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}

.mark {
  display: block;
  line-height: 1;
  translate: 0 0.08em;
}

.ago {
  display: inline-flex;
  align-items: center;
  height: 22px;
  margin-left: 4px;
  font-size: 12px;
  line-height: 1;
  font-weight: 400;
  color: var(--ma-muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  cursor: default;
  opacity: 0;
  transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.root:hover .ago,
.root:focus-within .ago {
  opacity: 1;
}

.minRolls {
  display: inline-flex;
}

.minStatic {
  display: inline;
}

.minRoll {
  display: inline-block;
  position: relative;
  overflow: hidden;
  height: 1em;
  line-height: 1em;
  vertical-align: -0.05em;
}

.minRollInner {
  display: flex;
  flex-direction: column;
  transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
}

.minRollInner[data-dir="down"] {
  transform: translateY(-1em);
}

.minRollInner[data-dir="up"][data-shifted="true"] {
  transform: translateY(-1em);
}

.minRollInner[data-dir="down"][data-shifted="true"] {
  transform: translateY(0);
}

.minRollInner span {
  height: 1em;
  line-height: 1em;
}

.glyphDown {
  transform-origin: 50% 18%;
}

.smile {
  transform-origin: 50% 60%;
}

.replyShaft {
  transform-box: view-box;
  transform-origin: 66.667% 50%;
}

.replyHead {
  transform-box: view-box;
}

.replyPlay .replyShaft {
  animation: replyGrow 520ms cubic-bezier(0.22, 1.15, 0.36, 1);
}

.replyPlay .replyHead {
  animation: replyHead 520ms cubic-bezier(0.22, 1.15, 0.36, 1);
}

.slot {
  position: relative;
  display: inline-flex;
}

.bumpUp {
  animation: thumbUp 520ms cubic-bezier(0.22, 1.15, 0.36, 1);
}

.bumpDown {
  animation: thumbDown 520ms cubic-bezier(0.22, 1.15, 0.36, 1);
}

.smilePlay {
  animation: smileHop 560ms cubic-bezier(0.22, 1.2, 0.36, 1);
}

.smilePlay .mouthRest {
  opacity: 0;
}

.smilePlay .mouthHappy {
  opacity: 1;
}

.mouthHappy {
  opacity: 0;
}

.copySwap {
  display: grid;
}

.copySwap .glyph {
  grid-area: 1 / 1;
}

.copyMark {
  opacity: 1;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.copySwap[data-on="true"] .copyMark {
  opacity: 0;
  transition: none;
}

.check {
  color: var(--ma-good);
  opacity: 0;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.copySwap[data-on="true"] .check {
  opacity: 1;
  transition: none;
}

.check path {
  stroke-dasharray: 28;
  stroke-dashoffset: 0;
}

.copySwap[data-on="true"] .check path {
  animation: drawCheck 420ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.pop {
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0;
  padding: 2px;
  border-radius: 12px;
  background: var(--ma-pop);
  box-shadow: var(--ma-elevated);
  transform-origin: 16px 100%;
  animation: popIn 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}

.emoji:hover,
.emoji[data-on="true"] {
  background: var(--ma-hover);
}

.pop .mark {
  translate: none;
}

.emojiOut {
  overflow: hidden;
  pointer-events: none;
  animation: emojiOut 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes emojiOut {
  to {
    width: 0;
    opacity: 0;
    transform: scale(0.9);
  }
}

.moreEmoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ma-muted);
  cursor: pointer;
}

.moreEmoji:hover {
  background: var(--ma-hover);
  color: var(--ma-fg);
}

.picker {
  --ma-focus: #006aff;
  --ma-fg: #1a1a1a;
  --ma-muted: #a1a1a1;
  --ma-hover: rgba(0, 0, 0, 0.05);
  --ma-selected: rgba(0, 0, 0, 0.07);
  --ma-pop: #ffffff;
  --ma-line: #e0e0e0;
  --ma-elevated:
    0 0 0 0.5px #e0e0e0,
    0 4px 8px rgba(0, 0, 0, 0.02),
    0 8px 12px rgba(0, 0, 0, 0.02),
    0 2px 4px rgba(0, 0, 0, 0.02),
    0 1px 2px rgba(0, 0, 0, 0.04);

  position: fixed;
  z-index: 30;
  width: 286px;
  border-radius: 16px;
  background: var(--ma-pop);
  color: var(--ma-fg);
  box-shadow: var(--ma-elevated);
  overflow: hidden;
  animation: popIn 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.picker[data-theme="dark"] {
  --ma-focus: #3d8bff;
  --ma-fg: #f5f5f5;
  --ma-muted: #a3a3a3;
  --ma-hover: #2e2e2e;
  --ma-selected: #333333;
  --ma-pop: #1c1c1c;
  --ma-line: #3a3a3a;
  --ma-elevated:
    0 0 0 0.5px #3a3a3a,
    0 4px 8px rgba(0, 0, 0, 0.28),
    0 8px 12px rgba(0, 0, 0, 0.22),
    0 2px 4px rgba(0, 0, 0, 0.24),
    0 1px 2px rgba(0, 0, 0, 0.32);
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px 8px 10px;
  border-bottom: 0.5px solid var(--ma-line);
  color: var(--ma-muted);
}

.search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ma-fg);
  font: inherit;
  font-size: 14px;
}

.search input::placeholder {
  color: var(--ma-muted);
}

.pickerScroll {
  max-height: 248px;
  padding: 0 4px 10px 8px;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--ma-hover) transparent;
}

.pickerScroll::-webkit-scrollbar {
  width: 4px;
  height: 0;
}

.pickerScroll::-webkit-scrollbar:horizontal {
  display: none;
}

.pickerScroll::-webkit-scrollbar-track,
.pickerScroll::-webkit-scrollbar-corner {
  background: transparent;
}

.pickerScroll::-webkit-scrollbar-thumb {
  background: var(--ma-hover);
  border-radius: 999px;
}

.groupLabel {
  margin: 10px 4px 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ma-muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(8, 32px);
  gap: 2px;
}

.cell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.cell:hover,
.cell[data-on="true"] {
  background: var(--ma-hover);
}

.empty {
  margin: 16px 8px;
  font-size: 13px;
  color: var(--ma-muted);
}

.menu {
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  display: flex;
  flex-direction: column;
  min-width: 120px;
  padding: 2px 0;
  border-radius: 10px;
  background: var(--ma-pop);
  box-shadow: var(--ma-elevated);
  transform-origin: 100% 100%;
  animation: popIn 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.item {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  margin: 0 2px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px; /* concentric: 10px menu radius minus 2px inset */
  background: transparent;
  color: var(--ma-fg);
  font: inherit;
  font-size: 12px;
  line-height: 1;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}

.item svg {
  flex: none;
  color: var(--ma-muted);
}

.item:hover {
  background: var(--ma-hover);
}

.rule {
  height: 0.5px;
  margin: 2px 0;
  background: var(--ma-line);
}

.danger,
.danger svg {
  color: var(--ma-bad);
}

.eyeWink {
  opacity: 0;
}

.smilePlay .eyeShut {
  animation: winkShut 560ms cubic-bezier(0.22, 1.2, 0.36, 1);
}

.smilePlay .eyeWink {
  animation: winkLine 560ms cubic-bezier(0.22, 1.2, 0.36, 1);
}

@keyframes thumbUp {
  0% { transform: none; }
  46% { transform: translateY(-1.5px) rotate(-6deg); }
  100% { transform: none; }
}

@keyframes thumbDown {
  0% { transform: none; }
  46% { transform: translateY(1.5px) rotate(-6deg); }
  100% { transform: none; }
}

@keyframes drawCheck {
  from { stroke-dashoffset: 28; }
  to { stroke-dashoffset: 0; }
}

@keyframes smileHop {
  0% { transform: none; }
  45% { transform: translate(0.4px, -1px) rotate(-3deg); }
  100% { transform: none; }
}

@keyframes winkShut {
  0%, 6% { opacity: 1; }
  16%, 32% { opacity: 0; }
  42%, 100% { opacity: 1; }
}

@keyframes winkLine {
  0%, 6% { opacity: 0; }
  16%, 32% { opacity: 1; }
  42%, 100% { opacity: 0; }
}

@keyframes replyGrow {
  0%, 100% { transform: none; }
  46% { transform: scaleX(1.25); }
}

@keyframes replyHead {
  0%, 100% { transform: none; }
  46% { transform: translateX(-12.5%); }
}

@keyframes popIn {
  from { opacity: 0; transform: translateY(4px) scale(0.96); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .bumpUp,
  .bumpDown,
  .smilePlay,
  .smilePlay .eyeShut,
  .smilePlay .eyeWink,
  .replyPlay .replyShaft,
  .replyPlay .replyHead,
  .check path,
  .pop,
  .picker,
  .menu,
  .emojiOut,
  .reaction {
    animation: none;
  }
  .minRollInner,
  .ago {
    transition: none;
  }
  .copyMark,
  .check,
  .check path {
    stroke-dashoffset: 0;
  }
}

```

### Vue - `index.vue`

```vue
<!-- snippet coming soon -->
```

### Svelte - `index.svelte`

```svelte
<!-- snippet coming soon -->
```
