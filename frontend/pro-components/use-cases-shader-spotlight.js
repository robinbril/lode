// Module 386264
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(768877),
    s = e.i(271645),
    a = e.i(824524),
    n = e.i(126358),
    r = e.i(647163),
    l = e.i(128276),
    o = e.i(656582),
    c = e.i(12010),
    d = e.i(690141);
  let u = [
      {
        id: "new-direction",
        label: "Finding the next direction",
        title: "Turn an early signal into something the team can believe in",
        description:
          "Hold the customer need, the open questions, and the strongest idea together until a clear direction begins to emerge.",
        proof: "From scattered instinct to shared conviction",
        audience: "1,200 product teams",
        icon: l.Compass,
      },
      {
        id: "customer-care",
        label: "Growing customer trust",
        title: "Make every response feel connected to the person behind it",
        description:
          "Keep the full relationship visible so each answer can feel thoughtful, timely, and consistent with what came before.",
        proof: "Every conversation continues the last one",
        audience: "860 support teams",
        icon: o.HeartHandshake,
      },
      {
        id: "creative-work",
        label: "Protecting the big idea",
        title: "Carry the original intent through feedback, edits, and launch",
        description:
          "Give every collaborator the same understanding of what makes the work matter, even as the details continue to change.",
        proof: "The final release still feels like the first idea",
        audience: "540 creative studios",
        icon: c.Lightbulb,
      },
    ],
    m = [
      (0, d.unsplash)("1494790108377-be9c29b29330", 80, 80),
      (0, d.unsplash)("1500648767791-00dcc994a43e", 80, 80),
      (0, d.unsplash)("1534528741775-53994a69daeb", 80, 80),
    ];
  var p = e.i(532181),
    h = e.i(237581);
  let x = [l.Compass, o.HeartHandshake, c.Lightbulb];
  function f({
    stories: e,
    activeIndex: i,
    progress: n,
    autoplay: l,
    onSelect: o,
  }) {
    let c = (0, s.useId)();
    return (0, t.jsxs)("fieldset", {
      className: "flex min-w-0 flex-1 flex-col border-0 p-0",
      children: [
        (0, t.jsx)("legend", {
          className: "sr-only",
          children: "Choose a use case",
        }),
        e.map((e, s) => {
          let d = s === i,
            u = e.icon ?? x[s % x.length];
          return (0, t.jsxs)(
            "div",
            {
              className: (0, r.cn)(
                "relative isolate flex min-h-28 flex-1 items-start gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-inset sm:p-5",
                d
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              ),
              children: [
                d
                  ? (0, t.jsx)(p.motion.span, {
                      "aria-hidden": !0,
                      className: "absolute inset-0 -z-10 rounded-2xl bg-muted",
                      layoutId: c,
                      transition: h.SPRING_LAYOUT,
                    })
                  : null,
                (0, t.jsx)("span", {
                  className: (0, r.cn)(
                    "mt-0.5 grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    d
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground",
                  ),
                  children: (0, t.jsx)(u, {
                    "aria-hidden": !0,
                    className: "size-4",
                    strokeWidth: 1.7,
                  }),
                }),
                (0, t.jsxs)("span", {
                  className: "min-w-0",
                  children: [
                    (0, t.jsx)("span", {
                      className: "block font-medium text-sm",
                      children: e.label,
                    }),
                    (0, t.jsx)("span", {
                      className:
                        "mt-2 block text-pretty text-xs leading-5 opacity-70",
                      children: e.proof,
                    }),
                  ],
                }),
                d && l
                  ? (0, t.jsx)(p.motion.span, {
                      "aria-hidden": !0,
                      className:
                        "absolute inset-x-5 bottom-0 h-0.5 origin-left rounded-full bg-foreground/60",
                      style: { scaleX: n },
                    })
                  : null,
                (0, t.jsx)(a.Button, {
                  "aria-label": e.label,
                  "aria-pressed": d,
                  className:
                    "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                  onClick: () => o(s),
                  type: "button",
                  variant: "plain",
                  whileHover: void 0,
                  whileTap: void 0,
                }),
              ],
            },
            e.id,
          );
        }),
      ],
    });
  }
  var g = e.i(88653),
    b = e.i(772328),
    y = e.i(24875),
    v = e.i(382028);
  function w({ story: e, activeIndex: i, avatars: s }) {
    let a = (0, b.useReducedMotion)() ?? !1;
    return (0, t.jsxs)("div", {
      className:
        "relative isolate min-h-120 overflow-hidden rounded-3xl sm:min-h-136",
      children: [
        (0, t.jsxs)("div", {
          "aria-hidden": !0,
          className: "pointer-events-none absolute inset-0 -z-10",
          children: [
            (0, t.jsx)(g.AnimatePresence, {
              initial: !1,
              mode: "sync",
              children: (0, t.jsx)(
                p.motion.div,
                {
                  animate: { opacity: 1, scale: 1 },
                  className: "absolute inset-0",
                  exit: { opacity: 0 },
                  initial: a ? { opacity: 0 } : { opacity: 0, scale: 1.08 },
                  transition: { duration: a ? 0.2 : 0.9, ease: h.EASE_OUT },
                  children: (0, t.jsx)(j, { index: i % 3 }),
                },
                i,
              ),
            }),
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 bg-background/10 dark:bg-background/40",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "absolute top-4 left-4 flex items-center gap-2.5 rounded-full bg-background/80 py-1.5 pr-4 pl-1.5 backdrop-blur-xl sm:top-6 sm:left-6",
          children: [
            (0, t.jsx)("span", {
              className: "flex -space-x-2",
              children: s.map((e) =>
                (0, t.jsx)(
                  "img",
                  {
                    alt: "",
                    className:
                      "size-7 rounded-full border-2 border-background object-cover",
                    decoding: "async",
                    height: 28,
                    src: e,
                    width: 28,
                  },
                  e,
                ),
              ),
            }),
            (0, t.jsx)("span", {
              className: "relative overflow-hidden font-medium text-xs",
              children: (0, t.jsx)(g.AnimatePresence, {
                initial: !1,
                mode: "popLayout",
                children: (0, t.jsx)(
                  p.motion.span,
                  {
                    animate: { opacity: 1, y: 0 },
                    className: "block whitespace-nowrap",
                    exit: { opacity: 0, y: a ? 0 : -12 },
                    initial: { opacity: 0, y: 12 * !a },
                    transition: v.SWAP_TRANSITION,
                    children: e.audience,
                  },
                  e.id,
                ),
              }),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          "aria-live": "polite",
          className: "absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6",
          children: (0, t.jsx)(g.AnimatePresence, {
            initial: !1,
            mode: "wait",
            children: (0, t.jsxs)(
              p.motion.div,
              {
                animate: v.SWAP_SHOWN,
                className:
                  "rounded-3xl border border-border/60 bg-background/80 p-5 backdrop-blur-xl sm:max-w-xl sm:p-7",
                exit: a ? { opacity: 0 } : v.SWAP_EXIT,
                initial: a ? { opacity: 0 } : v.SWAP_HIDDEN,
                transition: a ? { duration: 0.2 } : v.SWAP_TRANSITION,
                children: [
                  (0, t.jsx)("p", {
                    className: "font-medium text-muted-foreground text-xs",
                    children: e.label,
                  }),
                  (0, t.jsx)("h3", {
                    className:
                      "mt-3 text-balance font-medium text-xl leading-snug tracking-tight",
                    children: e.title,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-3 max-w-lg text-pretty text-muted-foreground text-sm leading-6",
                    children: e.description,
                  }),
                ],
              },
              e.id,
            ),
          }),
        }),
      ],
    });
  }
  function j({ index: e }) {
    return 1 === e
      ? (0, t.jsx)(y.ShaderBackground, {
          colors: ["#d9ede2", "#a7cdb8", "#7ea49b", "#e6d9be"],
          distortion: 0.48,
          speed: 0.1,
          swirl: 0.3,
          variant: "mesh-gradient",
        })
      : 2 === e
        ? (0, t.jsx)(y.ShaderBackground, {
            colorBack: "#d9e7ef",
            colors: ["#e7eef1", "#afc9d7", "#d7b4a2"],
            speed: 0.1,
            variant: "swirl",
          })
        : (0, t.jsx)(y.ShaderBackground, {
            colorBack: "#f3d7bd",
            colors: ["#f8e3cc", "#e9a883", "#d4846f", "#f3c39d"],
            softness: 0.88,
            speed: 0.12,
            variant: "grain-gradient",
          });
  }
  var N = e.i(18095),
    k = e.i(594121);
  function S({
    eyebrow: e = "Use cases",
    title: l = ["Different moments.", "One place to find clarity."],
    description:
      o = "Choose the moment your team is facing now. Each story shows how a calmer foundation can change the quality of what happens next.",
    stories: c = u,
    avatars: d = m,
    defaultStoryId: p,
    ctaHref: h = "#",
    ctaLabel: x = "Explore every story",
    autoPlay: g = !0,
    interval: b = 6e3,
    className: y,
  }) {
    let v = c.filter((e) => e.id).slice(0, 3),
      j = (0, s.useRef)(null),
      {
        activeIndex: A,
        activeStory: I,
        selectIndex: E,
      } = (0, N.useActiveStory)(v, p),
      T = (0, n.useAutoplayProgress)({
        ref: j,
        activeIndex: A,
        count: v.length,
        enabled: g,
        interval: b,
        onAdvance: E,
      });
    return I
      ? (0, t.jsx)("section", {
          className: (0, r.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            y,
          ),
          ref: j,
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsx)(k.UseCasesHeader, {
                description: o,
                eyebrow: e,
                layout: "center",
                title: l,
              }),
              (0, t.jsxs)("div", {
                className: "mt-14 grid gap-3 sm:mt-16 lg:grid-cols-3 lg:gap-4",
                ...T.holdHandlers,
                children: [
                  (0, t.jsx)("div", {
                    className: "lg:col-span-2",
                    children: (0, t.jsx)(w, {
                      activeIndex: A,
                      avatars: d,
                      story: I,
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "flex flex-col gap-2 rounded-3xl border border-border/70 bg-background p-2 sm:p-3",
                    children: [
                      (0, t.jsx)(f, {
                        activeIndex: A,
                        autoplay: T.available,
                        onSelect: E,
                        progress: T.progress,
                        stories: v,
                      }),
                      (0, t.jsxs)(a.ButtonLink, {
                        className: "justify-between",
                        href: h,
                        size: "md",
                        variant: "secondary",
                        children: [
                          x,
                          (0, t.jsx)(i.ArrowRight, {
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
        })
      : null;
  }
  e.s(
    [
      "UseCasesShaderSpotlightPreview",
      0,
      function () {
        return (0, t.jsx)(S, {});
      },
    ],
    386264,
  );
}
