// Module 594668
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(726909),
    a = e.i(532181),
    n = e.i(772328),
    i = e.i(271645);
  e.i(345538);
  var s = e.i(997659),
    l = e.i(356352),
    o = e.i(852141),
    d = e.i(939597),
    c = e.i(237581),
    u = e.i(647163);
  let m = { id: "forma", name: "Forma" },
    x = [
      { id: "layer", name: "Layer" },
      { id: "orbit", name: "Orbit" },
    ],
    p = [
      {
        id: "reasoning",
        name: "Visual reasoning",
        description: "Complex pattern recognition",
        values: { forma: 45.1, layer: 31.1, orbit: 23.8 },
      },
      {
        id: "coding",
        name: "Code repair",
        description: "Issues resolved successfully",
        values: { forma: 39.6, layer: 16.8, orbit: 24.2 },
      },
      {
        id: "security",
        name: "Security fixes",
        description: "Vulnerabilities resolved",
        values: { forma: 74.4, layer: 22.3, orbit: 38.5 },
      },
    ],
    f = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
  function h(e) {
    return "number" == typeof e && Number.isFinite(e) && e >= 0 && e <= 100;
  }
  e.s([
    "BarComparison",
    0,
    function ({
      eyebrow: e = "Performance, compared",
      title: v = "A clearer view of what’s possible.",
      description:
        b = "Compare success rates across reasoning, code, and security. Same tasks. Same scale.",
      product: g = m,
      alternatives: y = x,
      metrics: j = p,
      footnote:
        w = "Illustrative scores for fictional products, not measured benchmarks. Replace with verified results and your evaluation methodology.",
      className: N,
    }) {
      let [C, S] = (0, i.useState)(y[0]?.id ?? ""),
        k = y.find((e) => e.id === C) ?? y[0],
        A = (0, n.useReducedMotion)(),
        E = (0, i.useId)();
      return k
        ? (0, t.jsx)("section", {
            className: (0, u.cn)(
              "w-full bg-background px-4 py-20 text-foreground sm:px-8 sm:py-24",
              N,
            ),
            children: (0, t.jsxs)("div", {
              className: "mx-auto max-w-6xl",
              children: [
                (0, t.jsxs)("div", {
                  className: "mx-auto max-w-2xl text-center",
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-sm font-medium text-muted-foreground",
                      children: e,
                    }),
                    (0, t.jsx)("h2", {
                      id: E,
                      className:
                        "mt-4 text-balance text-4xl font-medium tracking-tight",
                      children: v,
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mx-auto mt-5 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                      children: b,
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-10 flex flex-wrap items-center justify-between gap-5",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex flex-wrap items-center gap-5 text-sm",
                      children: [
                        (0, t.jsxs)("span", {
                          className: "inline-flex items-center gap-2",
                          children: [
                            (0, t.jsx)("span", {
                              "aria-hidden": "true",
                              className: "size-3 rounded-full bg-accent/70",
                            }),
                            g.name,
                          ],
                        }),
                        (0, t.jsxs)("span", {
                          className:
                            "inline-flex items-center gap-2 text-muted-foreground",
                          children: [
                            (0, t.jsx)("span", {
                              "aria-hidden": "true",
                              className: "size-3 rounded-full bg-foreground/20",
                            }),
                            k.name,
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-3",
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-sm text-muted-foreground",
                          children: "Compare with",
                        }),
                        (0, t.jsxs)(s.AnimatedSelect, {
                          value: k.id,
                          onValueChange: S,
                          children: [
                            (0, t.jsx)(d.AnimatedSelectTrigger, {
                              "aria-label": "Compare with",
                              className:
                                "w-auto min-w-28 border-transparent bg-muted/60 font-medium hover:border-transparent hover:bg-muted",
                            }),
                            (0, t.jsx)(l.AnimatedSelectContent, {
                              children: y.map((e) =>
                                (0, t.jsx)(
                                  o.AnimatedSelectItem,
                                  { value: e.id, children: e.name },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("section", {
                  "aria-labelledby": E,
                  tabIndex: 0,
                  className:
                    "mt-8 overflow-x-auto rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  children: (0, t.jsxs)("div", {
                    className: "relative pb-2 pl-10 pt-16",
                    style: { minWidth: Math.max(480, 240 * j.length + 40) },
                    children: [
                      (0, t.jsx)("div", {
                        "aria-hidden": "true",
                        className:
                          "pointer-events-none absolute left-0 right-0 top-16 h-80",
                        children: [100, 75, 50, 25, 0].map((e) =>
                          (0, t.jsxs)(
                            "div",
                            {
                              className:
                                "absolute left-0 right-0 flex items-center",
                              style: { bottom: `${e}%` },
                              children: [
                                (0, t.jsx)("span", {
                                  className:
                                    "absolute left-0 w-8 -translate-y-1/2 text-right text-xs tabular-nums text-muted-foreground",
                                  children: e,
                                }),
                                (0, t.jsx)("span", {
                                  className: (0, u.cn)(
                                    "ml-10 w-full border-t",
                                    0 === e
                                      ? "border-border"
                                      : "border-dashed border-border/50",
                                  ),
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, t.jsx)("div", {
                        className: "relative grid gap-10 px-5 sm:gap-14",
                        style: {
                          gridTemplateColumns: `repeat(${Math.max(1, j.length)}, minmax(0, 1fr))`,
                        },
                        children: j.map((e, r) => {
                          let n = e.values[g.id],
                            i = e.values[k.id],
                            s = h(n) && h(i) && i > 0 && n > i,
                            l = s ? n / i : 0;
                          return (0, t.jsxs)(
                            "figure",
                            {
                              className: "min-w-0",
                              children: [
                                (0, t.jsxs)("div", {
                                  className: "relative h-80",
                                  children: [
                                    s &&
                                      (0, t.jsx)("div", {
                                        "aria-hidden": "true",
                                        className:
                                          "pointer-events-none absolute left-1/2 right-0 border-r border-t border-dashed border-foreground/25",
                                        style: {
                                          bottom: `${i}%`,
                                          height: `${n - i}%`,
                                        },
                                        children: (0, t.jsxs)("span", {
                                          className:
                                            "absolute bottom-full right-0 mb-2 bg-background/90 px-1.5 py-1 text-center text-xs text-muted-foreground",
                                          children: [
                                            (0, t.jsxs)("span", {
                                              className:
                                                "block text-xl font-medium tabular-nums text-foreground",
                                              children: [
                                                l < 1.05
                                                  ? "<1.1"
                                                  : l.toFixed(1),
                                                "×",
                                              ],
                                            }),
                                            "the score",
                                          ],
                                        }),
                                      }),
                                    [g, k].map((n, i) => {
                                      let s = e.values[n.id],
                                        l = h(s);
                                      return (0, t.jsxs)(
                                        "div",
                                        {
                                          className: (0, u.cn)(
                                            "absolute bottom-0 w-[45%]",
                                            0 === i ? "left-0" : "right-0",
                                          ),
                                          style: { height: `${l ? s : 0}%` },
                                          children: [
                                            (0, t.jsx)("span", {
                                              className:
                                                "absolute bottom-full left-0 right-0 mb-2 text-center text-xl font-medium tabular-nums",
                                              children: l
                                                ? (0, t.jsxs)(t.Fragment, {
                                                    children: [
                                                      f.format(s),
                                                      (0, t.jsx)("span", {
                                                        className: "text-sm",
                                                        children: "%",
                                                      }),
                                                    ],
                                                  })
                                                : (0, t.jsx)("span", {
                                                    className: "text-xs",
                                                    children: "No data",
                                                  }),
                                            }),
                                            (0, t.jsx)(a.motion.div, {
                                              initial: { scaleY: +!!A },
                                              whileInView: { scaleY: 1 },
                                              viewport: { once: !0 },
                                              transition: {
                                                duration: 0.6 * !A,
                                                delay: A
                                                  ? 0
                                                  : 0.06 * r + 0.05 * i,
                                                ease: c.EASE_OUT,
                                              },
                                              className: (0, u.cn)(
                                                "absolute inset-0 origin-bottom rounded-t-xl",
                                                0 === i
                                                  ? "bg-gradient-to-t from-accent/60 to-accent/20"
                                                  : "bg-gradient-to-t from-foreground/15 to-foreground/5",
                                              ),
                                              "aria-hidden": "true",
                                            }),
                                            (0, t.jsx)("span", {
                                              className: "sr-only",
                                              children: n.name,
                                            }),
                                          ],
                                        },
                                        n.id,
                                      );
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("figcaption", {
                                  className: "pt-6 text-center",
                                  children: [
                                    (0, t.jsx)("h3", {
                                      className: "text-xl font-medium",
                                      children: e.name,
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-2 text-sm leading-6 text-muted-foreground",
                                      children: e.description,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                    ],
                  }),
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-7 flex flex-wrap items-start justify-between gap-3 text-xs leading-5 text-muted-foreground",
                  children: [
                    (0, t.jsx)("p", { className: "max-w-2xl", children: w }),
                    (0, t.jsxs)("span", {
                      className: "inline-flex items-center gap-2 lg:hidden",
                      children: [
                        (0, t.jsx)(r.ArrowLeftRight, {
                          className: "size-3.5",
                          "aria-hidden": "true",
                        }),
                        "Scroll to compare",
                      ],
                    }),
                  ],
                }),
              ],
            }),
          })
        : null;
    },
  ]);
}
