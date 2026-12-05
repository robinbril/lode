// Module 895007
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(532181),
    a = e.i(387652),
    n = e.i(772328),
    s = e.i(271645),
    o = e.i(647163);
  let i = {
    eyebrow: "Lumen auto-grade",
    title: "One pass fixes the whole frame.",
    description:
      "Lumen reads light, haze, and white balance, then grades every pixel in a single step. Drag the divider to see what changes.",
    scenes: "Sample scenes",
    before: "Before",
    after: "After",
    slider: "Before and after divider",
    hold: "Hold to compare",
    readout: "Live readout",
    histogram: "Tonal range",
    shadows: "Shadows",
    highlights: "Highlights",
  };
  function l(e, t, r = 0.06) {
    return Array.from({ length: 28 }, (a, n) => {
      let s = Math.exp(-((n / 27 - e) ** 2) / (2 * t ** 2)),
        o = 0.08 * Math.sin(1.7 * n) * s;
      return Math.min(1, Math.max(r, s + o));
    });
  }
  function u(e) {
    return `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=1600&q=80`;
  }
  let c = [
    {
      id: "low-light",
      label: "Low light",
      summary: "Lifted shadows without clipping the sky.",
      src: u("1555881400-74d7acaacd8b"),
      alt: "Riverside old town with colorful houses and boats moored along the quay",
      filter: "brightness(0.42) contrast(0.82) saturate(0.7)",
      metrics: [
        {
          id: "exposure",
          label: "Exposure",
          before: 27,
          after: 74,
          unit: "%",
          colorClassName: "bg-amber-500",
        },
        {
          id: "contrast",
          label: "Contrast",
          before: 38,
          after: 81,
          unit: "%",
          colorClassName: "bg-sky-500",
        },
        {
          id: "color",
          label: "Color accuracy",
          before: 61,
          after: 96,
          unit: "%",
          colorClassName: "bg-teal-500",
        },
      ],
      histogram: { before: l(0.16, 0.11), after: l(0.52, 0.22) },
    },
    {
      id: "haze",
      label: "Haze",
      summary: "Recovered depth in the far ridges.",
      src: u("1464822759023-fed622ff2c3b"),
      alt: "Snow-capped mountain valley beyond a dense pine forest",
      filter: "contrast(0.55) brightness(1.18) saturate(0.5)",
      metrics: [
        {
          id: "exposure",
          label: "Exposure",
          before: 84,
          after: 71,
          unit: "%",
          colorClassName: "bg-amber-500",
        },
        {
          id: "contrast",
          label: "Contrast",
          before: 21,
          after: 78,
          unit: "%",
          colorClassName: "bg-sky-500",
        },
        {
          id: "color",
          label: "Color accuracy",
          before: 54,
          after: 94,
          unit: "%",
          colorClassName: "bg-teal-500",
        },
      ],
      histogram: { before: l(0.64, 0.07), after: l(0.5, 0.24) },
    },
    {
      id: "color-cast",
      label: "Color cast",
      summary: "Neutralized a warm tungsten tint.",
      src: u("1501785888041-af3ef285b470"),
      alt: "Turquoise alpine lake with a wooden rowboat beneath limestone peaks",
      filter: "sepia(0.6) hue-rotate(-14deg) saturate(1.35) contrast(0.92)",
      metrics: [
        {
          id: "exposure",
          label: "Exposure",
          before: 66,
          after: 72,
          unit: "%",
          colorClassName: "bg-amber-500",
        },
        {
          id: "contrast",
          label: "Contrast",
          before: 57,
          after: 76,
          unit: "%",
          colorClassName: "bg-sky-500",
        },
        {
          id: "color",
          label: "Color accuracy",
          before: 31,
          after: 97,
          unit: "%",
          colorClassName: "bg-teal-500",
        },
      ],
      histogram: { before: l(0.6, 0.16), after: l(0.5, 0.22) },
    },
  ];
  e.s(["DEFAULT_LABELS", 0, i, "DEFAULT_SCENES", 0, c], 895007);
  var d = e.i(237581);
  let f = { type: "spring", ...d.SPRING_GLIDE },
    m = { delay: 0.5, duration: 1.8, depth: 30, ease: d.EASE_IN_OUT };
  function h(e, t) {
    return {
      initial: !e && { opacity: 0, y: 14, filter: "blur(6px)" },
      whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
      viewport: { once: !0, amount: 0.3 },
      transition: {
        duration: 0.5 * !e,
        delay: e ? 0 : 0.07 * t,
        ease: d.EASE_OUT,
      },
    };
  }
  let b = { duration: 0.6, ease: d.EASE_OUT };
  var g = e.i(88653),
    p = e.i(895420),
    x = e.i(456420);
  let y = {
    name: "chevrons-left-right",
    size: 24,
    node: [
      ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
      ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }],
    ],
  };
  y.node;
  let v = (0, x.default)(y);
  function w({
    position: e,
    value: a,
    label: n,
    beforeLabel: s,
    afterLabel: i,
    dragging: l,
    onKeyDown: u,
  }) {
    let c = (0, p.useTransform)(e, (e) => `${e}%`);
    return (0, t.jsxs)(r.motion.div, {
      style: { x: c },
      className: "pointer-events-none absolute inset-0",
      children: [
        (0, t.jsx)("div", {
          className:
            "absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-background/90",
        }),
        (0, t.jsxs)("div", {
          role: "slider",
          tabIndex: 0,
          "aria-label": n,
          "aria-orientation": "horizontal",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": a,
          "aria-valuetext": `${a}% ${s.toLowerCase()}, ${100 - a}% ${i.toLowerCase()}`,
          onKeyDown: u,
          className: (0, o.cn)(
            "pointer-events-auto absolute top-1/2 left-0 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border border-border bg-background text-foreground transition-transform duration-150 outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            l && "scale-110",
          ),
          children: [
            (0, t.jsx)(v, { className: "size-4", "aria-hidden": "true" }),
            (0, t.jsx)("span", {
              className: "absolute -inset-2 rounded-full",
              "aria-hidden": "true",
            }),
          ],
        }),
      ],
    });
  }
  let j =
    "pointer-events-none absolute top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md";
  function N({ position: e, before: a, after: n }) {
    let s = (0, p.useTransform)(e, [6, 22], [0, 1]),
      o = (0, p.useTransform)(e, [78, 94], [1, 0]);
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)(r.motion.span, {
          "aria-hidden": "true",
          style: { opacity: s },
          className: `${j} left-4`,
          children: a,
        }),
        (0, t.jsx)(r.motion.span, {
          "aria-hidden": "true",
          style: { opacity: o },
          className: `${j} right-4`,
          children: n,
        }),
      ],
    });
  }
  let C =
    "absolute inset-0 size-full select-none object-cover pointer-events-none";
  function E({ scene: e, divider: a, labels: s, className: i }) {
    let l = (0, n.useReducedMotion)(),
      u = (0, p.useTransform)(a.position, (e) => `inset(0 ${100 - e}% 0 0)`),
      c = {
        initial: l ? { opacity: 0 } : { opacity: 0, filter: "blur(14px)" },
        animate: {
          opacity: 1,
          filter: "blur(0px)",
          transition: { duration: l ? 0.15 : 0.6, ease: d.EASE_OUT },
        },
        exit: {
          opacity: 0,
          transition: { duration: l ? 0.1 : 0.35, ease: d.EASE_IN },
        },
      };
    return (0, t.jsxs)("div", {
      ref: a.stageRef,
      ...a.stageHandlers,
      className: (0, o.cn)(
        "relative aspect-4/3 w-full cursor-ew-resize touch-pan-y overflow-clip rounded-3xl border border-border bg-background sm:aspect-16/10",
        i,
      ),
      children: [
        (0, t.jsx)(g.AnimatePresence, {
          initial: !1,
          children: (0, t.jsxs)(
            r.motion.div,
            {
              variants: c,
              initial: "initial",
              animate: "animate",
              exit: "exit",
              className: "absolute inset-0",
              children: [
                (0, t.jsx)("img", {
                  src: e.src,
                  alt: `${e.alt}, ${s.after.toLowerCase()} auto-grade`,
                  draggable: !1,
                  className: C,
                }),
                (0, t.jsx)(r.motion.div, {
                  style: { clipPath: u },
                  className: "absolute inset-0",
                  children: (0, t.jsx)("img", {
                    src: e.src,
                    alt: "",
                    draggable: !1,
                    style: { filter: e.filter },
                    className: C,
                  }),
                }),
              ],
            },
            e.id,
          ),
        }),
        (0, t.jsx)(N, {
          position: a.position,
          before: s.before,
          after: s.after,
        }),
        (0, t.jsx)(w, {
          position: a.position,
          value: a.value,
          label: s.slider,
          beforeLabel: s.before,
          afterLabel: s.after,
          dragging: a.dragging,
          onKeyDown: a.onKeyDown,
        }),
      ],
    });
  }
  var T = e.i(449492),
    k = e.i(887652);
  function M(e) {
    let t = (0, n.useReducedMotion)(),
      r = (0, k.useMotionValue)(e);
    return (
      (0, s.useEffect)(() => {
        if (t) return void r.set(e);
        let a = (0, T.animate)(r, e, b);
        return () => a.stop();
      }, [t, e, r]),
      r
    );
  }
  function S(e, t, r) {
    let a = M(t),
      n = M(r);
    return (0, p.useTransform)(
      [e, a, n],
      ([e = 0, t = 0, r = 0]) => Math.round((t + (r - t) * e) * 1e3) / 1e3,
    );
  }
  function L({ afterShare: e, before: a, after: n }) {
    let s = S(e, a, n);
    return (0, t.jsx)(r.motion.span, {
      style: { scaleY: s },
      className: "h-full flex-1 origin-bottom rounded-full bg-foreground/70",
    });
  }
  function A({
    afterShare: e,
    before: r,
    after: a,
    title: n,
    shadows: s,
    highlights: o,
  }) {
    let i = Math.max(r.length, a.length);
    return (0, t.jsxs)("figure", {
      className: "space-y-3",
      children: [
        (0, t.jsx)("figcaption", {
          className: "text-sm font-medium",
          children: n,
        }),
        (0, t.jsx)("div", {
          "aria-hidden": "true",
          className:
            "flex h-20 items-end gap-0.5 rounded-2xl border border-border px-3 pt-3",
          children: Array.from({ length: i }, (n, s) =>
            (0, t.jsx)(
              L,
              { afterShare: e, before: r[s] ?? 0, after: a[s] ?? 0 },
              s,
            ),
          ),
        }),
        (0, t.jsxs)("div", {
          className:
            "flex justify-between font-mono text-xs text-muted-foreground",
          children: [
            (0, t.jsx)("span", { children: s }),
            (0, t.jsx)("span", { children: o }),
          ],
        }),
      ],
    });
  }
  var P = e.i(772382),
    $ = e.i(824524);
  let R = new Set([" ", "Enter"]);
  function D({ label: e, onHold: r, className: a }) {
    let [n, i] = (0, s.useState)(!1),
      l = (e) => {
        (i(e), r(e));
      };
    return (0, t.jsxs)($.Button, {
      type: "button",
      variant: "secondary",
      "aria-pressed": n,
      onPointerDown: (e) => {
        0 === e.button &&
          (e.currentTarget.setPointerCapture(e.pointerId), l(!0));
      },
      onPointerUp: () => l(!1),
      onPointerCancel: () => l(!1),
      onLostPointerCapture: () => n && l(!1),
      onKeyDown: (e) => {
        R.has(e.key) && (e.preventDefault(), e.repeat || l(!0));
      },
      onKeyUp: (e) => {
        R.has(e.key) && l(!1);
      },
      onBlur: () => n && l(!1),
      onContextMenu: (e) => e.preventDefault(),
      className: (0, o.cn)("w-full touch-none select-none", a),
      children: [
        (0, t.jsx)(P.Eye, { className: "size-4", "aria-hidden": "true" }),
        e,
      ],
    });
  }
  function I({ metric: e, afterShare: a, beforeLabel: n, afterLabel: s }) {
    let i = S(a, e.before, e.after),
      l = (0, p.useTransform)(i, (t) => `${Math.round(t)}${e.unit ?? ""}`),
      u = (0, p.useTransform)(i, (e) => Math.min(1, Math.max(0, e / 100))),
      c = e.unit ?? "";
    return (0, t.jsxs)("li", {
      className: "space-y-2",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-baseline justify-between gap-3 text-sm",
          children: [
            (0, t.jsx)("span", {
              className: "text-muted-foreground",
              children: e.label,
            }),
            (0, t.jsx)(r.motion.span, {
              "aria-hidden": "true",
              className: "font-mono font-medium tabular-nums",
              children: l,
            }),
            (0, t.jsx)("span", {
              className: "sr-only",
              children: `${n} ${e.before}${c}, ${s} ${e.after}${c}`,
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "h-1.5 overflow-clip rounded-full bg-muted",
          children: (0, t.jsx)(r.motion.div, {
            style: { scaleX: u },
            className: (0, o.cn)(
              "h-full origin-left rounded-full",
              e.colorClassName ?? "bg-foreground",
            ),
          }),
        }),
      ],
    });
  }
  function z({ metrics: e, afterShare: r, beforeLabel: a, afterLabel: n }) {
    return (0, t.jsx)("ul", {
      className: "space-y-4",
      children: e.map((e) =>
        (0, t.jsx)(
          I,
          { metric: e, afterShare: r, beforeLabel: a, afterLabel: n },
          e.id,
        ),
      ),
    });
  }
  var U = e.i(872289);
  function B({
    scenes: e,
    value: r,
    onValueChange: a,
    label: n,
    className: s,
  }) {
    return (0, t.jsx)(U.Tabs, {
      value: r,
      onValueChange: a,
      className: s,
      children: (0, t.jsx)(U.TabsList, {
        "aria-label": n,
        className: (0, o.cn)("w-full *:flex-1 sm:w-auto"),
        children: e.map((e) =>
          (0, t.jsx)(
            U.TabsTrigger,
            { value: e.id, className: "w-full", children: e.label },
            e.id,
          ),
        ),
      }),
    });
  }
  var _ = e.i(433768);
  let V = (e) => Math.min(100, Math.max(0, e));
  e.s(
    [
      "BeforeAfterComparison",
      0,
      function ({
        scenes: e = c,
        defaultSceneId: l,
        defaultPosition: u = 50,
        labels: d,
        onPositionChange: b,
        className: g,
      }) {
        let x = { ...i, ...d },
          y = (0, n.useReducedMotion)(),
          [v, w] = (0, s.useState)(l ?? e[0]?.id ?? ""),
          j = e.find((e) => e.id === v) ?? e[0],
          N = (function ({
            defaultPosition: e,
            onPositionChange: t,
            reduce: r,
          }) {
            let a = (0, k.useMotionValue)(V(e)),
              n = (0, p.useTransform)(a, (e) => 1 - e / 100),
              [o, i] = (0, s.useState)(Math.round(V(e))),
              [l, u] = (0, s.useState)(!1),
              c = (0, s.useRef)(null),
              d = (0, s.useRef)(null),
              h = (0, s.useRef)(!1),
              b = (0, s.useRef)(null),
              g = (0, s.useRef)(t);
            ((g.current = t),
              (0, _.useMotionValueEvent)(a, "change", (e) => {
                let t = Math.round(e);
                i((e) => (e === t ? e : t));
              }));
            let x = (0, s.useRef)(!1);
            ((0, s.useEffect)(() => {
              if (!x.current) {
                x.current = !0;
                return;
              }
              g.current?.(o);
            }, [o]),
              (0, s.useEffect)(() => () => d.current?.stop(), []));
            let y = (0, s.useCallback)(
                (e, t) => {
                  d.current?.stop();
                  let n = V(e);
                  t && !r ? (d.current = (0, T.animate)(a, n, f)) : a.set(n);
                },
                [a, r],
              ),
              v = (e) => {
                let t = c.current?.getBoundingClientRect();
                return t && 0 !== t.width
                  ? ((e - t.left) / t.width) * 100
                  : a.get();
              },
              w = (0, s.useCallback)(() => {
                if (r || h.current) return;
                let e = a.get(),
                  t = V(e - m.depth);
                (d.current?.stop(),
                  (d.current = (0, T.animate)(a, [e, t, e], {
                    delay: m.delay,
                    duration: m.duration,
                    ease: m.ease,
                    times: [0, 0.5, 1],
                  })));
              }, [a, r]),
              j = (0, s.useCallback)(
                (e) => {
                  if (e) {
                    if (null !== b.current) return;
                    ((h.current = !0), (b.current = a.get()), y(100, !0));
                    return;
                  }
                  if (null === b.current) return;
                  let t = b.current;
                  ((b.current = null), y(t, !0));
                },
                [y, a],
              );
            return {
              position: a,
              afterShare: n,
              value: o,
              stageRef: c,
              stageHandlers: {
                onPointerDown: (e) => {
                  0 === e.button &&
                    null === b.current &&
                    ((h.current = !0),
                    e.currentTarget.setPointerCapture(e.pointerId),
                    u(!0),
                    y(v(e.clientX), !0));
                },
                onPointerMove: (e) => {
                  l && y(v(e.clientX), !1);
                },
                onPointerUp: (e) => {
                  (e.currentTarget.hasPointerCapture(e.pointerId) &&
                    e.currentTarget.releasePointerCapture(e.pointerId),
                    u(!1));
                },
                onPointerCancel: () => u(!1),
              },
              onKeyDown: (e) => {
                let t = a.get(),
                  r = {
                    ArrowLeft: t - 2,
                    ArrowDown: t - 2,
                    ArrowRight: t + 2,
                    ArrowUp: t + 2,
                    PageDown: t - 10,
                    PageUp: t + 10,
                    Home: 0,
                    End: 100,
                  };
                e.key in r &&
                  (e.preventDefault(),
                  (h.current = !0),
                  y(Math.round(r[e.key] ?? t), !e.repeat));
              },
              sweep: w,
              hold: j,
              dragging: l,
            };
          })({ defaultPosition: u, onPositionChange: b, reduce: y }),
          C = (0, a.useInView)(N.stageRef, { once: !0, amount: 0.5 }),
          { sweep: M } = N;
        return ((0, s.useEffect)(() => {
          C && M();
        }, [C, M]),
        j)
          ? (0, t.jsx)("section", {
              className: (0, o.cn)(
                "w-full bg-background px-4 py-20 text-foreground sm:px-8 sm:py-24",
                g,
              ),
              children: (0, t.jsxs)("div", {
                className: "mx-auto max-w-6xl",
                children: [
                  (0, t.jsxs)(r.motion.div, {
                    ...h(y, 0),
                    className:
                      "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "max-w-xl",
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "text-sm font-medium text-muted-foreground",
                            children: x.eyebrow,
                          }),
                          (0, t.jsx)("h2", {
                            className:
                              "mt-4 text-balance text-4xl font-medium tracking-tight",
                            children: x.title,
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-5 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                            children: x.description,
                          }),
                        ],
                      }),
                      (0, t.jsx)(B, {
                        scenes: e,
                        value: j.id,
                        onValueChange: w,
                        label: x.scenes,
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]",
                    children: [
                      (0, t.jsx)(r.motion.div, {
                        ...h(y, 1),
                        children: (0, t.jsx)(E, {
                          scene: j,
                          divider: N,
                          labels: x,
                        }),
                      }),
                      (0, t.jsxs)(r.motion.aside, {
                        ...h(y, 2),
                        "aria-label": x.readout,
                        className:
                          "flex flex-col gap-6 rounded-3xl border border-border bg-background p-5 sm:p-6",
                        children: [
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("h3", {
                                className: "text-xl font-medium",
                                children: x.readout,
                              }),
                              (0, t.jsxs)("p", {
                                "aria-live": "polite",
                                className: "mt-1 text-sm text-muted-foreground",
                                children: [j.label, ": ", j.summary],
                              }),
                            ],
                          }),
                          (0, t.jsx)(z, {
                            metrics: j.metrics,
                            afterShare: N.afterShare,
                            beforeLabel: x.before,
                            afterLabel: x.after,
                          }),
                          (0, t.jsx)(A, {
                            afterShare: N.afterShare,
                            before: j.histogram.before,
                            after: j.histogram.after,
                            title: x.histogram,
                            shadows: x.shadows,
                            highlights: x.highlights,
                          }),
                          (0, t.jsx)(D, {
                            label: x.hold,
                            onHold: N.hold,
                            className: "mt-auto",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            })
          : null;
      },
    ],
    625509,
  );
}
