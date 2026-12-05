// Module 555802
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(768877),
    r = e.i(689664),
    s = e.i(753614),
    i = e.i(586838),
    n = e.i(927735),
    o = e.i(456420);
  let d = {
    name: "mic-vocal",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12",
          key: "80a601",
        },
      ],
      [
        "path",
        {
          d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5",
          key: "j0ngtp",
        },
      ],
      ["circle", { cx: "16", cy: "7", r: "5", key: "d08jfb" }],
    ],
    aliases: ["mic-2"],
  };
  d.node;
  let l = (0, o.default)(d);
  var c = e.i(274588),
    m = e.i(594371),
    u = e.i(135125),
    p = e.i(532181),
    x = e.i(387652),
    h = e.i(856554),
    f = e.i(772328),
    b = e.i(271645),
    g = e.i(824524),
    y = e.i(308568),
    v = e.i(237581),
    j = e.i(647163);
  let k = [
    {
      id: "capture",
      label: "Capture",
      title: "Bring the signal into focus",
      description:
        "Collect customer notes, requests, and loose ideas in one brief that keeps the original context intact.",
      icon: n.MessageSquareText,
    },
    {
      id: "shape",
      label: "Shape",
      title: "Turn context into a clear plan",
      description:
        "Organize the brief into decisions, owners, and the next work that will move the outcome forward.",
      icon: u.Rows3,
    },
    {
      id: "ship",
      label: "Ship",
      title: "Move the right version live",
      description:
        "Review the final details, publish with confidence, and keep the result visible to everyone involved.",
      icon: m.Rocket,
    },
  ];
  function w({
    eyebrow: e = "How it works",
    title: r = ["One clear path from", "raw input to release."],
    description:
      s = "Capture what matters, shape it into an aligned plan, and move it live without losing the thinking that got you there.",
    steps: i = k,
    defaultStepId: o,
    autoPlay: d = !0,
    interval: l = 6400,
    primaryHref: c = "#",
    primaryLabel: E = "See the workflow",
    className: z,
  }) {
    let A = (0, b.useMemo)(() => i.filter((e) => e.id).slice(0, 3), [i]),
      S = A.find((e) => e.id === o)?.id ?? A[0]?.id ?? "",
      [T, O] = (0, b.useState)(S),
      R = (0, b.useRef)(null),
      _ = (0, f.useReducedMotion)() ?? !1,
      I = (0, x.useInView)(R, { margin: "120px" }),
      C = (0, h.usePageInView)(),
      P = d && !_ && I && C && A.length > 1,
      U = Math.max(
        0,
        A.findIndex((e) => e.id === T),
      );
    return ((0, b.useEffect)(() => {
      0 === A.length ? O("") : A.some((e) => e.id === T) || O(A[0].id);
    }, [T, A]),
    (0, b.useEffect)(() => {
      if (!P) return;
      let e = window.setTimeout(() => {
        O(A[(U + 1) % A.length].id);
      }, l);
      return () => window.clearTimeout(e);
    }, [U, l, A, P]),
    0 === A.length)
      ? null
      : (0, t.jsx)("section", {
          className: (0, j.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            z,
          ),
          ref: R,
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)(p.motion.span, {
                        className:
                          "inline-flex rounded-full border border-border/70 bg-background px-3 py-1.5 font-medium text-muted-foreground text-xs",
                        initial: !_ && {
                          opacity: 0,
                          transform: "translate3d(0,8px,0)",
                        },
                        transition: _
                          ? { duration: 0 }
                          : { duration: 0.45, ease: v.EASE_OUT },
                        viewport: { once: !0, margin: "-50px" },
                        whileInView: {
                          opacity: 1,
                          transform: "translate3d(0,0,0)",
                        },
                        children: e,
                      }),
                      (0, t.jsx)(y.TextReveal, {
                        as: "h2",
                        blur: 10,
                        className:
                          "mt-7 max-w-4xl text-balance leading-tight tracking-[-0.055em] text-4xl font-medium",
                        stagger: 0.065,
                        text: r,
                        whileInView: !0,
                        yOffset: "24%",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(p.motion.div, {
                    className: "max-w-xl lg:justify-self-end",
                    initial: !_ && {
                      opacity: 0,
                      filter: "blur(7px)",
                      transform: "translate3d(0,12px,0)",
                    },
                    transition: _
                      ? { duration: 0 }
                      : { duration: 0.55, delay: 0.28, ease: v.EASE_OUT },
                    viewport: { once: !0, margin: "-50px" },
                    whileInView: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transform: "translate3d(0,0,0)",
                    },
                    children: [
                      (0, t.jsx)("p", {
                        className:
                          "text-pretty text-muted-foreground text-sm leading-6 sm:text-base sm:leading-7",
                        children: s,
                      }),
                      (0, t.jsxs)(g.ButtonLink, {
                        className: "mt-6 w-fit rounded-full h-9",
                        href: c,
                        size: "md",
                        variant: "secondary",
                        children: [
                          E,
                          (0, t.jsx)(a.ArrowRight, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "relative mt-14 border border-border/70 sm:mt-16",
                children: [
                  (0, t.jsx)(N, { className: "-top-2 -left-2" }),
                  (0, t.jsx)(N, { className: "-top-2 -right-2" }),
                  (0, t.jsx)(N, { className: "-bottom-2 -left-2" }),
                  (0, t.jsx)(N, { className: "-right-2 -bottom-2" }),
                  (0, t.jsx)("div", {
                    className: "grid md:grid-cols-3",
                    children: A.map((e, a) => {
                      let r = a === U,
                        s =
                          e.icon ??
                          [n.MessageSquareText, u.Rows3, m.Rocket][a % 3];
                      return (0, t.jsxs)(
                        p.motion.article,
                        {
                          className: (0, j.cn)(
                            "relative grid min-w-0 grid-rows-[13rem_auto] border-border/70 border-b transition-colors duration-500 last:border-b-0 md:grid-rows-[15rem_auto] md:border-r md:border-b-0 md:last:border-r-0",
                            "bg-background",
                          ),
                          initial: !_ && { opacity: 0, filter: "blur(6px)" },
                          transition: {
                            duration: 0.55 * !_,
                            delay: _ ? 0 : 0.06 * a,
                            ease: v.EASE_OUT,
                          },
                          viewport: { once: !0, margin: "-50px" },
                          whileInView: { opacity: 1, filter: "blur(0px)" },
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "relative overflow-hidden border-border/70 border-b",
                              children: [
                                (0, t.jsx)("div", {
                                  "aria-hidden": !0,
                                  className:
                                    "absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--foreground)/0.07),transparent_58%)]",
                                }),
                                e.visual ??
                                  (0, t.jsx)(M, {
                                    index: a,
                                    isActive: r,
                                    reduceMotion: _,
                                  }),
                              ],
                            }),
                            (0, t.jsxs)(g.Button, {
                              variant: "plain",
                              "aria-pressed": r,
                              className:
                                "flex min-h-[14rem] w-full flex-col p-6 text-left outline-none transition-colors focus-visible:bg-muted/60 sm:p-7 md:min-h-[15rem]",
                              onClick: () => O(e.id),
                              type: "button",
                              children: [
                                (0, t.jsxs)("span", {
                                  className:
                                    "flex w-full items-center justify-between",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className:
                                        "font-medium text-muted-foreground text-xs tabular-nums",
                                      children: String(a + 1).padStart(2, "0"),
                                    }),
                                    (0, t.jsx)("span", {
                                      className: (0, j.cn)(
                                        "grid size-9 place-items-center rounded-full transition-colors duration-300",
                                        r
                                          ? "bg-foreground text-background"
                                          : "bg-muted text-muted-foreground",
                                      ),
                                      children: (0, t.jsx)(s, {
                                        "aria-hidden": !0,
                                        className: "size-4",
                                        strokeWidth: 1.7,
                                      }),
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  className:
                                    "mt-8 font-medium text-muted-foreground text-xs uppercase tracking-[0.15em]",
                                  children: e.label,
                                }),
                                (0, t.jsx)("h3", {
                                  className:
                                    "mt-3 text-balance font-medium text-xl leading-[1.04] tracking-[-0.04em]",
                                  children: e.title,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-4 max-w-sm text-pretty text-muted-foreground text-sm leading-6",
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
            ],
          }),
        });
  }
  function N({ className: e }) {
    return (0, t.jsx)("span", {
      "aria-hidden": !0,
      className: (0, j.cn)(
        "pointer-events-none absolute z-20 size-4",
        "before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:-translate-y-1/2 before:bg-foreground/20",
        "after:absolute after:top-0 after:left-1/2 after:h-full after:w-px after:-translate-x-1/2 after:bg-foreground/20",
        e,
      ),
    });
  }
  function M({ index: e, isActive: a, reduceMotion: r }) {
    return 1 === e
      ? (0, t.jsx)(z, { isActive: a, reduceMotion: r })
      : 2 === e
        ? (0, t.jsx)(A, { isActive: a, reduceMotion: r })
        : (0, t.jsx)(E, { isActive: a, reduceMotion: r });
  }
  function E({ isActive: e, reduceMotion: a }) {
    let r = [
      {
        label: "Customer note",
        Icon: n.MessageSquareText,
        idle: "translate3d(-14px,0,0)",
      },
      { label: "Voice memo", Icon: l, idle: "translate3d(14px,0,0)" },
    ];
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 p-5 sm:p-6",
      children: (0, t.jsxs)("div", {
        className: "mx-auto flex max-w-xs flex-col gap-2",
        children: [
          r.map(({ label: r, Icon: s, idle: i }, n) =>
            (0, t.jsxs)(
              p.motion.div,
              {
                animate: {
                  opacity: e ? 1 : 0.55,
                  transform: e || a ? "translate3d(0,0,0)" : i,
                },
                className:
                  "flex items-center gap-3 border border-border/70 bg-background/70 px-3.5 py-3 backdrop-blur-md",
                transition: {
                  duration: 0.45 * !a,
                  delay: a || !e ? 0 : 0.08 * n,
                  ease: v.EASE_OUT,
                },
                children: [
                  (0, t.jsx)("span", {
                    className:
                      "grid size-8 place-items-center rounded-full bg-muted text-muted-foreground",
                    children: (0, t.jsx)(s, {
                      className: "size-3.5",
                      strokeWidth: 1.7,
                    }),
                  }),
                  (0, t.jsx)("span", {
                    className: "font-medium text-xs",
                    children: r,
                  }),
                  (0, t.jsx)("span", {
                    className:
                      "ml-auto text-muted-foreground text-xs uppercase tracking-[0.12em]",
                    children: "Added",
                  }),
                ],
              },
              r,
            ),
          ),
          (0, t.jsx)(p.motion.div, {
            animate: {
              clipPath: e || a ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
              opacity: e || a ? 1 : 0.38,
            },
            className: "mt-2 border border-border/70 bg-background px-4 py-3.5",
            transition: {
              duration: 0.65 * !a,
              delay: a || !e ? 0 : 0.22,
              ease: v.EASE_OUT,
            },
            children: (0, t.jsxs)("div", {
              className: "flex items-center gap-3",
              children: [
                (0, t.jsx)(s.ClipboardPenLine, {
                  className: "size-4 text-muted-foreground",
                  strokeWidth: 1.7,
                }),
                (0, t.jsx)("span", {
                  className: "font-medium text-xs",
                  children: "Focused product brief",
                }),
              ],
            }),
          }),
        ],
      }),
    });
  }
  function z({ isActive: e, reduceMotion: a }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 p-5 sm:p-6",
      children: (0, t.jsxs)("div", {
        className:
          "mx-auto max-w-xs border border-border/70 bg-background/70 p-3 backdrop-blur-md",
        children: [
          (0, t.jsxs)("div", {
            className:
              "flex items-center justify-between border-border/70 border-b px-1 pb-3",
            children: [
              (0, t.jsx)("span", {
                className: "font-medium text-xs",
                children: "Working plan",
              }),
              (0, t.jsx)(i.Layers3, {
                className: "size-3.5 text-muted-foreground",
                strokeWidth: 1.7,
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-3 space-y-2",
            children: [
              { title: "Confirm the outcome", meta: "Decision" },
              { title: "Assign the owner", meta: "Ownership" },
              { title: "Define the next move", meta: "Action" },
            ].map((s, i) =>
              (0, t.jsxs)(
                p.motion.div,
                {
                  animate: {
                    opacity: e ? 1 : 0.55,
                    transform:
                      e || a
                        ? "translate3d(0,0,0)"
                        : `translate3d(${i % 2 == 0 ? "-12px" : "12px"},0,0)`,
                  },
                  className:
                    "flex items-center gap-3 border border-border/65 bg-background px-3 py-2.5",
                  transition: {
                    duration: 0.45 * !a,
                    delay: a || !e ? 0 : 0.07 * i,
                    ease: v.EASE_OUT,
                  },
                  children: [
                    (0, t.jsx)("span", {
                      className: (0, j.cn)(
                        "grid size-6 place-items-center rounded-full border transition-colors duration-300",
                        e
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground",
                      ),
                      children: (0, t.jsx)(r.Check, {
                        className: "size-3",
                        strokeWidth: 2,
                      }),
                    }),
                    (0, t.jsxs)("span", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("span", {
                          className: "block truncate font-medium text-xs",
                          children: s.title,
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "mt-0.5 block text-muted-foreground text-xs",
                          children: s.meta,
                        }),
                      ],
                    }),
                  ],
                },
                s.title,
              ),
            ),
          }),
        ],
      }),
    });
  }
  function A({ isActive: e, reduceMotion: a }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 p-5 sm:p-6",
      children: (0, t.jsxs)("div", {
        className:
          "mx-auto max-w-xs border border-border/70 bg-background/70 p-4 backdrop-blur-md",
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                    children: "Release",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-1.5 font-medium text-sm",
                    children: "Workspace update 2.4",
                  }),
                ],
              }),
              (0, t.jsx)("span", {
                className:
                  "rounded-full border border-border/70 bg-background px-2.5 py-1 font-medium text-xs",
                children: "Ready",
              }),
            ],
          }),
          (0, t.jsxs)(p.motion.div, {
            animate: {
              opacity: e || a ? 1 : 0.48,
              transform:
                e || a ? "translate3d(0,0,0)" : "translate3d(0,12px,0)",
            },
            className:
              "mt-6 flex items-center gap-3 border border-border/70 bg-background px-3.5 py-3",
            transition: {
              duration: 0.5 * !a,
              delay: a || !e ? 0 : 0.28,
              ease: v.EASE_OUT,
            },
            children: [
              (0, t.jsx)("span", {
                className:
                  "grid size-8 place-items-center rounded-full bg-foreground text-background",
                children: (0, t.jsx)(r.Check, {
                  className: "size-4",
                  strokeWidth: 2,
                }),
              }),
              (0, t.jsxs)("span", {
                children: [
                  (0, t.jsx)("span", {
                    className: "block font-medium text-xs",
                    children: "Published",
                  }),
                  (0, t.jsx)("span", {
                    className: "mt-0.5 block text-muted-foreground text-xs",
                    children: "The team can see it now",
                  }),
                ],
              }),
              (0, t.jsx)(c.PartyPopper, {
                className: "ml-auto size-3.5 text-muted-foreground",
                strokeWidth: 1.7,
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "HowItWorksProcessGridPreview",
      0,
      function () {
        return (0, t.jsx)(w, {});
      },
    ],
    555802,
  );
}
