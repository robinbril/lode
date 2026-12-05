// Module 668018
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(856423),
    a = e.i(128276),
    s = e.i(165489),
    n = e.i(462446);
  let r = ["Platform", "Integrations", "Security", "Billing"],
    o = {
      docs: "Docs",
      guides: "Guides",
      changelog: "Changelog",
      community: "Community",
    },
    l = ["docs", "guides", "changelog", "community"],
    c = {
      docs: i.BookOpen,
      guides: a.Compass,
      changelog: s.Megaphone,
      community: n.MessagesSquare,
    },
    d = {
      title: "Search",
      placeholder: "Search docs, guides, and discussions",
      inputLabel: "Search",
      clearSearch: "Clear search",
      resultSingular: "result",
      resultPlural: "results",
      resultsFor: "for",
      keyboardHint: "Use ↑ ↓ to move, Enter to open",
      typeTabs: "Result type",
      allTypes: "All",
      areaLegend: "Product area",
      clearFilters: "Clear filters",
      resultsRegion: "Results",
      viewGroup: "View",
      closePreview: "Close preview",
      openResult: (e) => `Open ${e.toLowerCase().replace(/s$/, "")}`,
      emptyTitle: (e) => `No results for “${e}”`,
      emptyIdle: "Start typing to search",
      emptyHint: "Check the spelling, remove a filter, or try one of these.",
    },
    u = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&fm=webp&q=80&w=240&h=240`,
    m = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&fm=webp&q=80&w=96&h=96`,
    p = [
      {
        id: "docs-webhooks",
        type: "docs",
        title: "Receive events with webhooks",
        path: ["Docs", "Core concepts"],
        snippet:
          "Fieldnote sends a signed HTTP request to your endpoint whenever something changes, so your app can react without polling.",
        area: "Platform",
        meta: "Updated Oct 2",
      },
      {
        id: "docs-verify",
        type: "docs",
        title: "Verify webhook signatures",
        path: ["Docs", "Security"],
        snippet:
          "Read the raw request body and pass it to the SDK with the signature header. Requests older than five minutes are rejected.",
        area: "Security",
        meta: "Updated Sep 28",
      },
      {
        id: "docs-retries",
        type: "docs",
        title: "Retries and backoff",
        path: ["Docs", "Core concepts"],
        snippet:
          "Failed webhook deliveries retry with exponential backoff for up to three days before the endpoint is paused.",
        area: "Platform",
        meta: "Updated Sep 20",
      },
      {
        id: "docs-events",
        type: "docs",
        title: "Event types reference",
        path: ["Docs", "Reference"],
        snippet:
          "Every event your workspace can emit, from note.published to member.invited, with example payloads.",
        area: "Platform",
        meta: "Updated Sep 14",
      },
      {
        id: "docs-billing-events",
        type: "docs",
        title: "Billing events",
        path: ["Docs", "Billing"],
        snippet:
          "Listen for invoice.paid and plan.changed events to keep seats and access in sync with your own records.",
        area: "Billing",
        meta: "Updated Aug 30",
      },
      {
        id: "guide-slack",
        type: "guides",
        title: "Send webhook alerts to Slack",
        path: ["Guides", "Integrations"],
        snippet:
          "Forward published notes to a Slack channel in about ten minutes, with a small function and one webhook endpoint.",
        area: "Integrations",
        meta: "8 min read",
        image: u("1497366811353-6870744d04b2"),
      },
      {
        id: "guide-local",
        type: "guides",
        title: "Test webhooks on your laptop",
        path: ["Guides", "Development"],
        snippet:
          "Use the CLI to forward live events to localhost, replay deliveries, and inspect every request while you build.",
        area: "Platform",
        meta: "6 min read",
        image: u("1518770660439-4636190af475"),
      },
      {
        id: "guide-sync",
        type: "guides",
        title: "Keep a CRM in sync",
        path: ["Guides", "Integrations"],
        snippet:
          "Map member events to contacts in your CRM, handle retries safely, and backfill history with the events API.",
        area: "Integrations",
        meta: "12 min read",
        image: u("1521737711867-e3b97375f902"),
      },
      {
        id: "changelog-replay",
        type: "changelog",
        title: "Replay any webhook delivery",
        path: ["Changelog", "October 2026"],
        snippet:
          "Resend a past event to the same or a different endpoint from the delivery log, with the original signature refreshed.",
        area: "Platform",
        meta: "Oct 6",
      },
      {
        id: "changelog-ip",
        type: "changelog",
        title: "Static IPs for webhook delivery",
        path: ["Changelog", "September 2026"],
        snippet:
          "Allowlist a fixed set of addresses for outgoing webhooks on Scale plans, available in every region.",
        area: "Security",
        meta: "Sep 18",
      },
      {
        id: "community-queue",
        type: "community",
        title: "Queueing webhooks before processing them",
        path: ["Community", "Architecture"],
        snippet:
          "We acknowledge right away and push each event to a queue, which keeps us well inside the ten-second window.",
        area: "Platform",
        meta: "24 replies",
        image: m("1494790108377-be9c29b29330"),
      },
      {
        id: "community-dupes",
        type: "community",
        title: "Handling duplicate webhook events",
        path: ["Community", "Help"],
        snippet:
          "Store the event ID with a unique constraint and skip anything you have already seen. Retries become harmless.",
        area: "Platform",
        meta: "Solved · 11 replies",
        image: m("1500648767791-00dcc994a43e"),
      },
      {
        id: "community-billing",
        type: "community",
        title: "Pausing access when an invoice fails",
        path: ["Community", "Billing"],
        snippet:
          "Our approach to grace periods: wait for the third failed payment event before restricting the workspace.",
        area: "Billing",
        meta: "9 replies",
        image: m("1438761681033-6461ffad8d80"),
      },
    ],
    h = ["webhooks", "signatures", "billing", "slack"];
  var x = e.i(768877),
    g = e.i(263676),
    y = e.i(18643),
    f = e.i(824524);
  function b(e) {
    return e.toLowerCase().split(/\s+/).filter(Boolean);
  }
  function v(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  let j = (e, t) => {
    let i = b(t);
    return e
      .map((e) => ({
        result: e,
        rank: (function (e, t) {
          if (0 === t.length) return 1;
          let i = e.title.toLowerCase(),
            a = `${e.snippet} ${e.path.join(" ")}`.toLowerCase(),
            s = 0;
          for (let e of t)
            if (i.includes(e)) s += 3;
            else {
              if (!a.includes(e)) return 0;
              s += 1;
            }
          return s;
        })(e, i),
      }))
      .filter(({ rank: e }) => e > 0)
      .sort((e, t) => t.rank - e.rank)
      .map(({ result: e }) => e);
  };
  function w(e, t) {
    return "all" === t ? e : e.filter((e) => e.type === t);
  }
  function k({ text: e, words: i }) {
    if (0 === i.length) return (0, t.jsx)(t.Fragment, { children: e });
    let a = RegExp(`(${i.map(v).join("|")})`, "gi");
    return (0, t.jsx)(t.Fragment, {
      children: e
        .split(a)
        .map((e, a) =>
          i.includes(e.toLowerCase())
            ? (0, t.jsx)(
                "mark",
                {
                  className: "rounded-sm bg-foreground/10 text-foreground",
                  children: e,
                },
                a,
              )
            : (0, t.jsx)("span", { children: e }, a),
        ),
    });
  }
  function N({
    result: e,
    words: i,
    typeLabel: a,
    icon: s,
    openLabel: n,
    closeLabel: r,
    inDialog: o = !1,
    onClose: l,
  }) {
    let c = o ? y.AnimatedModalTitle : "p";
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            (0, t.jsxs)("span", {
              className:
                "inline-flex items-center gap-2 rounded-full border border-border px-2.5 py-1 text-xs",
              children: [
                (0, t.jsx)(s, { className: "size-3.5", "aria-hidden": "true" }),
                a,
              ],
            }),
            l
              ? (0, t.jsx)(f.Button, {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  "aria-label": r,
                  onClick: l,
                  "data-autofocus": !0,
                  children: (0, t.jsx)(g.X, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
                })
              : null,
          ],
        }),
        e.image && "guides" === e.type
          ? (0, t.jsx)("img", {
              src: e.image,
              alt: "",
              className: "mt-4 aspect-video w-full rounded-2xl object-cover",
            })
          : null,
        (0, t.jsx)("p", {
          className: "mt-4 text-muted-foreground text-xs",
          children: e.path.join(" / "),
        }),
        (0, t.jsx)(c, {
          className: "mt-1 font-medium text-xl",
          children: e.title,
        }),
        (0, t.jsx)("p", {
          className: "mt-3 text-muted-foreground text-sm leading-6",
          children: (0, t.jsx)(k, { text: e.snippet, words: i }),
        }),
        e.image && "community" === e.type
          ? (0, t.jsxs)("div", {
              className: "mt-4 flex items-center gap-2.5 text-sm",
              children: [
                (0, t.jsx)("img", {
                  src: e.image,
                  alt: "",
                  width: 28,
                  height: 28,
                  className: "size-7 rounded-full object-cover",
                }),
                (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children: e.meta,
                }),
              ],
            })
          : (0, t.jsxs)("p", {
              className: "mt-4 text-muted-foreground text-xs",
              children: [e.area, " · ", e.meta],
            }),
        (0, t.jsxs)(f.ButtonLink, {
          href: e.href ?? "#",
          className: "mt-5 w-full",
          children: [
            n,
            (0, t.jsx)(x.ArrowRight, {
              className: "size-4",
              "aria-hidden": "true",
            }),
          ],
        }),
      ],
    });
  }
  var S = e.i(532181),
    C = e.i(772328),
    P = e.i(271645),
    A = e.i(647163),
    L = e.i(88653),
    R = e.i(605535),
    I = e.i(237581);
  let T = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } },
    z = {
      hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.55, ease: I.EASE_OUT },
      },
    },
    E = { duration: 0.16, ease: I.EASE_IN },
    M = { duration: 0 };
  function O({
    areas: e,
    selected: i,
    labels: a,
    reduce: s,
    onToggle: n,
    onClear: r,
  }) {
    return (0, t.jsxs)("aside", {
      className: "lg:pt-1",
      children: [
        (0, t.jsxs)("fieldset", {
          children: [
            (0, t.jsx)("legend", {
              className:
                "font-mono text-muted-foreground text-xs uppercase tracking-widest",
              children: a.areaLegend,
            }),
            (0, t.jsx)("div", {
              className: "mt-3 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col",
              children: e.map((e) =>
                (0, t.jsx)(
                  R.Checkbox,
                  {
                    checked: i.has(e),
                    onCheckedChange: (t) => n(e, t),
                    label: e,
                    className: "min-h-10 text-sm",
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
        (0, t.jsx)(L.AnimatePresence, {
          initial: !1,
          children:
            i.size > 0
              ? (0, t.jsx)(S.motion.div, {
                  initial: !s && { opacity: 0, y: -4 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0 },
                  transition: s ? M : I.SPRING_PANEL,
                  children: (0, t.jsx)(f.Button, {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: r,
                    className: "mt-2 -ml-3",
                    children: a.clearFilters,
                  }),
                })
              : null,
        }),
      ],
    });
  }
  var B = e.i(566595),
    D = e.i(349130),
    U = e.i(784046);
  function q({
    query: e,
    count: i,
    listId: a,
    labels: s,
    onQueryChange: n,
    onKeyDown: r,
  }) {
    let o = e.trim();
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("h1", {
          className: "font-medium text-3xl tracking-tight md:text-4xl",
          children: s.title,
        }),
        (0, t.jsx)(U.Input, {
          value: e,
          onChange: n,
          onKeyDown: r,
          placeholder: s.placeholder,
          "aria-label": s.inputLabel,
          "aria-controls": a,
          className: "mt-6",
          leftIcon: (0, t.jsx)(B.Search, {
            className: "size-4",
            "aria-hidden": "true",
          }),
          rightIcon: e
            ? (0, t.jsx)(f.Button, {
                type: "button",
                variant: "ghost",
                size: "icon",
                "aria-label": s.clearSearch,
                onClick: () => n(""),
                className: "size-7",
                children: (0, t.jsx)(g.X, {
                  className: "size-3.5",
                  "aria-hidden": "true",
                }),
              })
            : null,
        }),
        (0, t.jsxs)("p", {
          className:
            "mt-4 flex flex-wrap items-center gap-1 text-muted-foreground text-sm",
          "aria-live": "polite",
          children: [
            (0, t.jsx)(D.DigitSwap, {
              value: i,
              className: "font-medium text-foreground tabular-nums",
            }),
            1 === i ? s.resultSingular : s.resultPlural,
            o
              ? (0, t.jsxs)(t.Fragment, {
                  children: [
                    " ",
                    s.resultsFor,
                    " ",
                    (0, t.jsxs)("span", {
                      className: "text-foreground",
                      children: ["“", o, "”"],
                    }),
                  ],
                })
              : null,
            (0, t.jsxs)("span", {
              className: "hidden sm:inline",
              children: [" · ", s.keyboardHint],
            }),
          ],
        }),
      ],
    });
  }
  function _({ open: e, onOpenChange: i, children: a }) {
    return (0, t.jsx)(y.AnimatedModal, {
      open: e,
      onOpenChange: i,
      backdropClassName: "bg-foreground/15 backdrop-blur-sm",
      viewportClassName: "overscroll-contain inset-3 sm:inset-6",
      panelClassName: "max-w-md rounded-3xl p-5",
      children: a,
    });
  }
  function G({ selectionKey: e, reduce: i, children: a }) {
    return (0, t.jsx)("aside", {
      className: "hidden xl:block",
      children: (0, t.jsx)("div", {
        className: "sticky top-8",
        children: e
          ? (0, t.jsx)(S.motion.div, {
              layout: !0,
              transition: i ? M : I.SPRING_LAYOUT,
              className: "overflow-hidden rounded-3xl border border-border",
              style: { borderRadius: 24 },
              children: (0, t.jsx)(L.AnimatePresence, {
                mode: "popLayout",
                initial: !1,
                children: (0, t.jsx)(
                  S.motion.div,
                  {
                    initial: !i && { opacity: 0, y: 6 },
                    animate: {
                      opacity: 1,
                      y: 0,
                      transition: i
                        ? M
                        : { duration: 0.24, ease: I.EASE_OUT, delay: 0.04 },
                    },
                    exit: i
                      ? { opacity: 0, transition: M }
                      : { opacity: 0, transition: { duration: 0.12 } },
                    className: "p-5",
                    children: a,
                  },
                  e,
                ),
              }),
            })
          : null,
      }),
    });
  }
  function H({ reduce: e }) {
    return (0, t.jsxs)(S.motion.svg, {
      viewBox: "0 0 120 120",
      className: "size-28",
      "aria-hidden": "true",
      initial: !e && { scale: 0.7, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: e ? M : I.SPRING_BOUNCE,
      children: [
        (0, t.jsx)("circle", {
          cx: "60",
          cy: "60",
          r: "46",
          fill: "none",
          strokeWidth: "1.5",
          strokeDasharray: "3 7",
          className: "stroke-border",
        }),
        (0, t.jsxs)(S.motion.g, {
          animate: e ? void 0 : { rotate: 360 },
          transition: { duration: 14, ease: "linear", repeat: 1 / 0 },
          style: { transformOrigin: "60px 60px" },
          children: [
            (0, t.jsx)("circle", {
              cx: "60",
              cy: "14",
              r: "3.5",
              className: "fill-foreground",
            }),
            (0, t.jsx)("circle", {
              cx: "106",
              cy: "60",
              r: "2.5",
              className: "fill-muted-foreground",
            }),
            (0, t.jsx)("circle", {
              cx: "27",
              cy: "93",
              r: "2",
              className: "fill-muted-foreground",
            }),
          ],
        }),
        (0, t.jsxs)(S.motion.g, {
          animate: e ? void 0 : { x: [0, 4, -2, 0], y: [0, -3, 2, 0] },
          transition: { duration: 4, ease: "easeInOut", repeat: 1 / 0 },
          children: [
            (0, t.jsx)("circle", {
              cx: "54",
              cy: "54",
              r: "18",
              strokeWidth: "5",
              className: "fill-background stroke-foreground",
            }),
            (0, t.jsx)("line", {
              x1: "67",
              y1: "67",
              x2: "80",
              y2: "80",
              strokeWidth: "6",
              strokeLinecap: "round",
              className: "stroke-foreground",
            }),
          ],
        }),
      ],
    });
  }
  function F({ title: e, hint: i, suggestions: a, reduce: s, onSuggest: n }) {
    return (0, t.jsxs)(S.motion.div, {
      initial: !s && { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0 },
      transition: s ? M : I.SPRING_PANEL,
      className:
        "flex flex-col items-center rounded-3xl border border-border px-6 py-14 text-center",
      children: [
        (0, t.jsx)(H, { reduce: s }),
        (0, t.jsx)("h2", {
          className: "mt-6 font-medium text-xl",
          children: e,
        }),
        (0, t.jsx)("p", {
          className: "mt-2 max-w-sm text-muted-foreground text-sm leading-6",
          children: i,
        }),
        (0, t.jsx)("div", {
          className: "mt-5 flex flex-wrap justify-center gap-2",
          children: a.map((e, i) =>
            (0, t.jsx)(
              S.motion.div,
              {
                initial: !s && { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: s
                  ? M
                  : { ...I.SPRING_PANEL, delay: 0.15 + 0.05 * i },
                children: (0, t.jsx)(f.Button, {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => n(e),
                  children: e,
                }),
              },
              e,
            ),
          ),
        }),
      ],
    });
  }
  let $ = (0, P.createContext)(0);
  function V({
    label: e,
    icon: i,
    count: a,
    showHeader: s,
    viewLabel: n,
    reduce: r,
    onView: o,
    children: l,
  }) {
    let [c] = (0, P.useState)(() => performance.now());
    return (0, t.jsx)($.Provider, {
      value: c,
      children: (0, t.jsxs)(S.motion.section, {
        layout: "position",
        initial: !r && { opacity: 0 },
        animate: { opacity: 1 },
        exit: r ? { opacity: 0 } : { opacity: 0, transition: E },
        transition: r ? M : I.SPRING_LAYOUT,
        "aria-label": e,
        className: "mb-10 last:mb-0",
        children: [
          s
            ? (0, t.jsxs)("div", {
                className: "mb-3 flex items-center justify-between gap-3",
                children: [
                  (0, t.jsxs)("h2", {
                    className: "flex items-center gap-2.5 font-medium text-xl",
                    children: [
                      (0, t.jsx)("span", {
                        className:
                          "grid size-8 place-items-center rounded-full bg-muted",
                        children: (0, t.jsx)(i, {
                          className: "size-4",
                          "aria-hidden": "true",
                        }),
                      }),
                      e,
                    ],
                  }),
                  (0, t.jsxs)(f.Button, {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: o,
                    children: [
                      n,
                      (0, t.jsx)(D.DigitSwap, {
                        value: a,
                        className: "tabular-nums",
                      }),
                      (0, t.jsx)(x.ArrowRight, {
                        className: "size-3.5",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                ],
              })
            : null,
          (0, t.jsx)("ul", { className: "space-y-2", children: l }),
        ],
      }),
    });
  }
  let K = (e) => `search-result-${e}`;
  function W({
    index: e,
    result: i,
    words: a,
    selected: s,
    reduce: n,
    onHover: r,
    onOpen: o,
  }) {
    let l = (0, P.useContext)($),
      [c] = (0, P.useState)(() =>
        performance.now() - l < 260 ? 0.045 * e : 0,
      ),
      d = "community" === i.type;
    return (0, t.jsxs)(S.motion.li, {
      id: K(i.id),
      layout: "position",
      initial: !n && { opacity: 0, y: 12, filter: "blur(6px)" },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: n ? M : { duration: 0.45, ease: I.EASE_OUT, delay: c },
      },
      exit: n
        ? { opacity: 0, transition: M }
        : { opacity: 0, scale: 0.97, filter: "blur(4px)", transition: E },
      transition: n ? M : I.SPRING_LAYOUT,
      onPointerEnter: r,
      className:
        "relative rounded-2xl has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground",
      children: [
        s
          ? (0, t.jsx)(S.motion.span, {
              layoutId: "search-result-selection",
              transition: n ? M : I.SPRING_SWAP,
              className:
                "pointer-events-none absolute inset-0 rounded-2xl border border-foreground/30",
            })
          : null,
        (0, t.jsxs)("article", {
          className: "relative flex gap-4 rounded-2xl border border-border p-4",
          children: [
            i.image
              ? (0, t.jsx)("img", {
                  src: i.image,
                  alt: "",
                  width: d ? 36 : 56,
                  height: d ? 36 : 56,
                  className: (0, A.cn)(
                    "shrink-0 object-cover",
                    d ? "size-9 rounded-full" : "size-14 rounded-xl",
                  ),
                })
              : null,
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsxs)("p", {
                  className: "truncate text-muted-foreground text-xs",
                  children: [i.path.join(" / "), " · ", i.meta],
                }),
                (0, t.jsx)("h3", {
                  className: "mt-1 font-medium",
                  children: (0, t.jsx)(f.Button, {
                    variant: "plain",
                    type: "button",
                    onClick: o,
                    "aria-haspopup": "dialog",
                    whileHover: void 0,
                    whileTap: void 0,
                    className:
                      "text-left font-medium text-base after:absolute after:inset-0 after:content-[''] focus-visible:ring-0 focus-visible:ring-offset-0",
                    children: (0, t.jsx)(k, { text: i.title, words: a }),
                  }),
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-1 line-clamp-2 text-muted-foreground text-sm leading-6",
                  children: (0, t.jsx)(k, { text: i.snippet, words: a }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function Y({
    id: e,
    query: i,
    type: a,
    groups: s,
    words: n,
    selectedId: r,
    typeLabels: o,
    typeIcons: l,
    suggestions: c,
    labels: d,
    reduce: u,
    onSelect: m,
    onOpen: p,
    onViewType: h,
    onSuggest: x,
  }) {
    let g = i.trim(),
      y = s.every((e) => 0 === e.items.length);
    return (0, t.jsx)("section", {
      id: e,
      "aria-label": d.resultsRegion,
      className: "min-w-0",
      children: (0, t.jsx)(L.AnimatePresence, {
        mode: "popLayout",
        children: y
          ? (0, t.jsx)(
              F,
              {
                title: g ? d.emptyTitle(g) : d.emptyIdle,
                hint: d.emptyHint,
                suggestions: c,
                reduce: u,
                onSuggest: x,
              },
              "empty",
            )
          : s.map((e) =>
              (0, t.jsx)(
                V,
                {
                  label: o[e.type],
                  icon: l[e.type],
                  count: e.items.length,
                  showHeader: "all" === a,
                  viewLabel: d.viewGroup,
                  reduce: u,
                  onView: () => h(e.type),
                  children: (0, t.jsx)(L.AnimatePresence, {
                    mode: "popLayout",
                    children: e.items.map((e, i) =>
                      (0, t.jsx)(
                        W,
                        {
                          index: i,
                          result: e,
                          words: n,
                          selected: r === e.id,
                          reduce: u,
                          onHover: () => m(e.id),
                          onOpen: () => p(e),
                        },
                        e.id,
                      ),
                    ),
                  }),
                },
                `${a}-${e.type}`,
              ),
            ),
      }),
    });
  }
  var Q = e.i(872289);
  function X({
    value: e,
    order: i,
    typeLabels: a,
    labels: s,
    countFor: n,
    onValueChange: r,
  }) {
    return (0, t.jsx)(Q.Tabs, {
      value: e,
      onValueChange: (e) => r(e),
      variant: "pill",
      className: "mt-8 overflow-x-auto",
      children: (0, t.jsx)(Q.TabsList, {
        "aria-label": s.typeTabs,
        className: "min-w-max",
        children: ["all", ...i].map((e) =>
          (0, t.jsxs)(
            Q.TabsTrigger,
            {
              value: e,
              className: "gap-2",
              children: [
                "all" === e ? s.allTypes : a[e],
                (0, t.jsx)(D.DigitSwap, {
                  value: n(e),
                  className: "font-mono text-xs tabular-nums opacity-60",
                }),
              ],
            },
            e,
          ),
        ),
      }),
    });
  }
  let J = "search-results-list";
  function Z({
    results: e = p,
    areas: i = r,
    typeOrder: a = l,
    typeLabels: s,
    typeIcons: n,
    suggestions: u = h,
    defaultQuery: m = "webhook",
    labels: x,
    search: g = j,
    onOpenResult: y,
    renderPreview: f,
    className: v,
  }) {
    let k = (0, C.useReducedMotion)(),
      L = { ...d, ...x },
      R = { ...o, ...s },
      I = { ...c, ...n },
      [E, M] = (0, P.useState)(m),
      [B, D] = (0, P.useState)("all"),
      [U, H] = (0, P.useState)(() => new Set()),
      [F, $] = (0, P.useState)(null),
      [V, W] = (0, P.useState)(!1),
      Q = (0, P.useMemo)(() => b(E), [E]),
      ee = (0, P.useMemo)(() => {
        var t;
        return (
          (t = g(e, E)),
          0 === U.size ? t : t.filter((e) => U.has(e.area))
        );
      }, [g, e, E, U]),
      et = (0, P.useMemo)(() => w(ee, B), [ee, B]),
      ei = et.find((e) => e.id === F) ?? et[0] ?? null;
    (0, P.useEffect)(() => {
      V && !ei && W(!1);
    }, [V, ei]);
    let ea =
        "all" !== B
          ? [{ type: B, items: et }]
          : a
              .map((e) => ({ type: e, items: et.filter((t) => t.type === e) }))
              .filter((e) => e.items.length > 0),
      es = ea.flatMap((e) => e.items),
      en = (e) => {
        ($(e.id),
          y?.(e),
          window.matchMedia("(min-width: 1280px)").matches || W(!0));
      },
      er = (e) => {
        if (0 === es.length) return;
        let t = ei ? es.findIndex((e) => e.id === ei.id) : -1,
          i = es[(t + e + es.length) % es.length];
        ($(i.id),
          document
            .getElementById(K(i.id))
            ?.scrollIntoView({
              block: "nearest",
              behavior: k ? "auto" : "smooth",
            }));
      },
      eo = (e, i) => {
        let a = i ? () => W(!1) : void 0;
        return f
          ? f(e, { words: Q, inDialog: i, onClose: a })
          : (0, t.jsx)(N, {
              result: e,
              words: Q,
              typeLabel: R[e.type],
              icon: I[e.type],
              openLabel: L.openResult(R[e.type]),
              closeLabel: L.closePreview,
              inDialog: i,
              onClose: a,
            });
      };
    return (0, t.jsxs)("main", {
      className: (0, A.cn)(
        "min-h-screen w-full bg-background px-4 py-12 font-sans text-foreground sm:px-8 sm:py-16",
        v,
      ),
      children: [
        (0, t.jsxs)(S.motion.div, {
          initial: !k && "hidden",
          animate: "show",
          variants: T,
          className: "mx-auto w-full max-w-6xl",
          children: [
            (0, t.jsx)(S.motion.div, {
              variants: z,
              className: "max-w-2xl",
              children: (0, t.jsx)(q, {
                query: E,
                count: et.length,
                listId: J,
                labels: L,
                onQueryChange: M,
                onKeyDown: (e) => {
                  "ArrowDown" === e.key
                    ? (e.preventDefault(), er(1))
                    : "ArrowUp" === e.key
                      ? (e.preventDefault(), er(-1))
                      : "Enter" === e.key && ei && (e.preventDefault(), en(ei));
                },
              }),
            }),
            (0, t.jsx)(S.motion.div, {
              variants: z,
              children: (0, t.jsx)(X, {
                value: B,
                order: a,
                typeLabels: R,
                labels: L,
                countFor: (e) => w(ee, e).length,
                onValueChange: D,
              }),
            }),
            (0, t.jsxs)(S.motion.div, {
              variants: z,
              className:
                "mt-8 grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)] xl:grid-cols-[12rem_minmax(0,1fr)_20rem]",
              children: [
                (0, t.jsx)(O, {
                  areas: i,
                  selected: U,
                  labels: L,
                  reduce: k,
                  onToggle: (e, t) =>
                    H((i) => {
                      let a = new Set(i);
                      return (t ? a.add(e) : a.delete(e), a);
                    }),
                  onClear: () => H(new Set()),
                }),
                (0, t.jsx)(Y, {
                  id: J,
                  query: E,
                  type: B,
                  groups: ea,
                  words: Q,
                  selectedId: ei?.id ?? null,
                  typeLabels: R,
                  typeIcons: I,
                  suggestions: u,
                  labels: L,
                  reduce: k,
                  onSelect: $,
                  onOpen: en,
                  onViewType: D,
                  onSuggest: (e) => {
                    (M(e), D("all"), H(new Set()));
                  },
                }),
                (0, t.jsx)(G, {
                  selectionKey: ei?.id ?? null,
                  reduce: k,
                  children: ei ? eo(ei, !1) : null,
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)(_, {
          open: V && null !== ei,
          onOpenChange: W,
          children: ei ? eo(ei, !0) : null,
        }),
      ],
    });
  }
  e.s(
    [
      "SearchResultsPreview",
      0,
      function () {
        return (0, t.jsx)(Z, {});
      },
    ],
    668018,
  );
}
