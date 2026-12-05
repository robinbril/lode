// Module 377979
{
  ("use strict");
  var a = e.i(843476),
    t = e.i(768877),
    s = e.i(647255),
    r = e.i(13285),
    i = e.i(786366),
    n = e.i(532181),
    l = e.i(772328),
    d = e.i(824524),
    o = e.i(237581),
    c = e.i(647163);
  let u = [
    {
      title: "Your work, on your terms",
      description:
        "Keep ownership of your data and decisions. Build a workspace that fits the way your team thinks.",
      icon: (0, a.jsx)(s.Fingerprint, {
        className: "size-5",
        strokeWidth: 1.5,
      }),
    },
    {
      title: "Everything in the right place",
      description:
        "Bring your notes, tools, and projects together, so a good idea never gets lost between tabs.",
      icon: (0, a.jsx)(r.Layers, { className: "size-5", strokeWidth: 1.5 }),
    },
    {
      title: "Less setup. More progress.",
      description:
        "Turn everyday routines into repeatable workflows and give your team time for the work that matters.",
      icon: (0, a.jsx)(i.Workflow, { className: "size-5", strokeWidth: 1.5 }),
    },
  ];
  function g() {
    let e = (0, l.useReducedMotion)();
    return (0, a.jsxs)("div", {
      "aria-hidden": "true",
      className: "absolute inset-0 overflow-hidden",
      style: {
        background:
          "radial-gradient(ellipse at 75% 15%, #fff4da, transparent 60%), linear-gradient(140deg, #e2eef1, #f2e9dd 60%, #eacfbf)",
      },
      children: [
        (0, a.jsx)("div", {
          className: "absolute inset-0 opacity-30",
          style: {
            backgroundImage: "radial-gradient(#fff 0.75px, transparent 0.75px)",
            backgroundSize: "12px 12px",
          },
        }),
        (0, a.jsx)("div", {
          className:
            "absolute -left-1/4 top-1/2 h-1/2 w-full -rotate-45 rounded-full",
          style: {
            background:
              "linear-gradient(180deg, transparent, rgba(255,255,255,.65), transparent)",
            filter: "blur(22px)",
          },
        }),
        (0, a.jsx)("div", {
          className: "absolute inset-0 flex items-center justify-center",
          style: { perspective: "1000px" },
          children: (0, a.jsx)("div", {
            className: "relative h-64 w-64 sm:h-72 sm:w-72",
            style: {
              transform: "rotateX(48deg) rotateZ(-32deg)",
              transformStyle: "preserve-3d",
            },
            children: [0, 1, 2, 3].map((t) =>
              (0, a.jsxs)(
                n.motion.div,
                {
                  className: "absolute inset-0 overflow-hidden rounded-3xl",
                  style: {
                    background:
                      3 === t
                        ? "linear-gradient(135deg, rgba(255,255,255,.86), rgba(255,244,225,.48) 45%, rgba(180,220,224,.62))"
                        : `linear-gradient(135deg, rgba(255,255,255,${0.6 - 0.08 * t}), rgba(155,199,204,.38), rgba(247,203,163,.5))`,
                    border: "1px solid rgba(255,255,255,.85)",
                    transformStyle: "preserve-3d",
                  },
                  initial: !1,
                  animate: {
                    z: 38 * t - 65,
                    y: e ? -(8 * t) : [-(8 * t), -(8 * t) - 8, -(8 * t)],
                  },
                  transition: {
                    duration: 7,
                    delay: 0.25 * t,
                    repeat: e ? 0 : 1 / 0,
                    ease: o.EASE_IN_OUT,
                  },
                  children: [
                    (0, a.jsx)("div", {
                      className: "absolute inset-5 rounded-2xl",
                      style: { border: "1px solid rgba(255,255,255,.55)" },
                    }),
                    3 === t &&
                      (0, a.jsxs)(a.Fragment, {
                        children: [
                          (0, a.jsx)("div", {
                            className: "absolute inset-12 rounded-full",
                            style: {
                              background:
                                "conic-gradient(from 45deg, rgba(150,191,199,.1), rgba(255,255,255,.95), rgba(224,180,147,.45), rgba(162,208,211,.45), rgba(150,191,199,.1))",
                              padding: "18px",
                            },
                            children: (0, a.jsx)("div", {
                              className: "size-full rounded-full",
                              style: {
                                background:
                                  "linear-gradient(135deg, #e5eff0, #f5e9d9)",
                              },
                            }),
                          }),
                          (0, a.jsx)("div", {
                            className:
                              "absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full",
                            style: {
                              background:
                                "radial-gradient(circle at 30% 25%, #ffffff, #d1e5e4 60%, #aecbc9)",
                            },
                          }),
                        ],
                      }),
                  ],
                },
                t,
              ),
            ),
          }),
        }),
        (0, a.jsx)("div", {
          className: "absolute bottom-8 left-8 flex gap-1.5",
          children: [0, 1, 2].map((e) =>
            (0, a.jsx)(
              "span",
              { className: "size-1 rounded-full bg-foreground/20" },
              e,
            ),
          ),
        }),
        (0, a.jsx)("div", {
          className: "absolute inset-0 dark:bg-background/20",
        }),
      ],
    });
  }
  e.s([
    "FeaturesVisualBenefits",
    0,
    function ({
      title: e = "A clearer way to move forward.",
      benefits: s = u,
      visual: r,
      cta: i = { label: "Find your flow", href: "#signup" },
      className: m,
    }) {
      let p = (0, l.useReducedMotion)();
      return (0, a.jsx)("section", {
        className: (0, c.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          m,
        ),
        children: (0, a.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, a.jsx)("h2", {
              className:
                "mx-auto mb-10 max-w-2xl text-balance text-center text-4xl font-medium tracking-tight sm:mb-14",
              children: e,
            }),
            (0, a.jsxs)("div", {
              className: "grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16",
              children: [
                (0, a.jsx)("div", {
                  className:
                    "relative min-h-80 overflow-hidden rounded-3xl md:min-h-96",
                  children: r ?? (0, a.jsx)(g, {}),
                }),
                (0, a.jsxs)("div", {
                  className: "flex flex-col py-1",
                  children: [
                    (0, a.jsx)("div", {
                      className: "space-y-7 sm:space-y-9",
                      children: s.map((e, t) =>
                        (0, a.jsxs)(
                          n.motion.div,
                          {
                            initial: !p && { opacity: 0, y: 12 },
                            whileInView: { opacity: 1, y: 0 },
                            viewport: { once: !0, amount: 0.3 },
                            transition: {
                              duration: 0.45,
                              delay: 0.08 * t,
                              ease: o.EASE_OUT,
                            },
                            className: "flex gap-4",
                            children: [
                              (0, a.jsx)("span", {
                                "aria-hidden": !0,
                                className:
                                  "grid size-10 shrink-0 place-items-center rounded-full bg-muted text-foreground",
                                children: e.icon,
                              }),
                              (0, a.jsxs)("div", {
                                className: "pt-1",
                                children: [
                                  (0, a.jsx)("h3", {
                                    className:
                                      "text-xl font-medium tracking-tight",
                                    children: e.title,
                                  }),
                                  (0, a.jsx)("p", {
                                    className:
                                      "mt-2 text-sm leading-6 text-muted-foreground",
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
                    (0, a.jsxs)(d.ButtonLink, {
                      href: i.href,
                      ...(i.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {}),
                      className: "mt-8 h-9 w-full",
                      children: [
                        (0, a.jsx)("span", { children: i.label }),
                        (0, a.jsx)(t.ArrowRight, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
