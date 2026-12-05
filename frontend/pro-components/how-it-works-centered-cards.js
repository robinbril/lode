// Module 229296
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(768877),
    a = e.i(689664),
    i = e.i(235381),
    s = e.i(226091),
    n = e.i(927735),
    l = e.i(594371),
    o = e.i(91716),
    d = e.i(988771),
    c = e.i(532181),
    u = e.i(772328),
    m = e.i(824524),
    p = e.i(308568),
    x = e.i(237581),
    f = e.i(647163);
  let h = [
    {
      label: "Understand",
      title: "Listen before shaping the answer",
      description:
        "Collect the request, its context, and the examples that reveal what a useful outcome should actually feel like.",
      icon: o.ScanSearch,
    },
    {
      label: "Align",
      title: "Make one direction easy to follow",
      description:
        "Turn the signal into a focused brief with clear decisions, an owner, and the next move everyone can see.",
      icon: d.UsersRound,
    },
    {
      label: "Deliver",
      title: "Close the loop with confidence",
      description:
        "Review the finished work against the original intent, publish it, and keep the result visible after launch.",
      icon: l.Rocket,
    },
  ];
  function g({
    eyebrow: e = "How it works",
    title: a = "Three steps. One clear outcome.",
    description:
      i = "A considered process keeps the original context connected to every decision, from the first request to the finished release.",
    steps: s = h,
    primaryHref: n = "#",
    primaryLabel: b = "Explore the process",
    className: w,
  }) {
    let v = (0, u.useReducedMotion)() ?? !1,
      j = s.slice(0, 3);
    return 0 === j.length
      ? null
      : (0, t.jsx)("section", {
          className: (0, f.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            w,
          ),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsxs)("div", {
                className: "mx-auto max-w-3xl text-center",
                children: [
                  (0, t.jsx)(c.motion.span, {
                    className:
                      "inline-flex rounded-full border border-border/70 bg-background px-3 py-1.5 font-medium text-muted-foreground text-xs",
                    initial: !v && {
                      opacity: 0,
                      filter: "blur(5px)",
                      transform: "translate3d(0,8px,0)",
                    },
                    transition: v
                      ? { duration: 0 }
                      : { duration: 0.45, ease: x.EASE_OUT },
                    viewport: { once: !0, margin: "-50px" },
                    whileInView: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transform: "translate3d(0,0,0)",
                    },
                    children: e,
                  }),
                  (0, t.jsx)(p.TextReveal, {
                    as: "h2",
                    blur: 10,
                    className:
                      "mt-7 text-balance leading-tight tracking-[-0.05em] text-4xl font-medium",
                    stagger: 0.06,
                    text: a,
                    whileInView: !0,
                    yOffset: "24%",
                  }),
                  (0, t.jsx)(c.motion.p, {
                    className:
                      "mx-auto mt-6 max-w-2xl text-pretty text-muted-foreground text-sm leading-6 sm:text-base sm:leading-7",
                    initial: !v && {
                      opacity: 0,
                      filter: "blur(5px)",
                      transform: "translate3d(0,10px,0)",
                    },
                    transition: v
                      ? { duration: 0 }
                      : { duration: 0.5, delay: 0.28, ease: x.EASE_OUT },
                    viewport: { once: !0, margin: "-50px" },
                    whileInView: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transform: "translate3d(0,0,0)",
                    },
                    children: i,
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "mt-14 grid gap-4 sm:mt-16 md:grid-cols-3 lg:gap-6",
                children: j.map((e, r) => {
                  let a =
                    e.icon ?? [o.ScanSearch, d.UsersRound, l.Rocket][r % 3];
                  return (0, t.jsxs)(
                    c.motion.article,
                    {
                      className:
                        "min-w-0 rounded-3xl border border-border/70 bg-background p-3",
                      initial: !v && {
                        opacity: 0,
                        filter: "blur(8px)",
                        transform: "translate3d(0,18px,0)",
                      },
                      transition: v
                        ? { duration: 0 }
                        : { duration: 0.62, delay: 0.08 * r, ease: x.EASE_OUT },
                      viewport: { once: !0, margin: "-70px" },
                      whileInView: {
                        opacity: 1,
                        filter: "blur(0px)",
                        transform: "translate3d(0,0,0)",
                      },
                      children: [
                        (0, t.jsx)("div", {
                          className:
                            "relative h-48 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent_68%)] sm:h-52",
                          children:
                            e.visual ??
                            (0, t.jsx)(y, { index: r, reduceMotion: v }),
                        }),
                        (0, t.jsxs)("div", {
                          className: "p-4 pb-5 sm:p-5 sm:pb-6",
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "flex items-center justify-between gap-4",
                              children: [
                                (0, t.jsxs)("span", {
                                  className:
                                    "font-medium text-muted-foreground text-xs uppercase tracking-[0.16em]",
                                  children: [
                                    "Step ",
                                    String(r + 1).padStart(2, "0"),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  className:
                                    "flex size-9 items-center justify-center bg-muted text-muted-foreground rounded-full",
                                  children: (0, t.jsx)(a, {
                                    "aria-hidden": !0,
                                    className: "size-4",
                                    strokeWidth: 1.7,
                                  }),
                                }),
                              ],
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-6 font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                              children: e.label,
                            }),
                            (0, t.jsx)("h3", {
                              className:
                                "mt-2 text-pretty font-medium text-xl leading-tight tracking-[-0.03em]",
                              children: e.title,
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-3 text-pretty text-muted-foreground text-sm leading-6",
                              children: e.description,
                            }),
                          ],
                        }),
                      ],
                    },
                    `${e.label}-${e.title}`,
                  );
                }),
              }),
              (0, t.jsx)(c.motion.div, {
                className: "mt-10 flex justify-center sm:mt-12",
                initial: !v && {
                  opacity: 0,
                  transform: "translate3d(0,8px,0)",
                },
                transition: v
                  ? { duration: 0 }
                  : { duration: 0.45, delay: 0.22, ease: x.EASE_OUT },
                viewport: { once: !0, margin: "-40px" },
                whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
                children: (0, t.jsxs)(m.ButtonLink, {
                  href: n,
                  size: "md",
                  variant: "secondary",
                  children: [
                    b,
                    (0, t.jsx)(r.ArrowRight, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
  }
  function y({ index: e, reduceMotion: r }) {
    return 1 === e
      ? (0, t.jsx)(w, { reduceMotion: r })
      : 2 === e
        ? (0, t.jsx)(v, { reduceMotion: r })
        : (0, t.jsx)(b, { reduceMotion: r });
  }
  function b({ reduceMotion: e }) {
    let r = [
      {
        label: "Customer note",
        Icon: n.MessageSquareText,
        x: "-34px",
        delay: 0,
      },
      { label: "Original brief", Icon: s.FileText, x: "34px", delay: 0.07 },
    ];
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 flex items-center justify-center",
      children: (0, t.jsx)("div", {
        className: "w-[78%] space-y-2",
        children: r.map(({ label: r, Icon: a, x: i, delay: s }) =>
          (0, t.jsxs)(
            c.motion.div,
            {
              className:
                "flex items-center gap-3 rounded-xl border border-border/70 bg-background/75 px-3 py-2.5 backdrop-blur-md",
              initial: !e && {
                opacity: 0,
                filter: "blur(5px)",
                transform: `translate3d(${i},0,0)`,
              },
              transition: e
                ? { duration: 0 }
                : { duration: 0.52, delay: s, ease: x.EASE_OUT },
              viewport: { once: !0, margin: "-40px" },
              whileInView: {
                opacity: 1,
                filter: "blur(0px)",
                transform: "translate3d(0,0,0)",
              },
              children: [
                (0, t.jsx)("span", {
                  className:
                    "flex size-8 items-center justify-center bg-muted text-muted-foreground rounded-full",
                  children: (0, t.jsx)(a, { className: "size-3.5" }),
                }),
                (0, t.jsx)("span", {
                  className: "font-medium text-xs",
                  children: r,
                }),
              ],
            },
            r,
          ),
        ),
      }),
    });
  }
  function w({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 flex items-center justify-center",
      children: (0, t.jsxs)("div", {
        className:
          "w-[78%] rounded-2xl border border-border/70 bg-background/75 p-3 backdrop-blur-md",
        children: [
          (0, t.jsxs)("div", {
            className: "mb-3 flex items-center justify-between",
            children: [
              (0, t.jsx)("span", {
                className:
                  "font-medium text-xs text-muted-foreground uppercase tracking-[0.14em]",
                children: "Shared brief",
              }),
              (0, t.jsx)(i.ClipboardCheck, {
                className: "size-3.5 text-muted-foreground",
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "space-y-1.5",
            children: ["Outcome", "Owner", "Next move"].map((r, i) =>
              (0, t.jsxs)(
                c.motion.div,
                {
                  className:
                    "flex items-center gap-2 rounded-lg bg-muted/65 px-2.5 py-2",
                  initial: !e && {
                    opacity: 0,
                    transform: "translate3d(0,8px,0)",
                  },
                  transition: e
                    ? { duration: 0 }
                    : { duration: 0.42, delay: 0.07 * i, ease: x.EASE_OUT },
                  viewport: { once: !0, margin: "-40px" },
                  whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
                  children: [
                    (0, t.jsx)(a.Check, {
                      className: "size-3 text-muted-foreground",
                    }),
                    (0, t.jsx)("span", {
                      className: "font-medium text-xs",
                      children: r,
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
        ],
      }),
    });
  }
  function v({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 flex items-center justify-center",
      children: (0, t.jsxs)(c.motion.div, {
        className:
          "relative flex size-28 items-center justify-center rounded-3xl border border-border/70 bg-background/75 backdrop-blur-md",
        initial: !e && {
          opacity: 0,
          filter: "blur(7px)",
          transform: "scale(0.9)",
        },
        transition: e ? { duration: 0 } : { duration: 0.58, ease: x.EASE_OUT },
        viewport: { once: !0, margin: "-40px" },
        whileInView: { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
        children: [
          (0, t.jsx)("span", {
            className:
              "flex size-12 items-center justify-center bg-muted text-foreground rounded-full",
            children: (0, t.jsx)(l.Rocket, { className: "size-5" }),
          }),
          (0, t.jsx)(c.motion.span, {
            className:
              "absolute -right-2 -bottom-2 flex size-9 items-center justify-center border border-border bg-background text-foreground rounded-full",
            initial: !e && {
              opacity: 0,
              transform: "translate3d(-6px,-6px,0) scale(0.8)",
            },
            transition: e
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.18, ease: x.EASE_OUT },
            viewport: { once: !0, margin: "-40px" },
            whileInView: {
              opacity: 1,
              transform: "translate3d(0,0,0) scale(1)",
            },
            children: (0, t.jsx)(a.Check, { className: "size-4" }),
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "HowItWorksCenteredCardsPreview",
      0,
      function () {
        return (0, t.jsx)(g, {});
      },
    ],
    229296,
  );
}
