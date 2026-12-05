// Module 813729
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(768877),
    a = e.i(689664),
    i = e.i(753614),
    s = e.i(294105),
    n = e.i(927735),
    o = e.i(594371),
    l = e.i(988771),
    d = e.i(532181),
    c = e.i(772328),
    u = e.i(824524),
    m = e.i(24875),
    p = e.i(308568),
    x = e.i(237581),
    h = e.i(647163);
  let f = [
    {
      label: "Collect",
      title: "Start with the full picture",
      description:
        "Bring customer language, internal context, and the original request together before deciding what to build. Nothing is summarized away too early, so the team can see the evidence behind the brief and return to it when priorities change.",
    },
    {
      label: "Decide",
      title: "Make the next move obvious",
      description:
        "Turn the shared context into a focused outcome, clear ownership, and a plan the whole team can follow. Make tradeoffs explicit and leave every owner with a next move they can act on without another meeting.",
    },
    {
      label: "Deliver",
      title: "Ship without losing the story",
      description:
        "Review the final work against the original intent, publish it, and keep the result visible after launch. Connect the shipped version back to the decision that shaped it and leave a useful record for the next release.",
    },
  ];
  function g({
    eyebrow: e = "A simpler way to work",
    title: a = ["From scattered context", "to a confident release."],
    description:
      i = "Three considered steps keep the original signal connected to every decision that follows.",
    steps: s = f,
    primaryHref: n = "#",
    primaryLabel: o = "Explore the process",
    className: l,
  }) {
    let m = (0, c.useReducedMotion)() ?? !1,
      y = s.slice(0, 3);
    return (0, t.jsx)("section", {
      className: (0, h.cn)(
        "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
        l,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto w-full max-w-7xl",
        children: [
          (0, t.jsxs)("div", {
            className: "mx-auto max-w-4xl text-center",
            children: [
              (0, t.jsx)(d.motion.span, {
                className:
                  "inline-flex rounded-full border border-border/70 bg-background px-3 py-1.5 font-medium text-muted-foreground text-xs",
                initial: !m && {
                  opacity: 0,
                  filter: "blur(5px)",
                  transform: "translate3d(0,8px,0)",
                },
                transition: m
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
                  "mt-7 text-balance leading-tight tracking-[-0.055em] text-4xl font-medium",
                stagger: 0.06,
                text: a,
                whileInView: !0,
                yOffset: "24%",
              }),
              (0, t.jsx)(d.motion.p, {
                className:
                  "mx-auto mt-6 max-w-2xl text-pretty text-muted-foreground text-sm leading-6 sm:text-base sm:leading-7",
                initial: !m && {
                  opacity: 0,
                  transform: "translate3d(0,10px,0)",
                },
                transition: m
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.32, ease: x.EASE_OUT },
                viewport: { once: !0, margin: "-50px" },
                whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
                children: i,
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-14 space-y-16 sm:mt-16 sm:space-y-20 lg:space-y-28",
            children: y.map((e, r) =>
              (0, t.jsx)(
                b,
                { index: r, reduceMotion: m, step: e },
                `${e.label}-${e.title}`,
              ),
            ),
          }),
          (0, t.jsx)(d.motion.div, {
            className: "mt-16 flex justify-center sm:mt-20",
            initial: !m && { opacity: 0, transform: "translate3d(0,10px,0)" },
            transition: m
              ? { duration: 0 }
              : { duration: 0.45, ease: x.EASE_OUT },
            viewport: { once: !0, margin: "-40px" },
            whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
            children: (0, t.jsxs)(u.ButtonLink, {
              href: n,
              size: "md",
              variant: "secondary",
              children: [
                o,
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
  function b({ step: e, index: r, reduceMotion: a }) {
    let i = r % 2 == 1;
    return (0, t.jsxs)("article", {
      className: "grid items-center gap-8 lg:grid-cols-2 lg:gap-16",
      children: [
        (0, t.jsxs)(d.motion.div, {
          className: (0, h.cn)(
            "max-w-xl px-1 sm:px-4 lg:px-8",
            i && "lg:order-2",
          ),
          initial: !a && {
            opacity: 0,
            filter: "blur(7px)",
            transform: `translate3d(${i ? "20px" : "-20px"},0,0)`,
          },
          transition: a
            ? { duration: 0 }
            : { duration: 0.65, ease: x.EASE_OUT },
          viewport: { once: !0, margin: "-80px" },
          whileInView: {
            opacity: 1,
            filter: "blur(0px)",
            transform: "translate3d(0,0,0)",
          },
          children: [
            (0, t.jsx)(y, { number: r + 1 }),
            (0, t.jsx)("p", {
              className:
                "mt-8 font-medium text-muted-foreground text-xs uppercase tracking-[0.15em]",
              children: e.label,
            }),
            (0, t.jsx)("h3", {
              className:
                "mt-4 max-w-lg text-balance leading-[1.02] tracking-[-0.045em] text-xl font-medium",
              children: e.title,
            }),
            (0, t.jsx)("p", {
              className:
                "mt-5 max-w-lg text-pretty text-muted-foreground text-sm leading-6 sm:text-base sm:leading-7",
              children: e.description,
            }),
          ],
        }),
        (0, t.jsxs)(d.motion.div, {
          className: (0, h.cn)(
            "relative min-h-[23rem] overflow-hidden rounded-3xl border border-border/70 sm:min-h-[28rem]",
            i && "lg:order-1",
          ),
          initial: !a && {
            clipPath: i ? "inset(0% 0% 0% 16%)" : "inset(0% 16% 0% 0%)",
            opacity: 0.5,
          },
          transition: a
            ? { duration: 0 }
            : { duration: 0.85, ease: x.EASE_OUT },
          viewport: { once: !0, margin: "-80px" },
          whileInView: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
          children: [
            (0, t.jsx)(w, { index: r }),
            (0, t.jsx)(k, { index: r, reduceMotion: a }),
          ],
        }),
      ],
    });
  }
  function y({ number: e }) {
    return (0, t.jsxs)("span", {
      "aria-label": `Step ${e}`,
      className:
        "relative inline-flex size-11 items-center justify-center text-foreground",
      role: "img",
      children: [
        (0, t.jsxs)("svg", {
          "aria-hidden": !0,
          className: "absolute inset-0 size-full overflow-visible",
          fill: "none",
          viewBox: "0 0 44 44",
          children: [
            (0, t.jsx)("title", { children: "Hand-drawn step marker" }),
            (0, t.jsx)("path", {
              d: "M22.7 5.7C12.6 4.7 6.1 10.6 5.6 21.3c-.5 10.2 5.8 16.9 16.2 17.1 10.1.2 16.6-5.5 16.8-16.2.2-9.8-5.9-15.6-15.9-16.5Z",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.6",
            }),
            (0, t.jsx)("path", {
              d: "M21.4 7.4c-8.7.1-14 5.1-14.1 14.2-.1 9.2 5.4 14.8 14.8 15.1 9 .2 14.6-5 14.7-14.6.1-8.8-5.5-14.2-15.4-14.7Z",
              opacity: "0.28",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1",
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className: "-rotate-3 font-medium text-sm tabular-nums",
          children: e,
        }),
      ],
    });
  }
  function w({ index: e }) {
    return (0, t.jsxs)("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-0",
      children: [
        0 === e
          ? (0, t.jsx)(m.ShaderBackground, {
              colorBack: "#f1d9bf",
              colors: ["#f8dfc8", "#eeb38f", "#d99a7e", "#f3cfa8"],
              softness: 0.86,
              speed: 0.12,
              variant: "grain-gradient",
            })
          : 1 === e
            ? (0, t.jsx)(m.ShaderBackground, {
                colors: ["#dbeafe", "#93c5fd", "#60a5fa", "#d4e6f4"],
                distortion: 0.48,
                speed: 0.12,
                swirl: 0.28,
                variant: "mesh-gradient",
              })
            : (0, t.jsx)(m.ShaderBackground, {
                colorBack: "#dcebd9",
                colors: ["#eef1cf", "#b7d4b5", "#78a98f"],
                speed: 0.1,
                variant: "swirl",
              }),
        (0, t.jsx)("div", {
          className: "absolute inset-0 bg-background/12 dark:bg-background/52",
        }),
      ],
    });
  }
  function k({ index: e, reduceMotion: r }) {
    return 1 === e
      ? (0, t.jsx)(v, { reduceMotion: r })
      : 2 === e
        ? (0, t.jsx)(N, { reduceMotion: r })
        : (0, t.jsx)(j, { reduceMotion: r });
  }
  function j({ reduceMotion: e }) {
    let r = [
      { label: "Customer request", Icon: n.MessageSquareText },
      { label: "Original brief", Icon: i.ClipboardPenLine },
      { label: "Team context", Icon: l.UsersRound },
    ];
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className:
        "absolute inset-0 flex items-center justify-center p-6 sm:p-10",
      children: (0, t.jsx)("div", {
        className: "w-full max-w-md space-y-3",
        children: r.map(({ label: r, Icon: a }, i) =>
          (0, t.jsxs)(
            d.motion.div,
            {
              className:
                "flex items-center gap-4 rounded-2xl border border-border/70 bg-background/48 p-4 backdrop-blur-xl supports-[backdrop-filter]:bg-background/35",
              initial: !e && {
                opacity: 0,
                transform: `translate3d(${i % 2 == 0 ? "-18px" : "18px"},0,0)`,
              },
              transition: {
                duration: 0.55 * !e,
                delay: e ? 0 : 0.08 * i,
                ease: x.EASE_OUT,
              },
              viewport: { once: !0, margin: "-70px" },
              whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
              children: [
                (0, t.jsx)("span", {
                  className:
                    "grid size-10 place-items-center rounded-full bg-muted text-muted-foreground",
                  children: (0, t.jsx)(a, {
                    className: "size-4",
                    strokeWidth: 1.7,
                  }),
                }),
                (0, t.jsx)("span", {
                  className: "font-medium text-sm",
                  children: r,
                }),
                (0, t.jsx)("span", {
                  className:
                    "ml-auto rounded-full border border-border/70 bg-background/35 px-2.5 py-1 text-xs backdrop-blur-md",
                  children: "Included",
                }),
              ],
            },
            r,
          ),
        ),
      }),
    });
  }
  function v({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className:
        "absolute inset-0 flex items-center justify-center p-6 sm:p-10",
      children: (0, t.jsxs)(d.motion.div, {
        className:
          "w-full max-w-md rounded-3xl border border-border/70 bg-background/48 p-5 backdrop-blur-xl supports-[backdrop-filter]:bg-background/35 sm:p-6",
        initial: !e && {
          opacity: 0,
          transform: "scale(0.975)",
          filter: "blur(6px)",
        },
        transition: e ? { duration: 0 } : { duration: 0.65, ease: x.EASE_OUT },
        viewport: { once: !0, margin: "-70px" },
        whileInView: { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                    children: "Working session",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-2 font-semibold text-xl tracking-[-0.03em]",
                    children: "Make the call together",
                  }),
                ],
              }),
              (0, t.jsx)("span", {
                className:
                  "grid size-10 place-items-center rounded-full bg-muted",
                children: (0, t.jsx)(s.LayoutDashboard, {
                  className: "size-4",
                  strokeWidth: 1.7,
                }),
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-6 space-y-2",
            children: [
              "Define the outcome",
              "Choose the owner",
              "Set the next review",
            ].map((r, i) =>
              (0, t.jsxs)(
                d.motion.div,
                {
                  className:
                    "flex items-center gap-3 rounded-xl border border-border/65 bg-background/40 px-4 py-3",
                  initial: !e && {
                    opacity: 0,
                    transform: "translate3d(0,10px,0)",
                  },
                  transition: {
                    duration: 0.42 * !e,
                    delay: e ? 0 : 0.18 + 0.07 * i,
                    ease: x.EASE_OUT,
                  },
                  viewport: { once: !0, margin: "-70px" },
                  whileInView: { opacity: 1, transform: "translate3d(0,0,0)" },
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "grid size-6 place-items-center rounded-full bg-foreground text-background",
                      children: (0, t.jsx)(a.Check, {
                        className: "size-3",
                        strokeWidth: 2,
                      }),
                    }),
                    (0, t.jsx)("span", {
                      className: "font-medium text-sm",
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
  function N({ reduceMotion: e }) {
    return (0, t.jsx)("div", {
      "aria-hidden": !0,
      className:
        "absolute inset-0 flex items-center justify-center p-6 sm:p-10",
      children: (0, t.jsxs)(d.motion.div, {
        className:
          "w-full max-w-md rounded-3xl border border-border/70 bg-background/48 p-6 text-center backdrop-blur-xl supports-[backdrop-filter]:bg-background/35 sm:p-8",
        initial: !e && {
          opacity: 0,
          filter: "blur(8px)",
          transform: "translate3d(0,18px,0) scale(0.98)",
        },
        transition: e ? { duration: 0 } : { duration: 0.65, ease: x.EASE_OUT },
        viewport: { once: !0, margin: "-70px" },
        whileInView: {
          opacity: 1,
          filter: "blur(0px)",
          transform: "translate3d(0,0,0) scale(1)",
        },
        children: [
          (0, t.jsx)("span", {
            className:
              "mx-auto grid size-14 place-items-center rounded-full bg-foreground text-background",
            children: (0, t.jsx)(o.Rocket, {
              className: "size-6",
              strokeWidth: 1.7,
            }),
          }),
          (0, t.jsx)("p", {
            className: "mt-5 font-semibold text-2xl tracking-[-0.04em]",
            children: "The release is live",
          }),
          (0, t.jsx)("p", {
            className:
              "mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm leading-6",
            children:
              "Everyone can see what changed, why it changed, and what happens next.",
          }),
          (0, t.jsxs)("div", {
            className: "mt-6 flex items-center justify-center gap-2",
            children: [
              (0, t.jsx)("span", {
                className:
                  "rounded-full border border-border/70 bg-background/35 px-3 py-1.5 font-medium text-xs backdrop-blur-md",
                children: "Published",
              }),
              (0, t.jsx)("span", {
                className:
                  "rounded-full border border-border/70 bg-background/35 px-3 py-1.5 font-medium text-xs backdrop-blur-md",
                children: "Shared",
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "HowItWorksStoryStackPreview",
      0,
      function () {
        return (0, t.jsx)(g, {});
      },
    ],
    813729,
  );
}
