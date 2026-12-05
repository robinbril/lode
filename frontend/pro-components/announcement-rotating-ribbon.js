// Module 590163
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(768877),
    i = e.i(263676),
    r = e.i(88653),
    a = e.i(532181),
    s = e.i(271645),
    l = e.i(824524),
    o = e.i(237581),
    c = e.i(647163),
    u = e.i(386062);
  let d = [
    {
      label: "New release",
      title: "The summer collection is ready to explore",
      href: "#",
      linkLabel: "See what is new",
    },
    {
      label: "Early access",
      title: "Join the first group shaping our next chapter",
      href: "#",
      linkLabel: "Request an invite",
    },
    {
      label: "Live session",
      title: "A practical conversation about calmer product work",
      href: "#",
      linkLabel: "Save your place",
    },
  ];
  function m({
    announcements: e = d,
    autoPlay: f = !0,
    interval: h = 5200,
    dismissible: g = !0,
    onDismiss: x,
    className: b,
  }) {
    let p = e.slice(0, 5),
      [v, y] = (0, s.useState)(!0),
      {
        activeIndex: w,
        containerRef: k,
        reduceMotion: j,
        shouldPlay: E,
      } = (0, u.useAnnouncementCycle)({
        autoPlay: f,
        count: p.length,
        interval: h,
      }),
      N = p[w];
    return N
      ? (0, t.jsx)("div", {
          className: (0, c.cn)("w-full bg-background", b),
          ref: k,
          children: (0, t.jsx)(r.AnimatePresence, {
            initial: !1,
            children: v
              ? (0, t.jsxs)(a.motion.aside, {
                  animate: { height: "auto", opacity: 1 },
                  "aria-label": "Announcements",
                  className:
                    "relative overflow-hidden bg-foreground text-background",
                  exit: { height: 0, opacity: 0 },
                  initial: !j && { height: 0, opacity: 0 },
                  transition: { duration: 0.45 * !j, ease: o.EASE_OUT },
                  children: [
                    (0, t.jsx)(a.motion.span, {
                      animate: E
                        ? {
                            transform: [
                              "translate3d(-140%,0,0)",
                              "translate3d(280%,0,0)",
                            ],
                          }
                        : void 0,
                      "aria-hidden": !0,
                      className:
                        "pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-background/8 blur-2xl",
                      transition: {
                        duration: 6,
                        ease: "linear",
                        repeat: 1 / 0,
                        repeatDelay: 1.5,
                      },
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "relative mx-auto flex min-h-16 w-full max-w-7xl items-center gap-3 px-4 py-3 pr-14 sm:px-6 sm:pr-16 lg:px-8",
                      children: [
                        (0, t.jsx)("div", {
                          "aria-live": "polite",
                          className:
                            "flex min-w-0 flex-1 items-center justify-center gap-3",
                          children: (0, t.jsx)(r.AnimatePresence, {
                            initial: !1,
                            mode: "wait",
                            children: (0, t.jsxs)(
                              a.motion.div,
                              {
                                animate: {
                                  opacity: 1,
                                  filter: "blur(0px)",
                                  y: 0,
                                },
                                className:
                                  "flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:text-left",
                                exit: j
                                  ? { opacity: 0 }
                                  : { opacity: 0, filter: "blur(6px)", y: -8 },
                                initial: !j && {
                                  opacity: 0,
                                  filter: "blur(6px)",
                                  y: 8,
                                },
                                transition: {
                                  duration: 0.38 * !j,
                                  ease: o.EASE_OUT,
                                },
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "shrink-0 rounded-full bg-background/12 px-2.5 py-1 font-medium text-xs",
                                    children: N.label,
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "text-pretty font-medium text-sm leading-5",
                                    children: N.title,
                                  }),
                                  (0, t.jsxs)(l.ButtonLink, {
                                    className:
                                      "shrink-0 border-background/20 bg-background/10 px-2.5 text-background hover:bg-background/15 rounded-full h-9",
                                    href: N.href,
                                    size: "sm",
                                    variant: "outline",
                                    children: [
                                      N.linkLabel,
                                      (0, t.jsx)(n.ArrowRight, {
                                        "aria-hidden": !0,
                                        className: "size-3.5",
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              `${N.label}-${N.title}`,
                            ),
                          }),
                        }),
                        g
                          ? (0, t.jsx)(l.Button, {
                              "aria-label": "Dismiss announcements",
                              className:
                                "absolute right-3 size-9 text-background/65 hover:bg-background/10 hover:text-background sm:right-5 rounded-full h-9",
                              onClick: function () {
                                (y(!1), x?.());
                              },
                              size: "icon",
                              variant: "ghost",
                              children: (0, t.jsx)(i.X, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            })
                          : null,
                      ],
                    }),
                  ],
                })
              : null,
          }),
        })
      : null;
  }
  e.s(
    [
      "AnnouncementRotatingRibbonPreview",
      0,
      function () {
        return (0, t.jsx)(m, {});
      },
    ],
    590163,
  );
}
