// Module 212837
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(647163),
    i = e.i(772328),
    n = e.i(271645),
    l = e.i(957618),
    r = e.i(266305);
  let s = (0, n.createContext)(null);
  function o() {
    let e = (0, n.useContext)(s);
    if (!e) throw Error("SegmentedMeter parts must be inside <SegmentedMeter>");
    return e;
  }
  var d = e.i(824524),
    u = e.i(349130);
  function c({ format: e, trailing: i, className: n }) {
    let {
        placed: l,
        focus: r,
        setActive: s,
        onSelect: m,
        selectedId: x,
        formatValue: p,
        canHover: f,
      } = o(),
      h = e ?? p;
    return (0, t.jsxs)("div", {
      className: (0, a.cn)(
        "mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm",
        n,
      ),
      children: [
        l.map((e) =>
          (0, t.jsxs)(
            d.Button,
            {
              type: "button",
              variant: "plain",
              "aria-pressed": m ? x === e.id : void 0,
              onClick: m ? () => m(e.id) : void 0,
              onPointerEnter: f ? () => s(e.id) : void 0,
              onPointerLeave: f ? () => s(null) : void 0,
              onFocus: () => s(e.id),
              onBlur: () => s(null),
              whileHover: void 0,
              whileTap: void 0,
              className: (0, a.cn)(
                "flex min-h-8 items-center gap-2 px-1 transition-opacity duration-200",
                null !== r && r !== e.id && "opacity-40",
              ),
              children: [
                (0, t.jsx)("span", {
                  className: (0, a.cn)("size-2 rounded-full", e.color),
                }),
                (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children: e.label,
                }),
                (0, t.jsx)(u.DigitSwap, {
                  value: h(e.value),
                  className: "font-mono text-foreground text-xs tabular-nums",
                }),
              ],
            },
            e.id,
          ),
        ),
        i
          ? (0, t.jsx)("span", {
              className: "ml-auto text-muted-foreground text-xs",
              children: i,
            })
          : null,
      ],
    });
  }
  e.s(["SegmentedMeterLegend", 0, c], 785721);
  var m = e.i(88653),
    x = e.i(532181),
    p = e.i(237581);
  function f({ children: e, edgeInset: i = 12, className: n }) {
    let { placed: l, active: r, formatValue: s, reduce: d } = o(),
      u = l.find((e) => e.id === r) ?? null,
      c = u ? Math.min(Math.max(u.center, i), 100 - i) : 0;
    return (0, t.jsx)(m.AnimatePresence, {
      children: u
        ? (0, t.jsx)(
            x.motion.div,
            {
              "aria-hidden": "true",
              initial: !d && { opacity: 0, y: 6, scale: 0.96, left: `${c}%` },
              animate: { opacity: 1, y: 0, scale: 1, left: `${c}%` },
              exit: d
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    y: 4,
                    scale: 0.97,
                    transition: { duration: 0.14, ease: p.EASE_IN },
                  },
              transition: d ? { duration: 0 } : p.SPRING_SWAP,
              className: (0, a.cn)(
                "pointer-events-none absolute bottom-full z-10 mb-3 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-border bg-background px-3.5 py-2.5",
                n,
              ),
              children: (0, t.jsx)(m.AnimatePresence, {
                mode: "popLayout",
                initial: !1,
                children: (0, t.jsx)(
                  x.motion.div,
                  {
                    initial: !d && { opacity: 0, y: 4 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -4 },
                    transition: { duration: 0.16, ease: p.EASE_OUT },
                    children: e
                      ? e(u)
                      : (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)("p", {
                              className: "font-medium text-sm",
                              children: u.label,
                            }),
                            (0, t.jsxs)("p", {
                              className:
                                "mt-0.5 text-muted-foreground text-xs tabular-nums",
                              children: [
                                s(u.value),
                                " ·",
                                " ",
                                (100 * u.share).toFixed(1),
                                "% of use",
                              ],
                            }),
                          ],
                        }),
                  },
                  u.id,
                ),
              }),
            },
            "segmented-meter-tooltip",
          )
        : null,
    });
  }
  function h({ children: e, className: i }) {
    let {
      placed: n,
      remainder: l,
      focus: r,
      setActive: s,
      onSelect: u,
      selectedId: c,
      formatValue: m,
      reduce: f,
      canHover: v,
    } = o();
    return (0, t.jsxs)("div", {
      className: (0, a.cn)("relative", i),
      children: [
        e,
        (0, t.jsxs)("div", {
          className: "flex h-2.5 w-full gap-1",
          children: [
            n.map((e, i) =>
              (0, t.jsx)(
                d.Button,
                {
                  type: "button",
                  variant: "plain",
                  "aria-label": `${e.label}: ${m(e.value)}`,
                  "aria-pressed": u ? c === e.id : void 0,
                  onClick: u ? () => u(e.id) : void 0,
                  onPointerEnter: v ? () => s(e.id) : void 0,
                  onPointerLeave: v ? () => s(null) : void 0,
                  onFocus: () => s(e.id),
                  onBlur: () => s(null),
                  initial: !f && { scaleX: 0 },
                  animate: {
                    scaleX: 1,
                    flexGrow: e.width,
                    opacity: null !== r && r !== e.id ? 0.35 : 1,
                  },
                  transition: f
                    ? { duration: 0 }
                    : {
                        scaleX: {
                          duration: 0.7,
                          ease: p.EASE_OUT,
                          delay: 0.35 + 0.08 * i,
                        },
                        flexGrow: p.SPRING_LAYOUT,
                        opacity: { duration: 0.2 },
                      },
                  whileHover: void 0,
                  whileTap: void 0,
                  style: { flexBasis: 0, originX: 0 },
                  className:
                    "relative h-full min-w-0 after:absolute after:-inset-y-3 after:inset-x-0 after:content-['']",
                  children: (0, t.jsx)("span", {
                    className: (0, a.cn)(
                      "absolute inset-0 rounded-full",
                      e.color,
                    ),
                  }),
                },
                e.id,
              ),
            ),
            (0, t.jsx)(x.motion.span, {
              "aria-hidden": "true",
              animate: { flexGrow: l },
              transition: f ? { duration: 0 } : p.SPRING_LAYOUT,
              style: { flexBasis: 0 },
              className: "h-full rounded-full bg-muted",
            }),
          ],
        }),
      ],
    });
  }
  (e.s(["SegmentedMeterTooltip", 0, f], 418577),
    e.s(["SegmentedMeterTrack", 0, h], 212837),
    e.s(
      [
        "SegmentedMeter",
        0,
        function ({ className: e, children: o, ...d }) {
          let u = (function ({
            segments: e,
            max: t,
            activeId: a,
            onActiveChange: s,
            onSelect: o,
            selectedId: d = null,
            formatValue: u = r.formatChartValue,
            label: c = "Usage meter",
          }) {
            let m = (0, i.useReducedMotion)(),
              x = (0, l.useHoverCapable)(),
              [p, f] = (0, n.useState)(null),
              h = void 0 === a ? p : a,
              v = (0, n.useCallback)(
                (e) => {
                  (void 0 === a && f(e), s?.(e));
                },
                [a, s],
              );
            return {
              ...(0, n.useMemo)(() => {
                let a = 0,
                  i = e.reduce((e, t) => e + t.value, 0);
                return {
                  placed: e.map((e) => {
                    let n = t > 0 ? (e.value / t) * 100 : 0,
                      l = {
                        ...e,
                        width: n,
                        center: a + n / 2,
                        share: i > 0 ? e.value / i : 0,
                      };
                    return ((a += n), l);
                  }),
                  used: i,
                  remainder: Math.max(0, 100 - a),
                };
              }, [e, t]),
              max: t,
              active: h,
              focus: h ?? d,
              setActive: v,
              onSelect: o,
              selectedId: d,
              formatValue: u,
              label: c,
              reduce: m,
              canHover: x,
            };
          })(d);
          return (0, t.jsx)(s.Provider, {
            value: u,
            children: (0, t.jsx)("figure", {
              "aria-label": u.label,
              className: (0, a.cn)("m-0 w-full", e),
              children:
                void 0 === o
                  ? (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)(h, {
                          className: "mt-14",
                          children: (0, t.jsx)(f, {}),
                        }),
                        (0, t.jsx)(c, {}),
                      ],
                    })
                  : o,
            }),
          });
        },
      ],
      827374,
    ));
}
