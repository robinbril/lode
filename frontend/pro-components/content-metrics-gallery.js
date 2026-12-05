// Module 734549
{
  ("use strict");
  var t = e.i(843476);
  (e.i(94681), e.i(499144));
  var i = e.i(375775),
    s = e.i(532181),
    a = e.i(772328),
    r = e.i(824524),
    n = e.i(308568),
    l = e.i(237581),
    o = e.i(957618),
    d = e.i(647163);
  let c = [
    {
      metric: "42%",
      description: "Less time spent on repeat work.",
      href: "#",
      linkLabel: "Reduce repeat work",
    },
    {
      metric: "3.6x",
      description: "Faster from first brief to final delivery.",
      href: "#",
      linkLabel: "Explore faster workflows",
    },
    {
      metric: "24/7",
      description: "A clear view of every moving part.",
      href: "#",
      linkLabel: "See live visibility",
    },
  ];
  function m({
    eyebrow: e = "Built for momentum",
    title: i = ["Less time managing.", "More time moving."],
    items: r = c,
    backgroundImage: x = "https://pro.beui.dev/content/metrics-isometric.webp",
    className: p,
  }) {
    let h = (0, a.useReducedMotion)(),
      g = (0, o.useHoverCapable)();
    return (0, t.jsx)("section", {
      className: (0, d.cn)(
        "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
        p,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto w-full max-w-7xl",
        children: [
          (0, t.jsx)(s.motion.div, {
            initial: !h && { opacity: 0, y: 18, filter: "blur(8px)" },
            whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
            viewport: { once: !0, margin: "-80px" },
            transition: h ? void 0 : { duration: 0.65, ease: l.EASE_OUT },
            className: "max-w-4xl",
            children: e
              ? (0, t.jsx)("p", {
                  className:
                    "mb-5 font-medium text-muted-foreground text-xs uppercase tracking-[0.18em]",
                  children: e,
                })
              : null,
          }),
          (0, t.jsx)(n.TextReveal, {
            as: "h2",
            blur: 10,
            className:
              "max-w-4xl text-balance leading-tight tracking-[-0.065em] text-4xl font-medium",
            stagger: 0.07,
            text: i,
            whileInView: !0,
            yOffset: "24%",
          }),
          (0, t.jsx)("div", {
            className: "mt-10 grid gap-4 md:grid-cols-3 sm:mt-12",
            children: r
              .slice(0, 3)
              .map((e, i) =>
                (0, t.jsx)(
                  u,
                  {
                    backgroundImage: x,
                    index: i,
                    item: e,
                    reduceMotion: h ?? !1,
                    canHover: g,
                  },
                  `${e.metric}-${e.description}`,
                ),
              ),
          }),
        ],
      }),
    });
  }
  function u({
    backgroundImage: e,
    item: i,
    index: a,
    reduceMotion: r,
    canHover: n,
  }) {
    return (0, t.jsxs)(s.motion.article, {
      initial: !r && { opacity: 0, y: 28, filter: "blur(10px)" },
      whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
      viewport: { once: !0, margin: "-60px" },
      transition: r
        ? void 0
        : { duration: 0.65, ease: l.EASE_OUT, delay: Math.min(0.09 * a, 0.18) },
      className:
        "group relative isolate overflow-hidden rounded-3xl border border-border bg-background",
      children: [
        (0, t.jsxs)("div", {
          className: "relative z-10 p-6 pb-0",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-4",
              children: [
                (0, t.jsx)("p", {
                  className:
                    "font-medium text-5xl leading-none tracking-tight lg:text-6xl",
                  children: i.metric,
                }),
                (0, t.jsx)(x, { canHover: n && !r, item: i }),
              ],
            }),
            (0, t.jsx)("p", {
              className:
                "mt-4 min-h-12 max-w-64 text-pretty text-muted-foreground text-sm leading-6",
              children: i.description,
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "relative mt-2 h-72 overflow-hidden lg:h-80",
          children: (0, t.jsx)(p, {
            index: i.image ? null : a,
            src: i.image ?? e,
          }),
        }),
      ],
    });
  }
  function x({ item: e, canHover: s }) {
    return (0, t.jsx)(r.ButtonLink, {
      "aria-label": e.linkLabel,
      href: e.href,
      size: "icon",
      variant: "secondary",
      className:
        "size-9 shrink-0 border border-border bg-background text-foreground hover:bg-muted rounded-full h-9",
      children: (0, t.jsx)(i.ArrowUpRight, {
        "aria-hidden": !0,
        className: (0, d.cn)(
          "size-4 transition-transform duration-300",
          s && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        ),
      }),
    });
  }
  function p({ index: e, src: i }) {
    return (0, t.jsxs)("div", {
      "aria-hidden": !0,
      className:
        "pointer-events-none absolute inset-x-4 inset-y-0 overflow-hidden",
      children: [
        (0, t.jsx)("img", {
          src: i,
          alt: "",
          width: 1536,
          height: 1024,
          loading: "lazy",
          decoding: "async",
          className:
            "absolute top-1/2 h-auto max-w-none -translate-y-1/2 mix-blend-multiply dark:mix-blend-screen dark:grayscale dark:invert",
          style: {
            width: null === e ? "100%" : "300%",
            left: null === e ? 0 : `-${100 * e}%`,
          },
        }),
        (0, t.jsx)("div", {
          className: "absolute inset-0 bg-background/5 dark:bg-background/10",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute inset-x-0 top-0 h-12 bg-linear-to-b from-background via-background/40 to-transparent",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-background via-background/40 to-transparent",
        }),
      ],
    });
  }
  (e.i(437179),
    e.i(174319),
    e.s(
      [
        "ContentMetricsGalleryPreview",
        0,
        function () {
          return (0, t.jsx)(m, {
            backgroundImage: "/content/metrics-isometric.webp",
          });
        },
      ],
      734549,
    ));
}
