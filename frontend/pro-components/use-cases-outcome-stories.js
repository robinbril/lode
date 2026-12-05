// Module 532688
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(647163),
    n = e.i(690141);
  let i = [
    {
      label: "For growing teams",
      title: "Make decisions while the context is still fresh",
      description:
        "Bring requests, conversations, and tradeoffs into one clear view so the next move feels obvious instead of rushed.",
      outcome: "Decide with confidence",
      href: "#",
      linkLabel: "Explore team planning",
      image: {
        src: (0, n.unsplash)("1517245386807-bb43f82c33c4", 900, 1e3),
        alt: "Two colleagues talking through a plan beside an open laptop",
      },
    },
    {
      label: "For customer teams",
      title: "Give every customer an answer that feels personal",
      description:
        "Keep the full story close at hand, respond with care, and make each follow-up feel like a continuation rather than a restart.",
      outcome: "Turn support into trust",
      href: "#",
      linkLabel: "Explore customer care",
      image: {
        src: (0, n.unsplash)("1543269865-cbf427effbad", 900, 1e3),
        alt: "Four people smiling together around a laptop in a cafe",
      },
    },
    {
      label: "For creative teams",
      title: "Protect the idea through every round of feedback",
      description:
        "Hold onto the original intent while reviews, approvals, and handoffs move forward around a shared understanding.",
      outcome: "Keep the work coherent",
      href: "#",
      linkLabel: "Explore creative reviews",
      image: {
        src: (0, n.unsplash)("1515187029135-18ee286d815b", 900, 1e3),
        alt: "A creative team gathered for a review in a studio hung with bold artwork",
      },
    },
  ];
  var s = e.i(375775),
    l = e.i(532181),
    a = e.i(772328),
    o = e.i(310542),
    c = e.i(895420),
    u = e.i(271645),
    f = e.i(824524),
    d = e.i(237581),
    m = e.i(957618),
    g = e.i(382028);
  function p({ story: e, index: n, className: i }) {
    let h = (0, u.useRef)(null),
      x = (0, a.useReducedMotion)() ?? !1,
      y = (0, m.useHoverCapable)(),
      [v, w] = (0, u.useState)(!1),
      { scrollYProgress: b } = (0, o.useScroll)({
        target: h,
        offset: ["start end", "end start"],
      }),
      k = (0, c.useTransform)(b, [0, 1], ["-7%", "7%"]),
      E = y && v && !x;
    return (0, t.jsxs)(l.motion.article, {
      className: (0, r.cn)(
        "flex min-w-0 flex-col rounded-3xl border border-border/70 bg-background p-2",
        i,
      ),
      onPointerEnter: () => w(!0),
      onPointerLeave: () => w(!1),
      ref: h,
      ...(0, g.riseIn)(x, 0.08 * n),
      children: [
        (0, t.jsxs)("div", {
          className: "relative aspect-4/3 overflow-hidden rounded-2xl",
          children: [
            (0, t.jsx)(l.motion.div, {
              className: "absolute -inset-y-[8%] inset-x-0",
              style: x ? void 0 : { y: k },
              children: (0, t.jsx)(l.motion.img, {
                alt: e.image.alt,
                animate: { scale: E ? 1.05 : 1 },
                className: "size-full select-none object-cover",
                decoding: "async",
                draggable: !1,
                loading: "lazy",
                src: e.image.src,
                transition: { duration: 0.8, ease: d.EASE_OUT },
              }),
            }),
            (0, t.jsx)(l.motion.span, {
              animate: { y: E ? -4 : 0 },
              className:
                "absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1.5 font-medium text-foreground text-xs backdrop-blur-md",
              transition: d.SPRING_LAYOUT,
              children: e.outcome,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-5",
          children: [
            (0, t.jsx)("p", {
              className: "font-medium text-muted-foreground text-xs",
              children: e.label,
            }),
            (0, t.jsx)("h3", {
              className:
                "mt-3 text-pretty font-medium text-xl leading-snug tracking-tight",
              children: e.title,
            }),
            (0, t.jsx)("p", {
              className:
                "mt-3 text-pretty text-muted-foreground text-sm leading-6",
              children: e.description,
            }),
            (0, t.jsx)("div", {
              className: "mt-auto pt-6",
              children: (0, t.jsxs)(f.ButtonLink, {
                className: "-ml-3",
                href: e.href,
                size: "sm",
                variant: "ghost",
                children: [
                  e.linkLabel,
                  (0, t.jsx)(l.motion.span, {
                    animate: { x: 2 * !!E, y: E ? -2 : 0 },
                    className: "inline-flex",
                    transition: d.SPRING_LAYOUT,
                    children: (0, t.jsx)(s.ArrowUpRight, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  }),
                ],
              }),
            }),
          ],
        }),
      ],
    });
  }
  var h = e.i(594121);
  function x({
    eyebrow: e = "Use cases",
    title: n = [
      "Less friction around the work.",
      "More room for the work itself.",
    ],
    description:
      s = "Different teams arrive with different needs. Each story starts with the moment they want to make simpler and ends with an outcome people can feel.",
    stories: l = i,
    className: a,
  }) {
    let o = l.slice(0, 3);
    return 0 === o.length
      ? null
      : (0, t.jsx)("section", {
          className: (0, r.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            a,
          ),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsx)(h.UseCasesHeader, {
                description: s,
                eyebrow: e,
                layout: "center",
                title: n,
              }),
              (0, t.jsx)("div", {
                className: "mt-14 grid gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5",
                children: o.map((e, n) =>
                  (0, t.jsx)(
                    p,
                    {
                      className: (0, r.cn)(1 === n && "md:mt-12"),
                      index: n,
                      story: e,
                    },
                    `${e.label}-${e.title}`,
                  ),
                ),
              }),
            ],
          }),
        });
  }
  e.s(
    [
      "UseCasesOutcomeStoriesPreview",
      0,
      function () {
        return (0, t.jsx)(x, {});
      },
    ],
    532688,
  );
}
