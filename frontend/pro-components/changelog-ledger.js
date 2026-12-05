// Module 195839
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(768877),
    s = e.i(689664),
    i = e.i(88653),
    n = e.i(532181),
    r = e.i(772328),
    l = e.i(271645),
    d = e.i(824524),
    o = e.i(872289),
    c = e.i(237581),
    m = e.i(647163);
  let u = [
      {
        version: "4.8.0",
        date: "June 24, 2026",
        title: "A canvas that keeps up with the room",
        summary:
          "Working together on the same canvas now feels calmer. You can see where people are focused, follow a teammate, and keep every edit in step.",
        category: "Product",
        highlights: [
          "See where teammates are working",
          "Keep every edit in step",
          "Follow someone during a review",
        ],
      },
      {
        version: "4.7.2",
        date: "June 10, 2026",
        title: "Repeat exports take one click",
        summary:
          "Save the choices you use often and Northstar will remember the size, format, naming, and quality the next time around.",
        category: "Workflow",
        highlights: [
          "Save your usual export settings",
          "Prepare several files together",
          "Get smaller files with the same quality",
        ],
      },
      {
        version: "4.7.0",
        date: "May 28, 2026",
        title: "Bring your work together",
        summary:
          "Connect Northstar with the tools your team already uses, keep project details in sync, and choose exactly what each connection can see.",
        category: "Connections",
        highlights: [
          "Share new work automatically",
          "Keep project details in sync",
          "Choose what each connection can access",
        ],
      },
      {
        version: "4.6.4",
        date: "May 14, 2026",
        title: "A calmer way to review work",
        summary:
          "Review links now open in a focused presentation surface with pinned comments, resolved threads, and per-frame approvals.",
        category: "Product",
        highlights: [
          "Approve individual moments",
          "Invite guests without extra setup",
          "Keep resolved feedback out of the way",
        ],
      },
    ],
    x = ["All", "Product", "Workflow", "Connections"];
  e.s(
    [
      "ChangelogLedger",
      0,
      function ({ className: e }) {
        let p = (0, r.useReducedMotion)(),
          [h, g] = (0, l.useState)("All"),
          [f, y] = (0, l.useState)(0),
          j = (0, l.useMemo)(
            () => ("All" === h ? u : u.filter((e) => e.category === h)),
            [h],
          );
        return (
          (0, l.useEffect)(() => {
            if (p) return void y(6);
            let e = [
              setTimeout(() => y(1), 80),
              setTimeout(() => y(2), 160),
              setTimeout(() => y(3), 270),
              setTimeout(() => y(4), 390),
              setTimeout(() => y(5), 500),
              setTimeout(() => y(6), 820),
            ];
            return () => e.forEach(clearTimeout);
          }, [p]),
          (0, t.jsx)("div", {
            className: (0, m.cn)(
              "min-h-screen w-full bg-background font-sans text-foreground",
              e,
            ),
            children: (0, t.jsxs)("main", {
              id: "updates-top",
              children: [
                (0, t.jsxs)("section", {
                  className:
                    "mx-auto w-full max-w-5xl px-4 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16",
                  children: [
                    (0, t.jsx)(n.motion.p, {
                      initial: !p && { opacity: 0, y: 10 },
                      animate: {
                        opacity: p || f >= 1 ? 1 : 0,
                        y: p || f >= 1 ? 0 : 10,
                      },
                      transition: p ? { duration: 0 } : c.SPRING_PANEL,
                      className: "font-medium text-muted-foreground text-sm",
                      children: "Product updates",
                    }),
                    (0, t.jsx)(n.motion.h1, {
                      initial: !p && { opacity: 0, y: 14, filter: "blur(4px)" },
                      animate: {
                        opacity: p || f >= 2 ? 1 : 0,
                        y: p || f >= 2 ? 0 : 14,
                        filter: p || f >= 2 ? "blur(0px)" : "blur(4px)",
                      },
                      transition: p ? { duration: 0 } : c.SPRING_PANEL,
                      className:
                        "mt-4 max-w-3xl text-balance leading-[1.04] tracking-[-0.05em] text-3xl md:text-4xl font-medium",
                      children: "What’s new, and why you’ll notice.",
                    }),
                    (0, t.jsxs)(n.motion.div, {
                      initial: !p && { opacity: 0, y: 12 },
                      animate: {
                        opacity: p || f >= 3 ? 1 : 0,
                        y: p || f >= 3 ? 0 : 12,
                      },
                      transition: p ? { duration: 0 } : c.SPRING_PANEL,
                      children: [
                        (0, t.jsx)("p", {
                          className:
                            "mt-5 max-w-2xl text-pretty text-muted-foreground leading-7",
                          children:
                            "A clear look at the improvements making Northstar easier, calmer, and more useful for everyday work.",
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground text-sm",
                          children: [
                            (0, t.jsx)("span", { children: "Updated June 24" }),
                            (0, t.jsx)("span", {
                              className:
                                "size-1 rounded-full bg-muted-foreground/40",
                            }),
                            (0, t.jsx)("span", {
                              children: "New notes every few weeks",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("section", {
                  className:
                    "mx-auto w-full max-w-5xl px-4 pb-16 sm:px-8 sm:pb-24",
                  children: [
                    (0, t.jsx)(n.motion.div, {
                      initial: !p && { opacity: 0, y: 10 },
                      animate: {
                        opacity: p || f >= 4 ? 1 : 0,
                        y: p || f >= 4 ? 0 : 10,
                      },
                      transition: p ? { duration: 0 } : c.SPRING_PANEL,
                      children: (0, t.jsx)(o.Tabs, {
                        value: h,
                        onValueChange: (e) => g(e),
                        variant: "pill",
                        className: "overflow-x-auto",
                        children: (0, t.jsx)(o.TabsList, {
                          className: "min-w-max",
                          "aria-label": "Filter product updates",
                          children: x.map((e) =>
                            (0, t.jsx)(
                              o.TabsTrigger,
                              { value: e, className: "min-h-8", children: e },
                              e,
                            ),
                          ),
                        }),
                      }),
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-7 space-y-4",
                      children: (0, t.jsx)(i.AnimatePresence, {
                        mode: "popLayout",
                        initial: !1,
                        children: j.map((e, a) =>
                          (0, t.jsxs)(
                            n.motion.article,
                            {
                              layout: !0,
                              id: `release-${e.version}`,
                              initial: !p && { opacity: 0, y: 16 },
                              animate: {
                                opacity: p || f >= 5 ? 1 : 0,
                                y: p || f >= 5 ? 0 : 16,
                              },
                              exit: p ? void 0 : { opacity: 0, y: -8 },
                              transition: p
                                ? { duration: 0 }
                                : {
                                    ...c.SPRING_LAYOUT,
                                    delay: f < 6 ? 0.06 * a : 0,
                                  },
                              className: "rounded-2xl bg-background p-2",
                              children: [
                                (0, t.jsxs)("div", {
                                  className: "pt-1 px-1 flex flex-wrap",
                                  children: [
                                    (0, t.jsx)("h2", {
                                      className:
                                        "max-w-2xl text-balance leading-tight tracking-[-0.035em] text-xl font-medium",
                                      children: e.title,
                                    }),
                                    0 === a && "All" === h
                                      ? (0, t.jsx)("span", {
                                          className:
                                            "ml-auto inline-flex rounded-full bg-[linear-gradient(110deg,#ff6b6b,#ffd166,#67c587,#5ca8ff,#ff6b9d)] p-[1.5px]",
                                          children: (0, t.jsx)("span", {
                                            className:
                                              "rounded-full bg-background px-3 py-1 font-medium text-foreground text-xs",
                                            children: "Latest",
                                          }),
                                        })
                                      : null,
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  className:
                                    "bg-background mt-2 rounded-2xl p-3",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className:
                                        "flex flex-wrap items-center gap-2 text-muted-foreground text-sm",
                                      children: [
                                        (0, t.jsx)("span", {
                                          children: e.date,
                                        }),
                                        (0, t.jsx)("span", {
                                          "aria-hidden": "true",
                                          children: "·",
                                        }),
                                        (0, t.jsx)("span", {
                                          children: e.category,
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-4 max-w-3xl text-pretty text-muted-foreground leading-7",
                                      children: e.summary,
                                    }),
                                    (0, t.jsx)("ul", {
                                      className:
                                        "mt-7 grid gap-3 sm:grid-cols-3",
                                      children: e.highlights.map((e) =>
                                        (0, t.jsxs)(
                                          "li",
                                          {
                                            className:
                                              "flex items-start gap-2.5 text-sm leading-6",
                                            children: [
                                              (0, t.jsx)("span", {
                                                className:
                                                  "mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-muted text-foreground",
                                                children: (0, t.jsx)(s.Check, {
                                                  className: "size-3",
                                                  "aria-hidden": "true",
                                                }),
                                              }),
                                              e,
                                            ],
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.version,
                          ),
                        ),
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)("section", {
                  id: "updates-subscribe",
                  className: "px-4 pb-16 sm:px-8 sm:pb-24",
                  children: (0, t.jsxs)("div", {
                    className:
                      "mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-7 rounded-2xl border border-border/60 bg-background p-6 sm:p-9 md:flex-row md:items-center",
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", {
                            className: "text-muted-foreground text-sm",
                            children: "A short monthly note",
                          }),
                          (0, t.jsx)("h2", {
                            className:
                              "mt-2 max-w-xl text-balance tracking-[-0.035em] text-4xl font-medium",
                            children:
                              "Keep up with the changes worth knowing about.",
                          }),
                        ],
                      }),
                      (0, t.jsxs)(d.ButtonLink, {
                        href: "#updates-top",
                        size: "lg",
                        children: [
                          "Subscribe",
                          (0, t.jsx)(a.ArrowRight, {
                            className: "size-4",
                            "aria-hidden": "true",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          })
        );
      },
    ],
    816560,
  );
  let p = ["All", "Product", "Workflow", "Connections"];
  e.s(
    [
      "ChangelogSidebar",
      0,
      function ({ className: e }) {
        let x = (0, r.useReducedMotion)(),
          [h, g] = (0, l.useState)("All"),
          [f, y] = (0, l.useState)(0),
          j = (0, l.useMemo)(
            () => ("All" === h ? u : u.filter((e) => e.category === h)),
            [h],
          );
        return (
          (0, l.useEffect)(() => {
            if (x) return void y(5);
            let e = [
              setTimeout(() => y(1), 80),
              setTimeout(() => y(2), 170),
              setTimeout(() => y(3), 290),
              setTimeout(() => y(4), 430),
              setTimeout(() => y(5), 780),
            ];
            return () => e.forEach(clearTimeout);
          }, [x]),
          (0, t.jsx)("main", {
            className: (0, m.cn)(
              "min-h-screen w-full bg-background px-4 py-12 font-sans text-foreground sm:px-8 sm:py-20",
              e,
            ),
            children: (0, t.jsxs)("div", {
              className: "mx-auto w-full max-w-6xl",
              children: [
                (0, t.jsxs)("section", {
                  className:
                    "relative overflow-hidden rounded-3xl px-6 py-14 sm:px-10 sm:py-18 lg:px-12 lg:py-20",
                  children: [
                    (0, t.jsx)("div", {
                      "aria-hidden": "true",
                      className:
                        "pointer-events-none absolute -top-24 right-[-8%] h-72 w-4/5 rotate-[-7deg] bg-[linear-gradient(105deg,#f27777,#efc65b,#62c899,#58a9df,#f27777)] opacity-40 blur-3xl",
                    }),
                    (0, t.jsxs)("div", {
                      className: "relative",
                      children: [
                        (0, t.jsx)(n.motion.p, {
                          initial: !x && { opacity: 0, y: 8 },
                          animate: {
                            opacity: x || f >= 1 ? 1 : 0,
                            y: x || f >= 1 ? 0 : 8,
                          },
                          transition: x ? { duration: 0 } : c.SPRING_PANEL,
                          className:
                            "font-medium text-muted-foreground text-sm",
                          children: "Notes from the team",
                        }),
                        (0, t.jsx)(n.motion.h1, {
                          initial: !x && {
                            opacity: 0,
                            y: 14,
                            filter: "blur(4px)",
                          },
                          animate: {
                            opacity: x || f >= 2 ? 1 : 0,
                            y: x || f >= 2 ? 0 : 14,
                            filter: x || f >= 2 ? "blur(0px)" : "blur(4px)",
                          },
                          transition: x ? { duration: 0 } : c.SPRING_PANEL,
                          className:
                            "mt-4 max-w-2xl text-balance leading-[1.04] tracking-[-0.05em] text-3xl md:text-4xl font-medium",
                          children: "Better work, explained simply.",
                        }),
                        (0, t.jsxs)(n.motion.div, {
                          initial: !x && { opacity: 0, y: 12 },
                          animate: {
                            opacity: x || f >= 3 ? 1 : 0,
                            y: x || f >= 3 ? 0 : 12,
                          },
                          transition: x ? { duration: 0 } : c.SPRING_PANEL,
                          children: [
                            (0, t.jsx)("p", {
                              className:
                                "mt-5 max-w-xl text-pretty text-muted-foreground leading-7",
                              children:
                                "The thoughtful changes making everyday projects feel clearer, quicker, and easier to share.",
                            }),
                            (0, t.jsx)("p", {
                              className: "mt-7 text-muted-foreground text-sm",
                              children:
                                "Updated June 24 · New notes every few weeks",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12",
                  children: [
                    (0, t.jsxs)("aside", {
                      className: "min-w-0 lg:sticky lg:top-8 lg:self-start",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "mb-5 hidden lg:block",
                          children: [
                            (0, t.jsx)("p", {
                              className: "font-semibold tracking-[-0.025em]",
                              children: "Release notes",
                            }),
                            (0, t.jsx)("p", {
                              className: "mt-1 text-muted-foreground text-sm",
                              children: "Browse by area",
                            }),
                          ],
                        }),
                        (0, t.jsx)(o.Tabs, {
                          value: h,
                          onValueChange: (e) => g(e),
                          variant: "pill",
                          className: "min-w-0",
                          children: (0, t.jsx)(o.TabsList, {
                            className:
                              "min-w-max lg:w-full lg:min-w-0 lg:flex-col lg:items-stretch lg:rounded-none lg:bg-transparent lg:p-0",
                            "aria-label": "Filter release notes",
                            children: p.map((e) => {
                              let a =
                                "All" === e
                                  ? u.length
                                  : u.filter((t) => t.category === e).length;
                              return (0, t.jsxs)(
                                o.TabsTrigger,
                                {
                                  value: e,
                                  className:
                                    "min-h-10 gap-6 lg:w-full lg:justify-between lg:px-4",
                                  indicatorClassName: "lg:bg-muted",
                                  labelClassName: "lg:justify-between",
                                  children: [
                                    (0, t.jsx)("span", { children: e }),
                                    (0, t.jsx)("span", {
                                      className:
                                        "text-xs tabular-nums opacity-65",
                                      children: a.toString().padStart(2, "0"),
                                    }),
                                  ],
                                },
                                e,
                              );
                            }),
                          }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)(i.AnimatePresence, {
                          mode: "wait",
                          initial: !1,
                          children: (0, t.jsx)(
                            n.motion.section,
                            {
                              initial: !x && { opacity: 0, y: 8 },
                              animate: {
                                opacity: x || f >= 4 ? 1 : 0,
                                y: x || f >= 4 ? 0 : 8,
                              },
                              exit: x ? void 0 : { opacity: 0, y: -6 },
                              transition: x
                                ? { duration: 0 }
                                : f < 5
                                  ? c.SPRING_LAYOUT
                                  : { duration: 0.16, ease: c.EASE_IN },
                              className: "space-y-3",
                              "aria-live": "polite",
                              children: j.map((e, a) =>
                                (0, t.jsxs)(
                                  n.motion.article,
                                  {
                                    initial: !x && { opacity: 0, y: 14 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: x
                                      ? { duration: 0 }
                                      : {
                                          ...c.SPRING_LAYOUT,
                                          delay: f < 5 ? 0.06 * a : 0,
                                        },
                                    className:
                                      "rounded-2xl border border-border/60 bg-background p-5 sm:p-7",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        className:
                                          "flex flex-wrap items-center gap-2 text-muted-foreground text-sm",
                                        children: [
                                          (0, t.jsx)("span", {
                                            children: e.date,
                                          }),
                                          (0, t.jsx)("span", {
                                            "aria-hidden": "true",
                                            children: "·",
                                          }),
                                          (0, t.jsx)("span", {
                                            children: e.category,
                                          }),
                                          0 === a && "All" === h
                                            ? (0, t.jsx)("span", {
                                                className:
                                                  "ml-auto inline-flex rounded-full bg-[linear-gradient(105deg,#f27777,#efc65b,#62c899,#58a9df,#f27777)] p-px",
                                                children: (0, t.jsx)("span", {
                                                  className:
                                                    "rounded-full bg-background px-2.5 py-1 font-medium text-foreground text-xs",
                                                  children: "Latest",
                                                }),
                                              })
                                            : null,
                                        ],
                                      }),
                                      (0, t.jsx)("h2", {
                                        className:
                                          "mt-4 max-w-2xl text-balance tracking-[-0.035em] text-xl font-medium",
                                        children: e.title,
                                      }),
                                      (0, t.jsx)("p", {
                                        className:
                                          "mt-3 max-w-2xl text-pretty text-muted-foreground leading-7",
                                        children: e.summary,
                                      }),
                                      (0, t.jsx)("ul", {
                                        className:
                                          "mt-6 grid gap-2 sm:grid-cols-3",
                                        children: e.highlights.map((e) =>
                                          (0, t.jsxs)(
                                            "li",
                                            {
                                              className:
                                                "flex items-start gap-2.5 text-sm leading-6",
                                              children: [
                                                (0, t.jsx)("span", {
                                                  className:
                                                    "mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-muted",
                                                  children: (0, t.jsx)(
                                                    s.Check,
                                                    {
                                                      className: "size-3",
                                                      "aria-hidden": "true",
                                                    },
                                                  ),
                                                }),
                                                e,
                                              ],
                                            },
                                            e,
                                          ),
                                        ),
                                      }),
                                    ],
                                  },
                                  e.version,
                                ),
                              ),
                            },
                            h,
                          ),
                        }),
                        (0, t.jsxs)("section", {
                          className:
                            "mt-5 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border/60 bg-background p-6 sm:flex-row sm:items-center sm:p-8",
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("p", {
                                  className: "text-muted-foreground text-sm",
                                  children: "A calm monthly recap",
                                }),
                                (0, t.jsx)("h2", {
                                  className:
                                    "mt-2 max-w-lg text-balance tracking-[-0.035em] text-4xl font-medium",
                                  children:
                                    "Get the changes worth knowing about.",
                                }),
                              ],
                            }),
                            (0, t.jsxs)(d.ButtonLink, {
                              href: "#",
                              size: "lg",
                              children: [
                                "Subscribe",
                                (0, t.jsx)(a.ArrowRight, {
                                  className: "size-4",
                                  "aria-hidden": "true",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          })
        );
      },
    ],
    76412,
  );
  var h = e.i(129768),
    g = e.i(668109),
    f = e.i(456420);
  let y = {
    name: "images",
    size: 24,
    node: [
      [
        "path",
        { d: "m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16", key: "9kzy35" },
      ],
      [
        "path",
        {
          d: "M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2",
          key: "1t0f0t",
        },
      ],
      [
        "circle",
        { cx: "13", cy: "7", r: "1", fill: "currentColor", key: "1obus6" },
      ],
      [
        "rect",
        { x: "8", y: "2", width: "14", height: "14", rx: "2", key: "1gvhby" },
      ],
    ],
  };
  y.node;
  let j = (0, f.default)(y);
  var N = e.i(420865),
    b = e.i(882303);
  let w = [
    {
      date: "June 26, 2026",
      title: "Plans are easier to move",
      description:
        "Change the time or place once and everyone sees the latest details. No need to send another message to the group.",
      Icon: h.CalendarDays,
    },
    {
      date: "June 12, 2026",
      title: "Shared lists feel more personal",
      description:
        "Add a quick reaction to any item and see who added each note. Small details now stay with the list instead of getting lost in chat.",
      Icon: b.Users,
    },
    {
      date: "May 29, 2026",
      title: "Your recent photos, in one place",
      description:
        "Photos from shared plans are now collected automatically, so everyone can revisit and add to the same set afterward.",
      Icon: j,
    },
  ];
  function v() {
    return (0, t.jsxs)("div", {
      className: "w-full max-w-sm",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between",
          children: [
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("p", {
                  className: "font-medium",
                  children: "June, together",
                }),
                (0, t.jsx)("p", {
                  className: "mt-1 text-muted-foreground text-sm",
                  children: "A month worth keeping",
                }),
              ],
            }),
            (0, t.jsx)(g.Heart, {
              className: "size-5 text-muted-foreground",
              "aria-hidden": "true",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-5 grid grid-cols-2 gap-3",
          children: [
            (0, t.jsx)("span", {
              className:
                "grid aspect-[4/3] place-items-center rounded-2xl bg-muted text-muted-foreground",
              children: (0, t.jsx)("span", {
                className:
                  "grid size-10 place-items-center rounded-full bg-background",
                children: (0, t.jsx)(N.MapPin, {
                  className: "size-5",
                  "aria-hidden": "true",
                }),
              }),
            }),
            (0, t.jsx)("span", {
              className:
                "grid aspect-[4/3] place-items-center rounded-2xl bg-muted text-muted-foreground",
              children: (0, t.jsx)("span", {
                className:
                  "grid size-10 place-items-center rounded-full bg-background",
                children: (0, t.jsx)(b.Users, {
                  className: "size-5",
                  "aria-hidden": "true",
                }),
              }),
            }),
            (0, t.jsx)("span", {
              className:
                "col-span-2 grid aspect-[2/0.72] place-items-center rounded-2xl bg-muted text-muted-foreground",
              children: (0, t.jsx)("span", {
                className:
                  "grid size-10 place-items-center rounded-full bg-background",
                children: (0, t.jsx)(j, {
                  className: "size-5",
                  "aria-hidden": "true",
                }),
              }),
            }),
          ],
        }),
      ],
    });
  }
  (e.s(
    [
      "ChangelogSimple",
      0,
      function ({ className: e }) {
        let i = (0, r.useReducedMotion)(),
          [o, u] = (0, l.useState)(0);
        return (
          (0, l.useEffect)(() => {
            if (i) return void u(7);
            let e = [
              setTimeout(() => u(1), 80),
              setTimeout(() => u(2), 170),
              setTimeout(() => u(3), 280),
              setTimeout(() => u(4), 420),
              setTimeout(() => u(5), 620),
              setTimeout(() => u(6), 730),
              setTimeout(() => u(7), 1050),
            ];
            return () => e.forEach(clearTimeout);
          }, [i]),
          (0, t.jsx)("div", {
            className: (0, m.cn)(
              "min-h-screen w-full bg-background font-sans text-foreground",
              e,
            ),
            children: (0, t.jsxs)("main", {
              id: "simple-updates-top",
              children: [
                (0, t.jsxs)("section", {
                  className:
                    "mx-auto w-full max-w-5xl px-4 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16",
                  children: [
                    (0, t.jsx)(n.motion.p, {
                      initial: !i && { opacity: 0, y: 10 },
                      animate: {
                        opacity: i || o >= 1 ? 1 : 0,
                        y: i || o >= 1 ? 0 : 10,
                      },
                      transition: i ? { duration: 0 } : c.SPRING_PANEL,
                      className: "font-medium text-muted-foreground text-sm",
                      children: "What’s new",
                    }),
                    (0, t.jsx)(n.motion.h1, {
                      initial: !i && { opacity: 0, y: 14, filter: "blur(4px)" },
                      animate: {
                        opacity: i || o >= 2 ? 1 : 0,
                        y: i || o >= 2 ? 0 : 14,
                        filter: i || o >= 2 ? "blur(0px)" : "blur(4px)",
                      },
                      transition: i ? { duration: 0 } : c.SPRING_PANEL,
                      className:
                        "mt-4 max-w-3xl text-balance leading-[1.05] tracking-[-0.05em] text-3xl md:text-4xl font-medium",
                      children: "Small changes that make planning feel easier.",
                    }),
                    (0, t.jsx)(n.motion.p, {
                      initial: !i && { opacity: 0, y: 12 },
                      animate: {
                        opacity: i || o >= 3 ? 1 : 0,
                        y: i || o >= 3 ? 0 : 12,
                      },
                      transition: i ? { duration: 0 } : c.SPRING_PANEL,
                      className:
                        "mt-5 max-w-2xl text-pretty text-muted-foreground leading-7",
                      children:
                        "New ways to plan together, keep the details close, and look back on the moments you shared.",
                    }),
                  ],
                }),
                (0, t.jsx)("section", {
                  className:
                    "mx-auto w-full max-w-5xl px-4 pb-14 sm:px-8 sm:pb-20",
                  children: (0, t.jsxs)(n.motion.article, {
                    initial: !i && { opacity: 0, y: 20 },
                    animate: {
                      opacity: i || o >= 4 ? 1 : 0,
                      y: i || o >= 4 ? 0 : 20,
                    },
                    transition: i ? { duration: 0 } : c.SPRING_LAYOUT,
                    className:
                      "grid gap-2 rounded-3xl bg-background p-2 md:grid-cols-[1.05fr_0.95fr]",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "rounded-3xl bg-background p-5 sm:p-8 lg:p-9",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-3",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "rounded-full bg-muted px-3 py-1 font-medium text-xs",
                                children: "Latest update",
                              }),
                              (0, t.jsx)("p", {
                                className: "text-muted-foreground text-sm",
                                children: "July 8, 2026",
                              }),
                            ],
                          }),
                          (0, t.jsx)("h2", {
                            className:
                              "mt-4 max-w-xl text-balance leading-tight tracking-[-0.04em] text-4xl font-medium",
                            children: "Monthly memories are ready when you are",
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-5 max-w-xl text-pretty text-muted-foreground leading-7",
                            children:
                              "Morrow now gathers the photos and notes from your shared plans at the end of each month. Keep them private, make a few edits, or share the collection with everyone who was there.",
                          }),
                          (0, t.jsx)("ul", {
                            className: "mt-7 space-y-3 text-sm",
                            children: [
                              "Created from the plans you shared",
                              "Private until you decide otherwise",
                              "Easy to revisit and add to later",
                            ].map((e) =>
                              (0, t.jsxs)(
                                "li",
                                {
                                  className: "flex items-center gap-3",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className:
                                        "grid size-5 shrink-0 place-items-center rounded-full bg-muted",
                                      children: (0, t.jsx)(s.Check, {
                                        className: "size-3",
                                        "aria-hidden": "true",
                                      }),
                                    }),
                                    e,
                                  ],
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "grid min-h-80 place-items-center rounded-3xl bg-background p-5 sm:p-8",
                        children: (0, t.jsx)(v, {}),
                      }),
                    ],
                  }),
                }),
                (0, t.jsxs)("section", {
                  className:
                    "mx-auto w-full max-w-5xl px-4 pb-16 sm:px-8 sm:pb-24",
                  children: [
                    (0, t.jsx)(n.motion.div, {
                      initial: !i && { opacity: 0, y: 12 },
                      animate: {
                        opacity: i || o >= 5 ? 1 : 0,
                        y: i || o >= 5 ? 0 : 12,
                      },
                      transition: i ? { duration: 0 } : c.SPRING_PANEL,
                      className: "flex items-end justify-between gap-6 pb-5",
                      children: (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", {
                            className: "text-muted-foreground text-sm",
                            children: "Previously",
                          }),
                          (0, t.jsx)("h2", {
                            className:
                              "mt-1 tracking-[-0.03em] text-xl font-medium",
                            children: "More useful changes",
                          }),
                        ],
                      }),
                    }),
                    (0, t.jsx)("div", {
                      className: "space-y-2 rounded-3xl bg-background p-2",
                      children: w.map((e, a) =>
                        (0, t.jsxs)(
                          n.motion.article,
                          {
                            initial: !i && { opacity: 0, y: 14 },
                            animate: {
                              opacity: i || o >= 6 ? 1 : 0,
                              y: i || o >= 6 ? 0 : 14,
                            },
                            transition: i
                              ? { duration: 0 }
                              : { ...c.SPRING_LAYOUT, delay: 0.07 * a },
                            className:
                              "grid gap-5 rounded-3xl bg-background p-5 sm:grid-cols-[auto_8rem_1fr] sm:items-start sm:p-6",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "grid size-10 place-items-center rounded-full bg-muted text-muted-foreground",
                                children: (0, t.jsx)(e.Icon, {
                                  className: "size-4",
                                  "aria-hidden": "true",
                                }),
                              }),
                              (0, t.jsx)("p", {
                                className: "pt-2 text-muted-foreground text-sm",
                                children: e.date,
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("h3", {
                                    className:
                                      "tracking-[-0.025em] text-xl font-medium",
                                    children: e.title,
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-2 max-w-2xl text-pretty text-muted-foreground text-sm leading-6",
                                    children: e.description,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.title,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, t.jsx)("section", {
                  id: "simple-updates-mail",
                  className: "px-4 pb-16 sm:px-8 sm:pb-24",
                  children: (0, t.jsx)("div", {
                    className:
                      "mx-auto w-full max-w-5xl rounded-3xl bg-background p-2",
                    children: (0, t.jsxs)("div", {
                      className:
                        "flex flex-col items-start justify-between gap-7 rounded-3xl bg-background p-6 sm:p-9 md:flex-row md:items-center",
                      children: [
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("p", {
                              className: "text-muted-foreground text-sm",
                              children: "A note when it matters",
                            }),
                            (0, t.jsx)("h2", {
                              className:
                                "mt-2 text-balance tracking-[-0.03em] text-4xl font-medium",
                              children: "Get the next useful update by email.",
                            }),
                          ],
                        }),
                        (0, t.jsxs)(d.ButtonLink, {
                          href: "#simple-updates-top",
                          size: "lg",
                          children: [
                            "Subscribe",
                            (0, t.jsx)(a.ArrowRight, {
                              className: "size-4",
                              "aria-hidden": "true",
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            }),
          })
        );
      },
    ],
    195839,
  ),
    e.s([], 87472));
}
