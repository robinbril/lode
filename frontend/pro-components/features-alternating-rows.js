// Module 714866
{
  ("use strict");
  var s = e.i(843476),
    t = e.i(768877),
    r = e.i(689664),
    a = e.i(226091),
    i = e.i(615227),
    n = e.i(730274),
    d = e.i(532181),
    o = e.i(772328),
    l = e.i(824524),
    c = e.i(237581),
    m = e.i(647163);
  let x = {
    hidden: { opacity: 0, y: 22, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };
  function u({ kind: e }) {
    let t = (0, o.useReducedMotion)();
    return (0, s.jsxs)(d.motion.div, {
      "aria-hidden": "true",
      initial: !t && "hidden",
      whileInView: "visible",
      viewport: { once: !0, amount: 0.35 },
      transition: { staggerChildren: 0.15 * !t },
      className:
        "relative isolate flex h-112 items-center justify-center overflow-hidden rounded-3xl border border-border/50 px-6 pb-6 pt-12 sm:p-10",
      children: [
        (0, s.jsx)("div", {
          className: "absolute inset-0 -z-10 opacity-65 dark:opacity-15",
          style: {
            background:
              "capture" === e
                ? "radial-gradient(ellipse at 15% 90%, #f5d2aa, transparent 70%), linear-gradient(135deg, #faf4e9, #dceaf3)"
                : "collaborate" === e
                  ? "radial-gradient(ellipse at 90% 10%, #aeddd5, transparent 70%), linear-gradient(135deg, #e5eef1, #f7efdf)"
                  : "radial-gradient(ellipse at 10% 90%, #f4ccb7, transparent 70%), linear-gradient(135deg, #f8eee3, #d7e8f1)",
          },
        }),
        (0, s.jsx)("div", {
          className: "pointer-events-none absolute inset-0 -z-10 opacity-10",
          style: {
            backgroundImage:
              "radial-gradient(var(--foreground) 0.6px, transparent 0.6px)",
            backgroundSize: "18px 18px",
          },
        }),
        (0, s.jsxs)("div", {
          className:
            "absolute left-6 top-5 flex items-center gap-2 font-mono text-xs text-muted-foreground",
          children: [
            (0, s.jsx)("span", {
              className: "size-1.5 rounded-full bg-current",
            }),
            "capture" === e
              ? "THE FIRST DRAFT"
              : "collaborate" === e
                ? "IN GOOD COMPANY"
                : "THE FINISHING TOUCH",
          ],
        }),
        "capture" === e
          ? (0, s.jsx)(h, { reduce: !!t })
          : "collaborate" === e
            ? (0, s.jsx)(p, { reduce: !!t })
            : (0, s.jsx)(b, { reduce: !!t }),
      ],
    });
  }
  function h({ reduce: e }) {
    return (0, s.jsxs)("div", {
      className: "relative w-full max-w-72",
      children: [
        (0, s.jsx)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "absolute -inset-x-2 -top-4 bottom-4 rotate-6 rounded-2xl border border-border bg-background/80",
        }),
        (0, s.jsx)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "absolute -inset-x-1 -top-2 bottom-2 -rotate-3 rounded-2xl border border-border bg-background/90",
        }),
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "relative rounded-2xl border border-border bg-background p-5",
          children: [
            (0, s.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [
                (0, s.jsx)("span", {
                  className:
                    "grid size-9 place-items-center rounded-full border border-border",
                  children: (0, s.jsx)(a.FileText, { className: "size-4" }),
                }),
                (0, s.jsx)("span", {
                  className: "font-mono text-xs text-muted-foreground",
                  children: "DRAFT 001",
                }),
              ],
            }),
            (0, s.jsxs)("p", {
              className: "mt-5 text-xl font-medium tracking-tight",
              children: [
                "What if we made",
                (0, s.jsx)("br", {}),
                "room for a little more?",
              ],
            }),
            (0, s.jsxs)("div", {
              className: "my-4 space-y-2",
              children: [
                (0, s.jsx)("div", {
                  className: "h-1.5 w-full rounded-full bg-foreground/10",
                }),
                (0, s.jsx)("div", {
                  className: "h-1.5 w-5/6 rounded-full bg-foreground/10",
                }),
                (0, s.jsx)("div", {
                  className: "h-1.5 w-2/3 rounded-full bg-foreground/10",
                }),
              ],
            }),
            (0, s.jsx)("div", {
              className: "flex flex-wrap gap-2",
              children: ["An idea", "Worth exploring"].map((e) =>
                (0, s.jsx)(
                  "span",
                  {
                    className:
                      "rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground",
                    children: e,
                  },
                  e,
                ),
              ),
            }),
            (0, s.jsxs)("div", {
              className:
                "mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground",
              children: [
                (0, s.jsx)("span", {
                  className: "size-1.5 rounded-full bg-primary",
                }),
                "Saved to your space",
              ],
            }),
          ],
        }),
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "absolute -bottom-5 -right-3 flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-xs sm:-right-6",
          children: [
            (0, s.jsx)(r.Check, { className: "size-3.5" }),
            "Nothing slips away.",
          ],
        }),
      ],
    });
  }
  function p({ reduce: e }) {
    return (0, s.jsxs)("div", {
      className: "relative w-full max-w-xs pt-3",
      children: [
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className: "mr-8 rounded-2xl border border-border bg-background p-5",
          children: [
            (0, s.jsxs)("div", {
              className: "mb-4 flex items-center justify-between",
              children: [
                (0, s.jsx)("span", {
                  className: "text-xs font-medium",
                  children: "Homepage / First look",
                }),
                (0, s.jsx)("span", {
                  className: "text-xs text-muted-foreground",
                  children: "v.02",
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className:
                "relative flex h-20 items-center justify-center overflow-hidden rounded-xl border border-border",
              children: [
                (0, s.jsx)("div", {
                  className: "absolute inset-0 opacity-50 dark:opacity-20",
                  style: {
                    background: "linear-gradient(120deg, #d7e6e3, #f3dfc1)",
                  },
                }),
                (0, s.jsx)("div", {
                  className: "relative flex gap-2",
                  children: ["w-8 h-10", "w-10 h-16", "w-8 h-12"].map((e, t) =>
                    (0, s.jsx)(
                      "div",
                      {
                        className: (0, m.cn)(
                          "self-end rounded-t-full border border-foreground/20 bg-background/60",
                          e,
                        ),
                        style: { transform: `rotate(${(t - 1) * 12}deg)` },
                      },
                      e,
                    ),
                  ),
                }),
                (0, s.jsx)("span", {
                  className:
                    "absolute bottom-2 right-3 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground",
                  children: (0, s.jsx)(i.MessageCircle, {
                    className: "size-3",
                  }),
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className:
                "mt-4 flex items-center justify-between text-xs text-muted-foreground",
              children: [
                (0, s.jsx)("span", { children: "Shared with the team" }),
                (0, s.jsx)("div", {
                  className: "flex -space-x-1.5",
                  children: ["J", "A", "M"].map((e) =>
                    (0, s.jsx)(
                      "span",
                      {
                        className:
                          "grid size-6 place-items-center rounded-full border border-border bg-background text-xs text-foreground",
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
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "relative -mt-3 ml-7 rounded-2xl border border-border bg-background p-4 sm:ml-12",
          children: [
            (0, s.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [
                (0, s.jsx)("span", {
                  className:
                    "grid size-7 place-items-center rounded-full border border-border text-xs",
                  children: "JL",
                }),
                (0, s.jsx)("span", {
                  className: "text-xs font-medium",
                  children: "Jamie",
                }),
                (0, s.jsx)("span", {
                  className: "ml-auto text-xs text-muted-foreground",
                  children: "Now",
                }),
              ],
            }),
            (0, s.jsx)("p", {
              className: "mt-3 text-sm leading-6",
              children:
                "This feels like us. Let’s give the opening a little more room.",
            }),
            (0, s.jsxs)(d.motion.div, {
              variants: x,
              transition: { duration: 0.4 * !e, ease: c.EASE_OUT },
              className:
                "mt-3 flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground",
              children: [
                (0, s.jsx)(r.Check, { className: "size-3.5" }),
                "Alex updated the design",
              ],
            }),
          ],
        }),
      ],
    });
  }
  function b({ reduce: e }) {
    return (0, s.jsxs)("div", {
      className: "relative w-full max-w-xs",
      children: [
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "rounded-2xl border border-border bg-background p-4 sm:p-5",
          children: [
            (0, s.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [
                (0, s.jsx)("span", {
                  className: "text-sm font-medium",
                  children: "A new beginning",
                }),
                (0, s.jsx)("span", {
                  className:
                    "rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground",
                  children: "Release 1.0",
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "relative my-5 flex justify-between",
              children: [
                (0, s.jsx)("div", {
                  className: "absolute left-5 right-5 top-4 h-px bg-border",
                  children: (0, s.jsx)(d.motion.div, {
                    variants: { hidden: { scaleX: 0 }, visible: { scaleX: 1 } },
                    transition: {
                      duration: 0.9 * !e,
                      delay: 0.3 * !e,
                      ease: c.EASE_OUT,
                    },
                    className: "h-full origin-left bg-primary",
                  }),
                }),
                ["Create", "Review", "Publish"].map((t, a) =>
                  (0, s.jsxs)(
                    d.motion.div,
                    {
                      variants: x,
                      transition: {
                        duration: 0.5 * !e,
                        delay: e ? 0 : 0.15 * a,
                        ease: c.EASE_OUT,
                      },
                      className: "relative flex flex-col items-center gap-2",
                      children: [
                        (0, s.jsx)("span", {
                          className:
                            "grid size-8 place-items-center rounded-full border border-border bg-background",
                          children: (0, s.jsx)(r.Check, {
                            className: "size-3.5 text-primary",
                          }),
                        }),
                        (0, s.jsx)("span", {
                          className: "text-xs text-muted-foreground",
                          children: t,
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "flex items-center gap-3 border-t border-border pt-5",
              children: [
                (0, s.jsx)("span", {
                  className:
                    "grid size-10 shrink-0 place-items-center rounded-full bg-muted",
                  children: (0, s.jsx)(n.Send, { className: "size-4" }),
                }),
                (0, s.jsxs)("div", {
                  children: [
                    (0, s.jsx)("p", {
                      className: "text-sm font-medium",
                      children: "All the details. All done.",
                    }),
                    (0, s.jsx)("p", {
                      className: "mt-1 text-xs text-muted-foreground",
                      children: "Made together. Ready to share.",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, s.jsxs)(d.motion.div, {
          variants: x,
          transition: { duration: 0.6 * !e, ease: c.EASE_OUT },
          className:
            "mx-4 -mt-px flex items-center justify-between rounded-b-2xl border border-border bg-background px-4 py-3 text-xs",
          children: [
            (0, s.jsxs)("span", {
              className: "flex items-center gap-2",
              children: [
                (0, s.jsx)("span", {
                  className: "size-1.5 rounded-full bg-primary",
                }),
                "Your project is live",
              ],
            }),
            (0, s.jsx)(t.ArrowRight, { className: "size-3.5" }),
          ],
        }),
      ],
    });
  }
  let g = [
    {
      id: "capture",
      eyebrow: "01 / Make space",
      title: "Give every idea a place to grow.",
      description:
        "Catch the rough sketch, the quick note, and the what-if. Bring them into one space that makes it easy to pick up where you left off.",
      points: [
        "Notes and files, right where you need them",
        "A little structure without the extra work",
      ],
      visual: (0, s.jsx)(u, { kind: "capture" }),
    },
    {
      id: "collaborate",
      eyebrow: "02 / Find your rhythm",
      title: "Good work is a conversation.",
      description:
        "Keep feedback close to the work. Share a first draft, work through the details, and move forward with everyone on the same page.",
      points: [
        "Feedback with the full picture",
        "Fewer handoffs, clearer next steps",
      ],
      visual: (0, s.jsx)(u, { kind: "collaborate" }),
    },
    {
      id: "ship",
      eyebrow: "03 / Put it out there",
      title: "From almost there to out in the world.",
      description:
        "Turn the finishing touches into a fresh start. Keep track of the details so you can spend less time checking and more time creating.",
      points: [
        "A shared view of what is ready",
        "A clear path to your next milestone",
      ],
      visual: (0, s.jsx)(u, { kind: "ship" }),
    },
  ];
  e.s([
    "FeaturesAlternatingRows",
    0,
    function ({
      title: e = "From a first thought to a finished thing.",
      description:
        a = "One connected space for the way good work actually happens.",
      rows: i = g,
      className: n,
    }) {
      let x = (0, o.useReducedMotion)();
      return (0, s.jsx)("section", {
        className: (0, m.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          n,
        ),
        children: (0, s.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, s.jsxs)("div", {
              className: "mx-auto mb-12 max-w-2xl text-center sm:mb-16",
              children: [
                (0, s.jsx)("h2", {
                  className: "text-balance text-4xl font-medium tracking-tight",
                  children: e,
                }),
                (0, s.jsx)("p", {
                  className:
                    "mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                  children: a,
                }),
              ],
            }),
            (0, s.jsx)("div", {
              className: "space-y-14 sm:space-y-20",
              children: i.map((e, a) =>
                (0, s.jsxs)(
                  "div",
                  {
                    className:
                      "grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-20",
                    children: [
                      (0, s.jsx)("div", {
                        className: (0, m.cn)(a % 2 == 1 && "md:order-2"),
                        children: e.visual,
                      }),
                      (0, s.jsxs)(d.motion.div, {
                        initial: !x && { opacity: 0, y: 20 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: !0, amount: 0.3 },
                        transition: { duration: 0.6, ease: c.EASE_OUT },
                        className: (0, m.cn)(a % 2 == 1 && "md:order-1"),
                        children: [
                          (0, s.jsx)("p", {
                            className:
                              "mb-4 font-mono text-xs text-muted-foreground",
                            children: e.eyebrow,
                          }),
                          (0, s.jsx)("h3", {
                            className:
                              "text-balance text-xl font-medium tracking-tight",
                            children: e.title,
                          }),
                          (0, s.jsx)("p", {
                            className:
                              "mt-3 text-pretty text-sm leading-7 text-muted-foreground sm:text-base",
                            children: e.description,
                          }),
                          (0, s.jsx)("ul", {
                            className: "mt-6 space-y-3",
                            children: e.points.map((e) =>
                              (0, s.jsxs)(
                                "li",
                                {
                                  className: "flex gap-3 text-sm",
                                  children: [
                                    (0, s.jsx)(r.Check, {
                                      "aria-hidden": !0,
                                      className:
                                        "mt-0.5 size-4 shrink-0 text-muted-foreground",
                                    }),
                                    e,
                                  ],
                                },
                                e,
                              ),
                            ),
                          }),
                          e.link &&
                            (0, s.jsxs)(l.ButtonLink, {
                              href: e.link.href,
                              variant: "outline",
                              className: "mt-6",
                              ...(e.link.external
                                ? {
                                    target: "_blank",
                                    rel: "noreferrer noopener",
                                  }
                                : {}),
                              children: [
                                e.link.label,
                                (0, s.jsx)(t.ArrowRight, {
                                  className: "size-4",
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      });
    },
  ]);
}
