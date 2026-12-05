// Module 150953
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(532181),
    a = e.i(271645),
    r = e.i(647163),
    i = e.i(387652),
    o = e.i(772328),
    s = e.i(957618),
    l = e.i(266305);
  function u(e, t) {
    let n = 100 / Math.max(t, 1),
      a = (e + 0.5) * n,
      r = (0.58 * n) / 2;
    return { left: a - r, center: a, right: a + r, width: 2 * r };
  }
  function d(e, t) {
    return `${t < 0 ? "−" : "+"}${e(Math.abs(t))}`;
  }
  function c(e, t) {
    return "delta" === e.datum.kind ? d(t, e.value) : t(e.value);
  }
  function m(e, t, n, a) {
    let r = Math.max(100 - e - t, 0.8),
      i = Math.min(e, 100 - t - 0.8);
    return a
      ? `inset(${i.toFixed(3)}% 0% ${(100 - i - r).toFixed(3)}% 0% round 6px)`
      : "bottom" === n
        ? `inset(${(100 - t).toFixed(3)}% 0% ${t.toFixed(3)}% 0% round 6px)`
        : `inset(${i.toFixed(3)}% 0% ${(100 - i).toFixed(3)}% 0% round 6px)`;
  }
  let x = (0, a.createContext)(null);
  function h() {
    let e = (0, a.useContext)(x);
    if (!e) throw Error("BridgeChart parts must be inside <BridgeChart>");
    return e;
  }
  function p({ className: e }) {
    let { bars: n, active: a, selectedId: i, gutter: o } = h();
    return (0, t.jsx)("div", {
      "aria-hidden": "true",
      style: { paddingLeft: o },
      className: (0, r.cn)("mt-2 flex", e),
      children: n.map((e) => {
        let n = a === e.index || (null === a && i === e.datum.id);
        return (0, t.jsx)(
          "span",
          {
            className: (0, r.cn)(
              "min-w-0 flex-1 truncate px-0.5 text-center text-[11px] transition-colors duration-200",
              n ? "font-medium text-foreground" : "text-muted-foreground",
            ),
            children: e.datum.label,
          },
          e.datum.id,
        );
      }),
    });
  }
  var f = e.i(824524),
    v = e.i(237581);
  let b = { duration: 0.5, ease: v.EASE_OUT };
  function g({ barClassName: e, dimOpacity: a = 0.35, className: i }) {
    let {
        bars: o,
        scale: s,
        y: l,
        shown: u,
        revealing: d,
        delayOf: x,
        active: p,
        setActive: y,
        focusBar: j,
        barRefs: w,
        selectedId: N,
        onSelect: M,
        formatValue: k,
        reduce: S,
        canHover: C,
      } = h(),
      E =
        p ??
        Math.max(
          o.findIndex((e) => e.datum.id === N),
          0,
        ),
      T = 100 / Math.max(o.length, 1),
      R = `${(0.42000000000000004 / 2) * 100}%`;
    return (0, t.jsx)("div", {
      className: (0, r.cn)("absolute inset-0", i),
      children: o.map((i) => {
        let { index: h, datum: g } = i,
          A = l(i.high),
          P = 100 - l(Math.max(i.low, s.min)),
          $ = null !== p && p !== h,
          I = N === g.id;
        return (0, t.jsx)(
          f.Button,
          {
            ref: (e) => {
              e ? w.current.set(h, e) : w.current.delete(h);
            },
            type: "button",
            variant: "plain",
            tabIndex: h === E ? 0 : -1,
            "aria-label": `${g.label}: ${c(i, k)}`,
            "aria-pressed": M ? I : void 0,
            onPointerEnter: C ? () => y(h) : void 0,
            onPointerLeave: C ? () => y(null) : void 0,
            onFocus: () => y(h),
            onBlur: () => y(null),
            onKeyDown: (e) => {
              let t;
              return (
                (t = {
                  ArrowLeft: h - 1,
                  ArrowRight: h + 1,
                  Home: 0,
                  End: o.length - 1,
                }),
                void ("Escape" === e.key
                  ? y(null)
                  : e.key in t && (e.preventDefault(), j(t[e.key])))
              );
            },
            onClick: M ? () => M(g, h) : void 0,
            whileHover: void 0,
            whileTap: void 0,
            style: { left: `${h * T}%`, width: `${T}%` },
            className: (0, r.cn)(
              "absolute inset-y-0 h-full",
              !M && "cursor-default",
            ),
            children: (0, t.jsx)(n.motion.span, {
              "aria-hidden": "true",
              initial: !S && { clipPath: m(A, P, i.base, !1) },
              animate: { clipPath: m(A, P, i.base, u), opacity: $ ? a : 1 },
              transition: S
                ? { duration: 0 }
                : {
                    clipPath: d
                      ? { duration: 0.45, ease: v.EASE_OUT, delay: x(h) }
                      : b,
                    opacity: { duration: 0.18 },
                  },
              style: { left: R, right: R },
              className: (0, r.cn)(
                "pointer-events-none absolute inset-y-0 transition-colors duration-200",
                i.color,
                e,
              ),
            }),
          },
          g.id,
        );
      }),
    });
  }
  let y = { duration: 0.5, ease: v.EASE_OUT };
  function j({
    strokeClassName: e = "stroke-foreground/30",
    dash: a = "3 3",
    className: i,
  }) {
    let {
        bars: o,
        y: s,
        shown: l,
        revealing: d,
        delayOf: c,
        active: m,
        reduce: x,
      } = h(),
      p = o.slice(0, -1);
    return (0, t.jsx)("svg", {
      "aria-hidden": "true",
      viewBox: "0 0 100 100",
      preserveAspectRatio: "none",
      className: (0, r.cn)(
        "pointer-events-none absolute inset-0 size-full overflow-visible",
        i,
      ),
      children: p.map((r) => {
        let i = u(r.index, o.length).right,
          h = u(r.index + 1, o.length).left,
          p = s(r.to),
          f = null !== m && m !== r.index,
          b = c(r.index, 0.3825);
        return (0, t.jsx)(
          n.motion.line,
          {
            x1: i,
            initial: !x && { x2: i, y1: p, y2: p, opacity: 0 },
            animate: {
              x2: l ? h : i,
              y1: p,
              y2: p,
              opacity: l ? (f ? 0.4 : 1) : 0,
            },
            transition: x
              ? { duration: 0 }
              : d
                ? {
                    x2: { duration: 0.24, ease: v.EASE_OUT, delay: b },
                    opacity: { duration: 0.1, delay: b },
                    y1: y,
                    y2: y,
                  }
                : { ...y, opacity: { duration: 0.18 } },
            strokeDasharray: a,
            vectorEffect: "non-scaling-stroke",
            strokeWidth: 1,
            className: e,
          },
          r.datum.id,
        );
      }),
    });
  }
  var w = e.i(88653);
  let N = { duration: 0.5, ease: v.EASE_OUT };
  function M({ hideLabels: e = !1, lineClassName: a, className: i }) {
    let { scale: o, y: s, formatValue: l, reduce: u } = h();
    return (0, t.jsx)("div", {
      "aria-hidden": "true",
      className: (0, r.cn)("pointer-events-none absolute inset-0", i),
      children: (0, t.jsx)(w.AnimatePresence, {
        initial: !1,
        children: o.ticks.map((i) =>
          (0, t.jsxs)(
            n.motion.div,
            {
              initial: { opacity: 0, top: `${s(i)}%` },
              animate: { opacity: 1, top: `${s(i)}%` },
              exit: { opacity: 0 },
              transition: u ? { duration: 0 } : N,
              className: "absolute inset-x-0 h-0",
              children: [
                (0, t.jsx)("div", {
                  className: (0, r.cn)(
                    "absolute inset-x-0 top-0 border-border border-t",
                    a,
                  ),
                }),
                e
                  ? null
                  : (0, t.jsx)("span", {
                      className:
                        "absolute top-0 right-full -translate-y-1/2 pr-2 font-mono text-[11px] text-muted-foreground tabular-nums",
                      children: l(i),
                    }),
              ],
            },
            i,
          ),
        ),
      }),
    });
  }
  var k = e.i(71715);
  let S = { duration: 0.5, ease: v.EASE_OUT };
  function C({ format: e, className: a }) {
    let {
      bars: i,
      y: o,
      shown: s,
      revealing: l,
      delayOf: d,
      active: m,
      formatValue: x,
      reduce: p,
    } = h();
    return (0, t.jsx)("div", {
      "aria-hidden": "true",
      className: (0, r.cn)("pointer-events-none absolute inset-0", a),
      children: i.map((a) => {
        let r = o(a.high),
          h = null !== m && m !== a.index,
          f = d(a.index, 0.27);
        return (0, t.jsx)(
          n.motion.span,
          {
            initial: !p && { opacity: 0, top: `${r}%` },
            animate: { opacity: s ? (h ? 0.4 : 1) : 0, top: `${r}%` },
            transition: p
              ? { duration: 0 }
              : l
                ? { opacity: { duration: 0.3, delay: f }, top: S }
                : { ...S, opacity: { duration: 0.18 } },
            style: { left: `${u(a.index, i.length).center}%` },
            className:
              "absolute -translate-x-1/2 -translate-y-full pb-1 font-mono text-[11px] whitespace-nowrap text-foreground tabular-nums",
            children: (0, t.jsx)(k.NumberTicker, {
              value: a.value,
              format: (t) =>
                e ? e({ ...a, value: t }) : c({ ...a, value: t }, x),
              duration: 0.45,
              startOnView: !1,
              animateOnMount: !1,
            }),
          },
          a.datum.id,
        );
      }),
    });
  }
  function E({ children: e, className: n }) {
    let { gutter: a } = h();
    return (0, t.jsx)("div", {
      style: { paddingLeft: a },
      className: (0, r.cn)("relative h-56", n),
      children: (0, t.jsx)("div", {
        className: "relative h-full",
        children: e,
      }),
    });
  }
  function T({ children: e, maxTop: a = 45, flipAt: i = 0.55, className: o }) {
    let { bars: s, active: l, y: d, reduce: c } = h(),
      m = null === l ? null : s[l],
      x = m ? u(m.index, s.length) : null,
      p = x && x.center < 100 * i ? "right" : "left",
      f = x ? ("right" === p ? x.right : x.left) : 0,
      b = m ? Math.min(Math.max(d(m.high), 0), a) : 0,
      g = "right" === p ? "0%" : "-100%",
      y = "right" === p ? 8 : -8;
    return (0, t.jsx)(w.AnimatePresence, {
      children: m
        ? (0, t.jsx)(
            n.motion.div,
            {
              "aria-hidden": "true",
              initial: !c && { opacity: 0, left: `${f}%`, top: `${b}%` },
              animate: { opacity: 1, left: `${f}%`, top: `${b}%` },
              exit: c
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    transition: { duration: 0.14, ease: v.EASE_IN },
                  },
              transition: c ? { duration: 0 } : v.SPRING_SWAP,
              className: "pointer-events-none absolute z-20",
              children: (0, t.jsx)(n.motion.div, {
                initial: !c && { x: g, marginLeft: y, scale: 0.96 },
                animate: { x: g, marginLeft: y, scale: 1 },
                transition: c ? { duration: 0 } : v.SPRING_SWAP,
                style: { originX: +("right" !== p) },
                className: (0, r.cn)(
                  "w-48 rounded-2xl border border-border bg-background p-3",
                  o,
                ),
                children: e ? e(m) : (0, t.jsx)(R, { bar: m }),
              }),
            },
            "bridge-tooltip",
          )
        : null,
    });
  }
  function R({ bar: e }) {
    let { formatValue: n } = h();
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsxs)("p", {
          className: "flex items-center gap-1.5 font-medium text-sm",
          children: [
            (0, t.jsx)("span", {
              className: (0, r.cn)("size-2 rounded-full", e.color),
            }),
            e.datum.label,
          ],
        }),
        (0, t.jsx)("p", {
          className: "mt-1 font-mono text-lg tabular-nums",
          children: c(e, n),
        }),
        "delta" === e.datum.kind
          ? (0, t.jsxs)("p", {
              className: "mt-1 text-muted-foreground text-xs",
              children: [n(e.from), " to ", n(e.to)],
            })
          : null,
      ],
    });
  }
  function A({ className: e, children: n, ...u }) {
    let d = (0, a.useRef)(null),
      c = (function (
        {
          data: e,
          min: t,
          max: n,
          tickCount: r = 4,
          activeIndex: u,
          onActiveIndexChange: d,
          selectedId: c = null,
          onSelect: m,
          formatValue: x = l.formatCompactValue,
          totalColor: h = "bg-foreground/15",
          gutter: p = 44,
          label: f = "Bridge chart",
        },
        v,
      ) {
        let b = (0, o.useReducedMotion)() ?? !1,
          g = (0, s.useHoverCapable)(),
          y = (0, i.useInView)(v, { once: !0, amount: 0.3 }),
          [j, w] = (0, a.useState)(null),
          N = (0, a.useRef)(new Map()),
          M = (0, a.useMemo)(() => {
            let t;
            return (
              (t = 0),
              e.map((e, n) => {
                let a = t;
                if ("total" === e.kind) {
                  let r = e.value ?? t;
                  return (
                    (t = r),
                    {
                      datum: e,
                      index: n,
                      value: r,
                      from: a,
                      to: r,
                      low: -1 / 0,
                      high: r,
                      base: "bottom",
                      color: e.color ?? h,
                    }
                  );
                }
                let r = e.value ?? 0;
                return (
                  (t = a + r),
                  {
                    datum: e,
                    index: n,
                    value: r,
                    from: a,
                    to: t,
                    low: Math.min(a, t),
                    high: Math.max(a, t),
                    base: r < 0 ? "top" : "bottom",
                    color: e.color ?? h,
                  }
                );
              })
            );
          }, [e, h]),
          k = (0, a.useMemo)(
            () =>
              (function (e, t, n, a) {
                let r,
                  i,
                  o,
                  s = e.flatMap((e) =>
                    "total" === e.datum.kind ? [e.high] : [e.low, e.high],
                  ),
                  l = s.length ? Math.max(...s) : 1,
                  u = s.length ? Math.min(...s) : 0,
                  d = e.filter((e) => "delta" === e.datum.kind),
                  c = d.length ? Math.min(...d.map((e) => e.low)) : u,
                  m = Math.max(l - c, 1),
                  x = n ?? Math.max(0, c - 0.6 * m),
                  h = a ?? l + 0.18 * m,
                  p =
                    ((r = (h - x) / Math.max(t, 1)),
                    (i = 10 ** Math.floor(Math.log10(Math.max(r, 1e-9)))),
                    ((o = r / i) <= 1
                      ? 1
                      : o <= 2
                        ? 2
                        : o <= 2.5
                          ? 2.5
                          : o <= 5
                            ? 5
                            : 10) * i),
                  f = n ?? Math.floor(x / p) * p,
                  v = a ?? Math.ceil(h / p) * p,
                  b = [];
                for (let e = Math.ceil(f / p) * p; e <= v + 1e-9; e += p)
                  b.push(e);
                return { min: f, max: Math.max(v, f + p), ticks: b };
              })(M, r, t, n),
            [M, r, t, n],
          ),
          S = (0, a.useCallback)(
            (e) => (1 - (e - k.min) / Math.max(k.max - k.min, 1)) * 100,
            [k],
          ),
          C = y || b,
          [E, T] = (0, a.useState)(!0);
        (0, a.useEffect)(() => {
          if (!C || !E) return;
          let e = (0.12 * M.length + 0.45 + 0.3) * 1e3,
            t = window.setTimeout(() => T(!1), b ? 0 : e);
          return () => window.clearTimeout(t);
        }, [C, E, M.length, b]);
        let R = void 0 === u ? j : u,
          A = null !== R && R >= 0 && R < M.length ? R : null,
          P = (0, a.useCallback)(
            (e) => {
              (void 0 === u && w(e), d?.(e));
            },
            [u, d],
          ),
          $ = (0, a.useCallback)(
            (e) => {
              let t = Math.max(0, Math.min(e, M.length - 1));
              N.current.get(t)?.focus();
            },
            [M.length],
          ),
          I = (0, a.useCallback)(
            (e, t = 0) => (E && !b ? 0.12 * e + t : 0),
            [E, b],
          );
        return {
          bars: M,
          scale: k,
          y: S,
          shown: C,
          revealing: E && !b,
          delayOf: I,
          active: A,
          setActive: P,
          focusBar: $,
          barRefs: N,
          selectedId: c,
          onSelect: m,
          formatValue: x,
          gutter: p,
          label: f,
          reduce: b,
          canHover: g,
        };
      })(u, d);
    return (0, t.jsx)(x.Provider, {
      value: c,
      children: (0, t.jsx)("figure", {
        ref: d,
        "aria-label": c.label,
        className: (0, r.cn)("m-0 w-full", e),
        children:
          void 0 === n
            ? (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsxs)(E, {
                    children: [
                      (0, t.jsx)(M, {}),
                      (0, t.jsx)(j, {}),
                      (0, t.jsx)(g, {}),
                      (0, t.jsx)(C, {}),
                      (0, t.jsx)(T, {}),
                    ],
                  }),
                  (0, t.jsx)(p, {}),
                ],
              })
            : n,
      }),
    });
  }
  let P = { duration: 0.22, ease: v.EASE_OUT },
    $ = { duration: 0.15, ease: v.EASE_IN },
    I = { duration: 0.5, ease: v.EASE_OUT };
  function O(e, t) {
    return {
      initial: e ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: e ? { duration: 0.2 } : { ...I, delay: 0.07 * t },
    };
  }
  let L = (e) =>
    `inset(0 ${(100 - 100 * Math.max(0.04, Math.min(1, e))).toFixed(2)}% 0 0 round 0.75rem)`;
  function V({
    customer: e,
    share: a,
    delay: i,
    reduce: o,
    barClassName: s,
    amountClassName: l,
    canceledLabel: u,
    formatCurrency: c,
    ref: m,
  }) {
    let { fromPlan: x, toPlan: h } = e,
      p = x && h ? `${x} → ${h}` : x ? `${x} → ${u}` : (h ?? "");
    return (0, t.jsxs)(n.motion.li, {
      ref: m,
      layout: "position",
      ...{
        initial: o ? { opacity: 0 } : { opacity: 0, y: 6 },
        animate: {
          opacity: 1,
          y: 0,
          transition: o ? { duration: 0.15 } : { ...P, delay: i },
        },
        exit: { opacity: 0, transition: $ },
        transition: { layout: o ? { duration: 0 } : P },
      },
      className: "relative flex h-11 items-center gap-2.5 px-2 text-sm",
      children: [
        (0, t.jsx)(n.motion.span, {
          "aria-hidden": !0,
          className: (0, r.cn)("absolute inset-y-0.5 left-0 w-full", s),
          initial: !o && { clipPath: L(0) },
          animate: { clipPath: L(a) },
          transition: o ? { duration: 0 } : { ...P, delay: i },
        }),
        (0, t.jsx)("img", {
          src: e.avatar,
          alt: "",
          width: 28,
          height: 28,
          loading: "lazy",
          className: "relative size-7 shrink-0 rounded-full object-cover",
        }),
        (0, t.jsxs)("span", {
          className: "relative flex min-w-0 flex-1 flex-col leading-tight",
          children: [
            (0, t.jsx)("span", {
              className: "truncate font-medium",
              children: e.company,
            }),
            (0, t.jsx)("span", {
              className: "truncate text-muted-foreground text-xs",
              children: p,
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className: (0, r.cn)(
            "relative shrink-0 font-mono text-xs tabular-nums",
            l,
          ),
          children: d(c, e.amount),
        }),
      ],
    });
  }
  var B = e.i(872289);
  function F({
    kinds: e,
    selected: n,
    onSelect: i,
    movement: o,
    listKey: s,
    maxRows: l,
    colors: u,
    formatCurrency: d,
    reduce: c,
    labels: m,
  }) {
    let x = [...(o?.top ?? [])]
        .sort((e, t) => Math.abs(t.amount) - Math.abs(e.amount))
        .slice(0, l),
      h = Math.max(1, Math.abs(x[0]?.amount ?? 1)),
      p = u[n],
      [f, v] = (0, a.useState)(!0),
      [b, g] = (0, a.useState)(s);
    return (
      b !== s && (g(s), v(!0)),
      (0, a.useEffect)(() => {
        if (!f) return;
        let e = window.setTimeout(() => v(!1), 500);
        return () => window.clearTimeout(e);
      }, [f]),
      (0, t.jsxs)("section", {
        className: "flex min-w-0 flex-col gap-3",
        children: [
          (0, t.jsx)(B.Tabs, {
            value: n,
            onValueChange: (e) => i(e),
            variant: "pill",
            children: (0, t.jsx)(B.TabsList, {
              "aria-label": m.tabs,
              className: "w-full overflow-x-auto *:flex-1",
              children: e.map((e) =>
                (0, t.jsx)(
                  B.TabsTrigger,
                  {
                    value: e,
                    className: "w-full text-xs",
                    children: (0, t.jsxs)("span", {
                      className: "inline-flex items-center gap-1.5",
                      children: [
                        (0, t.jsx)("span", {
                          "aria-hidden": !0,
                          className: (0, r.cn)(
                            "size-1.5 rounded-full",
                            u[e].bar,
                          ),
                        }),
                        m.kinds[e],
                      ],
                    }),
                  },
                  e,
                ),
              ),
            }),
          }),
          (0, t.jsxs)("div", {
            className:
              "flex items-center justify-between px-2 text-muted-foreground text-xs",
            children: [
              (0, t.jsxs)("span", {
                children: [
                  m.showing,
                  (0, t.jsxs)("span", {
                    className: "font-mono tabular-nums",
                    children: [" ", x.length, " / ", o?.customers ?? 0],
                  }),
                ],
              }),
              (0, t.jsx)("span", { children: m.amount }),
            ],
          }),
          (0, t.jsxs)("ul", {
            className: "relative flex flex-col",
            style: { minHeight: `${2.75 * l}rem` },
            children: [
              (0, t.jsx)(w.AnimatePresence, {
                mode: "popLayout",
                initial: !c,
                children: x.map((e, n) =>
                  (0, t.jsx)(
                    V,
                    {
                      customer: e,
                      share: Math.abs(e.amount) / h,
                      delay: f ? 0.045 * n : 0,
                      reduce: c,
                      barClassName: p.row,
                      amountClassName: p.text,
                      canceledLabel: m.canceled,
                      formatCurrency: d,
                    },
                    e.id,
                  ),
                ),
              }),
              0 === x.length
                ? (0, t.jsx)("li", {
                    className: "py-8 text-center text-muted-foreground text-sm",
                    children: m.empty,
                  })
                : null,
            ],
          }),
        ],
      })
    );
  }
  function D({
    month: e,
    kinds: n,
    selected: i,
    onSelect: o,
    colors: s,
    totalColor: l,
    formatCurrency: u,
    formatCompact: c,
    labels: m,
  }) {
    let x = (0, a.useMemo)(
      () => [
        { id: "start", label: m.starting, kind: "total", value: e.startingMrr },
        ...n.map((t) => ({
          id: t,
          label: m.kinds[t],
          kind: "delta",
          value: e.movements[t]?.amount ?? 0,
          color: s[t].bar,
        })),
        { id: "end", label: m.ending, kind: "total" },
      ],
      [e, n, s, m],
    );
    return (0, t.jsxs)(A, {
      data: x,
      selectedId: i,
      onSelect: (e) => {
        "delta" === e.kind && o(e.id);
      },
      formatValue: c,
      totalColor: l,
      label: m.chart,
      children: [
        (0, t.jsxs)(E, {
          className: "h-52 sm:h-56",
          children: [
            (0, t.jsx)(M, {}),
            (0, t.jsx)(j, {}),
            (0, t.jsx)(g, {}),
            (0, t.jsx)(C, { className: "hidden sm:block" }),
            (0, t.jsx)(T, {
              children: (n) => {
                let a = "delta" === n.datum.kind ? n.datum.id : null,
                  i = a ? e.movements[a] : void 0,
                  o =
                    e.startingMrr > 0
                      ? (Math.abs(n.value) / e.startingMrr) * 100
                      : 0;
                return (0, t.jsxs)("div", {
                  className: "flex flex-col gap-2",
                  children: [
                    (0, t.jsxs)("p", {
                      className:
                        "flex items-center gap-1.5 font-medium text-sm",
                      children: [
                        (0, t.jsx)("span", {
                          className: (0, r.cn)("size-2 rounded-full", n.color),
                        }),
                        n.datum.label,
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "font-mono text-lg tabular-nums",
                      children: a ? d(u, n.value) : u(n.value),
                    }),
                    i
                      ? (0, t.jsxs)("dl", {
                          className:
                            "grid grid-cols-2 gap-2 border-border border-t pt-2 text-xs",
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("dt", {
                                  className: "text-muted-foreground",
                                  children: m.customers,
                                }),
                                (0, t.jsx)("dd", {
                                  className: "font-mono tabular-nums",
                                  children: i.customers,
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("dt", {
                                  className: "text-muted-foreground",
                                  children: m.share,
                                }),
                                (0, t.jsxs)("dd", {
                                  className: "font-mono tabular-nums",
                                  children: [o.toFixed(1), "%"],
                                }),
                              ],
                            }),
                          ],
                        })
                      : null,
                  ],
                });
              },
            }),
          ],
        }),
        (0, t.jsx)(p, {}),
      ],
    });
  }
  function U({
    net: e,
    quickRatio: n,
    churned: a,
    formatCompact: r,
    labels: i,
  }) {
    let o = [
      {
        id: "net",
        label: i.netNew,
        node: (0, t.jsx)(k.NumberTicker, {
          value: e,
          format: (e) => d(r, e),
          duration: 0.45,
          startOnView: !1,
          animateOnMount: !1,
        }),
      },
      {
        id: "ratio",
        label: i.quickRatio,
        node: (0, t.jsx)(k.NumberTicker, {
          value: n,
          decimals: 1,
          duration: 0.45,
          startOnView: !1,
          animateOnMount: !1,
          suffix: "x",
        }),
      },
      {
        id: "churned",
        label: i.churned,
        node: (0, t.jsx)(k.NumberTicker, {
          value: a,
          duration: 0.45,
          startOnView: !1,
          animateOnMount: !1,
        }),
      },
    ];
    return (0, t.jsx)("dl", {
      className: "flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs",
      children: o.map((e) =>
        (0, t.jsxs)(
          "div",
          {
            className: "flex items-baseline gap-1.5",
            children: [
              (0, t.jsx)("dt", {
                className: "text-muted-foreground",
                children: e.label,
              }),
              (0, t.jsx)("dd", {
                className: "font-mono text-foreground tabular-nums",
                children: e.node,
              }),
            ],
          },
          e.id,
        ),
      ),
    });
  }
  var z = e.i(886048),
    _ = e.i(375775);
  e.i(345538);
  var H = e.i(997659),
    q = e.i(356352),
    K = e.i(852141),
    W = e.i(939597);
  function G({
    months: e,
    monthId: n,
    onMonthChange: a,
    starting: i,
    ending: o,
    formatCurrency: s,
    labels: l,
  }) {
    let u = i > 0 ? ((o - i) / i) * 100 : 0,
      d = u >= 0,
      c = d ? _.ArrowUpRight : z.ArrowDownRight;
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-3",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            (0, t.jsx)("p", {
              className: "font-medium text-sm",
              children: l.title,
            }),
            (0, t.jsxs)(H.AnimatedSelect, {
              value: n,
              onValueChange: a,
              children: [
                (0, t.jsx)(W.AnimatedSelectTrigger, {
                  "aria-label": l.month,
                  className: "h-8 w-32 text-xs",
                }),
                (0, t.jsx)(q.AnimatedSelectContent, {
                  minWidth: 128,
                  children: [...e]
                    .reverse()
                    .map((e) =>
                      (0, t.jsx)(
                        K.AnimatedSelectItem,
                        { value: e.id, children: e.label },
                        e.id,
                      ),
                    ),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          children: [
            (0, t.jsxs)("div", {
              className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
              children: [
                (0, t.jsx)(k.NumberTicker, {
                  value: o,
                  format: s,
                  duration: 0.5,
                  startOnView: !1,
                  animateOnMount: !1,
                  className: "font-mono text-3xl font-medium tabular-nums",
                }),
                (0, t.jsxs)("span", {
                  className:
                    "inline-flex items-center gap-1.5 text-muted-foreground text-xs",
                  children: [
                    (0, t.jsxs)("span", {
                      className: (0, r.cn)(
                        "inline-flex items-center gap-0.5 rounded-full border px-1.5 font-mono text-[11px] leading-5 tabular-nums transition-colors duration-200",
                        d
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
                      ),
                      children: [
                        (0, t.jsx)(c, {
                          "aria-hidden": !0,
                          className: "size-3",
                        }),
                        (0, t.jsx)(k.NumberTicker, {
                          value: Math.abs(u),
                          decimals: 1,
                          duration: 0.4,
                          startOnView: !1,
                          animateOnMount: !1,
                          suffix: "%",
                        }),
                      ],
                    }),
                    l.vsStart,
                  ],
                }),
              ],
            }),
            (0, t.jsx)("p", {
              className: "mt-0.5 text-muted-foreground text-xs",
              children: l.endingMrr,
            }),
          ],
        }),
      ],
    });
  }
  let Q = ["new", "expansion", "reactivation", "contraction", "churn"],
    J = {
      title: "MRR movement",
      month: "Month",
      endingMrr: "Ending MRR",
      vsStart: "vs starting MRR",
      starting: "Start",
      ending: "End",
      chart: "MRR bridge from starting to ending MRR",
      tabs: "Customers by movement",
      amount: "MRR",
      customers: "Customers",
      share: "Of starting MRR",
      showing: "Largest accounts",
      netNew: "Net new MRR",
      quickRatio: "Quick ratio",
      churned: "Customers churned",
      canceled: "Canceled",
      empty: "No customers moved this way this month.",
      kinds: {
        new: "New",
        expansion: "Expansion",
        reactivation: "Reactivation",
        contraction: "Contraction",
        churn: "Churn",
      },
    },
    X = {
      new: {
        bar: "bg-emerald-500",
        row: "bg-emerald-500/12",
        text: "text-emerald-700 dark:text-emerald-300",
      },
      expansion: {
        bar: "bg-teal-500",
        row: "bg-teal-500/12",
        text: "text-teal-700 dark:text-teal-300",
      },
      reactivation: {
        bar: "bg-lime-500",
        row: "bg-lime-500/15",
        text: "text-lime-700 dark:text-lime-300",
      },
      contraction: {
        bar: "bg-amber-500",
        row: "bg-amber-500/12",
        text: "text-amber-700 dark:text-amber-300",
      },
      churn: {
        bar: "bg-rose-500",
        row: "bg-rose-500/12",
        text: "text-rose-700 dark:text-rose-300",
      },
    },
    Y = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  function Z(e) {
    return Y.format(Math.round(e));
  }
  function ee(e) {
    let t = Math.abs(e),
      n = e < 0 ? "-" : "";
    return t >= 1e6
      ? `${n}$${(t / 1e6).toFixed(2)}m`
      : t >= 1e3
        ? `${n}$${(t / 1e3).toFixed(1).replace(/\.0$/, "")}k`
        : `${n}$${Math.round(t)}`;
  }
  let et = [
      "1494790108377-be9c29b29330",
      "1539571696357-5a69c17a67c6",
      "1531123897727-8f129e1688ce",
      "1507003211169-0a1dd7228f2d",
      "1438761681033-6461ffad8d80",
      "1506794778202-cad84cf45f1d",
      "1534528741775-53994a69daeb",
      "1544005313-94ddf0286df2",
      "1472099645785-5658abf4ff4e",
      "1529626455594-4ff0802cfb7e",
      "1500648767791-00dcc994a43e",
      "1524504388940-b1c1722653e1",
    ],
    en = (e, t, n, a, r, i) => ({
      id: e,
      company: t,
      avatar: `https://images.unsplash.com/photo-${et[n % et.length]}?auto=format&fit=crop&crop=faces&fm=webp&q=80&w=96&h=96`,
      fromPlan: a,
      toPlan: r,
      amount: i,
    }),
    ea = [
      {
        id: "2026-09",
        label: "Sep 2026",
        startingMrr: 42180,
        movements: {
          new: {
            amount: 8240,
            customers: 31,
            top: [
              en("sep-n1", "Northwind Labs", 0, void 0, "Business", 1490),
              en("sep-n2", "Fieldnote", 1, void 0, "Team", 790),
              en("sep-n3", "Quarry Health", 2, void 0, "Team", 640),
              en("sep-n4", "Lumen Freight", 3, void 0, "Pro", 290),
            ],
          },
          expansion: {
            amount: 3960,
            customers: 18,
            top: [
              en("sep-e1", "Halcyon", 4, "Team", "Business", 860),
              en("sep-e2", "Brightpath", 5, "Pro", "Team", 510),
              en("sep-e3", "Copperline", 6, "Team", "Team +8 seats", 384),
              en("sep-e4", "Ostra Studio", 7, "Starter", "Pro", 240),
            ],
          },
          reactivation: {
            amount: 620,
            customers: 3,
            top: [
              en("sep-r1", "Paperkite", 8, "Canceled", "Pro", 290),
              en("sep-r2", "Wren & Co", 9, "Canceled", "Pro", 190),
              en("sep-r3", "Tidewell", 10, "Canceled", "Starter", 140),
            ],
          },
          contraction: {
            amount: -1480,
            customers: 9,
            top: [
              en("sep-c1", "Mosaic Retail", 11, "Business", "Team", -610),
              en("sep-c2", "Kestrel Bio", 0, "Team", "Pro", -350),
              en("sep-c3", "Arbor Legal", 1, "Team −6 seats", "Team", -288),
            ],
          },
          churn: {
            amount: -2350,
            customers: 11,
            top: [
              en("sep-x1", "Vantage Print", 2, "Team", void 0, -790),
              en("sep-x2", "Glasshouse", 3, "Pro", void 0, -390),
              en("sep-x3", "Pinecrest", 4, "Pro", void 0, -290),
              en("sep-x4", "Rally Fitness", 5, "Starter", void 0, -140),
            ],
          },
        },
      },
      {
        id: "2026-10",
        label: "Oct 2026",
        startingMrr: 51170,
        movements: {
          new: {
            amount: 9860,
            customers: 36,
            top: [
              en("oct-n1", "Meridian Cloud", 6, void 0, "Enterprise", 2400),
              en("oct-n2", "Saltmarsh", 7, void 0, "Business", 1490),
              en("oct-n3", "Juniper Pay", 8, void 0, "Team", 790),
              en("oct-n4", "Orbit Dental", 9, void 0, "Pro", 390),
            ],
          },
          expansion: {
            amount: 4420,
            customers: 21,
            top: [
              en("oct-e1", "Northwind Labs", 0, "Business", "Enterprise", 910),
              en("oct-e2", "Fieldnote", 1, "Team", "Business", 700),
              en("oct-e3", "Larkspur", 10, "Pro", "Team", 500),
              en("oct-e4", "Beacon Robotics", 11, "Team", "Team +6 seats", 288),
            ],
          },
          reactivation: {
            amount: 940,
            customers: 4,
            top: [
              en("oct-r1", "Glasshouse", 3, "Canceled", "Team", 390),
              en("oct-r2", "Cinder Games", 2, "Canceled", "Pro", 290),
              en("oct-r3", "Hollow Oak", 4, "Canceled", "Starter", 140),
            ],
          },
          contraction: {
            amount: -1760,
            customers: 11,
            top: [
              en("oct-c1", "Brightpath", 5, "Team", "Pro", -500),
              en("oct-c2", "Ironleaf", 6, "Business", "Team", -410),
              en("oct-c3", "Ostra Studio", 7, "Pro", "Starter", -240),
            ],
          },
          churn: {
            amount: -3120,
            customers: 14,
            top: [
              en("oct-x1", "Mosaic Retail", 11, "Team", void 0, -880),
              en("oct-x2", "Driftwood Media", 8, "Team", void 0, -790),
              en("oct-x3", "Kestrel Bio", 0, "Pro", void 0, -390),
              en("oct-x4", "Sable Coffee", 9, "Starter", void 0, -140),
            ],
          },
        },
      },
      {
        id: "2026-11",
        label: "Nov 2026",
        startingMrr: 61510,
        movements: {
          new: {
            amount: 12380,
            customers: 44,
            top: [
              en("nov-n1", "Atlas Mutual", 10, void 0, "Enterprise", 3200),
              en("nov-n2", "Fernhill Schools", 11, void 0, "Business", 1490),
              en("nov-n3", "Pilot Logistics", 1, void 0, "Business", 1290),
              en("nov-n4", "Kindred Vet", 2, void 0, "Team", 790),
            ],
          },
          expansion: {
            amount: 5140,
            customers: 24,
            top: [
              en(
                "nov-e1",
                "Meridian Cloud",
                6,
                "Enterprise",
                "Enterprise +40 seats",
                1280,
              ),
              en("nov-e2", "Halcyon", 4, "Business", "Enterprise", 910),
              en("nov-e3", "Juniper Pay", 8, "Team", "Business", 700),
              en("nov-e4", "Larkspur", 10, "Team", "Team +5 seats", 240),
            ],
          },
          reactivation: {
            amount: 1210,
            customers: 5,
            top: [
              en("nov-r1", "Vantage Print", 2, "Canceled", "Team", 790),
              en("nov-r2", "Pinecrest", 4, "Canceled", "Pro", 290),
              en("nov-r3", "Sable Coffee", 9, "Canceled", "Starter", 140),
            ],
          },
          contraction: {
            amount: -2040,
            customers: 12,
            top: [
              en("nov-c1", "Saltmarsh", 7, "Business", "Team", -700),
              en(
                "nov-c2",
                "Beacon Robotics",
                11,
                "Team −8 seats",
                "Team",
                -384,
              ),
              en("nov-c3", "Copperline", 6, "Team", "Pro", -500),
            ],
          },
          churn: {
            amount: -3480,
            customers: 13,
            top: [
              en("nov-x1", "Ironleaf", 6, "Team", void 0, -790),
              en("nov-x2", "Cinder Games", 2, "Pro", void 0, -390),
              en("nov-x3", "Orbit Dental", 9, "Pro", void 0, -390),
              en("nov-x4", "Hollow Oak", 4, "Starter", void 0, -140),
            ],
          },
        },
      },
    ];
  function er({
    months: e = ea,
    monthId: i,
    defaultMonthId: s,
    onMonthChange: l,
    movement: u,
    defaultMovement: d = "new",
    onMovementChange: c,
    maxRows: m = 4,
    colors: x,
    totalColor: h = "bg-foreground/15",
    formatCurrency: p = Z,
    formatCompact: f = ee,
    labels: v,
    className: b,
  }) {
    let g,
      y,
      j,
      w,
      N,
      M = { ...J, ...v, kinds: { ...J.kinds, ...v?.kinds } },
      k = { ...X, ...x },
      S = (0, o.useReducedMotion)() ?? !1,
      [C, E] = (0, a.useState)(s ?? e[e.length - 1]?.id ?? ""),
      [T, R] = (0, a.useState)(d),
      A = i ?? C,
      P = e.find((e) => e.id === A) ?? e[e.length - 1];
    if (!P) return null;
    let $ = Q.filter((e) => (P.movements[e]?.amount ?? 0) !== 0),
      I = u ?? T,
      L = $.includes(I) ? I : ($[0] ?? "new"),
      V =
        ((g = P.movements),
        (j =
          (y = (e) => g[e]?.amount ?? 0)("new") +
          y("expansion") +
          y("reactivation")),
        (N = j - (w = Math.abs(y("contraction") + y("churn")))),
        {
          ending: P.startingMrr + N,
          net: N,
          quickRatio: w > 0 ? j / w : 0,
          churned: g.churn?.customers ?? 0,
        }),
      B = (e) => {
        (void 0 === u && R(e), c?.(e));
      };
    return (0, t.jsxs)("div", {
      className: (0, r.cn)(
        "mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-2xl border border-border bg-background p-4 sm:p-5",
        b,
      ),
      children: [
        (0, t.jsx)(n.motion.div, {
          ...O(S, 0),
          children: (0, t.jsx)(G, {
            months: e,
            monthId: P.id,
            onMonthChange: (e) => {
              (void 0 === i && E(e), l?.(e));
            },
            starting: P.startingMrr,
            ending: V.ending,
            formatCurrency: p,
            labels: M,
          }),
        }),
        (0, t.jsx)(n.motion.div, {
          ...O(S, 1),
          children: (0, t.jsx)(D, {
            month: P,
            kinds: $,
            selected: L,
            onSelect: B,
            colors: k,
            totalColor: h,
            formatCurrency: p,
            formatCompact: f,
            labels: M,
          }),
        }),
        (0, t.jsx)(n.motion.div, {
          ...O(S, 2),
          children: (0, t.jsx)(F, {
            kinds: $,
            selected: L,
            onSelect: B,
            movement: P.movements[L],
            listKey: `${P.id}:${L}`,
            maxRows: m,
            colors: k,
            formatCurrency: p,
            reduce: S,
            labels: M,
          }),
        }),
        (0, t.jsx)("div", {
          className: "border-border border-t pt-3",
          children: (0, t.jsx)(U, {
            net: V.net,
            quickRatio: V.quickRatio,
            churned: V.churned,
            formatCompact: f,
            labels: M,
          }),
        }),
      ],
    });
  }
  e.s(
    [
      "MrrMovementBridgePreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsx)(er, {}),
        });
      },
    ],
    150953,
  );
}
