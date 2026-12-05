// Module 937406
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(779432),
    r = e.i(375775),
    n = e.i(304729),
    a = e.i(281548),
    s = e.i(584026),
    l = e.i(532181),
    o = e.i(772328),
    c = e.i(824524),
    d = e.i(71715),
    u = e.i(237581),
    m = e.i(647163),
    p = e.i(861158);
  let x = [
    {
      label: "First response",
      value: "Under five minutes",
      description:
        "A real person joins urgent conversations without a long queue.",
      icon: a.Headphones,
    },
    {
      label: "Active monitoring",
      value: "Every hour of every day",
      description: "Availability and critical paths are watched continuously.",
      icon: i.Activity,
    },
    {
      label: "Incident follow-up",
      value: "Clear and accountable",
      description:
        "Meaningful incidents receive a plain-language review and next steps.",
      icon: n.Clock3,
    },
  ];
  function h({
    eyebrow: e = "Reliability and support",
    title: g = ["Steady when it matters.", "Human when you need help."],
    description:
      y = "Dependable infrastructure is only half the promise. Clear communication and thoughtful support keep your team moving when something needs attention.",
    uptime: v = 99.99,
    supportItems: b = x,
    statusHref: w = "#",
    statusLabel: j = "View live status",
    className: N,
  }) {
    let k = (0, o.useReducedMotion)() ?? !1,
      S = b.slice(0, 3),
      E = Math.round(100 * v);
    return (0, t.jsx)("section", {
      className: (0, m.cn)(
        "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
        N,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto w-full max-w-7xl",
        children: [
          (0, t.jsx)(p.TrustSectionHeading, {
            align: "center",
            description: y,
            eyebrow: e,
            title: g,
          }),
          (0, t.jsxs)("div", {
            className:
              "mt-14 grid border-border/70 border-y lg:grid-cols-[1.15fr_0.85fr]",
            children: [
              (0, t.jsxs)(l.motion.div, {
                className:
                  "relative flex min-h-[31rem] flex-col overflow-hidden py-8 sm:px-8 lg:border-border/60 lg:border-r lg:px-10 lg:py-10",
                initial: !k && { opacity: 0, filter: "blur(8px)", y: 18 },
                transition: { duration: 0.6 * !k, ease: u.EASE_OUT },
                viewport: { once: !0, margin: "-70px" },
                whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [
                      (0, t.jsx)("span", {
                        className:
                          "grid size-10 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground dark:bg-foreground/10",
                        children: (0, t.jsx)(s.ShieldCheck, {
                          "aria-hidden": !0,
                          className: "size-4",
                          strokeWidth: 1.7,
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", {
                            className: "font-medium text-sm",
                            children: "Service availability",
                          }),
                          (0, t.jsx)("p", {
                            className: "mt-0.5 text-muted-foreground text-xs",
                            children: "Measured across the last 30 days",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-12 flex items-end gap-2",
                    children: [
                      (0, t.jsx)(d.NumberTicker, {
                        blur: !0,
                        className:
                          "font-medium text-6xl leading-none tracking-[-0.07em] sm:text-7xl",
                        duration: 0.75,
                        format: (e) => (e / 100).toFixed(2),
                        value: E,
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "pb-1 font-medium text-2xl text-muted-foreground sm:text-3xl",
                        children: "%",
                      }),
                    ],
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-4 max-w-lg text-pretty text-muted-foreground text-sm leading-6",
                    children:
                      "Resilient systems, tested recovery, and careful releases keep everyday work available.",
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-auto pt-10",
                    children: [
                      (0, t.jsx)(f, { reduceMotion: k }),
                      (0, t.jsxs)("div", {
                        className:
                          "mt-3 flex items-center justify-between text-muted-foreground text-xs",
                        children: [
                          (0, t.jsx)("span", { children: "30 days ago" }),
                          (0, t.jsx)("span", { children: "Today" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "flex min-h-[31rem] flex-col py-2 lg:px-8",
                children: [
                  (0, t.jsx)("div", {
                    className: "flex-1",
                    children: S.map((e, r) => {
                      let s =
                        e.icon ?? [a.Headphones, i.Activity, n.Clock3][r % 3];
                      return (0, t.jsxs)(
                        l.motion.article,
                        {
                          className: (0, m.cn)(
                            "grid gap-4 py-7 sm:grid-cols-[auto_1fr] sm:gap-5",
                            r > 0 && "border-border/60 border-t",
                          ),
                          initial: !k && {
                            opacity: 0,
                            filter: "blur(6px)",
                            x: 12,
                          },
                          transition: {
                            delay: 0.08 * r,
                            duration: 0.5 * !k,
                            ease: u.EASE_OUT,
                          },
                          viewport: { once: !0, margin: "-60px" },
                          whileInView: {
                            opacity: 1,
                            filter: "blur(0px)",
                            x: 0,
                          },
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "grid size-10 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground dark:bg-foreground/10",
                              children: (0, t.jsx)(s, {
                                "aria-hidden": !0,
                                className: "size-4",
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("p", {
                                  className:
                                    "font-medium text-muted-foreground text-xs",
                                  children: e.label,
                                }),
                                (0, t.jsx)("h3", {
                                  className:
                                    "mt-1.5 tracking-[-0.025em] text-xl font-medium",
                                  children: e.value,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-2 text-pretty text-muted-foreground text-sm leading-6",
                                  children: e.description,
                                }),
                              ],
                            }),
                          ],
                        },
                        `${e.label}-${e.value}`,
                      );
                    }),
                  }),
                  (0, t.jsx)("div", {
                    className: "border-border/60 border-t py-6",
                    children: (0, t.jsxs)(c.ButtonLink, {
                      href: w,
                      size: "md",
                      variant: "outline",
                      children: [
                        j,
                        (0, t.jsx)(r.ArrowUpRight, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  function f({ reduceMotion: e }) {
    return (0, t.jsxs)("svg", {
      className: "h-24 w-full overflow-visible text-foreground",
      preserveAspectRatio: "none",
      role: "presentation",
      viewBox: "0 0 640 96",
      children: [
        (0, t.jsx)("path", {
          d: "M0 72 C70 69 92 76 154 64 S250 57 312 61 S404 32 468 42 S560 24 640 18",
          fill: "none",
          opacity: "0.12",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeWidth: "10",
        }),
        (0, t.jsx)(l.motion.path, {
          d: "M0 72 C70 69 92 76 154 64 S250 57 312 61 S404 32 468 42 S560 24 640 18",
          fill: "none",
          initial: !e && { pathLength: 0, opacity: 0 },
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeWidth: "2",
          transition: { delay: 0.2, duration: 1.1 * !e, ease: u.EASE_OUT },
          viewport: { once: !0, margin: "-60px" },
          whileInView: { pathLength: 1, opacity: 0.78 },
        }),
      ],
    });
  }
  e.s(
    [
      "TrustReliabilitySummaryPreview",
      0,
      function () {
        return (0, t.jsx)(h, {});
      },
    ],
    937406,
  );
}
