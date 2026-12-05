// Module 499144
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(375775),
    r = e.i(370812),
    s = e.i(689664),
    a = e.i(671028),
    n = e.i(713616),
    l = e.i(730274),
    d = e.i(88653),
    o = e.i(532181),
    c = e.i(387652),
    u = e.i(856554),
    m = e.i(772328),
    p = e.i(271645),
    x = e.i(824524),
    h = e.i(308568),
    g = e.i(237581),
    f = e.i(647163);
  let b = [
    {
      id: "welcome",
      title: "Guide every first step",
      description:
        "Turn a new signup into a clear, personal path with timely prompts that respond to what each customer has already done.",
      href: "#",
      linkLabel: "Explore guided onboarding",
      icon: l.Send,
    },
    {
      id: "updates",
      title: "Share updates that matter",
      description:
        "Deliver product news, account alerts, and helpful reminders in the channel and moment most likely to earn attention.",
      href: "#",
      linkLabel: "Explore customer updates",
      icon: r.Bell,
    },
    {
      id: "journeys",
      title: "Build journeys that adapt",
      description:
        "Connect messages into thoughtful sequences that change course as customers engage, convert, or need more time.",
      href: "#",
      linkLabel: "Explore adaptive journeys",
      icon: n.Route,
    },
  ];
  function y({
    backgroundImage: e,
    itemCount: i,
    activeItem: r,
    activeIndex: s,
    reduceMotion: a,
  }) {
    return (0, t.jsxs)("div", {
      className:
        "relative isolate min-h-[30rem] overflow-hidden rounded-3xl border border-border bg-background sm:min-h-[36rem]",
      children: [
        (0, t.jsxs)("div", {
          "aria-hidden": !0,
          className: "pointer-events-none absolute inset-0",
          children: [
            (0, t.jsx)("img", {
              src: e,
              alt: "",
              width: 1536,
              height: 1024,
              loading: "lazy",
              decoding: "async",
              className: "size-full object-cover opacity-90 dark:opacity-50",
            }),
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 bg-background/15 dark:bg-background/20",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "absolute inset-x-4 top-5 flex items-center justify-between border-border/60 border-b pb-4 text-foreground/70 sm:inset-x-7 sm:top-7",
          children: [
            (0, t.jsx)("span", {
              className: "font-medium text-xs uppercase tracking-[0.16em]",
              children: "Customer journey",
            }),
            (0, t.jsxs)("span", {
              className: "text-xs tabular-nums",
              children: [
                String(s + 1).padStart(2, "0"),
                " /",
                " ",
                String(i).padStart(2, "0"),
              ],
            }),
          ],
        }),
        (0, t.jsx)(d.AnimatePresence, {
          initial: !1,
          mode: "wait",
          children: (0, t.jsx)(
            o.motion.div,
            {
              animate: { opacity: 1, y: 0, filter: "blur(0px)" },
              className: "absolute inset-x-0 bottom-0 top-16",
              exit: a
                ? { opacity: 0 }
                : { opacity: 0, y: -18, filter: "blur(8px)" },
              initial: !a && { opacity: 0, y: 22, filter: "blur(8px)" },
              transition: a
                ? { duration: 0 }
                : { duration: 0.55, ease: g.EASE_OUT },
              children:
                r.visual ?? (0, t.jsx)(j, { index: s, reduceMotion: a }),
            },
            r.id,
          ),
        }),
      ],
    });
  }
  function j({ index: e, reduceMotion: i }) {
    return 1 === e
      ? (0, t.jsx)(k, { reduceMotion: i })
      : 2 === e
        ? (0, t.jsx)(w, { reduceMotion: i })
        : (0, t.jsx)(v, { reduceMotion: i });
  }
  function v({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      className:
        "absolute inset-0 flex items-center justify-center p-5 sm:p-10",
      children: (0, t.jsxs)("div", {
        className:
          "w-full max-w-md rounded-3xl border border-border bg-background/90 p-5 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/85 sm:p-7",
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                    children: "Getting started",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-2 font-medium text-xl tracking-[-0.035em]",
                    children: "Your workspace is ready",
                  }),
                ],
              }),
              (0, t.jsx)("span", {
                className:
                  "grid size-10 place-items-center rounded-full bg-muted",
                children: (0, t.jsx)(l.Send, {
                  "aria-hidden": !0,
                  className: "size-4",
                  strokeWidth: 1.7,
                }),
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-7 space-y-2",
            children: [
              "Create your workspace",
              "Invite your first teammate",
              "Publish your first project",
            ].map((i, r) =>
              (0, t.jsxs)(
                o.motion.div,
                {
                  animate: { opacity: 1, x: 0 },
                  className:
                    "flex items-center gap-3 rounded-2xl border border-border bg-background/90 px-4 py-3.5 backdrop-blur-md supports-[backdrop-filter]:bg-background/85",
                  initial: !e && { opacity: 0, x: -14 },
                  transition: {
                    delay: e ? 0 : 0.12 + 0.09 * r,
                    duration: 0.45 * !e,
                    ease: g.EASE_OUT,
                  },
                  children: [
                    (0, t.jsx)("span", {
                      className: (0, f.cn)(
                        "grid size-5 place-items-center rounded-full border",
                        0 === r
                          ? "border-foreground bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground",
                      ),
                      children:
                        0 === r
                          ? (0, t.jsx)(s.Check, {
                              "aria-hidden": !0,
                              className: "size-3",
                              strokeWidth: 2,
                            })
                          : (0, t.jsx)("span", {
                              className: "text-xs tabular-nums",
                              children: r + 1,
                            }),
                    }),
                    (0, t.jsx)("span", { className: "text-sm", children: i }),
                  ],
                },
                i,
              ),
            ),
          }),
          (0, t.jsx)("div", {
            className: "mt-6 h-1 overflow-hidden rounded-full bg-muted",
            children: (0, t.jsx)(o.motion.div, {
              animate: { scaleX: 0.58 },
              className: "h-full origin-left bg-primary",
              initial: !e && { scaleX: 0 },
              transition: {
                delay: 0.32 * !e,
                duration: 0.8 * !e,
                ease: g.EASE_OUT,
              },
            }),
          }),
        ],
      }),
    });
  }
  function k({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      className:
        "absolute inset-0 flex flex-col justify-center gap-3 px-5 sm:px-12",
      children: [
        {
          label: "Product update",
          title: "The new project view is live",
          meta: "Sent to active teams",
        },
        {
          label: "Account alert",
          title: "Your weekly summary is ready",
          meta: "Delivered by email",
        },
        {
          label: "Helpful reminder",
          title: "Three tasks are waiting for review",
          meta: "Shown inside the workspace",
        },
      ].map((i, s) =>
        (0, t.jsx)(
          o.motion.div,
          {
            animate: { opacity: 1, y: 0, scale: 1 },
            className: (0, f.cn)(
              "w-full max-w-xl rounded-3xl border border-border bg-background/90 p-4 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/85 sm:p-5",
              1 === s && "self-end",
            ),
            initial: !e && { opacity: 0, y: 24, scale: 0.985 },
            transition: {
              delay: e ? 0 : 0.1 * s,
              duration: 0.5 * !e,
              ease: g.EASE_OUT,
            },
            children: (0, t.jsxs)("div", {
              className: "flex items-start gap-4",
              children: [
                (0, t.jsx)("span", {
                  className:
                    "grid size-10 shrink-0 place-items-center rounded-full bg-muted",
                  children: (0, t.jsx)(r.Bell, {
                    "aria-hidden": !0,
                    className: "size-4",
                    strokeWidth: 1.7,
                  }),
                }),
                (0, t.jsxs)("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center justify-between gap-3",
                      children: [
                        (0, t.jsx)("p", {
                          className:
                            "font-medium text-muted-foreground text-xs",
                          children: i.label,
                        }),
                        (0, t.jsx)("span", {
                          className: "shrink-0 text-muted-foreground text-xs",
                          children: "Just now",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-2 font-medium tracking-[-0.02em]",
                      children: i.title,
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-1.5 text-muted-foreground text-xs",
                      children: i.meta,
                    }),
                  ],
                }),
              ],
            }),
          },
          i.title,
        ),
      ),
    });
  }
  function w({ reduceMotion: e }) {
    let i = [
      { title: "Welcome sent", meta: "All new accounts", Icon: l.Send },
      { title: "Intent detected", meta: "Clicked product tour", Icon: a.Gauge },
      {
        title: "Follow-up ready",
        meta: "Personalized by activity",
        Icon: n.Route,
      },
    ];
    return (0, t.jsx)("div", {
      className:
        "absolute inset-0 flex items-center justify-center p-5 sm:p-10",
      children: (0, t.jsxs)("div", {
        className:
          "w-full max-w-lg rounded-3xl border border-border bg-background/90 p-5 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/85 sm:p-7",
        children: [
          (0, t.jsxs)("div", {
            className:
              "flex items-end justify-between gap-4 border-border/70 border-b pb-5",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                    children: "Active journey",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-2 font-medium text-xl tracking-[-0.035em]",
                    children: "New customer path",
                  }),
                ],
              }),
              (0, t.jsx)("p", {
                className: "text-right text-muted-foreground text-xs leading-5",
                children: "68% completed",
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-6 space-y-3",
            children: i.map(({ title: i, meta: r, Icon: s }, a) =>
              (0, t.jsxs)(
                o.motion.div,
                {
                  animate: { opacity: 1, x: 0 },
                  className:
                    "relative flex items-center gap-4 rounded-2xl border border-border bg-background/90 p-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/85",
                  initial: !e && { opacity: 0, x: 16 },
                  transition: {
                    delay: e ? 0 : 0.1 * a,
                    duration: 0.48 * !e,
                    ease: g.EASE_OUT,
                  },
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "grid size-9 shrink-0 place-items-center rounded-full bg-muted",
                      children: (0, t.jsx)(s, {
                        "aria-hidden": !0,
                        className: "size-4",
                        strokeWidth: 1.7,
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("p", {
                          className: "font-medium text-sm",
                          children: i,
                        }),
                        (0, t.jsx)("p", {
                          className: "mt-1 text-muted-foreground text-xs",
                          children: r,
                        }),
                      ],
                    }),
                    (0, t.jsxs)("span", {
                      className:
                        "ml-auto text-muted-foreground text-xs tabular-nums",
                      children: ["0", a + 1],
                    }),
                  ],
                },
                i,
              ),
            ),
          }),
        ],
      }),
    });
  }
  e.s([
    "ContentEngagementSequence",
    0,
    function ({
      title: e = "Meet customers",
      mutedTitle: s = "in the moment that matters.",
      items: a = b,
      defaultItemId: d,
      autoPlay: g = !0,
      interval: j = 6200,
      backgroundImage: v = "https://pro.beui.dev/content/journey-sketch.webp",
      className: k,
    }) {
      let w = (0, p.useMemo)(() => a.filter((e) => e.id), [a]),
        N = w.find((e) => e.id === d)?.id ?? w[0]?.id ?? "",
        [E, S] = (0, p.useState)(N),
        z = (0, p.useRef)(null),
        A = (0, m.useReducedMotion)() ?? !1,
        M = (0, c.useInView)(z, { margin: "120px" }),
        T = (0, u.usePageInView)(),
        I = g && !A && M && T && w.length > 1,
        R = Math.max(
          0,
          w.findIndex((e) => e.id === E),
        ),
        C = w[R];
      return ((0, p.useEffect)(() => {
        0 === w.length ? S("") : w.some((e) => e.id === E) || S(w[0].id);
      }, [E, w]),
      (0, p.useEffect)(() => {
        if (!I) return;
        let e = window.setTimeout(() => {
          S(w[(R + 1) % w.length].id);
        }, j);
        return () => window.clearTimeout(e);
      }, [R, j, w, I]),
      C)
        ? (0, t.jsx)("section", {
            className: (0, f.cn)(
              "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
              k,
            ),
            ref: z,
            children: (0, t.jsxs)("div", {
              className: "mx-auto w-full max-w-7xl",
              children: [
                (0, t.jsxs)("h2", {
                  className:
                    "max-w-3xl text-balance leading-tight tracking-[-0.055em] text-4xl font-medium",
                  children: [
                    (0, t.jsx)(h.TextReveal, {
                      blur: 10,
                      text: e,
                      whileInView: !0,
                      yOffset: "22%",
                    }),
                    (0, t.jsx)(h.TextReveal, {
                      blur: 10,
                      className: "text-muted-foreground/70",
                      delay: 0.16,
                      text: s,
                      whileInView: !0,
                      yOffset: "22%",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-10 grid gap-4 sm:mt-12 lg:grid-cols-[1.45fr_1fr]",
                  children: [
                    (0, t.jsx)(y, {
                      backgroundImage: v,
                      itemCount: w.length,
                      activeIndex: R,
                      activeItem: C,
                      reduceMotion: A,
                    }),
                    (0, t.jsx)("div", {
                      className: "grid min-w-0 gap-3",
                      children: w.map((e, s) => {
                        let a = e.id === E,
                          d = e.icon ?? [l.Send, r.Bell, n.Route][s % 3];
                        return (0, t.jsxs)(
                          "article",
                          {
                            className:
                              "relative flex flex-col overflow-hidden rounded-3xl border border-border bg-background",
                            children: [
                              a && I
                                ? (0, t.jsx)(
                                    o.motion.span,
                                    {
                                      animate: { scaleX: 1 },
                                      "aria-hidden": !0,
                                      className:
                                        "absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-primary",
                                      initial: { scaleX: 0 },
                                      transition: {
                                        duration: j / 1e3,
                                        ease: "linear",
                                      },
                                    },
                                    e.id,
                                  )
                                : null,
                              (0, t.jsxs)("div", {
                                className:
                                  "group/row relative flex w-full flex-1 flex-col rounded-3xl px-5 pb-3 pt-5 text-left has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-ring sm:px-6",
                                children: [
                                  (0, t.jsxs)("span", {
                                    className:
                                      "flex w-full items-center justify-between",
                                    children: [
                                      (0, t.jsx)("span", {
                                        className:
                                          "font-medium text-muted-foreground text-xs tabular-nums",
                                        children: String(s + 1).padStart(
                                          2,
                                          "0",
                                        ),
                                      }),
                                      (0, t.jsx)("span", {
                                        className: (0, f.cn)(
                                          "grid size-8 place-items-center rounded-full transition-colors duration-300",
                                          a
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted text-muted-foreground group-hover/row:text-foreground",
                                        ),
                                        children: (0, t.jsx)(d, {
                                          "aria-hidden": !0,
                                          className: "size-3.5",
                                          strokeWidth: 1.8,
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("span", {
                                    className: (0, f.cn)(
                                      "mt-3 font-medium text-xl tracking-tight transition-colors duration-300",
                                      a
                                        ? "text-foreground"
                                        : "text-foreground/75 group-hover/row:text-foreground",
                                    ),
                                    children: e.title,
                                  }),
                                  (0, t.jsx)("span", {
                                    className:
                                      "mt-2 max-w-md text-pretty text-muted-foreground text-sm leading-6",
                                    children: e.description,
                                  }),
                                  (0, t.jsx)(x.Button, {
                                    variant: "plain",
                                    type: "button",
                                    "aria-label": e.title,
                                    "aria-pressed": a,
                                    onClick: () => {
                                      S(e.id);
                                    },
                                    whileHover: void 0,
                                    whileTap: void 0,
                                    className:
                                      "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)(x.ButtonLink, {
                                className:
                                  "mb-5 ml-5 h-9 w-fit sm:mb-6 sm:ml-6",
                                href: e.href,
                                size: "sm",
                                variant: a ? "secondary" : "ghost",
                                children: [
                                  e.linkLabel,
                                  (0, t.jsx)(i.ArrowUpRight, {
                                    "aria-hidden": !0,
                                    className: "size-4",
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
          })
        : null;
    },
  ]);
}
