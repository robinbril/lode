// Module 437179
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(375775),
    s = e.i(792150),
    a = e.i(367965),
    l = e.i(226091),
    o = e.i(586838),
    r = e.i(972764),
    n = e.i(786366),
    d = e.i(532181),
    c = e.i(772328),
    h = e.i(271645),
    x = e.i(237581),
    p = e.i(957618),
    m = e.i(647163);
  function u({ scene: e }) {
    let i = (0, h.useId)(),
      s = (0, c.useReducedMotion)(),
      a =
        "build" === e
          ? ["#dce9f2", "#a6c4d8", "#f3e8da"]
          : "connect" === e
            ? ["#f7e5cf", "#e6b99b", "#f7eddc"]
            : ["#d9e8df", "#a8c9bc", "#e8f0de"];
    return (0, t.jsxs)(d.motion.svg, {
      "aria-hidden": "true",
      viewBox: "0 0 480 280",
      className: "h-full w-full",
      initial: !s && "hidden",
      whileInView: "visible",
      viewport: { once: !0, amount: 0.3 },
      children: [
        (0, t.jsxs)("defs", {
          children: [
            (0, t.jsxs)("linearGradient", {
              id: `${i}-bg`,
              x2: "1",
              y2: "1",
              children: [
                (0, t.jsx)("stop", { stopColor: a[0] }),
                (0, t.jsx)("stop", { offset: "1", stopColor: a[2] }),
              ],
            }),
            (0, t.jsxs)("linearGradient", {
              id: `${i}-glass`,
              x2: "0.8",
              y2: "1",
              children: [
                (0, t.jsx)("stop", { stopColor: "white", stopOpacity: "0.9" }),
                (0, t.jsx)("stop", {
                  offset: "1",
                  stopColor: a[1],
                  stopOpacity: "0.5",
                }),
              ],
            }),
            (0, t.jsxs)("radialGradient", {
              id: `${i}-light`,
              children: [
                (0, t.jsx)("stop", { stopColor: "white", stopOpacity: "0.8" }),
                (0, t.jsx)("stop", {
                  offset: "1",
                  stopColor: "white",
                  stopOpacity: "0",
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("path", { fill: `url(#${i}-bg)`, d: "M0 0h480v280H0z" }),
        (0, t.jsx)("ellipse", {
          cx: "240",
          cy: "105",
          rx: "230",
          ry: "175",
          fill: `url(#${i}-light)`,
        }),
        [0, 1, 2].map((e) =>
          (0, t.jsx)(
            "ellipse",
            {
              cx: "240",
              cy: "245",
              rx: 90 + 70 * e,
              ry: 20 + 18 * e,
              fill: "none",
              stroke: "white",
              strokeOpacity: "0.35",
            },
            e,
          ),
        ),
        "build" === e
          ? [0, 1, 2, 3].map((e) =>
              (0, t.jsxs)(
                d.motion.g,
                {
                  variants: {
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  },
                  transition: {
                    duration: 0.8 * !s,
                    delay: s ? 0 : 0.12 * e,
                    ease: x.EASE_OUT,
                  },
                  children: [
                    (0, t.jsx)("path", {
                      d: `M130 ${157 - 29 * e} L240 ${108 - 29 * e} L350 ${157 - 29 * e} L240 ${210 - 29 * e} Z`,
                      fill: `url(#${i}-glass)`,
                      stroke: "white",
                      strokeWidth: "1.5",
                    }),
                    (0, t.jsx)("path", {
                      d: `M130 ${157 - 29 * e} L130 ${166 - 29 * e} L240 ${218 - 29 * e} L350 ${166 - 29 * e} L350 ${157 - 29 * e} L240 ${210 - 29 * e} Z`,
                      fill: a[1],
                      fillOpacity: "0.45",
                      stroke: "white",
                      strokeOpacity: "0.65",
                    }),
                  ],
                },
                e,
              ),
            )
          : "connect" === e
            ? (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsx)(d.motion.path, {
                    d: "M120 90 H205 Q240 90 240 125 V155 Q240 190 275 190 H360 M120 190 H205 Q240 190 240 155 V125 Q240 90 275 90 H360",
                    fill: "none",
                    stroke: "white",
                    strokeWidth: "2",
                    variants: {
                      hidden: { pathLength: 0 },
                      visible: { pathLength: 1 },
                    },
                    transition: { duration: 1.4 * !s, ease: x.EASE_OUT },
                  }),
                  [
                    [120, 90],
                    [360, 90],
                    [120, 190],
                    [360, 190],
                    [240, 140],
                  ].map(([e, a], l) =>
                    (0, t.jsxs)(
                      d.motion.g,
                      {
                        style: { transformOrigin: `${e}px ${a}px` },
                        variants: {
                          hidden: { opacity: 0, scale: 0.7 },
                          visible: { opacity: 1, scale: 1 },
                        },
                        transition: {
                          duration: 0.6 * !s,
                          delay: s ? 0 : 0.1 * l,
                          ease: x.EASE_OUT,
                        },
                        children: [
                          (0, t.jsx)("rect", {
                            x: e - 30,
                            y: a - 30,
                            width: "60",
                            height: "60",
                            rx: "20",
                            fill: `url(#${i}-glass)`,
                            stroke: "white",
                            strokeWidth: "1.5",
                          }),
                          (0, t.jsx)("circle", {
                            cx: e,
                            cy: a,
                            r: 4 === l ? 12 : 7,
                            fill: "white",
                            fillOpacity: "0.85",
                          }),
                        ],
                      },
                      `${e}-${a}`,
                    ),
                  ),
                ],
              })
            : (0, t.jsxs)(t.Fragment, {
                children: [
                  [0, 1, 2].map((e) =>
                    (0, t.jsx)(
                      d.motion.ellipse,
                      {
                        cx: "240",
                        cy: "140",
                        rx: 60 + 28 * e,
                        ry: 95,
                        fill: "none",
                        stroke: "white",
                        strokeWidth: "1.5",
                        transform: `rotate(${60 * e} 240 140)`,
                        variants: {
                          hidden: { opacity: 0, pathLength: 0 },
                          visible: { opacity: 0.8, pathLength: 1 },
                        },
                        transition: {
                          duration: 1.2 * !s,
                          delay: s ? 0 : 0.15 * e,
                          ease: x.EASE_OUT,
                        },
                      },
                      e,
                    ),
                  ),
                  (0, t.jsx)(d.motion.circle, {
                    cx: "240",
                    cy: "140",
                    r: "42",
                    fill: `url(#${i}-glass)`,
                    stroke: "white",
                    strokeWidth: "1.5",
                    variants: {
                      hidden: { opacity: 0 },
                      visible: { opacity: 1 },
                    },
                    transition: { duration: 0.8 * !s },
                  }),
                  (0, t.jsx)("path", {
                    d: "m224 141 11 11 23-25",
                    fill: "none",
                    stroke: "white",
                    strokeWidth: "5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }),
                  (0, t.jsx)("circle", {
                    cx: "240",
                    cy: "45",
                    r: "6",
                    fill: "white",
                  }),
                  (0, t.jsx)("circle", {
                    cx: "327",
                    cy: "187",
                    r: "5",
                    fill: "white",
                  }),
                  (0, t.jsx)("circle", {
                    cx: "158",
                    cy: "184",
                    r: "4",
                    fill: "white",
                  }),
                ],
              }),
      ],
    });
  }
  let y = [
    {
      id: "build",
      title: "A place to build",
      description:
        "Bring ideas, knowledge, and everyday work into one space. Give your team the building blocks to make something their own.",
      visual: (0, t.jsx)(u, { scene: "build" }),
      links: [
        {
          label: "Shared workspaces",
          href: "#workspaces",
          icon: (0, t.jsx)(s.Boxes, { className: "size-4" }),
        },
        {
          label: "Living documents",
          href: "#documents",
          icon: (0, t.jsx)(l.FileText, { className: "size-4" }),
        },
        {
          label: "Reusable collections",
          href: "#collections",
          icon: (0, t.jsx)(o.Layers3, { className: "size-4" }),
        },
      ],
    },
    {
      id: "connect",
      title: "Everything, connected",
      description:
        "Keep your tools talking and your projects moving. Turn the small steps between people and systems into a smoother working day.",
      visual: (0, t.jsx)(u, { scene: "connect" }),
      links: [
        {
          label: "Connected tools",
          href: "#integrations",
          icon: (0, t.jsx)(a.Cable, { className: "size-4" }),
        },
        {
          label: "Flexible workflows",
          href: "#workflows",
          icon: (0, t.jsx)(n.Workflow, { className: "size-4" }),
        },
        {
          label: "Thoughtful permissions",
          href: "#permissions",
          icon: (0, t.jsx)(r.LockKeyhole, { className: "size-4" }),
        },
      ],
    },
    {
      id: "scale",
      title: "Room for what comes next",
      description:
        "Start with a small team. Grow without starting over. A dependable foundation keeps the details handled as your ambitions get bigger.",
      visual: (0, t.jsx)(u, { scene: "scale" }),
      metrics: [
        { label: "Connected tools", value: "120+" },
        { label: "Regions supported", value: "32" },
        { label: "Availability", value: "99.9%" },
      ],
    },
  ];
  e.s([
    "ContentPlatformOverview",
    0,
    function ({
      eyebrow: e = "THE WHOLE PICTURE",
      title: s = "More than a tool. A place to do your best work.",
      description: a = "Three connected layers. One less thing to work around.",
      columns: l = y,
      className: o,
    }) {
      let r = (0, c.useReducedMotion)(),
        n = (0, p.useHoverCapable)();
      return (0, t.jsx)("section", {
        className: (0, m.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          o,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto mb-12 max-w-2xl text-center",
              children: [
                (0, t.jsx)("p", {
                  className:
                    "mb-4 font-mono text-xs tracking-widest text-muted-foreground",
                  children: e,
                }),
                (0, t.jsx)("h2", {
                  className: "text-balance text-4xl font-medium tracking-tight",
                  children: s,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                  children: a,
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "grid gap-10 md:grid-cols-3 md:gap-7",
              children: l.map((e, s) =>
                (0, t.jsxs)(
                  d.motion.article,
                  {
                    initial: !r && { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: !0, amount: 0.15 },
                    transition: {
                      duration: 0.6,
                      delay: r ? 0 : 0.08 * s,
                      ease: x.EASE_OUT,
                    },
                    className: "flex min-w-0 flex-col",
                    children: [
                      (0, t.jsx)("div", {
                        className:
                          "mb-6 aspect-[12/7] overflow-hidden rounded-2xl",
                        children: e.visual,
                      }),
                      (0, t.jsx)("h3", {
                        className: "text-xl font-medium tracking-tight",
                        children: e.title,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-3 text-sm leading-7 text-muted-foreground",
                        children: e.description,
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-auto pt-7",
                        children: [
                          e.links &&
                            (0, t.jsx)("ul", {
                              className: "divide-y divide-border",
                              children: e.links.map((e) =>
                                (0, t.jsx)(
                                  "li",
                                  {
                                    children: (0, t.jsxs)(d.motion.a, {
                                      href: e.href,
                                      ...(e.external
                                        ? {
                                            target: "_blank",
                                            rel: "noreferrer noopener",
                                          }
                                        : {}),
                                      whileHover: n && !r ? { x: 3 } : void 0,
                                      transition: {
                                        duration: 0.2,
                                        ease: x.EASE_OUT,
                                      },
                                      className:
                                        "flex min-h-12 items-center gap-3 rounded-lg py-3 text-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring",
                                      children: [
                                        (0, t.jsx)("span", {
                                          "aria-hidden": !0,
                                          className: "text-muted-foreground",
                                          children: e.icon,
                                        }),
                                        e.label,
                                        (0, t.jsx)(i.ArrowUpRight, {
                                          "aria-hidden": !0,
                                          className:
                                            "ml-auto size-4 text-muted-foreground",
                                        }),
                                      ],
                                    }),
                                  },
                                  e.label,
                                ),
                              ),
                            }),
                          e.metrics &&
                            (0, t.jsx)("dl", {
                              className: "divide-y divide-border",
                              children: e.metrics.map((e) =>
                                (0, t.jsxs)(
                                  "div",
                                  {
                                    className:
                                      "flex min-h-12 items-center justify-between gap-3 py-3",
                                    children: [
                                      (0, t.jsx)("dt", {
                                        className:
                                          "text-sm text-muted-foreground",
                                        children: e.label,
                                      }),
                                      (0, t.jsx)("dd", {
                                        className:
                                          "text-xl font-medium tabular-nums tracking-tight",
                                        children: e.value,
                                      }),
                                    ],
                                  },
                                  e.label,
                                ),
                              ),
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
