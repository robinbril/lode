// Module 675988
{
  ("use strict");
  var a = e.i(843476),
    i = e.i(894106),
    r = e.i(768877),
    n = e.i(263676),
    t = e.i(88653),
    s = e.i(532181),
    l = e.i(772328),
    o = e.i(271645),
    c = e.i(824524),
    m = e.i(550146),
    u = e.i(237581),
    d = e.i(647163);
  let h = [
    "Meet the August collection",
    "New blocks for brighter launches",
    "Every release is ready to explore",
  ];
  function f({
    messages: e = h,
    href: p = "#",
    linkLabel: x = "View the collection",
    speed: g = 24,
    dismissible: b = !0,
    onDismiss: v,
    className: y,
  }) {
    let [k, j] = (0, o.useState)(!0),
      w = (0, l.useReducedMotion)() ?? !1,
      N = e.filter(Boolean).slice(0, 6),
      _ = Array.from({ length: 3 }, (e, a) =>
        N.map((e, i) => ({ hidden: a > 0, key: `${a}-${i}`, message: e })),
      ).flat();
    return 0 === N.length
      ? null
      : (0, a.jsx)(t.AnimatePresence, {
          initial: !1,
          children: k
            ? (0, a.jsx)(s.motion.aside, {
                animate: { height: "auto", opacity: 1 },
                "aria-label": "Announcement",
                className: (0, d.cn)(
                  "relative isolate w-full overflow-hidden",
                  y,
                ),
                exit: w ? { opacity: 0 } : { height: 0, opacity: 0 },
                initial: !w && { height: 0, opacity: 0 },
                transition: { duration: 0.4 * !w, ease: u.EASE_OUT },
                children: (0, a.jsx)(i.BorderBeam, {
                  active: !w,
                  borderRadius: 0,
                  className: "w-full",
                  colorVariant: "colorful",
                  duration: 3.8,
                  saturation: 1,
                  size: "md",
                  strength: 0.68,
                  theme: "auto",
                  children: (0, a.jsxs)("div", {
                    className:
                      "relative flex min-h-14 items-center gap-3 bg-background px-3 sm:px-4",
                    children: [
                      (0, a.jsx)(m.Marquee, {
                        className: "min-w-0 flex-1",
                        fade: !0,
                        gap: "1.5rem",
                        pauseOnHover: !1,
                        speed: g,
                        children: _.map(({ hidden: e, key: i, message: n }) =>
                          (0, a.jsxs)(
                            "span",
                            {
                              "aria-hidden": e,
                              className:
                                "flex items-center gap-2.5 whitespace-nowrap font-medium text-xs text-foreground tracking-[-0.01em] sm:text-sm",
                              children: [
                                n,
                                (0, a.jsx)(r.ArrowRight, {
                                  "aria-hidden": !0,
                                  className: "size-4 text-foreground/55",
                                }),
                              ],
                            },
                            i,
                          ),
                        ),
                      }),
                      (0, a.jsxs)(c.ButtonLink, {
                        className:
                          "shrink-0 border-border/60 bg-secondary px-3 rounded-full h-9",
                        href: p,
                        size: "sm",
                        variant: "secondary",
                        children: [
                          x,
                          (0, a.jsx)(r.ArrowRight, {
                            "aria-hidden": !0,
                            className: "size-3.5",
                          }),
                        ],
                      }),
                      b
                        ? (0, a.jsx)(c.Button, {
                            "aria-label": "Dismiss announcement",
                            className: "size-9 shrink-0 rounded-full h-9",
                            onClick: function () {
                              (j(!1), v?.());
                            },
                            size: "icon",
                            variant: "ghost",
                            children: (0, a.jsx)(n.X, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          })
                        : null,
                    ],
                  }),
                }),
              })
            : null,
        });
  }
  e.s(
    [
      "AnnouncementGradientMarqueePreview",
      0,
      function () {
        return (0, a.jsx)(f, {});
      },
    ],
    675988,
  );
}
