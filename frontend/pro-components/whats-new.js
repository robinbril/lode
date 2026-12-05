// Module 978634
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(88653),
    i = e.i(772328),
    s = e.i(271645),
    r = e.i(689664),
    n = e.i(456420);
  let l = {
    name: "git-pull-request-arrow",
    size: 24,
    node: [
      ["circle", { cx: "5", cy: "6", r: "3", key: "1qnov2" }],
      ["path", { d: "M5 9v12", key: "ih889a" }],
      ["circle", { cx: "19", cy: "18", r: "3", key: "1qljk2" }],
      ["path", { d: "m15 9-3-3 3-3", key: "1lwv8l" }],
      ["path", { d: "M12 6h5a2 2 0 0 1 2 2v7", key: "1yj91y" }],
    ],
  };
  l.node;
  let o = (0, n.default)(l);
  var d = e.i(364569),
    c = e.i(624006),
    u = e.i(532181),
    m = e.i(237581),
    x = e.i(647163);
  let h = ["In progress", "In review", "Shipped"],
    p = [["w-3/4", "w-1/2"], ["w-2/3"], ["w-1/2", "w-3/5"]];
  function g({ width: e }) {
    return (0, t.jsxs)("div", {
      className:
        "space-y-1.5 rounded-lg border border-border bg-background p-2",
      children: [
        (0, t.jsx)("div", {
          className: (0, x.cn)("h-1.5 rounded-full bg-muted", e),
        }),
        (0, t.jsx)("div", { className: "h-1.5 w-1/3 rounded-full bg-muted" }),
      ],
    });
  }
  function b({ active: e, reduceMotion: i }) {
    let n = (0, s.useId)(),
      [l, x] = (0, s.useState)(0),
      f = e && !i,
      v = i ? 2 : l % h.length,
      y = Math.floor(l / h.length);
    return (
      (0, s.useEffect)(() => {
        if (!f) return;
        let e = window.setInterval(() => x((e) => e + 1), 1800);
        return () => window.clearInterval(e);
      }, [f]),
      (0, t.jsxs)("div", {
        "aria-hidden": !0,
        className:
          "flex size-full flex-col gap-3 bg-linear-to-br from-teal-500/15 via-background to-sky-500/15 p-3 sm:p-5",
        children: [
          (0, t.jsxs)("div", {
            className:
              "flex w-fit max-w-full items-center gap-2 rounded-full border border-border bg-background py-1 pr-3 pl-1 text-xs",
            children: [
              (0, t.jsx)("span", {
                className:
                  "flex size-5 shrink-0 items-center justify-center rounded-full bg-muted",
                children: (0, t.jsx)(d.Zap, {
                  className: "size-3 text-muted-foreground",
                }),
              }),
              (0, t.jsx)("span", {
                className: "truncate text-muted-foreground",
                children: "When a review is approved, move to the next column",
              }),
            ],
          }),
          (0, t.jsx)(c.LayoutGroup, {
            id: n,
            children: (0, t.jsx)("div", {
              className: "grid min-h-0 flex-1 grid-cols-3 gap-2 sm:gap-3",
              children: h.map((e, i) =>
                (0, t.jsxs)(
                  "div",
                  {
                    className:
                      "flex min-h-0 flex-col gap-1.5 overflow-clip rounded-xl border border-border bg-background/70 p-1.5 sm:gap-2 sm:p-2",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "flex items-center justify-between px-1 text-xs font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "truncate",
                            children: e,
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "font-mono text-muted-foreground tabular-nums",
                            children: p[i].length + +(v === i),
                          }),
                        ],
                      }),
                      (0, t.jsx)(a.AnimatePresence, {
                        mode: "popLayout",
                        initial: !1,
                        children:
                          v === i
                            ? (0, t.jsxs)(
                                u.motion.div,
                                {
                                  layoutId: `${n}-card-${y}`,
                                  initial: { opacity: 0, scale: 0.94 },
                                  animate: { opacity: 1, scale: 1 },
                                  exit: {
                                    opacity: 0,
                                    scale: 0.94,
                                    transition: {
                                      duration: 0.15,
                                      ease: m.EASE_IN,
                                    },
                                  },
                                  transition: {
                                    layout: m.SPRING_LAYOUT,
                                    default: {
                                      duration: 0.3,
                                      ease: m.EASE_OUT,
                                    },
                                  },
                                  className:
                                    "space-y-1.5 rounded-lg border border-foreground/20 bg-background p-2",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className:
                                        "flex items-center gap-1.5 text-xs font-medium",
                                      children: [
                                        (0, t.jsx)(o, {
                                          className:
                                            "size-3 shrink-0 text-muted-foreground",
                                        }),
                                        (0, t.jsx)("span", {
                                          className: "truncate",
                                          children: "Billing export",
                                        }),
                                      ],
                                    }),
                                    i > 0
                                      ? (0, t.jsxs)(u.motion.span, {
                                          initial: { opacity: 0, scale: 0.6 },
                                          animate: { opacity: 1, scale: 1 },
                                          transition: m.SPRING_BOUNCE,
                                          className:
                                            "inline-flex max-w-full items-center gap-1 rounded-full border border-teal-500/25 bg-teal-500/10 px-1.5 py-0.5 text-xs text-teal-700 dark:text-teal-300",
                                          children: [
                                            (0, t.jsx)(r.Check, {
                                              className: "size-3 shrink-0",
                                            }),
                                            (0, t.jsx)("span", {
                                              className: "truncate",
                                              children: "Moved by rule",
                                            }),
                                          ],
                                        })
                                      : null,
                                  ],
                                },
                                `card-${y}`,
                              )
                            : null,
                      }),
                      p[i].map((e) => (0, t.jsx)(g, { width: e }, e)),
                    ],
                  },
                  e,
                ),
              ),
            }),
          }),
        ],
      })
    );
  }
  let f = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    v = {
      teaserCta: "See what's new",
      dismissTeaser: "Dismiss release announcement",
      close: "Close release notes",
      back: "Back",
      next: "Next",
      done: "Got it",
      changelog: "View full changelog",
      highlights: "Highlights",
      slideStatus: (e, t) => `Slide ${e} of ${t}`,
      goToSlide: (e, t) => `Go to slide ${e}: ${t}`,
      formatDate: (e) => f.format(new Date(e)),
    },
    y = {
      version: "4.2",
      label: "New in 4.2",
      date: "2026-10-08",
      headline: "Guest boards, self-moving cards, and a new timeline",
    },
    j = [
      {
        id: "feature",
        label: "New feature",
        pillClassName:
          "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
      },
      {
        id: "improvement",
        label: "Improvement",
        pillClassName:
          "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
      },
      {
        id: "fix",
        label: "Fix",
        pillClassName:
          "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      },
    ],
    N = "https://pro.beui.dev",
    w = [
      {
        id: "guest-boards",
        category: "feature",
        title: "Share one board with a client",
        description:
          "Invite guests to a single Northwind board without giving them a seat in your workspace.",
        highlights: [
          "Guests only see the boards you share.",
          "Links expire after 30 days unless you extend them.",
          "Every guest edit lands in the board history.",
        ],
        media: {
          src: `${N}/features/watercolor-valley.webp`,
          alt: "Watercolor valley artwork for guest boards",
        },
        cta: { label: "Share a board", href: "#guest-boards" },
      },
      {
        id: "auto-move",
        category: "feature",
        title: "Cards move when the work does",
        description:
          "Set a rule once and Northwind moves cards to the next column when a review is approved.",
        highlights: [
          "Trigger on approvals, merged branches, or due dates.",
          "Every automatic move is labelled on the card.",
        ],
        media: {
          render: ({ active: e, reduceMotion: t }) =>
            (0, s.createElement)(b, { active: e, reduceMotion: t }),
        },
        cta: { label: "Create a rule", href: "#auto-move" },
      },
      {
        id: "timeline",
        category: "improvement",
        title: "Timeline view, now with dependencies",
        description:
          "Drag a bar to reschedule and everything that depends on it shifts along with it.",
        highlights: [
          "Zoom between weeks, months, and quarters.",
          "Drag a bar's edge to change its length.",
        ],
        media: {
          src: `${N}/content/journey-sketch.webp`,
          alt: "Pencil sketch of a winding path for the timeline view",
        },
      },
      {
        id: "insights",
        category: "improvement",
        title: "Usage insights on every plan",
        description:
          "Active members, storage, and automation runs in one place, compared week over week.",
        highlights: [
          "Download any chart for your team update.",
          "Spot idle seats before your next renewal.",
        ],
        media: {
          src: `${N}/content/metrics-isometric.webp`,
          alt: "Isometric illustration of stacked metric blocks",
        },
        cta: { label: "Open insights", href: "#insights" },
      },
    ];
  var k = e.i(263676),
    S = e.i(18643),
    C = e.i(824524),
    z = e.i(711241),
    A = e.i(768877);
  function E(e, t) {
    return {
      enter: ({ direction: t, reduce: a }) =>
        a ? { opacity: 0 } : { opacity: 0, x: t * e, filter: "blur(8px)" },
      center: ({ reduce: e }) => ({
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: e
          ? { duration: 0.2, delay: t }
          : {
              x: { duration: 0.5, delay: t, ease: m.EASE_OUT },
              opacity: { duration: 0.3, delay: t, ease: m.EASE_OUT },
              filter: { duration: 0.4, delay: t, ease: m.EASE_OUT },
            },
      }),
      exit: ({ direction: t, reduce: a }) =>
        a
          ? { opacity: 0, transition: { duration: 0.15 } }
          : {
              opacity: 0,
              x: -(t * e),
              filter: "blur(8px)",
              transition: { duration: 0.2, ease: m.EASE_IN },
            },
    };
  }
  let T = E(48, 0),
    M = E(24, 0.08),
    P = [
      { scale: [1.04, 1.14], x: ["0%", "-2.5%"], y: ["0%", "-1.5%"] },
      { scale: [1.12, 1.04], x: ["-2%", "1.5%"], y: ["-1%", "0.5%"] },
      { scale: [1.05, 1.13], x: ["1.5%", "-1%"], y: ["1%", "-1.5%"] },
    ],
    I = {
      duration: 16,
      ease: m.EASE_IN_OUT,
      repeat: 1 / 0,
      repeatType: "mirror",
    },
    _ = { duration: 0.2, ease: m.EASE_OUT };
  function U({ slides: e, index: a, labels: i, reduceMotion: s, onSelect: r }) {
    return (0, t.jsx)("div", {
      className: "flex items-center",
      children: e.map((e, n) => {
        let l = n === a;
        return (0, t.jsx)(
          C.Button,
          {
            variant: "plain",
            size: "sm",
            "aria-label": i.goToSlide(n + 1, e.title),
            "aria-current": l ? "step" : void 0,
            onClick: () => r(n),
            whileHover: void 0,
            whileTap: void 0,
            className: "group flex h-10 items-center justify-center px-1",
            children: (0, t.jsx)(u.motion.span, {
              layout: !s,
              transition: m.SPRING_LAYOUT,
              style: { borderRadius: 999 },
              className: (0, x.cn)(
                "block h-2 transition-colors",
                l
                  ? "w-6 bg-foreground"
                  : "w-2 bg-foreground/20 group-hover:bg-foreground/40",
              ),
            }),
          },
          e.id,
        );
      }),
    });
  }
  function O({
    slides: e,
    index: i,
    labels: s,
    reduceMotion: r,
    canPrev: n,
    isLast: l,
    changelogHref: o,
    onSelect: d,
    onPrev: c,
    onNext: x,
    onDone: h,
  }) {
    let p = r
        ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
        : {
            initial: { opacity: 0, y: 6, filter: "blur(4px)" },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          },
      g = !!o && /^https?:\/\//.test(o);
    return (0, t.jsxs)("div", {
      className:
        "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
      children: [
        (0, t.jsx)("div", {
          className: "flex justify-center sm:justify-start",
          children: (0, t.jsx)(U, {
            slides: e,
            index: i,
            labels: s,
            reduceMotion: r,
            onSelect: d,
          }),
        }),
        (0, t.jsxs)("div", {
          className: "flex items-center justify-end gap-2",
          children: [
            (0, t.jsx)(a.AnimatePresence, {
              initial: !1,
              children:
                l && o
                  ? (0, t.jsx)(
                      C.ButtonLink,
                      {
                        href: o,
                        variant: "ghost",
                        initial: p.initial,
                        animate: { ...p.animate, transition: _ },
                        exit: {
                          opacity: 0,
                          transition: { duration: 0.12, ease: m.EASE_IN },
                        },
                        className: "h-9 px-3 text-sm",
                        ...(g
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : {}),
                        children: s.changelog,
                      },
                      "changelog",
                    )
                  : null,
            }),
            (0, t.jsxs)(C.Button, {
              variant: "outline",
              disabled: !n,
              onClick: c,
              "aria-label": s.back,
              className: "h-9 gap-1.5 px-3 text-sm sm:px-4",
              children: [
                (0, t.jsx)(z.ArrowLeft, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
                (0, t.jsx)("span", {
                  className: "sr-only sm:not-sr-only",
                  children: s.back,
                }),
              ],
            }),
            (0, t.jsx)(C.Button, {
              "data-autofocus": !0,
              onClick: l ? h : x,
              className: "h-9 min-w-24 gap-1.5 px-4 text-sm",
              children: (0, t.jsx)(a.AnimatePresence, {
                mode: "wait",
                initial: !1,
                children: (0, t.jsxs)(
                  u.motion.span,
                  {
                    initial: p.initial,
                    animate: { ...p.animate, transition: _ },
                    exit: {
                      opacity: 0,
                      transition: { duration: 0.1, ease: m.EASE_IN },
                    },
                    className: "inline-flex items-center gap-1.5",
                    children: [
                      l ? s.done : s.next,
                      l
                        ? null
                        : (0, t.jsx)(A.ArrowRight, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                    ],
                  },
                  l ? "done" : "next",
                ),
              }),
            }),
          ],
        }),
      ],
    });
  }
  var L = e.i(375775);
  function R({
    slide: e,
    category: i,
    release: s,
    labels: n,
    direction: l,
    reduceMotion: o,
  }) {
    var d;
    let c = { direction: l, reduce: o },
      m = e.highlights?.slice(0, 3) ?? [],
      h = !!e.cta && ((d = e.cta.href), /^https?:\/\//.test(d));
    return (0, t.jsx)("div", {
      className: "relative min-h-60 overflow-clip sm:min-h-52",
      children: (0, t.jsx)(a.AnimatePresence, {
        mode: "wait",
        initial: !1,
        custom: c,
        children: (0, t.jsxs)(
          u.motion.div,
          {
            custom: c,
            variants: M,
            initial: "enter",
            animate: "center",
            exit: "exit",
            className: "space-y-3",
            children: [
              (0, t.jsxs)("div", {
                className: "flex flex-wrap items-center gap-2 text-xs",
                children: [
                  i
                    ? (0, t.jsx)("span", {
                        className: (0, x.cn)(
                          "rounded-full border px-2.5 py-0.5 font-medium",
                          i.pillClassName,
                        ),
                        children: i.label,
                      })
                    : null,
                  (0, t.jsxs)("span", {
                    className: "text-muted-foreground",
                    children: [s.label, " · ", n.formatDate(s.date)],
                  }),
                ],
              }),
              (0, t.jsx)(S.AnimatedModalTitle, {
                className: "text-xl font-medium text-balance",
                children: e.title,
              }),
              (0, t.jsx)("p", {
                className: "text-sm text-pretty text-muted-foreground",
                children: e.description,
              }),
              m.length
                ? (0, t.jsx)("ul", {
                    "aria-label": n.highlights,
                    className: "space-y-1.5 text-sm",
                    children: m.map((e) =>
                      (0, t.jsxs)(
                        "li",
                        {
                          className: "flex gap-2",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-muted",
                              children: (0, t.jsx)(r.Check, {
                                "aria-hidden": !0,
                                className: "size-2.5",
                              }),
                            }),
                            (0, t.jsx)("span", { children: e }),
                          ],
                        },
                        e,
                      ),
                    ),
                  })
                : null,
              e.cta
                ? (0, t.jsxs)(C.ButtonLink, {
                    href: e.cta.href,
                    variant: "outline",
                    className: "h-9 gap-1.5 px-4 text-sm",
                    ...(h
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {}),
                    children: [
                      e.cta.label,
                      (0, t.jsx)(L.ArrowUpRight, {
                        "aria-hidden": !0,
                        className: "size-4",
                      }),
                    ],
                  })
                : null,
            ],
          },
          e.id,
        ),
      }),
    });
  }
  var B = e.i(449492),
    D = e.i(887652);
  function $({ media: e, variant: a = 0, animated: i, className: s }) {
    let r = P[a % P.length];
    return (0, t.jsx)(u.motion.img, {
      src: e.src,
      alt: e.alt,
      decoding: "async",
      draggable: !1,
      initial: !1,
      animate: i
        ? { scale: r.scale, x: r.x, y: r.y }
        : { scale: 1, x: "0%", y: "0%" },
      transition: i ? I : { duration: 0 },
      className: (0, x.cn)(
        "size-full object-cover select-none will-change-transform",
        s,
      ),
    });
  }
  function G({
    slide: e,
    index: i,
    direction: r,
    reduceMotion: n,
    canPrev: l,
    canNext: o,
    onPrev: d,
    onNext: c,
    children: h,
    className: p,
  }) {
    var g, b, f;
    let { x: v, handlers: y } = (function ({
        onSwipeLeft: e,
        onSwipeRight: t,
        canSwipeLeft: a,
        canSwipeRight: i,
        reduceMotion: r = !1,
        threshold: n = 0.18,
      }) {
        let l = (0, D.useMotionValue)(0),
          o = (0, s.useRef)(null),
          d = (0, s.useCallback)((e) => {
            0 === e.button &&
              (o.current = {
                id: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                startTime: e.timeStamp,
                width: e.currentTarget.getBoundingClientRect().width || 1,
                horizontal: null,
              });
          }, []),
          c = (0, s.useCallback)(
            (e) => {
              var t;
              let s = o.current;
              if (!s || s.id !== e.pointerId) return;
              let n = e.clientX - s.startX,
                d = e.clientY - s.startY;
              if (null === s.horizontal) {
                if (6 > Math.hypot(n, d)) return;
                if (
                  ((s.horizontal = Math.abs(n) > Math.abs(d)), !s.horizontal)
                ) {
                  o.current = null;
                  return;
                }
                e.currentTarget.setPointerCapture(e.pointerId);
              }
              if (r) return;
              let c = n < 0 ? a : i;
              l.set(
                Math.sign(n) *
                  (1 -
                    1 /
                      ((Math.abs(n) * (c ? 0.9 : 0.25)) / (t = s.width) + 1)) *
                  t,
              );
            },
            [a, i, r, l],
          ),
          u = (0, s.useCallback)(
            (s, d) => {
              let c = o.current;
              if (
                !c ||
                c.id !== s.pointerId ||
                ((o.current = null),
                s.currentTarget.hasPointerCapture(s.pointerId) &&
                  s.currentTarget.releasePointerCapture(s.pointerId),
                (0, B.animate)(l, 0, r ? { duration: 0 } : m.SPRING_PANEL),
                d || !c.horizontal)
              )
                return;
              let u = s.clientX - c.startX,
                x = Math.max(s.timeStamp - c.startTime, 1);
              (Math.abs(u) > c.width * n || Math.abs(u) / x > 0.5) &&
                (u < 0 && a ? e() : u > 0 && i && t());
            },
            [a, i, e, t, r, n, l],
          );
        return {
          x: l,
          handlers: {
            onPointerDown: d,
            onPointerMove: c,
            onPointerUp: (e) => u(e, !1),
            onPointerCancel: (e) => u(e, !0),
          },
        };
      })({
        onSwipeLeft: c,
        onSwipeRight: d,
        canSwipeLeft: o,
        canSwipeRight: l,
        reduceMotion: n,
      }),
      j = { direction: r, reduce: n };
    return (0, t.jsxs)("div", {
      className: (0, x.cn)(
        "relative aspect-video w-full touch-pan-y overflow-clip rounded-2xl border border-border bg-background select-none",
        p,
      ),
      ...y,
      children: [
        (0, t.jsx)(u.motion.div, {
          style: { x: v },
          className: "absolute inset-0 cursor-grab",
          children: (0, t.jsx)(a.AnimatePresence, {
            initial: !1,
            custom: j,
            children: (0, t.jsx)(
              u.motion.div,
              {
                custom: j,
                variants: T,
                initial: "enter",
                animate: "center",
                exit: "exit",
                className: "absolute inset-0",
                children:
                  ((g = e.media),
                  (b = i),
                  (f = n),
                  "src" in g
                    ? (0, t.jsx)($, { media: g, variant: b, animated: !f })
                    : "function" == typeof g.render
                      ? g.render({ active: !0, reduceMotion: f })
                      : g.render),
              },
              e.id,
            ),
          }),
        }),
        h,
      ],
    });
  }
  function X({
    open: e,
    onOpenChange: a,
    onExitComplete: i,
    release: r,
    slides: n,
    categories: l,
    labels: o,
    navigation: d,
    reduceMotion: c,
    autoplay: u,
    changelogHref: m,
    onDone: h,
    panelClassName: p,
  }) {
    let {
        index: g,
        direction: b,
        canPrev: f,
        canNext: v,
        isLast: y,
        goTo: j,
        next: N,
        prev: w,
      } = d,
      z = n[g],
      A = l.find((e) => e.id === z?.category),
      [E, T] = (0, s.useState)(!1),
      [M, P] = (0, s.useState)(!1),
      I = E || M;
    return (
      (0, s.useEffect)(() => {
        if (!e || !u || I || c || !v) return;
        let t = window.setTimeout(N, u);
        return () => window.clearTimeout(t);
      }, [e, u, I, c, v, N]),
      (0, t.jsx)(S.AnimatedModal, {
        open: e,
        onOpenChange: a,
        onExitComplete: i,
        panelClassName: (0, x.cn)("max-w-3xl rounded-3xl", p),
        children: (0, t.jsxs)("div", {
          onKeyDown: d.onKeyDown,
          className: "p-2",
          children: [
            z
              ? (0, t.jsx)(G, {
                  slide: z,
                  index: g,
                  direction: b,
                  reduceMotion: c,
                  canPrev: f,
                  canNext: v,
                  onPrev: w,
                  onNext: N,
                  children: (0, t.jsx)(C.Button, {
                    variant: "secondary",
                    size: "icon",
                    "aria-label": o.close,
                    onClick: () => a(!1),
                    className:
                      "absolute top-3 right-3 z-10 bg-background/80 backdrop-blur",
                    children: (0, t.jsx)(k.X, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  }),
                })
              : null,
            (0, t.jsxs)("div", {
              className: "px-4 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5",
              children: [
                z
                  ? (0, t.jsx)(R, {
                      slide: z,
                      category: A,
                      release: r,
                      labels: o,
                      direction: b,
                      reduceMotion: c,
                    })
                  : (0, t.jsx)(S.AnimatedModalTitle, {
                      className: "text-xl font-medium",
                      children: r.label,
                    }),
                (0, t.jsx)("p", {
                  "aria-live": "polite",
                  className: "sr-only",
                  children: z ? o.slideStatus(g + 1, n.length) : "",
                }),
                (0, t.jsx)("div", {
                  className: "mt-5",
                  onPointerEnter: () => T(!0),
                  onPointerLeave: () => T(!1),
                  onFocus: (e) => {
                    e.target.matches(":focus-visible") && P(!0);
                  },
                  onBlur: (e) => {
                    e.currentTarget.contains(e.relatedTarget) || P(!1);
                  },
                  children: (0, t.jsx)(O, {
                    slides: n,
                    index: g,
                    labels: o,
                    reduceMotion: c,
                    canPrev: f,
                    isLast: y,
                    changelogHref: m,
                    onSelect: j,
                    onPrev: w,
                    onNext: N,
                    onDone: h,
                  }),
                }),
              ],
            }),
          ],
        }),
      })
    );
  }
  var H = e.i(957618);
  let Y = [
    { x: 0, rotate: -8 },
    { x: 14, rotate: -1 },
    { x: 28, rotate: 7 },
  ];
  function q({ slides: e, spread: a, reduceMotion: i, className: r }) {
    let n = e
        .map((e) => ("src" in e.media ? e.media.src : e.media.thumbnail))
        .filter((e) => !!e)
        .slice(0, 3),
      [l, o] = (0, s.useState)(!1);
    return n.length
      ? (0, t.jsx)("div", {
          "aria-hidden": !0,
          className: (0, x.cn)("relative h-12 shrink-0", r),
          style: { width: 48 + (n.length - 1) * 14 + 4 },
          children: n.map((e, s) => {
            let r = Y[s],
              n = i
                ? { opacity: 1, x: r.x, rotate: r.rotate }
                : {
                    opacity: 1,
                    x: r.x * (a ? 1.35 : 1),
                    rotate: r.rotate * (a ? 1.4 : 1),
                    y: a ? -2 : 0,
                  };
            return (0, t.jsx)(
              u.motion.div,
              {
                initial: i
                  ? { opacity: 0, x: r.x, rotate: r.rotate }
                  : { opacity: 0, x: 0, rotate: 0, y: 6 },
                animate: n,
                transition: {
                  duration: 0.45,
                  ease: m.EASE_OUT,
                  delay: l ? 0 : 0.85 + 0.07 * s,
                },
                onAnimationComplete: () => o(!0),
                className:
                  "absolute top-0 left-0 size-12 overflow-clip rounded-xl border-2 border-background bg-muted",
                style: { zIndex: s },
                children: (0, t.jsx)("img", {
                  src: e,
                  alt: "",
                  loading: "lazy",
                  decoding: "async",
                  draggable: !1,
                  className: "size-full object-cover",
                }),
              },
              e,
            );
          }),
        })
      : null;
  }
  let K = {
    "bottom-right": "absolute right-4 bottom-4 z-10",
    "bottom-left": "absolute bottom-4 left-4 z-10",
    inline: "relative",
  };
  function Z({
    release: e,
    slides: a,
    labels: i,
    placement: r,
    reduceMotion: n,
    onOpen: l,
    onDismiss: o,
    className: d,
  }) {
    let c = (0, H.useHoverCapable)(),
      [h, p] = (0, s.useState)(!1),
      g = e.headline ?? a[0]?.title ?? e.label;
    return (0, t.jsxs)(u.motion.aside, {
      "aria-label": e.label,
      ...{
        initial: n
          ? { opacity: 0 }
          : { opacity: 0, y: 24, filter: "blur(6px)" },
        animate: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: n
            ? { duration: 0.2, delay: 0.6 }
            : { duration: 0.55, delay: 0.6, ease: m.EASE_OUT },
        },
        exit: {
          opacity: 0,
          y: 16 * !n,
          transition: { duration: 0.18, ease: m.EASE_IN },
        },
      },
      onPointerEnter: () => c && p(!0),
      onPointerLeave: () => p(!1),
      className: (0, x.cn)(
        K[r],
        "w-80 max-w-[calc(100%-2rem)] rounded-3xl border border-border bg-background p-3 text-foreground transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring hover:border-foreground/20",
        "inline" === r && "max-w-full",
        d,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start gap-3 p-1",
          children: [
            (0, t.jsx)(q, {
              slides: a,
              spread: h && !n,
              reduceMotion: n,
              className: "mt-0.5",
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsxs)("p", {
                  className:
                    "flex items-center gap-1.5 text-xs text-muted-foreground",
                  children: [
                    (0, t.jsxs)("span", {
                      className: "relative flex size-2",
                      children: [
                        n
                          ? null
                          : (0, t.jsx)("span", {
                              className:
                                "absolute inset-0 animate-ping rounded-full bg-teal-500/60 [animation-iteration-count:3]",
                            }),
                        (0, t.jsx)("span", {
                          className: "relative size-2 rounded-full bg-teal-500",
                        }),
                      ],
                    }),
                    (0, t.jsx)("span", {
                      className: "font-medium text-foreground",
                      children: e.label,
                    }),
                  ],
                }),
                (0, t.jsx)("p", {
                  className: "mt-1 line-clamp-2 text-sm text-pretty",
                  children: g,
                }),
              ],
            }),
            (0, t.jsx)(C.Button, {
              variant: "ghost",
              size: "icon",
              "aria-label": i.dismissTeaser,
              onClick: o,
              className: "relative z-10 -mt-1 -mr-1 shrink-0",
              children: (0, t.jsx)(k.X, {
                "aria-hidden": !0,
                className: "size-4",
              }),
            }),
          ],
        }),
        (0, t.jsx)(C.Button, {
          onClick: l,
          "aria-haspopup": "dialog",
          whileHover: void 0,
          whileTap: void 0,
          className:
            "mt-2 h-9 w-full text-sm focus-visible:ring-0 focus-visible:ring-offset-0 after:absolute after:inset-0 after:rounded-3xl after:content-['']",
          children: i.teaserCta,
        }),
      ],
    });
  }
  function F({
    release: e = y,
    slides: r = w,
    categories: n = j,
    labels: l,
    teaserPlacement: o = "bottom-right",
    showTeaser: d = !0,
    defaultOpen: c = !1,
    open: u,
    onOpenChange: m,
    onDismissTeaser: x,
    onComplete: h,
    changelogHref: p = "#changelog",
    autoplay: g = !1,
    className: b,
    teaserClassName: f,
    panelClassName: N,
  }) {
    let k = (0, i.useReducedMotion)() ?? !1,
      S = (0, s.useMemo)(() => ({ ...v, ...l }), [l]),
      [C, z] = (0, s.useState)(c),
      A = u ?? C,
      [E, T] = (0, s.useState)(!0),
      M = (function (e) {
        let [t, a] = (0, s.useState)({ index: 0, direction: 1 }),
          i = Math.max(e - 1, 0),
          r = Math.min(t.index, i),
          n = (0, s.useCallback)(
            (e) =>
              a((t) => {
                let a = Math.min(Math.max(e, 0), i),
                  s = Math.min(t.index, i);
                return a === s ? t : { index: a, direction: a > s ? 1 : -1 };
              }),
            [i],
          ),
          l = (0, s.useCallback)(() => n(r + 1), [n, r]),
          o = (0, s.useCallback)(() => n(r - 1), [n, r]),
          d = (0, s.useCallback)(() => a({ index: 0, direction: 1 }), []),
          c = (0, s.useCallback)(
            (e) => {
              e.target.closest("input, textarea, [contenteditable='true']") ||
                ("ArrowRight" === e.key
                  ? (e.preventDefault(), l())
                  : "ArrowLeft" === e.key && (e.preventDefault(), o()));
            },
            [l, o],
          );
        return {
          index: r,
          direction: t.direction,
          canPrev: r > 0,
          canNext: r < i,
          isLast: r === i,
          goTo: n,
          next: l,
          prev: o,
          reset: d,
          onKeyDown: c,
        };
      })(r.length),
      { reset: P } = M,
      I = (0, s.useCallback)(
        (e) => {
          (void 0 === u && z(e), m?.(e));
        },
        [m, u],
      ),
      _ = (0, s.useCallback)(() => {
        (T(!1), x?.());
      }, [x]),
      U = (0, s.useCallback)(() => {
        (h?.(), I(!1));
      }, [h, I]);
    return (0, t.jsxs)("div", {
      className: b,
      children: [
        (0, t.jsx)(a.AnimatePresence, {
          children:
            d && E
              ? (0, t.jsx)(
                  Z,
                  {
                    release: e,
                    slides: r,
                    labels: S,
                    placement: o,
                    reduceMotion: k,
                    onOpen: () => I(!0),
                    onDismiss: _,
                    className: f,
                  },
                  "teaser",
                )
              : null,
        }),
        (0, t.jsx)(X, {
          open: A,
          onOpenChange: I,
          onExitComplete: P,
          release: e,
          slides: r,
          categories: n,
          labels: S,
          navigation: M,
          reduceMotion: k,
          autoplay: !0 === g ? 6e3 : "number" == typeof g && g > 0 && g,
          changelogHref: p,
          onDone: U,
          panelClassName: N,
        }),
      ],
    });
  }
  let W = ["w-2/3", "w-1/2", "w-3/5", "w-2/5"],
    V = ["first", "second", "third"];
  e.s(
    [
      "WhatsNewPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "mx-auto w-full max-w-5xl px-4 py-8",
          children: (0, t.jsxs)("div", {
            className:
              "relative min-h-144 w-full overflow-clip rounded-3xl border border-border bg-background",
            children: [
              (0, t.jsxs)("div", {
                "aria-hidden": !0,
                className: "flex flex-col gap-6 p-4 sm:p-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-center justify-between gap-3",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          (0, t.jsx)("span", {
                            className: "size-7 rounded-full bg-muted",
                          }),
                          (0, t.jsx)("span", {
                            className: "text-sm font-medium",
                            children: "Northwind",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex gap-2",
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "h-8 w-20 rounded-full border border-border",
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "size-8 rounded-full border border-border",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      (0, t.jsx)("div", {
                        className: "h-3 w-40 rounded-full bg-muted",
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "h-2 w-64 max-w-full rounded-full bg-muted/70",
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "grid gap-3 sm:grid-cols-3",
                    children: V.map((e) =>
                      (0, t.jsxs)(
                        "div",
                        {
                          className:
                            "space-y-3 rounded-2xl border border-border p-4",
                          children: [
                            (0, t.jsx)("div", {
                              className: "h-2 w-1/3 rounded-full bg-muted",
                            }),
                            (0, t.jsx)("div", {
                              className: "h-5 w-1/2 rounded-full bg-muted/70",
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, t.jsx)("div", {
                    className: "space-y-3 rounded-2xl border border-border p-4",
                    children: W.map((e) =>
                      (0, t.jsxs)(
                        "div",
                        {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "size-6 shrink-0 rounded-full bg-muted",
                            }),
                            (0, t.jsx)("div", {
                              className: (0, x.cn)(
                                "h-2 rounded-full bg-muted/70",
                                e,
                              ),
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              (0, t.jsx)(F, {
                teaserPlacement: "bottom-right",
                defaultOpen: !1,
              }),
            ],
          }),
        });
      },
    ],
    978634,
  );
}
