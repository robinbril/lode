// Module 924301
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(768877),
    r = e.i(689664),
    i = e.i(13285),
    a = e.i(935829),
    o = e.i(713616),
    n = e.i(532181),
    d = e.i(772328),
    l = e.i(237581),
    c = e.i(647163);
  let m = [
    {
      id: "capture",
      before: {
        title: "Requests everywhere",
        description:
          "Check your inbox, chat, and spreadsheets for the full picture.",
      },
      after: {
        title: "One place to start",
        description: "Every request arrives in a shared, organized queue.",
      },
    },
    {
      id: "assign",
      before: {
        title: "Another handoff",
        description: "Ask around to find out who has time to take it on.",
      },
      after: {
        title: "A clear next step",
        description: "Assign an owner and keep the context with the work.",
      },
    },
    {
      id: "track",
      before: {
        title: "Chasing an update",
        description: "Send a follow-up just to learn where things stand.",
      },
      after: {
        title: "Progress you can see",
        description: "Follow each task from its first step to the finish.",
      },
    },
    {
      id: "finish",
      before: {
        title: "Rebuild the context",
        description: "Dig through old threads when the same question comes up.",
      },
      after: {
        title: "Keep what you learn",
        description:
          "Turn completed work into a useful reference for next time.",
      },
    },
  ];
  e.s([
    "WorkflowComparison",
    0,
    function ({
      eyebrow: e = "A better everyday workflow",
      title: u = "Less chasing. More doing.",
      description:
        h = "See what changes when your team's work has a place to come together.",
      beforeLabel: x = "The scattered approach",
      afterLabel: p = "A connected workspace",
      beforeSummary: f = "Your team holds everything together.",
      afterSummary: g = "Your workspace keeps everyone together.",
      steps: w = m,
      className: y,
    }) {
      let b = (0, d.useReducedMotion)();
      return (0, t.jsx)("section", {
        className: (0, c.cn)(
          "w-full bg-background px-4 py-20 text-foreground sm:px-8 sm:py-24",
          y,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-5xl",
          children: [
            (0, t.jsxs)("div", {
              className: "max-w-2xl",
              children: [
                (0, t.jsx)("p", {
                  className: "text-sm font-medium text-muted-foreground",
                  children: e,
                }),
                (0, t.jsx)("h2", {
                  className:
                    "mt-4 text-balance text-4xl font-medium tracking-tight",
                  children: u,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-5 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                  children: h,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "relative mt-10 grid gap-4 md:grid-cols-2 md:gap-8",
              children: [
                ["before", "after"].map((e) => {
                  let s = "after" === e,
                    d = s ? o.Route : i.Layers;
                  return (0, t.jsxs)(
                    n.motion.article,
                    {
                      initial: !b && { opacity: 0, y: 12 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: !0, amount: 0.15 },
                      transition: {
                        duration: 0.4 * !b,
                        delay: b ? 0 : 0.1 * !!s,
                        ease: l.EASE_OUT,
                      },
                      className:
                        "flex flex-col rounded-3xl border border-border bg-background p-6 sm:p-8",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "mb-7 flex items-center justify-between gap-4",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "flex size-10 items-center justify-center rounded-full bg-muted",
                              children: (0, t.jsx)(d, {
                                className: "size-5",
                                "aria-hidden": "true",
                              }),
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "text-xs font-medium text-muted-foreground",
                              children: s ? "After" : "Before",
                            }),
                          ],
                        }),
                        (0, t.jsx)("h3", {
                          className: "text-xl font-medium",
                          children: s ? p : x,
                        }),
                        (0, t.jsx)("ol", {
                          className: "my-8 flex-1 space-y-7",
                          children: w.map((i, o) =>
                            (0, t.jsxs)(
                              n.motion.li,
                              {
                                initial: !b && { opacity: 0, x: s ? -6 : 0 },
                                whileInView: { opacity: 1, x: 0 },
                                viewport: { once: !0, amount: 0.5 },
                                transition: {
                                  duration: 0.3 * !b,
                                  delay: b ? 0 : 0.05 * o,
                                  ease: l.EASE_OUT,
                                },
                                className: "flex gap-3",
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
                                    children: s
                                      ? (0, t.jsx)(r.Check, {
                                          className: "size-3",
                                          "aria-hidden": "true",
                                        })
                                      : (0, t.jsx)(a.Minus, {
                                          className: "size-3",
                                          "aria-hidden": "true",
                                        }),
                                  }),
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("p", {
                                        className: "text-sm font-medium",
                                        children: i[e].title,
                                      }),
                                      (0, t.jsx)("p", {
                                        className:
                                          "mt-1.5 text-sm leading-6 text-muted-foreground",
                                        children: i[e].description,
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              i.id,
                            ),
                          ),
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "border-t border-border pt-5 text-sm font-medium leading-6",
                          children: s ? g : f,
                        }),
                      ],
                    },
                    e,
                  );
                }),
                (0, t.jsx)("span", {
                  "aria-hidden": "true",
                  className:
                    "pointer-events-none absolute left-1/2 top-16 hidden size-10 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background md:flex",
                  children: (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
