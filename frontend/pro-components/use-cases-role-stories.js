// Module 384572
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(872289),
    a = e.i(647163),
    s = e.i(768877),
    n = e.i(782924),
    r = e.i(88653),
    l = e.i(532181),
    o = e.i(772328),
    c = e.i(824524),
    d = e.i(237581);
  let u = {
      hidden: {},
      shown: { transition: { staggerChildren: 0.06 } },
      exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
    },
    m = {
      hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
      shown: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: { duration: 0.42, ease: d.EASE_OUT },
      },
      exit: {
        opacity: 0,
        filter: "blur(6px)",
        y: -6,
        transition: { duration: 0.2, ease: d.EASE_OUT },
      },
    },
    h = {
      hidden: { opacity: 0 },
      shown: { opacity: 1, transition: { duration: 0.2 } },
      exit: { opacity: 0, transition: { duration: 0.15 } },
    };
  function p({ story: e, ctaHref: i, ctaLabel: a }) {
    let d = (0, o.useReducedMotion)() ? h : m,
      x = e.icon ?? n.BriefcaseBusiness;
    return (0, t.jsx)("div", {
      "aria-live": "polite",
      className: "flex min-w-0 flex-col p-5 sm:p-8 lg:p-10",
      children: (0, t.jsx)(r.AnimatePresence, {
        initial: !1,
        mode: "wait",
        children: (0, t.jsxs)(
          l.motion.div,
          {
            animate: "shown",
            className: "flex h-full flex-col",
            exit: "exit",
            initial: "hidden",
            variants: u,
            children: [
              (0, t.jsx)(l.motion.span, {
                className:
                  "grid size-11 place-items-center rounded-full bg-muted text-foreground",
                variants: d,
                children: (0, t.jsx)(x, {
                  "aria-hidden": !0,
                  className: "size-5",
                  strokeWidth: 1.7,
                }),
              }),
              (0, t.jsx)(l.motion.h3, {
                className:
                  "mt-8 max-w-md text-balance font-medium text-xl leading-snug tracking-tight",
                variants: d,
                children: e.title,
              }),
              (0, t.jsx)(l.motion.p, {
                className:
                  "mt-4 max-w-md text-pretty text-muted-foreground text-sm leading-6 sm:text-base sm:leading-7",
                variants: d,
                children: e.description,
              }),
              (0, t.jsxs)(l.motion.div, {
                className:
                  "mt-10 flex items-end gap-4 border-border/70 border-t pt-6 lg:mt-auto",
                variants: d,
                children: [
                  (0, t.jsx)("span", {
                    className:
                      "font-medium text-4xl tabular-nums tracking-tight",
                    children: e.metric.value,
                  }),
                  (0, t.jsx)("span", {
                    className:
                      "max-w-36 pb-1 text-muted-foreground text-sm leading-5",
                    children: e.metric.label,
                  }),
                ],
              }),
              (0, t.jsx)(l.motion.div, {
                className: "mt-7",
                variants: d,
                children: (0, t.jsxs)(c.ButtonLink, {
                  href: i,
                  size: "md",
                  variant: "secondary",
                  children: [
                    a,
                    (0, t.jsx)(s.ArrowRight, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  ],
                }),
              }),
            ],
          },
          e.id,
        ),
      }),
    });
  }
  var x = e.i(656582),
    f = e.i(988771),
    g = e.i(690141);
  let y = [
    {
      id: "founders",
      label: "Founders",
      title: "Move from a promising idea to a decision you trust",
      description:
        "Keep the customer signal, the tradeoffs, and the next move together so momentum never comes at the cost of clarity.",
      metric: { value: "3×", label: "fewer reopened decisions" },
      quote:
        "We stopped reopening the same decision every week. The reason behind it was finally as visible as the work itself.",
      person: "Mara Chen",
      personRole: "Founder at Daylight",
      avatar: (0, g.unsplash)("1494790108377-be9c29b29330", 96, 96),
      image: {
        src: (0, g.unsplash)("1552581234-26160f608093", 1200, 900),
        alt: "A small team planning together around a table covered in sticky notes",
      },
      icon: n.BriefcaseBusiness,
    },
    {
      id: "product-teams",
      label: "Product teams",
      title: "Keep the customer close to every product decision",
      description:
        "Turn scattered feedback into a shared story your team can carry from discovery through launch without losing the original need.",
      metric: { value: "42%", label: "shorter review cycles" },
      quote:
        "Everyone sees the same context now. Reviews are shorter, handoffs are calmer, and the final product feels much more intentional.",
      person: "Noah Williams",
      personRole: "Product lead at Common Ground",
      avatar: (0, g.unsplash)("1507003211169-0a1dd7228f2d", 96, 96),
      image: {
        src: (0, g.unsplash)("1556761175-b413da4baf72", 1200, 900),
        alt: "A product team gathered around a desk in a bright open office",
      },
      icon: f.UsersRound,
    },
    {
      id: "client-teams",
      label: "Client teams",
      title: "Make every handoff feel thoughtful and complete",
      description:
        "Give clients a clear view of what changed, why it changed, and what comes next without adding another round of status meetings.",
      metric: { value: "−6", label: "status meetings per project" },
      quote:
        "Clients feel included without living inside our process. That balance has made the work better on both sides.",
      person: "Elena Ortiz",
      personRole: "Creative director at Northstar",
      avatar: (0, g.unsplash)("1524504388940-b1c1722653e1", 96, 96),
      image: {
        src: (0, g.unsplash)("1758691737124-05c5bffe46f0", 1200, 900),
        alt: "A client team smiling together around a laptop",
      },
      icon: x.HeartHandshake,
    },
  ];
  var b = e.i(608755);
  function v({ stories: e, activeIndex: i }) {
    let s = (0, o.useReducedMotion)() ?? !1,
      n = e[i];
    return (0, t.jsxs)("div", {
      className:
        "relative isolate min-h-96 overflow-hidden rounded-2xl sm:min-h-112 lg:min-h-0",
      children: [
        e.map((e, n) => {
          let r = n === i;
          return (0, t.jsx)(
            l.motion.div,
            {
              animate: { opacity: +!!r, scale: r || s ? 1 : 1.06 },
              className: (0, a.cn)("absolute inset-0", r ? "z-10" : "z-0"),
              initial: !1,
              transition: { duration: s ? 0.2 : 0.7, ease: d.EASE_OUT },
              children: (0, t.jsx)(b.UseCasesPhoto, {
                decorative: !r,
                drift: r && !s,
                image: e.image,
                variant: n,
              }),
            },
            e.id,
          );
        }),
        (0, t.jsx)("div", {
          "aria-hidden": !0,
          className:
            "absolute inset-x-0 bottom-0 z-10 h-2/3 bg-linear-to-t from-black/45 to-transparent",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute inset-x-3 bottom-3 z-20 sm:inset-x-5 sm:bottom-5",
          children: (0, t.jsx)(r.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: (0, t.jsxs)(
              l.motion.figure,
              {
                animate: { opacity: 1, y: 0, scale: 1 },
                className:
                  "max-w-md rounded-2xl border border-border/60 bg-background/85 p-5 backdrop-blur-xl",
                exit: { opacity: 0, y: s ? 0 : -8, scale: 0.98 },
                initial: { opacity: 0, y: 24 * !s, scale: 0.98 },
                transition: s ? { duration: 0.2 } : d.SPRING_LAYOUT,
                children: [
                  (0, t.jsxs)("blockquote", {
                    className:
                      "text-pretty font-medium text-base leading-7 tracking-tight",
                    children: ["“", n.quote, "”"],
                  }),
                  (0, t.jsxs)("figcaption", {
                    className: "mt-5 flex items-center gap-3",
                    children: [
                      (0, t.jsx)("img", {
                        alt: n.person,
                        className: "size-10 rounded-full object-cover",
                        decoding: "async",
                        height: 40,
                        src: n.avatar,
                        width: 40,
                      }),
                      (0, t.jsxs)("span", {
                        children: [
                          (0, t.jsx)("span", {
                            className: "block font-medium text-sm",
                            children: n.person,
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "mt-0.5 block text-muted-foreground text-xs",
                            children: n.personRole,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              n.id,
            ),
          }),
        }),
      ],
    });
  }
  var w = e.i(18095),
    j = e.i(594121);
  function N({
    eyebrow: e = "Use cases",
    title: s = ["Made for the people", "moving the work forward."],
    description:
      n = "See how different teams use the same calm foundation to make clearer decisions, stay close to customers, and deliver work with confidence.",
    stories: r = y,
    defaultStoryId: l,
    ctaHref: o = "#",
    ctaLabel: c = "Find your use case",
    className: d,
  }) {
    let u = r.filter((e) => e.id).slice(0, 4),
      {
        activeIndex: m,
        activeStory: h,
        setActiveId: x,
      } = (0, w.useActiveStory)(u, l);
    return h
      ? (0, t.jsx)("section", {
          className: (0, a.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            d,
          ),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsx)(j.UseCasesHeader, {
                description: n,
                eyebrow: e,
                layout: "split",
                title: s,
              }),
              (0, t.jsx)(i.Tabs, {
                className: "mt-12 sm:mt-14",
                onValueChange: x,
                value: h.id,
                children: (0, t.jsx)("div", {
                  className:
                    "-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden",
                  children: (0, t.jsx)(i.TabsList, {
                    "aria-label": "Choose a team",
                    children: u.map((e) =>
                      (0, t.jsx)(
                        i.TabsTrigger,
                        { value: e.id, children: e.label },
                        e.id,
                      ),
                    ),
                  }),
                }),
              }),
              (0, t.jsxs)("article", {
                className:
                  "mt-4 grid gap-2 rounded-3xl border border-border/70 bg-background p-2 lg:min-h-136 lg:grid-cols-2",
                children: [
                  (0, t.jsx)(p, { ctaHref: o, ctaLabel: c, story: h }),
                  (0, t.jsx)(v, { activeIndex: m, stories: u }),
                ],
              }),
            ],
          }),
        })
      : null;
  }
  e.s(
    [
      "UseCasesRoleStoriesPreview",
      0,
      function () {
        return (0, t.jsx)(N, {});
      },
    ],
    384572,
  );
}
