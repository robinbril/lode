// Module 460692
{
  ("use strict");
  e.i(672681);
  var t = e.i(843476),
    n = e.i(772328),
    r = e.i(647163),
    i = e.i(899941);
  let a = `
  @keyframes beui-logo-column-scroll {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(0, -50%, 0); }
  }

  .beui-logo-column:hover .beui-logo-column-track {
    animation-play-state: paused;
  }
`;
  e.s(
    [
      "LogoCloudColumns",
      0,
      function ({
        eyebrow: e = "In good company",
        title: s = "A living field of teams building what comes next.",
        subtext:
          o = "Independent studios, growing products, and global platforms use the same foundation without ending up with the same design.",
        brands: l = i.DEFAULT_LOGO_CLOUD_BRANDS,
        columns: c = 4,
        className: m,
      }) {
        let d = (0, n.useReducedMotion)(),
          u = Math.min(Math.max(1, c), Math.max(1, l.length));
        if (0 === l.length) return null;
        let g = Array.from({ length: u }, (e, t) =>
          l.filter((e, n) => n % u === t),
        );
        return (0, t.jsxs)("section", {
          className: (0, r.cn)("w-full bg-background px-4 py-20 sm:px-8", m),
          children: [
            (0, t.jsx)("style", { children: a }),
            (0, t.jsxs)("div", {
              className:
                "mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end",
              children: [
                (0, t.jsxs)("div", {
                  className: "max-w-lg pb-2",
                  children: [
                    e
                      ? (0, t.jsx)("p", {
                          className:
                            "font-medium text-muted-foreground text-xs uppercase tracking-[0.16em]",
                          children: e,
                        })
                      : null,
                    s
                      ? (0, t.jsx)("h2", {
                          className:
                            "mt-4 text-balance text-foreground leading-tight tracking-[-0.04em] text-4xl font-medium",
                          children: s,
                        })
                      : null,
                    o
                      ? (0, t.jsx)("p", {
                          className:
                            "mt-5 max-w-md text-pretty text-muted-foreground text-sm leading-7",
                          children: o,
                        })
                      : null,
                  ],
                }),
                (0, t.jsx)("div", {
                  className:
                    "grid h-[420px] grid-cols-2 overflow-hidden border-border border-y [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] sm:h-[380px] sm:[grid-template-columns:repeat(var(--logo-columns),minmax(0,1fr))]",
                  style: { "--logo-columns": u },
                  children: g.map((e, n) =>
                    (0, t.jsx)(
                      "div",
                      {
                        className:
                          "beui-logo-column group overflow-hidden border-border border-l odd:border-l-0 hover:bg-muted/20 sm:odd:border-l sm:first:border-l-0",
                        children: (0, t.jsx)("div", {
                          className:
                            "beui-logo-column-track will-change-transform",
                          style: {
                            animationName: d
                              ? "none"
                              : "beui-logo-column-scroll",
                            animationDuration: `${22 + 3 * n}s`,
                            animationTimingFunction: "linear",
                            animationIterationCount: "infinite",
                            animationDirection:
                              n % 2 == 0 ? "normal" : "reverse",
                          },
                          children: [0, 1].map((n) =>
                            (0, t.jsx)(
                              "div",
                              {
                                "aria-hidden": 1 === n || void 0,
                                children: e.map((e) =>
                                  (0, t.jsx)(
                                    "div",
                                    {
                                      className:
                                        "flex h-[6.5rem] items-center border-border/70 border-b px-3 sm:px-5",
                                      children: (0, t.jsx)(i.LogoCloudMark, {
                                        brand: e,
                                        className:
                                          "text-muted-foreground transition-[color,transform] duration-300 group-hover:text-foreground hover:translate-x-1",
                                        iconClassName: "size-4 sm:size-5",
                                        nameClassName: "text-sm sm:text-base",
                                      }),
                                    },
                                    `${n}-${e.name}`,
                                  ),
                                ),
                              },
                              n,
                            ),
                          ),
                        }),
                      },
                      e.map((e) => e.name).join("-"),
                    ),
                  ),
                }),
              ],
            }),
          ],
        });
      },
    ],
    663658,
  );
  var s = e.i(342982),
    o = e.i(360693),
    l = e.i(314381),
    c = e.i(564346),
    m = e.i(952916),
    d = e.i(80248),
    u = e.i(864867),
    g = e.i(2969),
    h = e.i(13285),
    x = e.i(594886),
    p = e.i(241732),
    f = e.i(844762),
    y = e.i(88653),
    b = e.i(532181),
    v = e.i(271645),
    j = e.i(237581);
  let w = [
    { name: "Northwind", icon: g.Hexagon },
    { name: "Relay", icon: f.Triangle },
    { name: "Cortex", icon: s.Aperture },
    { name: "Ledger", icon: l.Box },
    { name: "Beacon", icon: u.Gem },
    { name: "Stacks", icon: m.Command },
    { name: "Mosaic", icon: x.Octagon },
    { name: "Pulse", icon: c.Circle },
    { name: "Quartz", icon: d.Diamond },
    { name: "Vellum", icon: h.Layers },
    { name: "Helix", icon: o.Atom },
    { name: "Atlas", icon: p.Orbit },
  ];
  function k({ logo: e }) {
    if (e?.imageSrc)
      return (0, t.jsx)("img", {
        src: e.imageSrc,
        alt: "",
        "aria-hidden": !0,
        className: "size-6 rounded-full object-contain",
      });
    let n = e?.icon;
    return n ? (0, t.jsx)(n, { className: "size-5", strokeWidth: 1.75 }) : null;
  }
  e.s(
    [
      "LogoCloudGrid",
      0,
      function ({
        title: e = "The fastest teams build with beUI",
        subtext:
          i = "From seed-stage startups to platform teams shipping at scale.",
        logos: a = w,
        slots: s = 8,
        className: o,
      }) {
        let l = (0, n.useReducedMotion)(),
          c = Math.min(s, a.length),
          [m, d] = (0, v.useState)(0),
          u = (0, v.useRef)(!1),
          g = Array.from({ length: c }, (e, t) => (m + t) % a.length);
        return (
          (0, v.useEffect)(() => {
            if (l || a.length <= c) return;
            let e = setInterval(() => {
              u.current || d((e) => (e + c) % a.length);
            }, 3400);
            return () => clearInterval(e);
          }, [l, a.length, c]),
          (0, t.jsx)("section", {
            className: (0, r.cn)("w-full px-4 py-16 sm:px-8", o),
            children: (0, t.jsxs)("div", {
              className: "mx-auto w-full max-w-5xl",
              children: [
                e
                  ? (0, t.jsxs)("div", {
                      className: "mx-auto max-w-xl text-center",
                      children: [
                        (0, t.jsx)("h2", {
                          className:
                            "text-balance font-sans text-foreground leading-tight text-4xl font-medium",
                          children: e,
                        }),
                        i
                          ? (0, t.jsx)("p", {
                              className:
                                "mt-3 text-pretty text-muted-foreground text-sm leading-7",
                              children: i,
                            })
                          : null,
                      ],
                    })
                  : null,
                (0, t.jsx)("div", {
                  className:
                    "mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-border/60 sm:grid-cols-4",
                  onPointerEnter: () => {
                    u.current = !0;
                  },
                  onPointerLeave: () => {
                    u.current = !1;
                  },
                  children: g.map((e, n) =>
                    (0, t.jsx)(
                      b.motion.div,
                      {
                        initial: !l && { opacity: 0, y: 12 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: !0, margin: "-40px" },
                        transition: l
                          ? void 0
                          : {
                              duration: 0.4,
                              ease: j.EASE_OUT,
                              delay: Math.min(0.05 * n, 0.3),
                            },
                        className:
                          "group -mt-px -ml-px relative flex h-[5.5rem] items-center justify-center overflow-hidden border-border/60 border-t border-l transition-colors hover:bg-muted/40",
                        children: (0, t.jsx)(y.AnimatePresence, {
                          mode: "popLayout",
                          initial: !1,
                          children: (0, t.jsxs)(
                            b.motion.span,
                            {
                              initial: !l && {
                                y: 16,
                                opacity: 0,
                                filter: "blur(7px)",
                              },
                              animate: {
                                y: 0,
                                opacity: 1,
                                filter: "blur(0px)",
                              },
                              exit: l
                                ? { opacity: 0 }
                                : { y: -16, opacity: 0, filter: "blur(7px)" },
                              transition: l
                                ? { duration: 0 }
                                : { duration: 0.7, ease: j.EASE_OUT },
                              className:
                                "flex items-center gap-2.5 text-muted-foreground/75 transition-colors group-hover:text-foreground",
                              children: [
                                (0, t.jsx)(k, { logo: a[e] }),
                                (0, t.jsx)("span", {
                                  className:
                                    "font-semibold text-lg tracking-tight",
                                  children: a[e]?.name,
                                }),
                              ],
                            },
                            e,
                          ),
                        }),
                      },
                      n,
                    ),
                  ),
                }),
              ],
            }),
          })
        );
      },
    ],
    705324,
  );
  var N = e.i(676662),
    C = e.i(387652),
    A = e.i(887652);
  let L = [
    { name: "Northwind", icon: g.Hexagon },
    { name: "Relay", icon: f.Triangle },
    { name: "Cortex", icon: s.Aperture },
    { name: "Ledger", icon: l.Box },
    { name: "Beacon", icon: u.Gem },
    { name: "Stacks", icon: m.Command },
    { name: "Mosaic", icon: x.Octagon },
    { name: "Pulse", icon: c.Circle },
  ];
  function M({ logos: e, paused: n, speed: r }) {
    let i = (0, A.useMotionValue)(0),
      a = (0, v.useRef)(null),
      s = (0, v.useRef)(0);
    ((0, v.useEffect)(() => {
      let e = () => {
        a.current && (s.current = a.current.scrollWidth / 2);
      };
      return (
        e(),
        window.addEventListener("resize", e),
        () => window.removeEventListener("resize", e)
      );
    }, [e]),
      (0, N.useAnimationFrame)((e, t) => {
        if (n) return;
        let a = s.current;
        if (!a) return;
        let o = i.get() - (r * t) / 1e3;
        (o <= -a && (o += a), i.set(o));
      }));
    let o = [...e, ...e];
    return (0, t.jsx)("div", {
      ref: a,
      className: "flex w-max",
      children: (0, t.jsx)(b.motion.div, {
        style: { x: i },
        className: "flex w-max items-center gap-12 pr-12",
        children: o.map((e, n) => (0, t.jsx)(z, { logo: e }, `${e.name}-${n}`)),
      }),
    });
  }
  function z({ logo: e }) {
    let n = e.icon;
    return (0, t.jsxs)("span", {
      className:
        "flex shrink-0 items-center gap-2 text-muted-foreground/70 transition-colors hover:text-foreground",
      children: [
        (0, t.jsx)(n, { className: "size-5", strokeWidth: 1.75 }),
        (0, t.jsx)("span", {
          className: "font-semibold text-lg tracking-tight",
          children: e.name,
        }),
      ],
    });
  }
  (e.s(
    [
      "LogoCloudMarquee",
      0,
      function ({
        eyebrow: e = "Trusted by teams shipping with beUI",
        logos: i = L,
        className: a,
      }) {
        let s = (0, n.useReducedMotion)(),
          o = (0, v.useRef)(null),
          l = (0, C.useInView)(o, { margin: "-10% 0px" }),
          [c, m] = (0, v.useState)(!1);
        return (0, t.jsx)("section", {
          ref: o,
          className: (0, r.cn)("w-full px-4 py-16 sm:px-8", a),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              e
                ? (0, t.jsx)("p", {
                    className:
                      "text-center font-medium text-muted-foreground text-sm",
                    children: e,
                  })
                : null,
              (0, t.jsx)("div", {
                className:
                  "relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
                onPointerEnter: () => m(!0),
                onPointerLeave: () => m(!1),
                children: (0, t.jsx)(M, {
                  logos: i,
                  paused: !!s || !l || c,
                  speed: 26,
                }),
              }),
            ],
          }),
        });
      },
    ],
    460692,
  ),
    e.s([], 134105));
}
