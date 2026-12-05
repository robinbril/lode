// Module 410699
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(880849),
    r = e.i(532181),
    s = e.i(772328),
    a = e.i(271645),
    n = e.i(71715),
    l = e.i(513904),
    c = e.i(237581),
    o = e.i(647163),
    u = e.i(329801);
  let d = 2 * Math.PI * 36,
    m = {
      primary: "text-primary",
      accent: "text-accent",
      success: "text-success-foreground",
      neutral: "text-foreground",
    };
  e.s([
    "KpiGaugeCards",
    0,
    function ({
      metrics: e,
      title: x,
      description: f,
      className: g,
      compact: h = !1,
    }) {
      let p = (0, a.useId)(),
        b = (0, s.useReducedMotion)();
      return (0, t.jsxs)("section", {
        "aria-labelledby": x ? p : void 0,
        "aria-label": x ? void 0 : "Key performance indicators",
        className: (0, o.cn)("@container w-full min-w-0", g),
        children: [
          x &&
            (0, t.jsxs)("header", {
              className: "mb-5",
              children: [
                (0, t.jsx)("h2", {
                  id: p,
                  className: "text-4xl font-medium tracking-tight",
                  children: x,
                }),
                f &&
                  (0, t.jsx)("p", {
                    className: "mt-2 text-sm text-muted-foreground",
                    children: f,
                  }),
              ],
            }),
          0 === e.length
            ? (0, t.jsx)("p", {
                className:
                  "rounded-2xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground",
                children: "No metrics to display.",
              })
            : (0, t.jsx)("dl", {
                className: (0, o.cn)(
                  "grid gap-4 @lg:grid-cols-2",
                  h ? "@5xl:grid-cols-4" : "@5xl:grid-cols-3",
                ),
                children: e.map((e) => {
                  let s = Number.isFinite(e.gauge.value)
                      ? Math.min(100, Math.max(0, e.gauge.value))
                      : 0,
                    a = `${Math.round(s)}%`;
                  return (0, t.jsxs)(
                    "div",
                    {
                      className:
                        "min-w-0 rounded-2xl border border-border bg-background p-5",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "flex min-h-9 items-center justify-between gap-3",
                          children: [
                            (0, t.jsx)("dt", {
                              className: (0, o.cn)(
                                "font-medium",
                                h ? "text-sm text-muted-foreground" : "text-xl",
                              ),
                              children: e.label,
                            }),
                            e.actions &&
                              e.actions.length > 0 &&
                              (0, t.jsxs)(l.AnimatedDropdown, {
                                children: [
                                  (0, t.jsx)(l.AnimatedDropdownTrigger, {
                                    "aria-label": `Actions for ${e.label}`,
                                    className:
                                      "-mr-2 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    children: (0, t.jsx)(i.EllipsisVertical, {
                                      "aria-hidden": !0,
                                      className: "size-4",
                                    }),
                                  }),
                                  (0, t.jsx)(l.AnimatedDropdownContent, {
                                    align: "end",
                                    className: "min-w-44",
                                    children: e.actions.map((e) =>
                                      (0, t.jsx)(
                                        l.AnimatedDropdownItem,
                                        {
                                          disabled: e.disabled,
                                          onSelect: e.onSelect,
                                          children: e.label,
                                        },
                                        e.id,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                          ],
                        }),
                        (0, t.jsxs)("dd", {
                          className: (0, o.cn)(
                            "mt-4 flex justify-between gap-4",
                            h ? "items-start" : "items-end",
                          ),
                          children: [
                            (0, t.jsxs)("div", {
                              className: "min-w-0",
                              children: [
                                (0, t.jsxs)("div", {
                                  className:
                                    "flex flex-wrap items-center gap-x-2 gap-y-1",
                                  children: [
                                    (0, t.jsx)(n.NumberTicker, {
                                      value: e.value,
                                      format: () =>
                                        (0, u.formatReportValue)(
                                          e.value,
                                          e.format,
                                        ),
                                      duration: 0.6,
                                      stagger: 0.02,
                                      className: (0, o.cn)(
                                        "whitespace-nowrap font-medium tabular-nums tracking-tight",
                                        h ? "text-3xl" : "text-4xl",
                                      ),
                                    }),
                                    e.unit &&
                                      (0, t.jsx)("span", {
                                        className: (0, o.cn)(
                                          "text-muted-foreground",
                                          h ? "text-sm" : "text-base",
                                        ),
                                        children: e.unit,
                                      }),
                                  ],
                                }),
                                e.note &&
                                  (0, t.jsx)("p", {
                                    className: (0, o.cn)(
                                      "mt-2 text-muted-foreground",
                                      h ? "text-xs" : "text-sm",
                                    ),
                                    children: e.note,
                                  }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: (0, o.cn)(
                                "relative grid shrink-0 place-items-center",
                                h ? "size-12" : "size-16",
                                m[e.gauge.tone ?? "primary"],
                              ),
                              children: [
                                (0, t.jsx)("meter", {
                                  "aria-label": e.gauge.label,
                                  min: 0,
                                  max: 100,
                                  value: s,
                                  className: "sr-only",
                                  children: a,
                                }),
                                (0, t.jsxs)("svg", {
                                  "aria-hidden": "true",
                                  viewBox: "0 0 80 80",
                                  className:
                                    "absolute inset-0 size-full -rotate-90",
                                  children: [
                                    (0, t.jsx)("circle", {
                                      cx: "40",
                                      cy: "40",
                                      r: "36",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "3",
                                      className: "opacity-10",
                                    }),
                                    (0, t.jsx)(r.motion.circle, {
                                      cx: "40",
                                      cy: "40",
                                      r: "36",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "3",
                                      strokeLinecap: "round",
                                      strokeDasharray: d,
                                      initial: !b && {
                                        strokeDashoffset: d,
                                        opacity: 0,
                                      },
                                      animate: {
                                        strokeDashoffset: d * (1 - s / 100),
                                        opacity: +(0 !== s),
                                      },
                                      transition: {
                                        duration: 0.7 * !b,
                                        ease: c.EASE_OUT,
                                      },
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  "aria-hidden": "true",
                                  className: (0, o.cn)(
                                    "grid place-items-center rounded-full bg-current/5",
                                    h ? "size-9" : "size-12",
                                  ),
                                  children: (0, t.jsx)(n.NumberTicker, {
                                    value: Math.round(s),
                                    suffix: "%",
                                    duration: 0.6,
                                    stagger: 0.02,
                                    className: (0, o.cn)(
                                      "whitespace-nowrap font-medium tabular-nums text-foreground",
                                      h ? "text-xs" : "text-sm",
                                    ),
                                  }),
                                }),
                              ],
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
      });
    },
  ]);
}
