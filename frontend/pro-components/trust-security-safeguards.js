// Module 681730
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(768877),
    r = e.i(456420);
  let a = {
    name: "database-backup",
    size: 24,
    node: [
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
      ["path", { d: "M3 12a9 3 0 0 0 5 2.69", key: "1ui2ym" }],
      ["path", { d: "M21 9.3V5", key: "6k6cib" }],
      ["path", { d: "M3 5v14a9 3 0 0 0 6.47 2.88", key: "i62tjy" }],
      ["path", { d: "M12 12v4h4", key: "1bxaet" }],
      [
        "path",
        {
          d: "M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16",
          key: "1f4ei9",
        },
      ],
    ],
  };
  a.node;
  let n = (0, r.default)(a);
  var s = e.i(647255),
    o = e.i(758925),
    l = e.i(972764),
    d = e.i(584026),
    c = e.i(532181),
    u = e.i(772328),
    p = e.i(824524),
    m = e.i(237581),
    y = e.i(647163),
    x = e.i(861158);
  let h = [
    {
      title: "Private by default",
      description:
        "Access stays scoped to the people and services that genuinely need it.",
      icon: l.LockKeyhole,
    },
    {
      title: "Strong identity controls",
      description:
        "Single sign-on, multi-factor authentication, and clear session policies.",
      icon: s.Fingerprint,
    },
    {
      title: "Managed encryption",
      description:
        "Modern encryption protects data while it moves and while it is stored.",
      icon: o.KeyRound,
    },
    {
      title: "Recoverable by design",
      description:
        "Regular backups and tested recovery plans keep important work available.",
      icon: n,
    },
  ];
  function g({
    eyebrow: e = "Security by design",
    title: r = ["Protection that stays", "quietly in the background."],
    description:
      a = "Security should support the work, not interrupt it. Every layer is designed to reduce risk while keeping ordinary moments simple.",
    safeguards: d = h,
    securityHref: b = "#",
    securityLabel: k = "Explore our security approach",
    className: v,
  }) {
    let w = (0, u.useReducedMotion)() ?? !1,
      j = d.slice(0, 4);
    return 0 === j.length
      ? null
      : (0, t.jsx)("section", {
          className: (0, y.cn)(
            "w-full overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-24 lg:px-8 lg:py-28",
            v,
          ),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-7xl",
            children: [
              (0, t.jsx)(x.TrustSectionHeading, {
                description: a,
                eyebrow: e,
                title: r,
              }),
              (0, t.jsxs)("div", {
                className:
                  "mt-14 grid items-stretch gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16",
                children: [
                  (0, t.jsx)(c.motion.div, {
                    className:
                      "relative min-h-[28rem] overflow-hidden rounded-3xl border border-border/65 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--foreground)_7%,transparent),transparent_68%)]",
                    initial: !w && { opacity: 0, filter: "blur(8px)", x: -18 },
                    transition: { duration: 0.62 * !w, ease: m.EASE_OUT },
                    viewport: { once: !0, margin: "-70px" },
                    whileInView: { opacity: 1, filter: "blur(0px)", x: 0 },
                    children: (0, t.jsx)(f, { reduceMotion: w }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex flex-col justify-between",
                    children: [
                      (0, t.jsx)("div", {
                        className: "border-border/70 border-y",
                        children: j.map((e, i) => {
                          let r =
                            e.icon ??
                            [l.LockKeyhole, s.Fingerprint, o.KeyRound, n][i];
                          return (0, t.jsxs)(
                            c.motion.article,
                            {
                              className: (0, y.cn)(
                                "grid gap-4 py-6 sm:grid-cols-[auto_0.72fr_1fr] sm:items-start sm:gap-6",
                                i > 0 && "border-border/60 border-t",
                              ),
                              initial: !w && {
                                opacity: 0,
                                filter: "blur(6px)",
                                y: 12,
                              },
                              transition: {
                                delay: 0.07 * i,
                                duration: 0.5 * !w,
                                ease: m.EASE_OUT,
                              },
                              viewport: { once: !0, margin: "-60px" },
                              whileInView: {
                                opacity: 1,
                                filter: "blur(0px)",
                                y: 0,
                              },
                              children: [
                                (0, t.jsx)("span", {
                                  className:
                                    "grid size-10 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground dark:bg-foreground/10",
                                  children: (0, t.jsx)(r, {
                                    "aria-hidden": !0,
                                    className: "size-4",
                                    strokeWidth: 1.7,
                                  }),
                                }),
                                (0, t.jsx)("h3", {
                                  className:
                                    "tracking-[-0.02em] sm:pt-2 text-xl font-medium",
                                  children: e.title,
                                }),
                                (0, t.jsx)("p", {
                                  className:
                                    "max-w-md text-pretty text-muted-foreground text-sm leading-6 sm:pt-1.5",
                                  children: e.description,
                                }),
                              ],
                            },
                            e.title,
                          );
                        }),
                      }),
                      (0, t.jsx)(c.motion.div, {
                        className: "mt-8",
                        initial: !w && { opacity: 0, y: 10 },
                        transition: {
                          delay: 0.32,
                          duration: 0.45 * !w,
                          ease: m.EASE_OUT,
                        },
                        viewport: { once: !0, margin: "-50px" },
                        whileInView: { opacity: 1, y: 0 },
                        children: (0, t.jsxs)(p.ButtonLink, {
                          href: b,
                          size: "md",
                          variant: "outline",
                          children: [
                            k,
                            (0, t.jsx)(i.ArrowRight, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
  }
  function f({ reduceMotion: e }) {
    return (0, t.jsxs)("div", {
      className: "absolute inset-0 grid place-items-center",
      children: [
        [0, 1, 2].map((i) =>
          (0, t.jsx)(
            c.motion.span,
            {
              animate: e
                ? void 0
                : { opacity: [0.18, 0.42, 0.18], scale: [1, 1.035, 1] },
              "aria-hidden": !0,
              className: "absolute rounded-full border border-border/70",
              style: { width: `${11 + 5 * i}rem`, height: `${11 + 5 * i}rem` },
              transition: {
                delay: 0.22 * i,
                duration: 4.8,
                ease: m.EASE_IN_OUT,
                repeat: 1 / 0,
              },
            },
            i,
          ),
        ),
        (0, t.jsx)(c.motion.div, {
          animate: e ? void 0 : { y: [0, -6, 0], rotate: [0, 1.5, 0] },
          className:
            "relative grid size-32 place-items-center border border-border/70 bg-background rounded-full",
          transition: { duration: 4.8, ease: m.EASE_IN_OUT, repeat: 1 / 0 },
          children: (0, t.jsx)(d.ShieldCheck, {
            "aria-hidden": !0,
            className: "size-12",
            strokeWidth: 1.35,
          }),
        }),
        (0, t.jsx)(c.motion.span, {
          animate: e ? void 0 : { x: [0, 4, 0] },
          className:
            "absolute top-[20%] right-[8%] rounded-full border border-border/65 bg-background/80 px-3 py-2 font-medium text-muted-foreground text-xs backdrop-blur-xl sm:right-[14%]",
          transition: { duration: 4.2, ease: m.EASE_IN_OUT, repeat: 1 / 0 },
          children: "Access verified",
        }),
        (0, t.jsx)(c.motion.span, {
          animate: e ? void 0 : { x: [0, -4, 0] },
          className:
            "absolute bottom-[20%] left-[8%] rounded-full border border-border/65 bg-background/80 px-3 py-2 font-medium text-muted-foreground text-xs backdrop-blur-xl sm:left-[14%]",
          transition: {
            delay: 0.4,
            duration: 4.2,
            ease: m.EASE_IN_OUT,
            repeat: 1 / 0,
          },
          children: "Data protected",
        }),
      ],
    });
  }
  e.s(
    [
      "TrustSecuritySafeguardsPreview",
      0,
      function () {
        return (0, t.jsx)(g, {});
      },
    ],
    681730,
  );
}
