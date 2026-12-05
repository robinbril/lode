// Module 621883
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(711241),
    n = e.i(768877),
    a = e.i(375775),
    s = e.i(129768),
    r = e.i(282625),
    l = e.i(165489),
    o = e.i(263676),
    c = e.i(88653),
    d = e.i(532181),
    u = e.i(271645),
    h = e.i(824524),
    m = e.i(237581),
    f = e.i(647163),
    p = e.i(386062);
  let g = [
    {
      label: "Just launched",
      title: "A new collection for the way your team works now",
      description:
        "Explore a thoughtful set of releases shaped around clearer decisions and calmer collaboration.",
      href: "#",
      linkLabel: "Explore the collection",
      icon: l.Megaphone,
    },
    {
      label: "Community gathering",
      title: "An evening for people building with care",
      description:
        "Join a small live conversation about the choices that make digital products feel considered.",
      href: "#",
      linkLabel: "Reserve a seat",
      icon: s.CalendarDays,
    },
    {
      label: "A thank-you gift",
      title: "Something special for our earliest supporters",
      description:
        "A limited collection is waiting for the people who helped make the first chapter possible.",
      href: "#",
      linkLabel: "Open your gift",
      icon: r.Gift,
    },
  ];
  function x({
    announcements: e = g,
    autoPlay: v = !0,
    interval: y = 4600,
    dismissible: b = !0,
    onDismiss: k,
    className: w,
  }) {
    let j = e.slice(0, 3),
      [M, N] = (0, u.useState)(!0),
      {
        activeIndex: z,
        containerRef: A,
        reduceMotion: C,
        setActiveIndex: E,
      } = (0, p.useAnnouncementCycle)({
        autoPlay: v,
        count: j.length,
        interval: y,
      });
    if (0 === j.length) return null;
    function S() {
      (N(!1), k?.());
    }
    function I() {
      E((e) => (e - 1 + j.length) % j.length);
    }
    function L() {
      E((e) => (e + 1) % j.length);
    }
    return (0, t.jsx)("div", {
      className: (0, f.cn)(
        "w-full bg-background px-4 py-14 sm:px-6 lg:px-8",
        w,
      ),
      ref: A,
      children: (0, t.jsx)(c.AnimatePresence, {
        initial: !1,
        children: M
          ? (0, t.jsx)(d.motion.aside, {
              animate: { height: "auto", opacity: 1 },
              "aria-label": "Announcements",
              className: "mx-auto w-full max-w-4xl overflow-hidden",
              exit: { height: 0, opacity: 0 },
              initial: !C && { height: 0, opacity: 0 },
              transition: { duration: 0.45 * !C, ease: m.EASE_OUT },
              children: (0, t.jsx)("div", {
                className: "relative h-[20rem] sm:h-[15rem]",
                children: j.map((e, c) => {
                  let u = (c - z + j.length) % j.length,
                    p = 0 === u,
                    g = e.icon ?? [l.Megaphone, s.CalendarDays, r.Gift][c];
                  return (0, t.jsxs)(
                    d.motion.article,
                    {
                      animate: C
                        ? { opacity: p ? 1 : 0.55 }
                        : {
                            x: 5 * u,
                            y: 13 * u,
                            scale: 1 - 0.04 * u,
                            opacity: 1 - 0.2 * u,
                          },
                      className: (0, f.cn)(
                        "absolute inset-x-0 top-0 min-h-[17.5rem] origin-top overflow-hidden rounded-3xl border border-border/70 bg-background p-5 sm:min-h-[12rem] sm:p-6",
                        !p &&
                          "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-inset",
                      ),
                      initial: !C && { opacity: 0, y: 22, scale: 0.96 },
                      style: { zIndex: 30 - u },
                      transition: C ? { duration: 0 } : m.SPRING_LAYOUT,
                      children: [
                        p
                          ? null
                          : (0, t.jsx)(h.Button, {
                              variant: "plain",
                              "aria-label": `Show announcement: ${e.title}`,
                              className:
                                "absolute inset-0 cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                              onClick: () => E(c),
                              type: "button",
                            }),
                        (0, t.jsxs)("div", {
                          "aria-hidden": !p,
                          "aria-live": p ? "polite" : void 0,
                          className:
                            "relative flex min-h-[13.5rem] flex-col sm:min-h-[9rem]",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "flex items-center gap-3 pr-12",
                              children: [
                                (0, t.jsx)("span", {
                                  className:
                                    "grid size-10 shrink-0 place-items-center rounded-full bg-foreground/[0.07] text-foreground/65 dark:bg-foreground/10",
                                  children: (0, t.jsx)(g, {
                                    "aria-hidden": !0,
                                    className: "size-4.5",
                                    strokeWidth: 1.7,
                                  }),
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "font-medium text-muted-foreground text-xs",
                                  children: e.label,
                                }),
                                (0, t.jsxs)("p", {
                                  className:
                                    "ml-auto font-medium text-muted-foreground text-xs tabular-nums",
                                  children: [c + 1, " of ", j.length],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className:
                                "mt-5 min-w-0 flex-1 sm:grid sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("h3", {
                                      className:
                                        "max-w-xl text-balance leading-[1.05] tracking-[-0.04em] text-xl font-medium",
                                      children: e.title,
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-3 max-w-2xl text-pretty text-muted-foreground text-sm leading-6",
                                      children: e.description,
                                    }),
                                  ],
                                }),
                                p
                                  ? (0, t.jsxs)("div", {
                                      className:
                                        "mt-5 flex shrink-0 items-center gap-2 sm:mt-0",
                                      children: [
                                        (0, t.jsxs)(h.ButtonLink, {
                                          href: e.href,
                                          size: "md",
                                          variant: "secondary",
                                          children: [
                                            e.linkLabel,
                                            (0, t.jsx)(a.ArrowUpRight, {
                                              "aria-hidden": !0,
                                              className: "size-4",
                                            }),
                                          ],
                                        }),
                                        j.length > 1
                                          ? (0, t.jsxs)("div", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                (0, t.jsx)(h.Button, {
                                                  "aria-label":
                                                    "Show previous announcement",
                                                  className:
                                                    "size-9 rounded-full h-9",
                                                  onClick: I,
                                                  size: "icon",
                                                  variant: "ghost",
                                                  children: (0, t.jsx)(
                                                    i.ArrowLeft,
                                                    {
                                                      "aria-hidden": !0,
                                                      className: "size-4",
                                                    },
                                                  ),
                                                }),
                                                (0, t.jsx)(h.Button, {
                                                  "aria-label":
                                                    "Show next announcement",
                                                  className:
                                                    "size-9 rounded-full h-9",
                                                  onClick: L,
                                                  size: "icon",
                                                  variant: "ghost",
                                                  children: (0, t.jsx)(
                                                    n.ArrowRight,
                                                    {
                                                      "aria-hidden": !0,
                                                      className: "size-4",
                                                    },
                                                  ),
                                                }),
                                              ],
                                            })
                                          : null,
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        }),
                        b && p
                          ? (0, t.jsx)(h.Button, {
                              "aria-label": "Dismiss announcements",
                              className:
                                "absolute top-3 right-3 size-9 sm:top-4 sm:right-4 rounded-full h-9",
                              onClick: S,
                              size: "icon",
                              variant: "ghost",
                              children: (0, t.jsx)(o.X, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            })
                          : null,
                      ],
                    },
                    `${e.label}-${e.title}`,
                  );
                }),
              }),
            })
          : null,
      }),
    });
  }
  e.s(
    [
      "AnnouncementStackedCardsPreview",
      0,
      function () {
        return (0, t.jsx)(x, {});
      },
    ],
    621883,
  );
}
