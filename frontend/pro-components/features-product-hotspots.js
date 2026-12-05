// Module 906838
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(375775),
    r = e.i(689664),
    i = e.i(88653),
    a = e.i(532181),
    n = e.i(772328),
    l = e.i(271645),
    o = e.i(824524),
    d = e.i(237581),
    c = e.i(647163);
  let x = [
    {
      id: "spaces",
      title: "A home for every project",
      description:
        "Keep your team’s work organized in shared spaces. Everything stays easy to find, from the first brief to the final handoff.",
      x: 18,
      y: 56,
      bullets: ["Group related work", "Give each team its own space"],
    },
    {
      id: "views",
      title: "See work your way",
      description:
        "Switch perspectives without rebuilding your workflow. Bring the right view to planning, progress reviews, and everyday work.",
      x: 60,
      y: 25,
      bullets: ["Board, list, and timeline views", "One source of truth"],
    },
    {
      id: "tasks",
      title: "Turn plans into progress",
      description:
        "Move from a promising idea to a finished task. Owners, deadlines, and context travel with the work.",
      x: 48,
      y: 60,
      bullets: [
        "Clear ownership and due dates",
        "Keep the conversation in context",
      ],
    },
    {
      id: "people",
      title: "Stay in the loop",
      description:
        "Bring the right people into the picture. Share progress and collaborate without another status meeting.",
      x: 87,
      y: 14,
      bullets: [
        "Invite teammates and guests",
        "Keep everyone on the same page",
      ],
    },
  ];
  function u() {
    return (0, t.jsxs)("svg", {
      "aria-hidden": "true",
      viewBox: "0 0 800 500",
      className: "size-full bg-background text-foreground",
      fill: "none",
      children: [
        (0, t.jsx)("path", {
          d: "M172 0V500M172 100H800",
          className: "stroke-border",
        }),
        (0, t.jsx)("circle", {
          cx: "28",
          cy: "32",
          r: "9",
          className: "stroke-foreground",
          strokeWidth: "2",
        }),
        (0, t.jsx)("text", {
          x: "46",
          y: "38",
          className: "fill-foreground text-base font-medium",
          children: "Outline",
        }),
        (0, t.jsx)("text", {
          x: "22",
          y: "91",
          className: "fill-muted-foreground text-xs",
          children: "WORKSPACE",
        }),
        ["Overview", "Inbox", "My tasks"].map((e, s) =>
          (0, t.jsxs)(
            "g",
            {
              children: [
                (0, t.jsx)("rect", {
                  x: "22",
                  y: 114 + 32 * s,
                  width: "10",
                  height: "10",
                  rx: "3",
                  className: "stroke-muted-foreground",
                }),
                (0, t.jsx)("text", {
                  x: "44",
                  y: 124 + 32 * s,
                  className: "fill-muted-foreground text-xs",
                  children: e,
                }),
              ],
            },
            e,
          ),
        ),
        (0, t.jsx)("text", {
          x: "22",
          y: "245",
          className: "fill-muted-foreground text-xs",
          children: "PROJECTS",
        }),
        (0, t.jsx)("rect", {
          x: "12",
          y: "261",
          width: "148",
          height: "34",
          rx: "8",
          className: "fill-muted",
        }),
        ["Website launch", "Brand refresh", "Customer stories"].map((e, s) =>
          (0, t.jsx)(
            "text",
            {
              x: "23",
              y: 282 + 36 * s,
              className: (0, c.cn)(
                "text-xs",
                0 === s ? "fill-foreground" : "fill-muted-foreground",
              ),
              children: e,
            },
            e,
          ),
        ),
        (0, t.jsx)("text", {
          x: "198",
          y: "40",
          className: "fill-foreground text-xl font-medium",
          children: "Website launch",
        }),
        (0, t.jsx)("text", {
          x: "198",
          y: "65",
          className: "fill-muted-foreground text-xs",
          children: "A fresh home for what comes next.",
        }),
        [0, 1, 2].map((e) =>
          (0, t.jsx)(
            "circle",
            {
              cx: 692 + 23 * e,
              cy: "36",
              r: "15",
              className: "fill-muted stroke-background",
              strokeWidth: "3",
            },
            e,
          ),
        ),
        (0, t.jsx)("text", {
          x: "198",
          y: "125",
          className: "fill-foreground text-xs font-medium",
          children: "Board",
        }),
        (0, t.jsx)("text", {
          x: "268",
          y: "125",
          className: "fill-muted-foreground text-xs",
          children: "List",
        }),
        (0, t.jsx)("text", {
          x: "320",
          y: "125",
          className: "fill-muted-foreground text-xs",
          children: "Timeline",
        }),
        (0, t.jsx)("path", {
          d: "M198 138H238",
          className: "stroke-foreground",
          strokeWidth: "2",
        }),
        [
          {
            name: "To do",
            tasks: [
              "Explore directions",
              "Write the story",
              "Collect references",
            ],
          },
          {
            name: "In progress",
            tasks: ["Design the homepage", "Build the components"],
          },
          { name: "Done", tasks: ["Project kickoff", "Agree on the brief"] },
        ].map((e, s) =>
          (0, t.jsxs)(
            "g",
            {
              transform: `translate(${198 + 198 * s} 166)`,
              children: [
                (0, t.jsx)("circle", {
                  cx: "4",
                  cy: "1",
                  r: "3",
                  className: "fill-muted-foreground",
                }),
                (0, t.jsx)("text", {
                  x: "16",
                  y: "5",
                  className: "fill-muted-foreground text-xs",
                  children: e.name,
                }),
                e.tasks.map((e, r) =>
                  (0, t.jsxs)(
                    "g",
                    {
                      transform: `translate(0 ${24 + 90 * r})`,
                      children: [
                        (0, t.jsx)("rect", {
                          width: "178",
                          height: "76",
                          rx: "10",
                          className: "fill-background stroke-border",
                        }),
                        (0, t.jsx)("text", {
                          x: "12",
                          y: "24",
                          className: "fill-foreground text-xs",
                          children: e,
                        }),
                        (0, t.jsx)("rect", {
                          x: "12",
                          y: "39",
                          width: "44",
                          height: "16",
                          rx: "8",
                          className: "fill-muted",
                        }),
                        (0, t.jsx)("text", {
                          x: "19",
                          y: "50",
                          className: "fill-muted-foreground text-xs",
                          children: 2 === s ? "Ready" : "Design",
                        }),
                        (0, t.jsx)("circle", {
                          cx: "155",
                          cy: "49",
                          r: "9",
                          className: "fill-muted",
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              ],
            },
            e.name,
          ),
        ),
      ],
    });
  }
  e.s([
    "FeaturesProductHotspots",
    0,
    function ({
      title: e = "Get to know your next workspace.",
      description:
        m = "A place for the plan, the people, and the little details. Pick a marker to take a closer look.",
      imageSrc: h,
      imageAlt:
        f = "Product workspace with project navigation and a task board",
      visual: p,
      hotspots: g = x,
      defaultActiveId: b,
      className: j,
    }) {
      let [y, N] = (0, l.useState)(b ?? g[0]?.id),
        v = g.find((e) => e.id === y) ?? g[0],
        k = (0, n.useReducedMotion)(),
        w = (0, l.useId)(),
        S = (0, l.useId)();
      return v
        ? (0, t.jsx)("section", {
            className: (0, c.cn)(
              "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
              j,
            ),
            children: (0, t.jsxs)("div", {
              className: "mx-auto max-w-6xl",
              children: [
                (0, t.jsxs)("div", {
                  className: "mb-9 max-w-2xl",
                  children: [
                    (0, t.jsx)("p", {
                      className:
                        "mb-3 text-xs font-medium text-muted-foreground",
                      children: "A closer look",
                    }),
                    (0, t.jsx)("h2", {
                      className:
                        "text-balance text-4xl font-medium tracking-tight",
                      children: e,
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base",
                      children: m,
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "grid items-start gap-7 lg:grid-cols-[2fr_1fr] lg:gap-10",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "relative rounded-3xl p-3 sm:p-5",
                          style: {
                            background:
                              "linear-gradient(130deg, rgba(159,211,208,.12), transparent 50%, rgba(233,198,153,.15))",
                          },
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "mb-3 flex items-center justify-between px-1 text-xs text-muted-foreground",
                              children: [
                                (0, t.jsxs)("span", {
                                  className: "flex items-center gap-1.5",
                                  "aria-hidden": "true",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className:
                                        "size-1.5 rounded-full bg-foreground/20",
                                    }),
                                    (0, t.jsx)("span", {
                                      className:
                                        "size-1.5 rounded-full bg-foreground/20",
                                    }),
                                    (0, t.jsx)("span", {
                                      className:
                                        "size-1.5 rounded-full bg-foreground/20",
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  children: "Workspace tour",
                                }),
                                (0, t.jsxs)("span", {
                                  className: "font-mono tabular-nums",
                                  children: [
                                    String(g.indexOf(v) + 1).padStart(2, "0"),
                                    " /",
                                    " ",
                                    String(g.length).padStart(2, "0"),
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className:
                                "relative aspect-[16/10] rounded-2xl border border-border bg-background",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "absolute inset-0 overflow-hidden rounded-2xl",
                                  children: h
                                    ? (0, t.jsx)("img", {
                                        src: h,
                                        alt: f,
                                        className: "size-full object-contain",
                                      })
                                    : (p ?? (0, t.jsx)(u, {})),
                                }),
                                g.map((e, s) =>
                                  (0, t.jsxs)(
                                    o.Button,
                                    {
                                      variant: "plain",
                                      type: "button",
                                      "aria-label": `Explore ${e.title}`,
                                      "aria-pressed": v.id === e.id,
                                      "aria-controls": w,
                                      onClick: () => N(e.id),
                                      className: (0, c.cn)(
                                        "absolute z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-medium transition-colors before:absolute before:-inset-1 before:rounded-full before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:flex",
                                        v.id === e.id
                                          ? "border-transparent text-primary-foreground"
                                          : "border-border bg-background text-foreground hover:border-foreground/40",
                                      ),
                                      style: {
                                        left: `${Math.max(5, Math.min(95, e.x))}%`,
                                        top: `${Math.max(7, Math.min(93, e.y))}%`,
                                      },
                                      children: [
                                        v.id === e.id &&
                                          (0, t.jsxs)("span", {
                                            "aria-hidden": "true",
                                            className:
                                              "pointer-events-none absolute inset-0",
                                            children: [
                                              !k &&
                                                [0, 1].map((e) =>
                                                  (0, t.jsx)(
                                                    a.motion.span,
                                                    {
                                                      layoutId: `${S}-trail-${e}`,
                                                      className:
                                                        "absolute -inset-1 rounded-full bg-primary/10",
                                                      transition: {
                                                        ...d.SPRING_BOUNCE,
                                                        delay: (e + 1) * 0.045,
                                                      },
                                                    },
                                                    e,
                                                  ),
                                                ),
                                              (0, t.jsx)(a.motion.span, {
                                                layoutId: k
                                                  ? void 0
                                                  : `${S}-active`,
                                                className:
                                                  "absolute -inset-px rounded-full bg-primary ring-4 ring-primary/15",
                                                transition: k
                                                  ? { duration: 0 }
                                                  : d.SPRING_BOUNCE,
                                              }),
                                              !k &&
                                                (0, t.jsx)(
                                                  a.motion.span,
                                                  {
                                                    className:
                                                      "absolute -inset-1 rounded-full border border-primary/50",
                                                    initial: {
                                                      scale: 0.8,
                                                      opacity: 0,
                                                    },
                                                    animate: {
                                                      scale: [0.8, 1, 2.2],
                                                      opacity: [0, 0.65, 0],
                                                    },
                                                    transition: {
                                                      duration: 0.7,
                                                      delay: 0.25,
                                                      ease: d.EASE_OUT,
                                                    },
                                                  },
                                                  v.id,
                                                ),
                                            ],
                                          }),
                                        (0, t.jsx)(
                                          a.motion.span,
                                          {
                                            "aria-hidden": "true",
                                            className:
                                              "relative z-10 inline-block",
                                            initial: !k &&
                                              v.id === e.id && {
                                                y: 9,
                                                scale: 0.5,
                                                rotate: -35,
                                                opacity: 0,
                                              },
                                            animate: {
                                              y: 0,
                                              scale: 1,
                                              rotate: 0,
                                              opacity: 1,
                                            },
                                            transition: k
                                              ? { duration: 0 }
                                              : {
                                                  ...d.SPRING_BOUNCE,
                                                  delay: 0.12,
                                                },
                                            children: s + 1,
                                          },
                                          `${e.id}-${v.id === e.id}`,
                                        ),
                                      ],
                                    },
                                    e.id,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("p", {
                          className: "mt-3 text-xs text-muted-foreground",
                          children: [
                            (0, t.jsx)("span", {
                              className: "hidden sm:inline",
                              children: "Click a marker or ",
                            }),
                            (0, t.jsx)("span", {
                              className: "sm:lowercase",
                              children: "Choose a feature",
                            }),
                            " to explore the workspace.",
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("nav", {
                          "aria-label": "Product features",
                          className: "space-y-2",
                          children: g.map((e, s) =>
                            (0, t.jsxs)(
                              "div",
                              {
                                className: (0, c.cn)(
                                  "relative flex min-h-12 w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
                                  v.id === e.id
                                    ? "border-border text-foreground"
                                    : "border-transparent text-muted-foreground hover:text-foreground",
                                ),
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "grid size-7 shrink-0 place-items-center rounded-full bg-muted font-mono text-xs tabular-nums",
                                    children: String(s + 1).padStart(2, "0"),
                                  }),
                                  (0, t.jsx)("span", {
                                    className: "flex-1",
                                    children: e.title,
                                  }),
                                  v.id === e.id &&
                                    (0, t.jsx)(r.Check, {
                                      "aria-hidden": !0,
                                      className: "size-4",
                                    }),
                                  (0, t.jsx)(o.Button, {
                                    variant: "plain",
                                    type: "button",
                                    "aria-label": e.title,
                                    "aria-pressed": v.id === e.id,
                                    "aria-controls": w,
                                    onClick: () => N(e.id),
                                    whileHover: void 0,
                                    whileTap: void 0,
                                    className:
                                      "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        }),
                        (0, t.jsx)("div", {
                          id: w,
                          "aria-live": "polite",
                          "aria-atomic": "true",
                          className: "mt-7 min-h-56 px-1",
                          children: (0, t.jsx)(i.AnimatePresence, {
                            mode: "wait",
                            initial: !1,
                            children: (0, t.jsxs)(
                              a.motion.div,
                              {
                                initial: !k && { opacity: 0, y: 6 },
                                animate: { opacity: 1, y: 0 },
                                exit: k
                                  ? { opacity: 0 }
                                  : { opacity: 0, y: -4 },
                                transition: {
                                  duration: 0.18 * !k,
                                  ease: d.EASE_OUT,
                                },
                                children: [
                                  (0, t.jsx)("h3", {
                                    className:
                                      "text-xl font-medium tracking-tight",
                                    children: v.title,
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-3 text-sm leading-6 text-muted-foreground",
                                    children: v.description,
                                  }),
                                  v.bullets &&
                                    (0, t.jsx)("ul", {
                                      className: "mt-5 space-y-3",
                                      children: v.bullets.map((e) =>
                                        (0, t.jsxs)(
                                          "li",
                                          {
                                            className:
                                              "flex gap-2 text-xs leading-5 text-muted-foreground",
                                            children: [
                                              (0, t.jsx)(r.Check, {
                                                "aria-hidden": !0,
                                                className:
                                                  "mt-0.5 size-3.5 shrink-0",
                                              }),
                                              e,
                                            ],
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                  v.link &&
                                    (0, t.jsxs)(o.ButtonLink, {
                                      href: v.link.href,
                                      ...(v.link.external
                                        ? {
                                            target: "_blank",
                                            rel: "noreferrer noopener",
                                          }
                                        : {}),
                                      variant: "outline",
                                      className:
                                        "mt-5 h-9 text-xs hover:bg-muted",
                                      children: [
                                        v.link.label,
                                        (0, t.jsx)(s.ArrowUpRight, {
                                          "aria-hidden": !0,
                                          className: "size-3.5",
                                        }),
                                      ],
                                    }),
                                ],
                              },
                              v.id,
                            ),
                          }),
                        }),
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
