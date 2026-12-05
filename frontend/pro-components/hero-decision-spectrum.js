// Module 722113
{
  ("use strict");
  var s = e.i(843476),
    t = e.i(635416),
    i = e.i(375775),
    r = e.i(593583),
    n = e.i(66759),
    a = e.i(263676),
    o = e.i(88653),
    l = e.i(532181),
    c = e.i(772328),
    d = e.i(271645),
    m = e.i(824524),
    u = e.i(617391),
    x = e.i(237581),
    h = e.i(641163),
    p = e.i(647163),
    f = e.i(365125);
  let g = [
      ["Product", "#product"],
      ["Automations", "#automations"],
      ["Customers", "#customers"],
      ["Pricing", "#pricing"],
    ],
    b = ["NORTH/CO", "Fieldwork", "Kinline", "FORM", "Arcside"],
    j = Array.from({ length: 20 }, (e, s) => s);
  function v({ reduce: e }) {
    let [t, c] = (0, d.useState)(!1);
    return (0, s.jsxs)("nav", {
      className:
        "relative z-30 mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:h-24 sm:px-8",
      children: [
        (0, s.jsxs)("a", {
          href: "/",
          className:
            "flex min-h-10 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/30",
          "aria-label": "Daymark home",
          children: [
            (0, s.jsx)("span", {
              className:
                "grid size-8 place-items-center rounded-full border border-border bg-muted",
              children: (0, s.jsx)(n.PanelsTopLeft, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
            (0, s.jsx)("span", {
              className: "font-semibold tracking-[-0.04em]",
              children: "Daymark",
            }),
          ],
        }),
        (0, s.jsx)("div", {
          className: "hidden md:block",
          children: (0, s.jsx)(u.SharedLayoutBg, {
            className: "w-auto flex-row items-center gap-0.5",
            inset: 0,
            pillClassName: "rounded-full bg-muted",
            children: g.map(([e, t]) =>
              (0, s.jsx)(
                "a",
                {
                  href: t,
                  className:
                    "rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                  children: e,
                },
                t,
              ),
            ),
          }),
        }),
        (0, s.jsxs)("div", {
          className: "flex items-center gap-2",
          children: [
            (0, s.jsxs)("a", {
              href: "#login",
              className:
                "hidden min-h-10 items-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 sm:inline-flex",
              children: [
                "Log in",
                (0, s.jsx)(i.ArrowUpRight, {
                  className: "size-3.5",
                  "aria-hidden": "true",
                }),
              ],
            }),
            (0, s.jsx)(m.ButtonLink, {
              href: "#product",
              size: "sm",
              className: "hidden sm:inline-flex rounded-full h-9",
              children: "Start for free",
            }),
            (0, s.jsx)(m.Button, {
              variant: "plain",
              type: "button",
              "aria-label": t ? "Close navigation" : "Open navigation",
              "aria-expanded": t,
              "aria-controls": "daymark-mobile-navigation",
              onClick: () => c((e) => !e),
              className:
                "grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 md:hidden",
              children: t
                ? (0, s.jsx)(a.X, {
                    className: "size-4",
                    "aria-hidden": "true",
                  })
                : (0, s.jsx)(r.Menu, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
            }),
          ],
        }),
        (0, s.jsx)(o.AnimatePresence, {
          children: t
            ? (0, s.jsxs)(l.motion.div, {
                id: "daymark-mobile-navigation",
                initial: !e && {
                  opacity: 0,
                  transform: "translateY(-8px) scale(0.98)",
                },
                animate: { opacity: 1, transform: "translateY(0px) scale(1)" },
                exit: { opacity: 0, transform: "translateY(-6px) scale(0.98)" },
                transition: e ? { duration: 0 } : x.SPRING_PANEL,
                className:
                  "absolute top-[calc(100%-2px)] right-5 left-5 origin-top rounded-2xl border border-border bg-background/92 p-2 backdrop-blur-2xl md:hidden",
                children: [
                  g.map(([e, t]) =>
                    (0, s.jsx)(
                      "a",
                      {
                        href: t,
                        onClick: () => c(!1),
                        className:
                          "flex min-h-11 items-center rounded-xl px-4 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                        children: e,
                      },
                      t,
                    ),
                  ),
                  (0, s.jsxs)(m.ButtonLink, {
                    href: "#product",
                    size: "md",
                    onClick: () => c(!1),
                    className: "mt-1 w-full rounded-full h-9",
                    children: [
                      "Start for free",
                      (0, s.jsx)(i.ArrowUpRight, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                ],
              })
            : null,
        }),
      ],
    });
  }
  function k({ dark: e }) {
    let t = (0, d.useId)().replaceAll(":", ""),
      i = `${t}-gradient`,
      r = `${t}-edge`,
      n = `${t}-fade`,
      a = `${t}-mask`;
    return (0, s.jsxs)("div", {
      className: "pointer-events-none absolute inset-0 overflow-hidden",
      "aria-hidden": "true",
      children: [
        (0, s.jsxs)("svg", {
          className: "absolute inset-x-0 bottom-0 h-[66%] w-full",
          viewBox: "0 0 20 1",
          preserveAspectRatio: "none",
          children: [
            (0, s.jsx)("title", { children: "Decorative aurora light field" }),
            (0, s.jsxs)("defs", {
              children: [
                (0, s.jsxs)("linearGradient", {
                  id: i,
                  x1: "0",
                  y1: "1",
                  x2: "0",
                  y2: "0",
                  children: [
                    (0, s.jsx)("stop", {
                      offset: "0%",
                      stopColor: e
                        ? "oklch(0.82 0.16 155)"
                        : "oklch(0.74 0.14 155)",
                      stopOpacity: e ? 0.94 : 0.88,
                    }),
                    (0, s.jsx)("stop", {
                      offset: e ? "48%" : "52%",
                      stopColor: e
                        ? "oklch(0.58 0.1 158)"
                        : "oklch(0.7 0.11 158)",
                      stopOpacity: e ? 0.48 : 0.7,
                    }),
                    (0, s.jsx)("stop", {
                      offset: "100%",
                      stopColor: "transparent",
                      stopOpacity: "0",
                    }),
                  ],
                }),
                (0, s.jsxs)("linearGradient", {
                  id: n,
                  x1: "0",
                  y1: "1",
                  x2: "0",
                  y2: "0",
                  children: [
                    (0, s.jsx)("stop", { offset: "0%", stopColor: "white" }),
                    (0, s.jsx)("stop", {
                      offset: "58%",
                      stopColor: "white",
                      stopOpacity: "0.9",
                    }),
                    (0, s.jsx)("stop", {
                      offset: "100%",
                      stopColor: "white",
                      stopOpacity: "0",
                    }),
                  ],
                }),
                (0, s.jsxs)("linearGradient", {
                  id: r,
                  x1: "0",
                  y1: "0",
                  x2: "1",
                  y2: "0",
                  children: [
                    (0, s.jsx)("stop", {
                      offset: "0%",
                      stopColor: e
                        ? "oklch(0.12 0.02 155)"
                        : "oklch(0.35 0.06 155)",
                      stopOpacity: e ? 0.2 : 0.12,
                    }),
                    (0, s.jsx)("stop", {
                      offset: "100%",
                      stopColor: "transparent",
                      stopOpacity: "0",
                    }),
                  ],
                }),
                (0, s.jsx)("mask", {
                  id: a,
                  x: "0",
                  y: "0",
                  width: 20,
                  height: "1",
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse",
                  children: j.map((e) => {
                    let t = (function (e, s = 0) {
                      return Number(
                        Math.min(
                          0.98,
                          Math.max(
                            0.2,
                            0.3 + 0.66 * (Math.abs(e - 9.5) / 9.5) ** 1.55 + s,
                          ),
                        ).toFixed(3),
                      );
                    })(e);
                    return (0, s.jsx)(
                      "rect",
                      {
                        x: e,
                        y: 1 - t,
                        width: "1",
                        height: t,
                        fill: `url(#${n})`,
                        shapeRendering: "crispEdges",
                      },
                      e,
                    );
                  }),
                }),
              ],
            }),
            (0, s.jsx)("rect", {
              width: 20,
              height: "1",
              fill: `url(#${i})`,
              mask: `url(#${a})`,
            }),
            (0, s.jsx)("g", {
              mask: `url(#${a})`,
              children: j
                .slice(1)
                .map((e) =>
                  (0, s.jsx)(
                    "rect",
                    { x: e, width: "0.12", height: "1", fill: `url(#${r})` },
                    e,
                  ),
                ),
            }),
          ],
        }),
        (0, s.jsx)("div", {
          className:
            "absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-background via-background/96 to-transparent",
        }),
      ],
    });
  }
  e.s([
    "HeroDecisionSpectrum",
    0,
    function ({
      title: e = ["Projects move faster.", "Teams stay in sync."],
      description:
        r = "Daymark brings projects, docs, and automated handoffs into one shared workspace, so every team knows what is moving and what needs attention.",
      className: n,
    }) {
      let a = (0, h.useDarkTheme)(),
        o = (0, c.useReducedMotion)() ?? !1,
        d = (e, s = 16) => ({
          initial: !o && { opacity: 0, transform: `translateY(${s}px)` },
          animate: { opacity: 1, transform: "translateY(0px)" },
          transition: { duration: 0.65, ease: x.EASE_OUT, delay: e },
        });
      return (0, s.jsxs)("section", {
        className: (0, p.cn)(
          "relative isolate min-h-[48rem] w-full overflow-hidden bg-background text-foreground sm:min-h-[52rem]",
          n,
        ),
        children: [
          (0, s.jsx)(k, { dark: a }),
          (0, s.jsx)(v, { reduce: o }),
          (0, s.jsxs)("div", {
            className:
              "relative z-10 mx-auto flex min-h-[calc(48rem-5rem)] w-full max-w-6xl flex-col items-center px-5 pt-24 pb-12 text-center sm:min-h-[calc(52rem-6rem)] sm:px-8 sm:pt-28 sm:pb-14",
            children: [
              (0, s.jsxs)(l.motion.h1, {
                ...d(0.04, 24),
                className: (0, p.cn)(f.HERO_HEADING_CLASS, "max-w-5xl"),
                children: [
                  (0, s.jsx)("span", {
                    className: "block font-normal",
                    children: e[0],
                  }),
                  (0, s.jsx)("span", {
                    className: "block font-semibold",
                    children: e[1],
                  }),
                ],
              }),
              (0, s.jsx)(l.motion.p, {
                ...d(0.12),
                className:
                  "mt-6 max-w-2xl text-pretty  leading-6 text-muted-foreground  sm:leading-7 text-sm sm:text-base",
                children: r,
              }),
              (0, s.jsxs)(l.motion.div, {
                ...d(0.2),
                className: "mt-8 flex flex-col items-center gap-3 sm:flex-row",
                children: [
                  (0, s.jsxs)(m.ButtonLink, {
                    href: "#product",
                    size: "lg",
                    className: "min-w-44 gap-3 rounded-full h-9",
                    children: [
                      "Start for free",
                      (0, s.jsx)(i.ArrowUpRight, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("a", {
                    href: "#product-tour",
                    className:
                      "inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                    children: [
                      "Watch product tour",
                      (0, s.jsx)(t.ArrowDown, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)(l.motion.div, {
                ...d(0.3),
                className: "mt-auto pt-20 sm:pt-24",
                children: [
                  (0, s.jsx)("p", {
                    className: "text-xs text-muted-foreground",
                    children: "Trusted by teams that ship every week",
                  }),
                  (0, s.jsx)("div", {
                    className:
                      "mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-10",
                    children: b.map((e, t) =>
                      (0, s.jsx)(
                        "span",
                        {
                          className: (0, p.cn)(
                            "whitespace-nowrap font-semibold text-sm tracking-[-0.035em] sm:text-base",
                            0 === t && "font-mono text-xs tracking-[-0.06em]",
                            "text-foreground/72",
                          ),
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
  ]);
}
