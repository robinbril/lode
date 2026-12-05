// Module 156935
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(768877),
    s = e.i(532181),
    a = e.i(772328),
    n = e.i(271645),
    r = e.i(824524),
    l = e.i(237581),
    o = e.i(126358),
    c = e.i(647163),
    d = e.i(608755);
  function u({ story: e, index: i, distance: n, onSelect: o }) {
    let c = (0, a.useReducedMotion)() ?? !1,
      m = 0 === n;
    return (0, t.jsxs)(s.motion.div, {
      animate: c
        ? { opacity: +!!m }
        : {
            x: `${30 * n}%`,
            y: 28 * Math.abs(n),
            rotate: 5 * n,
            scale: m ? 1 : 0.86,
            opacity: 1,
          },
      className:
        "absolute flex w-4/5 max-w-sm flex-col rounded-3xl border border-border/70 bg-background p-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
      initial: !c && { opacity: 0, y: 48, rotate: 8 * n },
      style: { zIndex: m ? 30 : 20 - Math.abs(n) },
      transition: c ? { duration: 0.2 } : l.SPRING_LAYOUT,
      children: [
        (0, t.jsxs)(s.motion.div, {
          animate: { opacity: m ? 1 : 0.55 },
          className: "flex flex-col",
          initial: !1,
          transition: { duration: 0.3 },
          children: [
            (0, t.jsxs)("div", {
              className: "relative h-40 overflow-hidden rounded-2xl sm:h-48",
              children: [
                (0, t.jsx)(d.UseCasesPhoto, {
                  drift: m && !c,
                  image: e.image,
                  variant: i,
                }),
                (0, t.jsx)("span", {
                  className:
                    "absolute top-3 left-3 rounded-full bg-background/85 px-2.5 py-1 font-medium text-foreground text-xs backdrop-blur-md",
                  children: e.label,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "px-4 pt-5 pb-4 sm:px-5",
              children: [
                (0, t.jsx)("h3", {
                  className:
                    "text-balance font-medium text-xl leading-snug tracking-tight",
                  children: e.title,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-3 line-clamp-3 text-pretty text-muted-foreground text-sm leading-6",
                  children: e.description,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-5 border-border/70 border-t pt-4 font-medium text-sm",
                  children: e.note,
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)(r.Button, {
          "aria-label": e.title,
          "aria-pressed": m,
          className:
            "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
          onClick: o,
          type: "button",
          variant: "plain",
          whileHover: void 0,
          whileTap: void 0,
        }),
      ],
    });
  }
  var m = e.i(690141);
  let p = [
    {
      id: "listen",
      label: "Listen closely",
      title: "Bring the real customer voice into the room",
      description:
        "Keep the words, examples, and small details that reveal what people actually need instead of reducing everything to a line in a backlog.",
      note: "A better brief begins with the full story",
      image: {
        src: (0, m.unsplash)("1556157382-97eda2d62296", 900, 600),
        alt: "A smiling man sharing feedback in a warmly lit cafe",
      },
    },
    {
      id: "shape",
      label: "Shape together",
      title: "Give every collaborator the same starting point",
      description:
        "Make the intent easy to see so feedback can sharpen the idea rather than pulling it in three different directions.",
      note: "Shared context makes better feedback possible",
      image: {
        src: (0, m.unsplash)("1521737711867-e3b97375f902", 900, 600),
        alt: "A team working through an idea together on laptops around a wooden table",
      },
    },
    {
      id: "remember",
      label: "Remember why",
      title: "Leave a useful story behind every finished decision",
      description:
        "Connect the result back to the need that shaped it, making the next iteration easier for everyone who arrives later.",
      note: "The work stays understandable after launch",
      image: {
        src: (0, m.unsplash)("1497366811353-6870744d04b2", 900, 600),
        alt: "A quiet meeting room filled with morning light after the work is done",
      },
    },
  ];
  function h({
    labels: e,
    activeIndex: i,
    progress: a,
    autoplay: n,
    onSelect: l,
    className: o,
  }) {
    return (0, t.jsxs)("fieldset", {
      className: (0, c.cn)(
        "m-0 grid min-w-0 auto-cols-fr grid-flow-col gap-2 border-0 p-0",
        o,
      ),
      children: [
        (0, t.jsx)("legend", { className: "sr-only", children: "Stories" }),
        e.map((e, o) => {
          let d = o === i;
          return (0, t.jsxs)(
            r.Button,
            {
              "aria-current": d ? "true" : void 0,
              className:
                "group flex min-w-0 flex-col items-stretch gap-2 py-2 text-left",
              onClick: () => l(o),
              type: "button",
              variant: "plain",
              whileHover: void 0,
              whileTap: void 0,
              children: [
                (0, t.jsx)("span", {
                  className:
                    "relative block h-1 overflow-hidden rounded-full bg-border",
                  children: (0, t.jsx)(s.motion.span, {
                    className:
                      "absolute inset-0 origin-left rounded-full bg-foreground",
                    style: { scaleX: d ? (n ? a : 1) : +(o < i) },
                  }),
                }),
                (0, t.jsx)("span", {
                  className: (0, c.cn)(
                    "block truncate font-medium text-xs transition-colors",
                    d
                      ? "text-foreground"
                      : "text-muted-foreground group-hover:text-foreground",
                  ),
                  children: e,
                }),
              ],
            },
            e,
          );
        }),
      ],
    });
  }
  var f = e.i(18095),
    x = e.i(594121);
  function g({
    eyebrow: e = "Use cases",
    title: m = ["The moments that matter", "deserve the full story."],
    description:
      b = "Move through three familiar situations to see how clearer context changes not only the work, but the way people experience making it together.",
    stories: y = p,
    defaultStoryId: v,
    ctaHref: w = "#",
    ctaLabel: j = "Explore the stories",
    autoPlay: N = !0,
    interval: k = 5200,
    className: S,
  }) {
    let A = y.filter((e) => e.id).slice(0, 3),
      I = (0, n.useRef)(null),
      T = (0, a.useReducedMotion)() ?? !1,
      {
        activeIndex: E,
        setActiveId: R,
        selectIndex: P,
      } = (0, f.useActiveStory)(A, v),
      _ = (0, o.useAutoplayProgress)({
        ref: I,
        activeIndex: E,
        count: A.length,
        enabled: N,
        interval: k,
        onAdvance: P,
      });
    return 0 === A.length
      ? null
      : (0, t.jsx)("section", {
          className: (0, c.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            S,
          ),
          ref: I,
          children: (0, t.jsxs)("div", {
            className:
              "mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-5 lg:gap-16",
            children: [
              (0, t.jsx)(x.UseCasesHeader, {
                action: (0, t.jsxs)(r.ButtonLink, {
                  href: w,
                  size: "md",
                  variant: "secondary",
                  children: [
                    j,
                    (0, t.jsx)(i.ArrowRight, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  ],
                }),
                className: "lg:col-span-2",
                description: b,
                eyebrow: e,
                title: m,
              }),
              (0, t.jsxs)("div", {
                className: "min-w-0 lg:col-span-3",
                ..._.holdHandlers,
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "relative isolate h-136 overflow-hidden rounded-3xl border border-border/70 bg-background sm:h-144",
                    children: [
                      (0, t.jsx)("div", {
                        "aria-hidden": !0,
                        className: "absolute inset-0 -z-10",
                        children: A.map((e, i) =>
                          (0, t.jsx)(
                            s.motion.div,
                            {
                              animate: { opacity: 0.45 * (i === E) },
                              className: "absolute inset-0 scale-125 blur-3xl",
                              initial: !1,
                              transition: {
                                duration: T ? 0.2 : 0.9,
                                ease: l.EASE_OUT,
                              },
                              children: (0, t.jsx)(d.UseCasesPhoto, {
                                decorative: !0,
                                image: e.image,
                              }),
                            },
                            e.id,
                          ),
                        ),
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "absolute inset-0 flex items-center justify-center p-5 sm:p-8",
                        children: A.map((e, i) =>
                          (0, t.jsx)(
                            u,
                            {
                              distance: i - E,
                              index: i,
                              onSelect: () => R(e.id),
                              story: e,
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                  (0, t.jsx)(h, {
                    activeIndex: E,
                    autoplay: _.available,
                    className: "mt-4",
                    labels: A.map((e) => e.label),
                    onSelect: P,
                    progress: _.progress,
                  }),
                ],
              }),
            ],
          }),
        });
  }
  e.s(
    [
      "UseCasesStoryCollagePreview",
      0,
      function () {
        return (0, t.jsx)(g, {});
      },
    ],
    156935,
  );
}
