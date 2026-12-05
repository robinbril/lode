// Module 239526
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(711241),
    a = e.i(768877),
    r = e.i(689664),
    s = e.i(55677),
    n = e.i(96639),
    l = e.i(586838),
    o = e.i(12010),
    c = e.i(730274),
    d = e.i(532181),
    u = e.i(772328),
    m = e.i(271645),
    p = e.i(824524),
    h = e.i(308568),
    f = e.i(237581),
    g = e.i(647163);
  let x = [
    {
      id: "collect",
      label: "Collect",
      title: "Start with the real context",
      description:
        "Bring requests, notes, and examples into one place before deciding what the work should become.",
      icon: s.ClipboardList,
    },
    {
      id: "shape",
      label: "Shape",
      title: "Turn the signal into a brief",
      description:
        "Clarify the outcome, remove the noise, and give every decision a reason the whole team can see.",
      icon: o.Lightbulb,
    },
    {
      id: "build",
      label: "Build",
      title: "Move through one shared plan",
      description:
        "Keep owners, progress, and review in the same flow so handoffs stay clear from start to finish.",
      icon: l.Layers3,
    },
    {
      id: "release",
      label: "Release",
      title: "Ship the version everyone approved",
      description:
        "Close the loop with a final check, publish confidently, and leave the next iteration easy to find.",
      icon: c.Send,
    },
  ];
  function b({
    eyebrow: e = "How it works",
    title: r = ["A clear path from", "first thought to finished work."],
    description:
      n = "Move through the process one decision at a time. Use the controls to fold completed steps into the deck.",
    steps: y = x,
    activeIndex: k,
    defaultActiveIndex: w = 0,
    onActiveIndexChange: j,
    className: _,
  }) {
    let N = (0, m.useMemo)(() => y.filter((e) => e.id).slice(0, 5), [y]),
      S = Math.max(0, N.length - 1),
      M = (e) => Math.min(Math.max(e, 0), S),
      [z, A] = (0, m.useState)(() => M(w)),
      E = M(k ?? z),
      C = (0, u.useReducedMotion)() ?? !1;
    function T(e) {
      let t = M(e);
      (void 0 === k && A(t), j?.(t));
    }
    return 0 === N.length
      ? null
      : (0, t.jsx)("section", {
          className: (0, g.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            _,
          ),
          "data-slot": "how-it-works-card-deck",
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "grid items-end gap-8 lg:grid-cols-[1fr_0.72fr] lg:gap-16",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)(d.motion.span, {
                        className:
                          "inline-flex rounded-full border border-border/70 bg-background px-3 py-1.5 font-medium text-muted-foreground text-xs",
                        initial: !C && {
                          opacity: 0,
                          filter: "blur(5px)",
                          transform: "translate3d(0,8px,0)",
                        },
                        transition: C
                          ? { duration: 0 }
                          : { duration: 0.45, ease: f.EASE_OUT },
                        viewport: { once: !0, margin: "-50px" },
                        whileInView: {
                          opacity: 1,
                          filter: "blur(0px)",
                          transform: "translate3d(0,0,0)",
                        },
                        children: e,
                      }),
                      (0, t.jsx)(h.TextReveal, {
                        as: "h2",
                        blur: 10,
                        className:
                          "mt-7 max-w-4xl text-balance leading-tight tracking-[-0.05em] text-4xl font-medium",
                        stagger: 0.06,
                        text: r,
                        whileInView: !0,
                        yOffset: "22%",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(d.motion.div, {
                    className: "max-w-xl lg:justify-self-end",
                    initial: !C && {
                      opacity: 0,
                      filter: "blur(7px)",
                      transform: "translate3d(0,12px,0)",
                    },
                    transition: C
                      ? { duration: 0 }
                      : { duration: 0.55, delay: 0.22, ease: f.EASE_OUT },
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
                        children: n,
                      }),
                      (0, t.jsxs)("nav", {
                        "aria-label": "Process navigation",
                        className: "mt-6 flex items-center gap-2",
                        children: [
                          (0, t.jsx)(p.Button, {
                            "aria-label": "Show previous process step",
                            className:
                              "size-9 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full h-9",
                            disabled: 0 === E,
                            onClick: () => T(E - 1),
                            pressScale: 1,
                            size: "icon",
                            variant: "outline",
                            children: (0, t.jsx)(i.ArrowLeft, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          }),
                          (0, t.jsx)(p.Button, {
                            "aria-label": "Stack the current process step",
                            className:
                              "size-9 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full h-9",
                            disabled: E === S,
                            onClick: () => T(E + 1),
                            pressScale: 1,
                            size: "icon",
                            variant: "primary",
                            children: (0, t.jsx)(a.ArrowRight, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          }),
                          (0, t.jsxs)("span", {
                            "aria-live": "polite",
                            className: "sr-only",
                            children: ["Step ", E + 1, " of ", N.length],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)(d.motion.div, {
                className:
                  "relative mt-14 h-[25rem] w-screen [--deck-card-width:calc(100vw-6.5rem)] [--deck-gap:0.75rem] [--deck-stack-offset:1.5rem] sm:mt-16 sm:h-[27rem] sm:[--deck-card-width:22rem] sm:[--deck-gap:1rem] sm:[--deck-stack-offset:3.5rem] lg:[--deck-card-width:28rem] lg:[--deck-stack-offset:4.75rem]",
                "data-slot": "how-it-works-card-deck-list",
                initial: !C && { opacity: 0, filter: "blur(8px)" },
                transition: C
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.12, ease: f.EASE_OUT },
                viewport: { once: !0, margin: "-80px" },
                whileInView: { opacity: 1, filter: "blur(0px)" },
                children: N.map((e, i) => {
                  let a =
                      e.icon ??
                      [s.ClipboardList, o.Lightbulb, l.Layers3, c.Send][i % 4],
                    r = i === E,
                    n = Math.min(i, E),
                    d = Math.max(i - E, 0),
                    u = [
                      ...Array.from(
                        { length: n },
                        () => "var(--deck-stack-offset)",
                      ),
                      ...Array.from(
                        { length: d },
                        () => "(var(--deck-card-width) + var(--deck-gap))",
                      ),
                    ],
                    m = u.length > 0 ? `calc(${u.join(" + ")})` : "0px";
                  return (0, t.jsxs)(
                    "div",
                    {
                      className: (0, g.cn)(
                        "group absolute inset-y-0 left-0 overflow-hidden rounded-3xl border border-border/70 bg-background text-left",
                        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
                        "transition-transform duration-700 motion-reduce:transition-none",
                      ),
                      "data-slot": "how-it-works-card-deck-card",
                      style: {
                        transform: `translate3d(${m}, 0, 0)`,
                        transitionTimingFunction: f.EASE_OUT_CSS,
                        width: "var(--deck-card-width)",
                        zIndex: i + 1,
                      },
                      children: [
                        (0, t.jsx)("div", {
                          "aria-hidden": !0,
                          className: (0, g.cn)(
                            "absolute inset-0 opacity-70 transition-opacity duration-700 motion-reduce:transition-none",
                            i % 4 == 0 &&
                              "bg-[radial-gradient(circle_at_15%_0%,color-mix(in_oklab,var(--primary)_13%,transparent),transparent_58%)]",
                            i % 4 == 1 &&
                              "bg-[radial-gradient(circle_at_82%_18%,color-mix(in_oklab,var(--primary)_11%,transparent),transparent_62%)]",
                            i % 4 == 2 &&
                              "bg-[radial-gradient(circle_at_42%_100%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_60%)]",
                            i % 4 == 3 &&
                              "bg-[radial-gradient(circle_at_100%_70%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent_64%)]",
                            r ? "opacity-100" : "opacity-55",
                          ),
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "relative flex h-full w-full flex-col p-5 sm:p-6",
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "flex items-center justify-between gap-4",
                              children: [
                                (0, t.jsxs)("span", {
                                  className:
                                    "font-medium text-muted-foreground text-xs uppercase tracking-[0.16em]",
                                  children: [
                                    String(i + 1).padStart(2, "0"),
                                    " /",
                                    " ",
                                    String(N.length).padStart(2, "0"),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  className:
                                    "flex size-10 shrink-0 items-center justify-center bg-muted text-muted-foreground rounded-full",
                                  children: (0, t.jsx)(a, {
                                    "aria-hidden": !0,
                                    className: "size-4",
                                  }),
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "mt-auto",
                              children: [
                                e.visual ??
                                  (0, t.jsx)(v, { index: i, isCurrent: r }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-5 font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                                  children: e.label,
                                }),
                                (0, t.jsx)("h3", {
                                  className:
                                    "mt-2 max-w-[20rem] text-pretty font-medium text-xl leading-tight tracking-[-0.025em]",
                                  children: e.title,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "mt-3 max-w-[20rem] text-pretty text-muted-foreground text-sm leading-6 line-clamp-2",
                                  children: e.description,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)(p.Button, {
                          variant: "plain",
                          type: "button",
                          "aria-label": e.title,
                          "aria-current": r ? "step" : void 0,
                          onClick: () => T(i),
                          whileHover: void 0,
                          whileTap: void 0,
                          className:
                            "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
              }),
            ],
          }),
        });
  }
  function v({ index: e, isCurrent: i }) {
    let a = [s.ClipboardList, o.Lightbulb, n.FileCheck2, r.Check][e % 4];
    return (0, t.jsx)("div", {
      className: "flex h-24 items-end gap-2",
      "aria-hidden": !0,
      children: [0, 1, 2].map((e) =>
        (0, t.jsx)(
          "span",
          {
            className: (0, g.cn)(
              "flex items-center justify-center rounded-xl border border-border/70 bg-background/55 backdrop-blur-sm",
              "transition-[opacity,transform] duration-500 motion-reduce:transition-none",
              0 === e && "size-14",
              1 === e && "size-16",
              2 === e && "size-20",
              i ? "translate-y-0 opacity-100" : "translate-y-1 opacity-70",
            ),
            style: {
              transitionDelay: i ? `${45 * e}ms` : "0ms",
              transitionTimingFunction: f.EASE_OUT_CSS,
            },
            children:
              2 === e
                ? (0, t.jsx)(a, { className: "size-5 text-foreground" })
                : (0, t.jsx)("span", { className: "h-px w-5 bg-border" }),
          },
          e,
        ),
      ),
    });
  }
  e.s(
    [
      "HowItWorksCardDeckPreview",
      0,
      function () {
        return (0, t.jsx)(b, {});
      },
    ],
    239526,
  );
}
