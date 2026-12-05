// Module 919745
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(532181),
    s = e.i(772328),
    r = e.i(237581),
    o = e.i(957618),
    l = e.i(647163),
    a = e.i(149138);
  let n = [
    {
      id: "less-friction",
      category: "Product",
      title: "A little less friction. A lot more room to create.",
      date: "2026-09-24",
      dateLabel: "September 24, 2026",
      href: "#less-friction",
      cover: (0, t.jsx)(a.ArticleCover, { kind: "layers" }),
    },
    {
      id: "listening",
      category: "Behind the scenes",
      title: "What we learned by listening before building.",
      date: "2026-09-18",
      dateLabel: "September 18, 2026",
      href: "#listening",
      cover: (0, t.jsx)(a.ArticleCover, { kind: "voice" }),
    },
    {
      id: "details",
      category: "Design",
      title: "Small details that make everyday work feel better.",
      date: "2026-09-10",
      dateLabel: "September 10, 2026",
      href: "#details",
      cover: (0, t.jsx)(a.ArticleCover, { kind: "focus" }),
    },
  ];
  e.s([
    "BlogArticleCards",
    0,
    function ({
      title: e = "Fresh thinking. A closer look.",
      description:
        a = "Notes on what we’re making, learning, and exploring along the way.",
      articles: d = n,
      coverPosition: c = "bottom",
      className: x,
    }) {
      let p = (0, s.useReducedMotion)(),
        f = (0, o.useHoverCapable)();
      return (0, t.jsx)("section", {
        className: (0, l.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          x,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto mb-10 max-w-2xl text-center",
              children: [
                (0, t.jsx)("h2", {
                  className: "text-balance text-4xl font-medium tracking-tight",
                  children: e,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                  children: a,
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "grid gap-5 md:grid-cols-3",
              children: d.map((e, s) =>
                (0, t.jsx)(
                  i.motion.article,
                  {
                    initial: !p && { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: !0, amount: 0.2 },
                    transition: {
                      duration: 0.55,
                      delay: p ? 0 : 0.1 * s,
                      ease: r.EASE_OUT,
                    },
                    className: "flex min-w-0",
                    children: (0, t.jsxs)(i.motion.a, {
                      href: e.href,
                      ...(e.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {}),
                      initial: "rest",
                      whileHover: f && !p ? "hover" : void 0,
                      whileFocus: p ? void 0 : "hover",
                      className:
                        "flex w-full flex-col rounded-3xl border border-border bg-background p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
                      children: [
                        (0, t.jsxs)("div", {
                          className: (0, l.cn)(
                            "flex flex-1 flex-col px-3",
                            "top" === c ? "order-2 pb-3 pt-5" : "pb-6 pt-4",
                          ),
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "mb-4 flex items-center justify-between gap-3",
                              children: (0, t.jsx)("span", {
                                className:
                                  "font-mono text-xs uppercase tracking-wide text-muted-foreground",
                                children: e.category,
                              }),
                            }),
                            (0, t.jsx)("h3", {
                              className:
                                "text-pretty text-xl font-medium leading-snug tracking-tight",
                              children: e.title,
                            }),
                            (0, t.jsx)("time", {
                              dateTime: e.date,
                              className:
                                "mt-auto pt-4 text-sm text-muted-foreground",
                              children: e.dateLabel,
                            }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "aspect-[16/10] overflow-hidden rounded-2xl",
                          children: (0, t.jsx)(i.motion.div, {
                            variants: {
                              rest: { scale: 1 },
                              hover: { scale: 1.035 },
                            },
                            transition: { duration: 0.5, ease: r.EASE_OUT },
                            className: "h-full w-full",
                            children: e.cover,
                          }),
                        }),
                      ],
                    }),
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
