// Module 638094
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(96315),
    r = e.i(532181),
    a = e.i(772328),
    i = e.i(647163);
  let s = [
      {
        ref: "ARC-8492",
        fig: "FIG. A",
        quote:
          "Shipped our pricing page in an afternoon. The motion is the part I could never get right by hand. Now it just feels native.",
        name: "Maya Chen",
        role: "Frontend Lead @ Northwind",
        seed: "Maya",
      },
      {
        ref: "ARC-3391",
        fig: "FIG. M",
        quote:
          "The agent primitives saved us weeks. Streaming, tool calls, thinking states: all handled, all ours to edit.",
        name: "Marcus Strom",
        role: "Design Engineer @ Cortex",
        seed: "Marcus",
      },
      {
        ref: "ARC-7721",
        fig: "FIG. S",
        quote:
          "Every block reads perfectly in light and dark. We haven't filed a single theme bug since we switched.",
        name: "Sara Lindqvist",
        role: "Product Designer @ Mosaic",
        seed: "Sara",
      },
      {
        ref: "ARC-9102",
        fig: "FIG. E",
        quote:
          "Copy-paste source means no black-box dependency. We read every line, own every line, and ship with confidence.",
        name: "Tom Becker",
        role: "Staff Engineer @ Ledger",
        seed: "Tom",
      },
      {
        ref: "ARC-2104",
        fig: "FIG. D",
        quote:
          "Installed from our private registry in one command. Onboarding new engineers is trivial now.",
        name: "Liam O'Brien",
        role: "CTO @ Stacks",
        seed: "Liam",
      },
      {
        ref: "ARC-5567",
        fig: "FIG. R",
        quote:
          "Feels like the components were designed by someone who actually ships products, not just demos.",
        name: "Diego Santos",
        role: "Founder @ Relay",
        seed: "Diego",
      },
    ],
    o = [-1.2, 0.8, -0.6, 1.1, -0.9, 0.6];
  function l({ item: e, tilt: a, index: i, reduce: s }) {
    var o;
    return (0, t.jsxs)(r.motion.figure, {
      initial: !s && { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: !0, margin: "-40px" },
      transition: s
        ? void 0
        : {
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
            delay: Math.min(0.06 * i, 0.3),
          },
      style: { rotate: `${a}deg` },
      className: "relative rounded border border-border/70 bg-background p-5",
      children: [
        (0, t.jsx)("div", {
          className: "-top-9 absolute right-3 w-[5.5rem] rotate-[5deg]",
          children: (0, t.jsxs)("div", {
            className: "rounded-sm border border-border/60 bg-background p-1.5",
            children: [
              (0, t.jsx)("img", {
                src:
                  ((o = e.seed),
                  `https://api.dicebear.com/10.x/glyphs/svg?seed=${encodeURIComponent(o)}&glyphColor=75c675,ffaa64,ff4d6f,4d9fff,8c8c8c`),
                alt: "",
                "aria-hidden": !0,
                width: 72,
                height: 72,
                loading: "lazy",
                className:
                  "aspect-square w-full rounded-sm bg-muted object-cover",
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-1 text-center font-sans text-xs text-muted-foreground italic",
                children: e.fig,
              }),
            ],
          }),
        }),
        (0, t.jsxs)("p", {
          className:
            "pr-24 font-mono text-xs text-muted-foreground tracking-[0.2em]",
          children: [
            "REF ",
            (0, t.jsx)("span", {
              className: "ml-1 text-foreground",
              children: e.ref,
            }),
          ],
        }),
        (0, t.jsx)("blockquote", {
          className:
            "mt-7 max-w-[15rem] font-mono text-foreground text-sm leading-6",
          children: e.quote,
        }),
        (0, t.jsxs)("figcaption", {
          className:
            "mt-5 flex items-end justify-between border-border/70 border-t border-dashed pt-3",
          children: [
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("p", {
                  className: "font-sans text-base text-foreground italic",
                  children: e.name,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-0.5 font-mono text-xs text-muted-foreground uppercase tracking-[0.12em]",
                  children: e.role,
                }),
              ],
            }),
            (0, t.jsx)(n.Mail, {
              className: "size-3.5 text-muted-foreground/40",
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "TestimonialsArchive",
      0,
      function ({
        eyebrow: e = "Hall of fame",
        title: n = ["Builders who never", "ship alone."],
        subtext: r = "Field notes from teams shipping with beUI.",
        items: d = s,
        className: c,
      }) {
        let m = (0, a.useReducedMotion)();
        return (0, t.jsx)("section", {
          className: (0, i.cn)("w-full px-4 py-20 sm:px-8", c),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      e
                        ? (0, t.jsx)("span", {
                            className:
                              "inline-flex items-center gap-2 rounded-md border border-border/60 bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground uppercase tracking-[0.18em]",
                            children: e,
                          })
                        : null,
                      (0, t.jsx)("h2", {
                        className:
                          "mt-5 text-balance font-sans text-foreground leading-[1.05] text-4xl font-medium",
                        children: n.map((e) =>
                          (0, t.jsx)(
                            "span",
                            { className: "block", children: e },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                  r
                    ? (0, t.jsx)("p", {
                        className:
                          "font-mono text-muted-foreground text-sm tracking-tight sm:pb-2",
                        children: r,
                      })
                    : null,
                ],
              }),
              (0, t.jsx)("div", {
                className:
                  "mt-20 grid grid-cols-1 items-start gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
                children: d.map((e, n) =>
                  (0, t.jsx)(
                    l,
                    { item: e, tilt: o[n % o.length], index: n, reduce: m },
                    e.ref,
                  ),
                ),
              }),
            ],
          }),
        });
      },
    ],
    951206,
  );
  var d = e.i(308568),
    c = e.i(237581);
  let m = [
    {
      quote:
        "beUI gave us motion we could never have built in time. The agent primitives alone (streaming, tool calls, thinking states) saved us a full quarter of work, and every interaction feels native.",
      name: "Maya Chen",
      role: "Frontend Lead, Northwind",
      tint: "#2563eb",
      featured: !0,
    },
    {
      quote:
        "Quiet, fast, polished. Our marketing site finally matches the product.",
      name: "Aisha Khan",
      role: "Head of Design, Beacon",
      tint: "#e11d48",
    },
    {
      quote:
        "Copy-paste source means no black-box dependency. We read and own every line.",
      name: "Tom Becker",
      role: "Staff Engineer, Ledger",
      tint: "#d97706",
    },
    {
      quote:
        "Installed from our private registry in one command. Onboarding new engineers is trivial now.",
      name: "Liam O'Brien",
      role: "CTO, Stacks",
      tint: "#0284c7",
    },
    {
      quote:
        "The springs feel native. Reviewers assumed we hand-tuned every single interaction in the app.",
      name: "Kenji Watanabe",
      role: "Eng Manager, Pulse",
      tint: "#0891b2",
    },
    {
      quote:
        "Every block reads perfectly in light and dark. Zero theme bugs filed.",
      name: "Sara Lindqvist",
      role: "Product Designer, Mosaic",
      tint: "#ea580c",
    },
    {
      quote:
        "Feels like the components were designed by someone who actually ships products.",
      name: "Diego Santos",
      role: "Founder, Relay",
      tint: "#059669",
    },
  ];
  function u({ name: e }) {
    return (0, t.jsx)("img", {
      src: `https://api.dicebear.com/10.x/glass/svg?seed=${encodeURIComponent(e)}&backgroundColor=47d0eb,477eeb,47eb62,ebd047,eb9947`,
      alt: "",
      "aria-hidden": !0,
      width: 36,
      height: 36,
      loading: "lazy",
      className: "size-9 shrink-0 rounded-full border border-border/60",
    });
  }
  e.s(
    [
      "TestimonialsGrid",
      0,
      function ({
        eyebrow: e = "Wall of love",
        title: n = ["Built for teams", "that sweat the details."],
        subtext:
          s = "Premium motion, owned source, and a private registry, trusted by founders and platform teams alike.",
        items: o = m,
        className: l,
      }) {
        let p = (0, a.useReducedMotion)();
        return (0, t.jsx)("section", {
          className: (0, i.cn)("w-full px-4 py-20 sm:px-8", l),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, t.jsxs)("div", {
                className: "max-w-2xl",
                children: [
                  e
                    ? (0, t.jsx)("span", {
                        className:
                          "inline-flex items-center rounded-full border border-border/60 bg-background px-3 py-1 font-medium text-muted-foreground text-xs",
                        children: e,
                      })
                    : null,
                  (0, t.jsx)(d.TextReveal, {
                    as: "h2",
                    text: n,
                    split: "word",
                    blur: 10,
                    className:
                      "mt-5 text-balance font-sans text-foreground leading-[1.1] text-4xl font-medium",
                  }),
                  s
                    ? (0, t.jsx)("p", {
                        className:
                          "mt-4 max-w-xl text-pretty text-muted-foreground text-sm leading-7",
                        children: s,
                      })
                    : null,
                ],
              }),
              (0, t.jsx)("div", {
                className: "mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3",
                children: o.map((e, n) =>
                  (0, t.jsxs)(
                    r.motion.figure,
                    {
                      initial: !p && { opacity: 0, y: 20, filter: "blur(6px)" },
                      whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                      viewport: { once: !0, margin: "-40px" },
                      transition: p
                        ? void 0
                        : {
                            duration: 0.5,
                            ease: c.EASE_OUT,
                            delay: Math.min(0.06 * n, 0.3),
                          },
                      className: (0, i.cn)(
                        "mb-4 break-inside-avoid rounded-2xl border bg-background p-5",
                        e.featured ? "border-primary/40" : "border-border/60",
                      ),
                      children: [
                        (0, t.jsxs)("blockquote", {
                          className: (0, i.cn)(
                            "text-pretty text-foreground leading-6",
                            e.featured ? "text-base sm:text-lg" : "text-sm",
                          ),
                          children: ["“", e.quote, "”"],
                        }),
                        (0, t.jsxs)("figcaption", {
                          className: "mt-4 flex items-center gap-3",
                          children: [
                            (0, t.jsx)(u, { name: e.name }),
                            (0, t.jsxs)("div", {
                              className: "min-w-0",
                              children: [
                                (0, t.jsx)("p", {
                                  className:
                                    "truncate font-medium text-foreground text-sm",
                                  children: e.name,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "truncate text-muted-foreground text-xs",
                                  children: e.role,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          }),
        });
      },
    ],
    520406,
  );
  var p = e.i(676662),
    x = e.i(387652),
    h = e.i(887652),
    g = e.i(271645);
  let f = [
    {
      quote:
        "Shipped our pricing page in an afternoon. The motion is the part I could never get right by hand.",
      name: "Maya Chen",
      role: "Frontend Lead, Northwind",
      tint: "#2563eb",
    },
    {
      quote:
        "Feels like the components were designed by someone who actually ships products, not just demos.",
      name: "Diego Santos",
      role: "Founder, Relay",
      tint: "#059669",
    },
    {
      quote:
        "The agent primitives saved us weeks. Streaming, tool calls, and thinking states are all handled.",
      name: "Priya Nair",
      role: "Design Engineer, Cortex",
      tint: "#0d9488",
    },
    {
      quote:
        "Copy-paste source means no black-box dependency. We read and own every line we ship.",
      name: "Tom Becker",
      role: "Staff Engineer, Ledger",
      tint: "#d97706",
    },
    {
      quote:
        "Quiet, fast, polished. Our marketing site finally matches the quality of the product.",
      name: "Aisha Khan",
      role: "Head of Design, Beacon",
      tint: "#e11d48",
    },
    {
      quote:
        "Installed from our own registry in one command. Onboarding new engineers is trivial now.",
      name: "Liam O'Brien",
      role: "CTO, Stacks",
      tint: "#0284c7",
    },
    {
      quote:
        "Every block reads perfectly in light and dark. We haven't filed a single theme bug.",
      name: "Sara Lindqvist",
      role: "Product Designer, Mosaic",
      tint: "#ea580c",
    },
    {
      quote:
        "The springs feel native. Reviewers assumed we hand-tuned every single interaction.",
      name: "Kenji Watanabe",
      role: "Eng Manager, Pulse",
      tint: "#0891b2",
    },
  ];
  function b({ items: e, paused: n, speed: a, reverse: i = !1 }) {
    let s = (0, h.useMotionValue)(0),
      o = (0, g.useRef)(null),
      l = (0, g.useRef)(0);
    ((0, g.useEffect)(() => {
      let e = () => {
        o.current && (l.current = o.current.scrollWidth / 2);
      };
      return (
        e(),
        window.addEventListener("resize", e),
        () => window.removeEventListener("resize", e)
      );
    }, [e]),
      (0, p.useAnimationFrame)((e, t) => {
        if (n) return;
        let r = l.current;
        if (!r) return;
        let o = s.get() + (a * t * (i ? 1 : -1)) / 1e3;
        (o <= -r && (o += r), o > 0 && (o -= r), s.set(o));
      }));
    let d = [...e, ...e];
    return (0, t.jsx)("div", {
      ref: o,
      className: "flex w-max",
      children: (0, t.jsx)(r.motion.div, {
        style: { x: s },
        className: "flex w-max gap-4",
        children: d.map((e, n) => (0, t.jsx)(y, { item: e }, `${e.name}-${n}`)),
      }),
    });
  }
  function y({ item: e }) {
    return (0, t.jsxs)("figure", {
      className:
        "w-[20rem] shrink-0 rounded-2xl border border-border/60 bg-background p-5",
      children: [
        (0, t.jsxs)("blockquote", {
          className: "text-pretty text-foreground text-sm leading-6",
          children: ["“", e.quote, "”"],
        }),
        (0, t.jsxs)("figcaption", {
          className: "mt-4 flex items-center gap-3",
          children: [
            (0, t.jsx)(v, { name: e.name }),
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)("p", {
                  className: "truncate font-medium text-foreground text-sm",
                  children: e.name,
                }),
                (0, t.jsx)("p", {
                  className: "truncate text-muted-foreground text-xs",
                  children: e.role,
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function v({ name: e }) {
    return (0, t.jsx)("img", {
      src: `https://api.dicebear.com/10.x/glass/svg?seed=${encodeURIComponent(e)}&backgroundColor=47d0eb,477eeb,47eb62,ebd047,eb9947`,
      alt: "",
      "aria-hidden": !0,
      width: 36,
      height: 36,
      loading: "lazy",
      className: "size-9 shrink-0 rounded-full border border-border/60",
    });
  }
  e.s(
    [
      "TestimonialsMarquee",
      0,
      function ({
        eyebrow: e = "Loved by builders",
        title: n = ["Teams ship faster", "with beUI."],
        subtext:
          r = "From solo founders to platform teams: premium motion, owned source, and zero theme bugs.",
        items: s = f,
        className: o,
      }) {
        let l = (0, a.useReducedMotion)(),
          c = (0, g.useRef)(null),
          m = (0, x.useInView)(c, { margin: "-10% 0px" }),
          [u, p] = (0, g.useState)(!1),
          h = !!l || !m || u,
          y = Math.ceil(s.length / 2),
          v = s.slice(0, y),
          w = s.slice(y).concat(s.slice(0, 1));
        return (0, t.jsxs)("section", {
          ref: c,
          className: (0, i.cn)("w-full px-4 py-20 sm:px-8", o),
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto w-full max-w-2xl text-center",
              children: [
                e
                  ? (0, t.jsx)("span", {
                      className:
                        "inline-flex items-center rounded-full border border-border/60 bg-background px-3 py-1 font-medium text-muted-foreground text-xs",
                      children: e,
                    })
                  : null,
                (0, t.jsx)(d.TextReveal, {
                  as: "h2",
                  text: n,
                  split: "word",
                  blur: 10,
                  className:
                    "mt-5 text-balance font-sans text-foreground leading-[1.1] text-4xl font-medium",
                }),
                r
                  ? (0, t.jsx)("p", {
                      className:
                        "mx-auto mt-4 max-w-md text-pretty text-muted-foreground text-sm leading-7",
                      children: r,
                    })
                  : null,
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "relative mt-14 flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
              onPointerEnter: () => p(!0),
              onPointerLeave: () => p(!1),
              children: [
                (0, t.jsx)(b, { items: v, paused: h, speed: 28 }),
                (0, t.jsx)(b, { items: w, paused: h, speed: 22, reverse: !0 }),
              ],
            }),
          ],
        });
      },
    ],
    564373,
  );
  var w = e.i(88653),
    j = e.i(824524);
  let N = [
    {
      quote:
        "beUI gave us motion we could never have built in time. Our launch page went from flat to premium in two days, and the springs feel completely native.",
      name: "Maya Chen",
      role: "Frontend Lead, Northwind",
      tint: "#2563eb",
    },
    {
      quote:
        "The agent primitives are the real unlock. Streaming responses, tool-call surfaces, thinking states: all handled, all polished, all ours to edit.",
      name: "Priya Nair",
      role: "Design Engineer, Cortex",
      tint: "#0d9488",
    },
    {
      quote:
        "Copy-paste source with no black-box dependency was the deciding factor. We read every line, own every line, and ship with full confidence.",
      name: "Tom Becker",
      role: "Staff Engineer, Ledger",
      tint: "#d97706",
    },
    {
      quote:
        "Installed from our private registry in one command. Every block reads perfectly in light and dark, and we haven't filed a single theme bug since.",
      name: "Aisha Khan",
      role: "Head of Design, Beacon",
      tint: "#e11d48",
    },
  ];
  function k({ name: e, selected: n }) {
    return (0, t.jsx)("img", {
      src: `https://api.dicebear.com/10.x/notionists/svg?seed=${encodeURIComponent(e)}&backgroundColor=eef2f6`,
      alt: "",
      "aria-hidden": !0,
      width: 56,
      height: 56,
      loading: "lazy",
      className: (0, i.cn)(
        "size-14 rounded-2xl border border-border/60 object-cover transition-[filter,opacity,box-shadow]",
        n ? "opacity-100" : "opacity-70 grayscale hover:opacity-90",
      ),
    });
  }
  e.s(
    [
      "TestimonialsSpotlight",
      0,
      function ({ eyebrow: e = "Wall of love", items: n = N, className: s }) {
        let o = (0, a.useReducedMotion)(),
          [l, d] = (0, g.useState)(0),
          [m, u] = (0, g.useState)(!1);
        (0, g.useEffect)(() => {
          if (o || m || n.length < 2) return;
          let e = setInterval(() => d((e) => (e + 1) % n.length), 5e3);
          return () => clearInterval(e);
        }, [o, m, n.length, l]);
        let p = n[l];
        return p
          ? (0, t.jsx)("section", {
              className: (0, i.cn)("w-full px-4 py-20 sm:px-8", s),
              children: (0, t.jsxs)("div", {
                className:
                  "mx-auto flex w-full max-w-3xl flex-col items-center text-center",
                onPointerEnter: () => u(!0),
                onPointerLeave: () => u(!1),
                children: [
                  e
                    ? (0, t.jsx)("span", {
                        className:
                          "inline-flex items-center rounded-full border border-border/60 bg-background px-3 py-1 font-medium text-muted-foreground text-xs",
                        children: e,
                      })
                    : null,
                  (0, t.jsx)("div", {
                    className:
                      "relative mt-8 flex min-h-[12rem] items-center justify-center",
                    children: (0, t.jsx)(w.AnimatePresence, {
                      mode: "wait",
                      initial: !1,
                      children: (0, t.jsxs)(
                        r.motion.blockquote,
                        {
                          initial: !o && {
                            opacity: 0,
                            y: 16,
                            filter: "blur(8px)",
                          },
                          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                          exit: o
                            ? { opacity: 0 }
                            : { opacity: 0, y: -12, filter: "blur(8px)" },
                          transition: o
                            ? { duration: 0 }
                            : { duration: 0.4, ease: c.EASE_OUT },
                          className:
                            "text-balance font-sans text-foreground text-xl leading-[1.4] sm:text-2xl",
                          children: ["“", p.quote, "”"],
                        },
                        l,
                      ),
                    }),
                  }),
                  (0, t.jsx)("div", {
                    className: "mt-8 h-12",
                    children: (0, t.jsx)(w.AnimatePresence, {
                      mode: "wait",
                      initial: !1,
                      children: (0, t.jsxs)(
                        r.motion.div,
                        {
                          initial: !o && { opacity: 0, y: 8 },
                          animate: { opacity: 1, y: 0 },
                          exit: o ? { opacity: 0 } : { opacity: 0, y: -8 },
                          transition: o
                            ? { duration: 0 }
                            : { duration: 0.3, ease: c.EASE_OUT },
                          children: [
                            (0, t.jsx)("p", {
                              className: "font-medium text-foreground text-sm",
                              children: p.name,
                            }),
                            (0, t.jsx)("p", {
                              className: "text-muted-foreground text-xs",
                              children: p.role,
                            }),
                          ],
                        },
                        l,
                      ),
                    }),
                  }),
                  (0, t.jsx)("div", {
                    className: "mt-10 flex items-end justify-center",
                    children: n.map((e, a) => {
                      let i = a === l,
                        s = a - (n.length - 1) / 2;
                      return (0, t.jsxs)(
                        j.Button,
                        {
                          variant: "plain",
                          type: "button",
                          onClick: () => d(a),
                          "aria-label": `Show testimonial from ${e.name}`,
                          "aria-pressed": i,
                          animate: o
                            ? void 0
                            : {
                                scale: i ? 1.14 : 1,
                                y: i ? -8 : 5 * Math.abs(s),
                                rotate: i ? 0 : 4 * s,
                              },
                          transition: o ? { duration: 0 } : c.SPRING_PANEL,
                          style: {
                            zIndex: i ? 10 : 1,
                            marginLeft: 0 === a ? 0 : "-0.5rem",
                          },
                          className:
                            "relative outline-none focus-visible:ring-2 focus-visible:ring-foreground/30",
                          children: [
                            i
                              ? (0, t.jsx)(r.motion.span, {
                                  initial: !o && { opacity: 0, scale: 0.85 },
                                  animate: { opacity: 1, scale: 1 },
                                  transition: o
                                    ? { duration: 0 }
                                    : c.SPRING_PANEL,
                                  "aria-hidden": !0,
                                  className:
                                    "-inset-0.5 -z-10 pointer-events-none absolute rounded-2xl border border-border bg-white/25 backdrop-blur-sm",
                                })
                              : null,
                            (0, t.jsx)(k, { name: e.name, selected: i }),
                          ],
                        },
                        e.name,
                      );
                    }),
                  }),
                ],
              }),
            })
          : null;
      },
    ],
    290114,
  );
  let q = [
      {
        quote:
          "We replaced three weeks of UI work with one afternoon of composition.",
        name: "Mina Park",
        role: "Design engineer, Northstar",
        outcome: "18 days saved",
      },
      {
        quote:
          "The motion feels authored, not sprinkled on after the layout was done.",
        name: "Theo Martin",
        role: "Founder, Relay",
      },
      {
        quote:
          "Every block survived our theme without becoming another generic SaaS section.",
        name: "Iris Okafor",
        role: "Product designer, Canopy",
        outcome: "+31% conversion",
      },
      {
        quote:
          "Our landing page finally has rhythm. The source is clean enough that the team keeps extending it.",
        name: "Samir Khan",
        role: "Frontend lead, Index",
      },
      {
        quote:
          "The registry workflow is absurdly fast. Install, tune the copy, ship.",
        name: "June Lee",
        role: "Independent developer",
        outcome: "42 min to production",
      },
      {
        quote:
          "It gave us the kind of interaction detail we normally cut before launch.",
        name: "Alex Rowan",
        role: "VP Product, Fable",
      },
      {
        quote:
          "The variants actually have different taste. That matters more than another hundred components.",
        name: "Nora Bell",
        role: "Creative director, Studio Arc",
        outcome: "4 launches shipped",
      },
      {
        quote:
          "Reduced-motion and mobile behavior were already considered. We did not inherit polish debt.",
        name: "Eli Grant",
        role: "Accessibility lead, Common",
      },
      {
        quote:
          "The source feels like it came from a product team, not a component generator.",
        name: "Priya Shah",
        role: "Staff engineer, Forma",
        outcome: "0 design regressions",
      },
    ],
    T = [
      { id: "left", direction: "dispatch-up", duration: 31 },
      { id: "center", direction: "dispatch-down", duration: 35 },
      { id: "right", direction: "dispatch-up", duration: 39 },
    ],
    E = ["primary", "duplicate"];
  (e.s(
    [
      "TestimonialsVertical",
      0,
      function ({
        eyebrow: e = "Field notes",
        title: n = "What shipped after the handoff.",
        testimonials: s = q,
        className: o,
      }) {
        let l = (0, a.useReducedMotion)(),
          d = T.map((e, t) => ({
            ...e,
            items: s.filter((e, n) => n % 3 === t),
          }));
        return (0, t.jsxs)("section", {
          className: (0, i.cn)("w-full overflow-hidden px-4 py-20 sm:px-8", o),
          children: [
            (0, t.jsx)("style", {
              children: `
        @keyframes dispatch-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes dispatch-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
      `,
            }),
            (0, t.jsxs)("div", {
              className:
                "mx-auto grid w-full max-w-6xl gap-10 border-border/60 border-y py-5 lg:grid-cols-[0.72fr_1.28fr] lg:gap-0 lg:py-0",
              children: [
                (0, t.jsxs)(r.motion.header, {
                  initial: !l && { opacity: 0, x: -24 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: !0, margin: "-60px" },
                  transition: { duration: 0.65, ease: c.EASE_OUT },
                  className:
                    "flex flex-col justify-between border-border/60 lg:border-r lg:py-10 lg:pr-10",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("p", {
                          className:
                            "font-mono text-xs text-[#d84c2f] uppercase tracking-[0.18em]",
                          children: e,
                        }),
                        (0, t.jsx)("h2", {
                          className:
                            "mt-5 max-w-sm text-balance font-sans text-foreground leading-tight tracking-[-0.03em] text-4xl font-medium",
                          children: n,
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-14 grid grid-cols-2 gap-6 border-border/60 border-t pt-5 font-mono text-xs text-muted-foreground uppercase tracking-[0.12em]",
                      children: [
                        (0, t.jsxs)("span", {
                          children: [s.length, " dispatches"],
                        }),
                        (0, t.jsx)("span", { children: "Continuous signal" }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className:
                    "group/marquee grid h-[38rem] grid-cols-2 gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] lg:grid-cols-3 lg:pl-5",
                  children: d.map((e, n) => {
                    let r = e.items.length > 0 ? e.items : s;
                    return (0, t.jsx)(
                      "section",
                      {
                        "aria-label": `${e.id} testimonial column`,
                        className: (0, i.cn)(
                          "overflow-hidden",
                          2 === n && "hidden lg:block",
                        ),
                        children: (0, t.jsx)("div", {
                          style: {
                            animationName: l ? "none" : e.direction,
                            animationDuration: `${e.duration}s`,
                            animationTimingFunction: "linear",
                            animationIterationCount: "infinite",
                          },
                          className:
                            "will-change-transform [animation-play-state:running] group-hover/marquee:[animation-play-state:paused]",
                          children: E.map((e) =>
                            (0, t.jsx)(
                              "div",
                              {
                                "aria-hidden": "duplicate" === e,
                                className: "flex flex-col gap-3 pb-3",
                                children: r.map((n, r) =>
                                  (0, t.jsxs)(
                                    "article",
                                    {
                                      className: (0, i.cn)(
                                        "relative border border-border/60 bg-background p-5",
                                        r % 3 == 1 && "bg-[#d84c2f]/[0.06]",
                                      ),
                                      children: [
                                        n.outcome
                                          ? (0, t.jsx)("p", {
                                              className:
                                                "mb-8 font-mono text-xs text-[#d84c2f] uppercase tracking-[0.14em]",
                                              children: n.outcome,
                                            })
                                          : null,
                                        (0, t.jsxs)("blockquote", {
                                          className:
                                            "text-pretty font-sans text-lg text-foreground leading-7",
                                          children: ["“", n.quote, "”"],
                                        }),
                                        (0, t.jsxs)("footer", {
                                          className:
                                            "mt-7 border-border/60 border-t pt-4",
                                          children: [
                                            (0, t.jsx)("p", {
                                              className:
                                                "font-medium text-foreground text-sm",
                                              children: n.name,
                                            }),
                                            (0, t.jsx)("p", {
                                              className:
                                                "mt-1 font-mono text-xs text-muted-foreground uppercase tracking-[0.08em]",
                                              children: n.role,
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    `${e}-${n.name}`,
                                  ),
                                ),
                              },
                              e,
                            ),
                          ),
                        }),
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
          ],
        });
      },
    ],
    638094,
  ),
    e.s([], 365879));
}
