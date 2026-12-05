// Module 174319
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(375775),
    a = e.i(782924),
    r = e.i(532181),
    s = e.i(772328),
    n = e.i(824524),
    l = e.i(308568),
    o = e.i(237581),
    c = e.i(647163);
  let d = [
    {
      eyebrow: "Shared direction",
      title: "Turn scattered ideas into one clear plan",
      description:
        "Keep the thinking, decisions, and next steps together from the start.",
    },
    {
      eyebrow: "Steady delivery",
      title: "Keep every handoff moving forward",
      description:
        "Give each owner the context they need without another status meeting.",
    },
    {
      eyebrow: "Flexible by design",
      title: "Shape the system around your team",
      description:
        "Start with the way you work today, then adapt it as the team grows.",
    },
  ];
  function m({ backgroundImage: e, item: i, index: a, reduceMotion: s }) {
    return (0, t.jsxs)(r.motion.article, {
      initial: !s && { opacity: 0, y: 26, filter: "blur(10px)" },
      whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
      viewport: { once: !0, margin: "-60px" },
      transition: s
        ? void 0
        : { duration: 0.65, delay: 0.09 * a, ease: o.EASE_OUT },
      className:
        "flex flex-col overflow-hidden rounded-3xl border border-border bg-background",
      children: [
        (0, t.jsxs)("div", {
          className: "flex flex-1 flex-col p-6",
          children: [
            (0, t.jsx)("p", {
              className: "font-medium text-muted-foreground text-xs",
              children: i.eyebrow,
            }),
            (0, t.jsx)("h3", {
              className:
                "mt-3 text-balance leading-snug tracking-tight text-xl font-medium",
              children: i.title,
            }),
            (0, t.jsx)("p", {
              className:
                "mt-3 text-pretty text-muted-foreground text-sm leading-6",
              children: i.description,
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className:
            "relative isolate h-64 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_40%)]",
          children: (0, t.jsx)("div", {
            className: "absolute inset-0 overflow-hidden",
            children: (0, t.jsx)("img", {
              src: i.image ?? e,
              alt: "",
              width: 1536,
              height: 512,
              loading: "lazy",
              decoding: "async",
              className: "absolute top-1/2 h-auto max-w-none -translate-y-1/2",
              style: {
                width: i.image ? "100%" : "300%",
                left: i.image ? 0 : `-${100 * a}%`,
              },
            }),
          }),
        }),
      ],
    });
  }
  e.s([
    "ContentValueGrid",
    0,
    function ({
      mutedTitle: e = "More tools create noise.",
      title: u = "Clear systems move work.",
      description:
        h = "Give every idea, decision, and handoff a clear place to move forward.",
      items: x = d,
      backgroundImage: p = "https://pro.beui.dev/content/value-grain.webp",
      primaryHref: f = "#",
      primaryLabel: g = "Explore the workspace",
      secondaryHref: y = "#",
      secondaryLabel: w = "See how teams work",
      footnote: v = "Bring the process you have. Make it easier to run.",
      className: b,
    }) {
      let j = (0, s.useReducedMotion)() ?? !1;
      return (0, t.jsx)("section", {
        className: (0, c.cn)(
          "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
          b,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto w-full max-w-7xl",
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto max-w-6xl text-center",
              children: [
                (0, t.jsxs)("h2", {
                  className:
                    "text-balance leading-tight tracking-[-0.065em] text-4xl font-medium",
                  children: [
                    (0, t.jsx)(l.TextReveal, {
                      blur: 10,
                      className: "text-muted-foreground/70",
                      stagger: 0.055,
                      text: e,
                      whileInView: !0,
                      yOffset: "20%",
                    }),
                    (0, t.jsx)(l.TextReveal, {
                      blur: 10,
                      className: "text-foreground",
                      delay: 0.18,
                      stagger: 0.055,
                      text: u,
                      whileInView: !0,
                      yOffset: "20%",
                    }),
                  ],
                }),
                (0, t.jsx)(r.motion.p, {
                  initial: !j && { opacity: 0, y: 12, filter: "blur(7px)" },
                  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                  viewport: { once: !0, margin: "-50px" },
                  transition: j
                    ? void 0
                    : { duration: 0.6, delay: 0.55, ease: o.EASE_OUT },
                  className:
                    "mx-auto mt-7 max-w-2xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base",
                  children: h,
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "mt-10 grid gap-4 md:grid-cols-3 sm:mt-12",
              children: x
                .slice(0, 3)
                .map((e, i) =>
                  (0, t.jsx)(
                    m,
                    { backgroundImage: p, index: i, item: e, reduceMotion: j },
                    `${e.eyebrow}-${e.title}`,
                  ),
                ),
            }),
            (0, t.jsxs)(r.motion.div, {
              initial: !j && { opacity: 0, y: 14 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, margin: "-40px" },
              transition: j
                ? void 0
                : { duration: 0.55, delay: 0.18, ease: o.EASE_OUT },
              className: "mt-10 flex flex-col items-center",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center",
                  children: [
                    (0, t.jsxs)(n.ButtonLink, {
                      href: f,
                      className: "h-9 rounded-full",
                      size: "md",
                      variant: "primary",
                      children: [
                        g,
                        (0, t.jsx)(i.ArrowUpRight, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      ],
                    }),
                    (0, t.jsxs)(n.ButtonLink, {
                      href: y,
                      className: "h-9 rounded-full",
                      size: "md",
                      variant: "secondary",
                      children: [
                        (0, t.jsx)(a.BriefcaseBusiness, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                        w,
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("p", {
                  className: "mt-6 text-center text-muted-foreground text-sm",
                  children: v,
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
