// Module 438071
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(271645),
    r = e.i(266305),
    i = e.i(647163),
    l = e.i(772328),
    a = e.i(957618);
  let s = (e) => Math.round(100 * e) / 100,
    o = (0, n.createContext)(null);
  function u() {
    let e = (0, n.useContext)(o);
    if (!e) throw Error("SankeyChart parts must be inside <SankeyChart>");
    return e;
  }
  var c = e.i(88653),
    d = e.i(532181),
    m = e.i(237581);
  let f = { duration: 0.9, ease: m.EASE_IN_OUT },
    h = { duration: 0.45, ease: m.EASE_OUT },
    p = { duration: 0.55, ease: m.EASE_IN_OUT },
    g = { duration: 0.18, ease: m.EASE_OUT },
    x = { duration: 0.15, ease: m.EASE_IN };
  function b(e, t) {
    return e || t ? { duration: 0 } : p;
  }
  function v({
    mutedColor: e = "fill-muted-foreground",
    opacity: r = 0.3,
    className: l,
  }) {
    let {
        links: a,
        nodeById: s,
        width: o,
        height: m,
        ready: h,
        reduce: p,
        jump: y,
        path: j,
        active: w,
        setHovered: k,
        canHover: N,
      } = u(),
      M = `sankey-clip-${(0, n.useId)().replace(/[^a-zA-Z0-9]/g, "")}`,
      [$, E] = (0, n.useState)(!1),
      S = h && !p && !$;
    return h
      ? (0, t.jsxs)("svg", {
          "aria-hidden": "true",
          width: o,
          height: m,
          className: (0, i.cn)("absolute inset-0 overflow-visible", l),
          children: [
            S
              ? (0, t.jsx)("defs", {
                  children: (0, t.jsx)("clipPath", {
                    id: M,
                    children: (0, t.jsx)(d.motion.rect, {
                      x: 0,
                      y: -8,
                      height: m + 16,
                      initial: { width: 0 },
                      animate: { width: o },
                      transition: { ...f, delay: 0.15 },
                      onAnimationComplete: () => E(!0),
                    }),
                  }),
                })
              : null,
            (0, t.jsx)("g", {
              clipPath: S ? `url(#${M})` : void 0,
              children: (0, t.jsx)(c.AnimatePresence, {
                initial: !1,
                children: a.map((n) => {
                  let l = s.get(n.source),
                    a = s.get(n.target),
                    o = a?.muted ? e : (l?.color ?? e);
                  return (0, t.jsx)(
                    d.motion.path,
                    {
                      d: n.path,
                      initial: { opacity: 0, d: n.path },
                      animate: {
                        opacity: 1,
                        d: n.path,
                        fillOpacity:
                          (j
                            ? w?.type === "link" && w.id === n.id
                              ? 0.62
                              : j.links.has(n.id)
                                ? 0.5
                                : 0.07
                            : r) * (a?.muted ? 0.75 : 1),
                      },
                      exit: { opacity: 0, transition: x },
                      transition: {
                        d: b(p, y),
                        opacity: p ? { duration: 0 } : g,
                        fillOpacity: p ? { duration: 0 } : g,
                      },
                      className: (0, i.cn)(o),
                      onPointerEnter: N
                        ? () => k({ type: "link", id: n.id })
                        : void 0,
                      onPointerLeave: N ? () => k(null) : void 0,
                    },
                    n.id,
                  );
                }),
              }),
            }),
          ],
        })
      : null;
  }
  var y = e.i(824524);
  function j({
    node: e,
    dimmed: n,
    transition: r,
    introDone: l,
    children: a,
    className: s,
  }) {
    let {
        columnX: o,
        columns: c,
        nodeWidth: m,
        gutterStart: f,
        gutterEnd: h,
        pinned: p,
        togglePin: b,
        setPinned: v,
        setHovered: w,
        setFocusedId: k,
        tabbableId: N,
        moveFocus: M,
        nodeRefs: $,
        formatValue: E,
        reduce: S,
        canHover: A,
      } = u(),
      T = 0 === e.column && c > 1,
      C = T ? e.x - 6 : e.x + m + 6,
      L = e.y + e.height / 2,
      P = T
        ? f - 12
        : e.column === c - 1
          ? h - 12
          : (o[e.column + 1] ?? C) - C - 12,
      O = p?.type === "node" && p.id === e.id,
      F = { type: "node", id: e.id };
    return (0, t.jsx)(d.motion.div, {
      role: "none",
      className: "absolute top-0 left-0",
      initial: { opacity: 0, x: C, y: L + 8 * !S },
      animate: { opacity: n ? 0.4 : 1, x: C, y: L },
      exit: { opacity: 0, transition: x },
      transition: { default: r, opacity: l ? g : r },
      children: (0, t.jsx)(y.Button, {
        ref: (t) => {
          t ? $.current.set(e.id, t) : $.current.delete(e.id);
        },
        type: "button",
        variant: "plain",
        "data-sankey-node": "",
        "aria-pressed": O,
        "aria-label": `${e.label}, ${E(e.value)}`,
        tabIndex: N === e.id ? 0 : -1,
        whileHover: void 0,
        whileTap: void 0,
        onClick: () => b(F),
        onKeyDown: (t) => {
          "Escape" === t.key ? v(null) : M(e.id, t.key) && t.preventDefault();
        },
        onFocus: (t) => {
          (k(e.id), t.currentTarget.matches(":focus-visible") && w(F));
        },
        onBlur: () => w(null),
        onPointerEnter: A ? () => w(F) : void 0,
        onPointerLeave: A ? () => w(null) : void 0,
        style: { maxWidth: Math.max(P, 48) },
        className: (0, i.cn)(
          "absolute top-0 flex h-7 w-max -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-background/80 px-2 text-foreground text-xs backdrop-blur-sm transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-0",
          T ? "right-0" : "left-0",
          O && "bg-muted",
          s,
        ),
        children:
          a ??
          (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)("span", {
                className: "min-w-0 truncate",
                children: e.label,
              }),
              (0, t.jsx)("span", {
                className:
                  "shrink-0 font-mono text-muted-foreground tabular-nums",
                children: E(e.value),
              }),
            ],
          }),
      }),
    });
  }
  function w({
    mutedColor: e = "fill-muted-foreground/60",
    renderLabel: r,
    labelClassName: l,
  }) {
    let {
        nodes: a,
        columns: s,
        width: o,
        height: m,
        nodeWidth: f,
        ready: p,
        reduce: v,
        jump: y,
        path: k,
        pinned: N,
      } = u(),
      [M, $] = (0, n.useState)(!1);
    if (
      ((0, n.useEffect)(() => {
        if (!p || M) return;
        let e = setTimeout(() => $(!0), v ? 0 : (0.12 * s + 0.5) * 1e3);
        return () => clearTimeout(e);
      }, [p, M, s, v]),
      !p)
    )
      return null;
    let E = (e) => k && !k.nodes.has(e.id),
      S = (e) =>
        v ? { duration: 0 } : M ? b(v, y) : { ...h, delay: 0.12 * e.column };
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("svg", {
          "aria-hidden": "true",
          width: o,
          height: m,
          className: "pointer-events-none absolute inset-0 overflow-visible",
          children: (0, t.jsx)(c.AnimatePresence, {
            children: a.map((n) => {
              let r = N?.type === "node" && N.id === n.id;
              return (0, t.jsx)(
                d.motion.rect,
                {
                  rx: Math.min(f / 2, Math.max(n.height / 2, 0)),
                  width: f,
                  initial: {
                    opacity: 0,
                    y: 8 * !v,
                    attrX: n.x,
                    attrY: n.y,
                    height: Math.max(n.height, 2),
                  },
                  animate: {
                    opacity: E(n) ? 0.25 : 1,
                    y: 0,
                    attrX: n.x,
                    attrY: n.y,
                    height: Math.max(n.height, 2),
                  },
                  exit: { opacity: 0, transition: x },
                  transition: { default: S(n), opacity: M ? g : S(n) },
                  className: (0, i.cn)(
                    n.muted ? e : (n.color ?? e),
                    r && "stroke-2 stroke-foreground",
                  ),
                },
                n.id,
              );
            }),
          }),
        }),
        (0, t.jsx)(c.AnimatePresence, {
          children: a.map((e) =>
            (0, t.jsx)(
              j,
              {
                node: e,
                dimmed: !!E(e),
                transition: S(e),
                introDone: M,
                className: l,
                children: r?.(e),
              },
              e.id,
            ),
          ),
        }),
      ],
    });
  }
  let k = (e) => `${e >= 0.1 ? Math.round(100 * e) : (100 * e).toFixed(1)}%`;
  function N({
    children: e,
    unit: n = "users",
    shareOf: r = "of",
    width: l = 208,
    className: a,
  }) {
    let s = u(),
      { width: o, reduce: f, formatValue: h, ready: p } = s,
      g = p
        ? (function (e) {
            let {
              active: t,
              nodeById: n,
              links: r,
              columnTotals: i,
              columnLabels: l,
              nodeWidth: a,
            } = e;
            if (!t) return null;
            if ("node" === t.type) {
              let e = n.get(t.id);
              if (!e) return null;
              let r = e.y + e.height / 2;
              return {
                info: {
                  kind: "node",
                  node: e,
                  share: e.value / (i[e.column] || 1),
                  column: l[e.column],
                },
                x: e.x + a / 2,
                top: Math.min(e.y, r - 14),
                bottom: Math.max(e.y + e.height, r + 14),
              };
            }
            let s = r.find((e) => e.id === t.id),
              o = s && n.get(s.source),
              u = s && n.get(s.target);
            if (!s || !o || !u) return null;
            let c = (s.y0 + s.y1) / 2;
            return {
              info: {
                kind: "link",
                link: s,
                source: o,
                target: u,
                share: s.value / (o.value || 1),
              },
              x: (s.x0 + s.x1) / 2,
              top: c - s.width / 2,
              bottom: c + s.width / 2,
            };
          })(s)
        : null;
    if (!p) return null;
    let b = l / 2,
      v = g ? Math.min(Math.max(g.x, b + 4), o - b - 4) - b : 0,
      y = !!g && g.top < 72,
      j = g ? (y ? g.bottom + 8 : g.top - 8) : 0,
      w = f ? { duration: 0 } : { duration: 0.2, ease: m.EASE_OUT };
    return (0, t.jsx)(c.AnimatePresence, {
      children: g
        ? (0, t.jsx)(
            d.motion.div,
            {
              role: "tooltip",
              className: "pointer-events-none absolute top-0 left-0 z-10",
              style: { width: l },
              initial: { opacity: 0, x: v, y: j, scale: f ? 1 : 0.96 },
              animate: { opacity: 1, x: v, y: j, scale: 1 },
              exit: { opacity: 0, transition: x },
              transition: w,
              children: (0, t.jsx)("div", {
                className: (0, i.cn)(
                  "rounded-xl border border-border bg-background/95 px-3 py-2 text-xs backdrop-blur-sm",
                  y ? "" : "-translate-y-full",
                  a,
                ),
                children: e
                  ? e(g.info)
                  : "link" === g.info.kind
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsxs)("span", {
                            className:
                              "flex min-w-0 items-center gap-1.5 font-medium",
                            children: [
                              (0, t.jsx)("span", {
                                className: "truncate",
                                children: g.info.source.label,
                              }),
                              (0, t.jsx)("span", {
                                "aria-hidden": "true",
                                className: "text-muted-foreground",
                                children: "→",
                              }),
                              (0, t.jsx)("span", {
                                className: "truncate",
                                children: g.info.target.label,
                              }),
                            ],
                          }),
                          (0, t.jsxs)("span", {
                            className:
                              "mt-1 block text-muted-foreground tabular-nums",
                            children: [
                              h(g.info.link.value),
                              " ",
                              n,
                              " ·",
                              " ",
                              k(g.info.share),
                              " ",
                              r,
                              " ",
                              g.info.source.label,
                            ],
                          }),
                        ],
                      })
                    : (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)("span", {
                            className: "block truncate font-medium",
                            children: g.info.node.label,
                          }),
                          (0, t.jsxs)("span", {
                            className:
                              "mt-1 block text-muted-foreground tabular-nums",
                            children: [
                              h(g.info.node.value),
                              " ",
                              n,
                              " ·",
                              " ",
                              k(g.info.share),
                              g.info.column ? ` ${r} ${g.info.column}` : "",
                            ],
                          }),
                        ],
                      }),
              }),
            },
            "tooltip",
          )
        : null,
    });
  }
  function M({ children: e, className: n }) {
    let { width: r, height: l } = u();
    return (0, t.jsx)("div", {
      className: (0, i.cn)("relative", n),
      style: { width: r, height: l },
      children:
        e ??
        (0, t.jsxs)(t.Fragment, {
          children: [(0, t.jsx)(v, {}), (0, t.jsx)(w, {}), (0, t.jsx)(N, {})],
        }),
    });
  }
  function $({ className: e }) {
    let {
      columnLabels: n,
      columnX: r,
      columns: l,
      width: a,
      nodeWidth: s,
    } = u();
    return n.length
      ? (0, t.jsx)("div", {
          "aria-hidden": "true",
          className: (0, i.cn)("relative mb-3 h-4", e),
          style: { width: a },
          children: r.map((e, r) => {
            let i = n[r];
            if (!i) return null;
            let o = 0 === r && l > 1;
            return (0, t.jsx)(
              "span",
              {
                className:
                  "absolute top-0 whitespace-nowrap text-muted-foreground text-xs",
                style: o ? { right: a - e - s } : { left: e },
                children: i,
              },
              r,
            );
          }),
        })
      : null;
  }
  function E({ className: e, children: u, ...c }) {
    let d = (function ({
      nodes: e,
      links: t,
      columns: i = [],
      height: o = 300,
      minWidth: u = 560,
      nodeWidth: c = 10,
      nodePadding: d = 12,
      gutterStart: m = 128,
      gutterEnd: f = 120,
      highlighted: h,
      defaultHighlighted: p = null,
      onHighlightedChange: g,
      formatValue: x = r.formatChartValue,
      label: b = "Flow diagram",
    }) {
      let v = (0, l.useReducedMotion)() ?? !1,
        y = (0, a.useHoverCapable)(),
        j = (0, n.useRef)(null),
        w = (0, n.useRef)(new Map()),
        [k, N] = (0, n.useState)(null),
        [M, $] = (0, n.useState)(!1),
        [E, S] = (0, n.useState)(null),
        [A, T] = (0, n.useState)(null),
        [C, L] = (0, n.useState)(p),
        P = void 0 === h ? C : h;
      (0, n.useEffect)(() => {
        let e,
          t = j.current;
        if (!t) return;
        let n = null,
          r = new ResizeObserver(() => {
            let r = t.clientWidth;
            r !== n &&
              (null !== n &&
                ($(!0), clearTimeout(e), (e = setTimeout(() => $(!1), 150))),
              (n = r),
              N(r));
          });
        return (
          r.observe(t),
          () => {
            (r.disconnect(), clearTimeout(e));
          }
        );
      }, []);
      let O = Math.max(k ?? 640, u),
        F = (0, n.useMemo)(
          () =>
            (function (e, t, n) {
              let {
                  width: r,
                  height: i,
                  nodeWidth: l,
                  nodePadding: a,
                  gutterStart: o,
                  gutterEnd: u,
                } = n,
                c = new Map(e.map((e) => [e.id, e])),
                d = t.filter(
                  (e) => c.has(e.source) && c.has(e.target) && e.value > 0,
                ),
                m = new Map(),
                f = new Map();
              for (let e of d)
                (f.set(e.source, (f.get(e.source) ?? 0) + e.value),
                  m.set(e.target, (m.get(e.target) ?? 0) + e.value));
              let h = Math.max(1, ...e.map((e) => e.column + 1)),
                p = Math.max(r - o - u - l, 0),
                g = Array.from(
                  { length: h },
                  (e, t) => o + (1 === h ? 0 : (p * t) / (h - 1)),
                ),
                x = Array.from({ length: h }, () => []);
              for (let t of e) x[t.column]?.push(t);
              let b = (e) => Math.max(m.get(e) ?? 0, f.get(e) ?? 0),
                v = Math.min(
                  ...x
                    .filter((e) => e.length)
                    .map((e) => {
                      let t = e.reduce((e, t) => e + b(t.id), 0),
                        n = i - a * (e.length - 1);
                      return t > 0 ? Math.max(n, 0) / t : 1 / 0;
                    }),
                ),
                y = Number.isFinite(v) ? v : 0,
                j = new Map();
              for (let e of x) {
                let t =
                  (i -
                    (e.reduce((e, t) => e + b(t.id) * y, 0) +
                      a * Math.max(e.length - 1, 0))) /
                  2;
                for (let n of e) {
                  let e = b(n.id);
                  (j.set(n.id, {
                    ...n,
                    value: e,
                    x: g[n.column],
                    y: t,
                    height: e * y,
                  }),
                    (t += e * y + a));
                }
              }
              let w = (e) => {
                  let t = j.get(e);
                  return t ? t.y + t.height / 2 : 0;
                },
                k = [...d].sort((e, t) => w(e.target) - w(t.target)),
                N = [...d].sort((e, t) => w(e.source) - w(t.source)),
                M = new Map(),
                $ = new Map(),
                E = new Map(),
                S = new Map();
              for (let e of k) {
                let t = M.get(e.source) ?? 0;
                (E.set(e, (j.get(e.source)?.y ?? 0) + t + (e.value * y) / 2),
                  M.set(e.source, t + e.value * y));
              }
              for (let e of N) {
                let t = $.get(e.target) ?? 0;
                (S.set(e, (j.get(e.target)?.y ?? 0) + t + (e.value * y) / 2),
                  $.set(e.target, t + e.value * y));
              }
              let A = d.map((e) => {
                let t = (j.get(e.source)?.x ?? 0) + l,
                  n = j.get(e.target)?.x ?? 0,
                  r = e.value * y,
                  i = E.get(e) ?? 0,
                  a = S.get(e) ?? 0;
                return {
                  ...e,
                  id: `${e.source}->${e.target}`,
                  width: r,
                  x0: t,
                  x1: n,
                  y0: i,
                  y1: a,
                  path: (function (e, t, n, r, i) {
                    let l = i / 2,
                      [a, o, u, c, d] = [
                        n - l,
                        r - l,
                        r + l,
                        n + l,
                        (e + t) / 2,
                      ].map(s),
                      [m, f] = [s(e), s(t)];
                    return `M${m},${a}C${d},${a} ${d},${o} ${f},${o}L${f},${u}C${d},${u} ${d},${c} ${m},${c}Z`;
                  })(t, n, i, a, Math.max(r, 1)),
                };
              });
              return {
                nodes: e.flatMap((e) => {
                  let t = j.get(e.id);
                  return t ? [t] : [];
                }),
                links: A,
                columnX: g,
                columns: h,
              };
            })(e, t, {
              width: O,
              height: o,
              nodeWidth: c,
              nodePadding: d,
              gutterStart: m,
              gutterEnd: f,
            }),
          [e, t, O, o, c, d, m, f],
        ),
        U = (0, n.useMemo)(
          () => new Map(F.nodes.map((e) => [e.id, e])),
          [F.nodes],
        ),
        I = (0, n.useMemo)(() => {
          let e = Array.from({ length: F.columns }, () => 0);
          for (let t of F.nodes) e[t.column] += t.value;
          return e;
        }, [F]),
        R = (0, n.useCallback)(
          (e) =>
            !e ||
            ("node" === e.type
              ? U.has(e.id)
              : F.links.some((t) => t.id === e.id)),
          [U, F.links],
        ),
        D = R(E) ? E : null,
        _ = R(P) ? P : null,
        V = D ?? _,
        q = (0, n.useMemo)(
          () =>
            V
              ? (function (e, t) {
                  let n = new Set(),
                    r = new Set(),
                    i = [],
                    l = [];
                  if ("node" === t.type)
                    ((i = [t.id]), (l = [t.id]), r.add(t.id));
                  else {
                    let a = e.find((e) => e.id === t.id);
                    if (!a) return { links: n, nodes: r };
                    (n.add(a.id),
                      r.add(a.source).add(a.target),
                      (i = [a.source]),
                      (l = [a.target]));
                  }
                  let a = (t, i) => {
                    let l = new Set(t);
                    for (; t.length;) {
                      let a = t.shift();
                      for (let s of e) {
                        let e = i ? s.target : s.source,
                          o = i ? s.source : s.target;
                        e === a &&
                          (n.add(s.id),
                          r.add(o),
                          l.has(o) || (l.add(o), t.push(o)));
                      }
                    }
                  };
                  return (a(i, !0), a(l, !1), { links: n, nodes: r });
                })(F.links, V)
              : null,
          [V, F.links],
        ),
        H = (0, n.useCallback)(
          (e) => {
            (void 0 === h && L(e), g?.(e));
          },
          [h, g],
        ),
        B = (0, n.useCallback)(
          (e) => H(_?.type === e?.type && _?.id === e?.id ? null : e),
          [_, H],
        );
      (0, n.useEffect)(() => {
        if (!_) return;
        let e = (e) => {
            "Escape" === e.key && (H(null), S(null));
          },
          t = (e) => {
            let t = e.target;
            t?.closest("[data-sankey-node]") || H(null);
          };
        return (
          document.addEventListener("keydown", e),
          document.addEventListener("pointerdown", t),
          () => {
            (document.removeEventListener("keydown", e),
              document.removeEventListener("pointerdown", t));
          }
        );
      }, [_, H]);
      let W = (0, n.useCallback)(
          (e, t) => {
            let n = (function (e, t, n) {
              let { nodes: r, columns: i } = e,
                l = r.find((e) => e.id === t);
              if (!l) return;
              if ("Home" === n) return r[0]?.id;
              if ("End" === n) return r.at(-1)?.id;
              let a = r.filter((e) => e.column === l.column),
                s = a.findIndex((e) => e.id === t);
              if ("ArrowUp" === n) return a[s - 1]?.id;
              if ("ArrowDown" === n) return a[s + 1]?.id;
              if ("ArrowLeft" !== n && "ArrowRight" !== n) return;
              let o = "ArrowLeft" === n ? -1 : 1,
                u = l.y + l.height / 2,
                c = (e) => Math.abs(e.y + e.height / 2 - u);
              for (let e = l.column + o; e >= 0 && e < i; e += o) {
                let t = r
                  .filter((t) => t.column === e)
                  .sort((e, t) => c(e) - c(t))[0];
                if (t) return t.id;
              }
            })(F, e, t);
            return n
              ? (w.current.get(n)?.focus(), !0)
              : t.startsWith("Arrow") || "Home" === t || "End" === t;
          },
          [F],
        ),
        z =
          (A && U.has(A) ? A : null) ??
          (_?.type === "node" ? _.id : null) ??
          F.nodes[0]?.id ??
          null;
      return {
        ...F,
        nodeById: U,
        columnTotals: I,
        columnLabels: i,
        width: O,
        height: o,
        nodeWidth: c,
        gutterStart: m,
        gutterEnd: f,
        ready: null !== k,
        jump: M,
        hovered: D,
        setHovered: S,
        pinned: _,
        togglePin: B,
        setPinned: H,
        active: V,
        path: q,
        focusedId: A,
        setFocusedId: T,
        tabbableId: z,
        moveFocus: W,
        nodeRefs: w,
        scrollRef: j,
        formatValue: x,
        label: b,
        reduce: v,
        canHover: y,
      };
    })(c);
    return (0, t.jsx)(o.Provider, {
      value: d,
      children: (0, t.jsx)("figure", {
        "aria-label": d.label,
        className: (0, i.cn)("m-0 w-full", e),
        children: (0, t.jsx)("div", {
          ref: d.scrollRef,
          className: "w-full overflow-x-auto overscroll-x-contain",
          children: (0, t.jsx)("div", {
            style: { width: d.width },
            children:
              void 0 === u
                ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)($, {}), (0, t.jsx)(M, {})],
                  })
                : u,
          }),
        }),
      }),
    });
  }
  let S = {
      title: "User journeys",
      description: "Entry page to goal, last 30 days",
      goalsAriaLabel: "Goal",
      chartAriaLabel: "User journeys from entry page to outcome",
      columns: ["Entry", "Step 2", "Step 3", "Outcome"],
      droppedLabel: "Dropped off",
      users: "users",
      shareOf: "of",
      conversion: "Conversion",
      topPath: "Top path",
      biggestDrop: "Biggest drop-off",
      at: "at",
      none: "None yet",
    },
    A = [
      "fill-blue-500",
      "fill-orange-500",
      "fill-teal-500",
      "fill-sky-500",
      "fill-amber-500",
      "fill-lime-500",
      "fill-rose-500",
    ],
    T = "fill-emerald-500",
    C = {
      "/": "fill-blue-500",
      "/pricing": "fill-orange-500",
      "/blog/launch-week": "fill-teal-500",
      "/docs": "fill-sky-500",
      "/features": "fill-amber-500",
      "/docs/quickstart": "fill-lime-500",
      "/changelog": "fill-rose-500",
      "/signup": "fill-sky-500",
      "/contact": "fill-rose-500",
      "/checkout": "fill-teal-500",
      "/templates": "fill-lime-500",
      "/dashboard": "fill-blue-500",
      "/docs/api": "fill-sky-500",
      "/settings": "fill-amber-500",
    },
    L = (e, t, n) => [
      ...(t ? [{ pages: e, outcome: "converted", users: t }] : []),
      ...(n ? [{ pages: e, outcome: "dropped", users: n }] : []),
    ],
    P = [
      {
        id: "signup",
        label: "Signup",
        convertedLabel: "Signed up",
        journeys: [
          ...L(["/", "/pricing", "/signup"], 1840, 620),
          ...L(["/", "/features", "/signup"], 760, 410),
          ...L(["/", "/features", "/pricing"], 0, 690),
          ...L(["/pricing", "/features", "/signup"], 980, 540),
          ...L(["/pricing", "/features", "/contact"], 160, 280),
          ...L(["/blog/launch-week", "/changelog", "/signup"], 420, 360),
          ...L(["/blog/launch-week", "/features", "/pricing"], 0, 880),
          ...L(["/docs", "/docs/quickstart", "/signup"], 690, 300),
          ...L(["/docs", "/docs/quickstart", "/pricing"], 0, 540),
          ...L(["/docs", "/changelog", "/contact"], 90, 210),
        ],
      },
      {
        id: "purchase",
        label: "Purchase",
        convertedLabel: "Purchased",
        journeys: [
          ...L(["/", "/pricing", "/checkout"], 620, 1380),
          ...L(["/", "/features", "/checkout"], 210, 520),
          ...L(["/", "/features", "/pricing"], 0, 1100),
          ...L(["/pricing", "/features", "/checkout"], 540, 760),
          ...L(["/pricing", "/features", "/contact"], 120, 340),
          ...L(["/blog/launch-week", "/changelog", "/checkout"], 140, 420),
          ...L(["/blog/launch-week", "/features", "/pricing"], 0, 1020),
          ...L(["/docs", "/docs/quickstart", "/checkout"], 260, 480),
          ...L(["/docs", "/docs/quickstart", "/pricing"], 0, 620),
          ...L(["/docs", "/changelog", "/contact"], 60, 200),
        ],
      },
      {
        id: "activation",
        label: "Activation",
        convertedLabel: "Activated",
        journeys: [
          ...L(["/", "/signup", "/dashboard"], 1460, 540),
          ...L(["/", "/templates", "/dashboard"], 720, 380),
          ...L(["/", "/pricing", "/settings"], 240, 620),
          ...L(["/pricing", "/signup", "/dashboard"], 980, 420),
          ...L(["/pricing", "/signup", "/settings"], 310, 290),
          ...L(["/blog/launch-week", "/templates", "/dashboard"], 520, 460),
          ...L(["/blog/launch-week", "/pricing", "/settings"], 90, 410),
          ...L(["/docs", "/docs/quickstart", "/docs/api"], 860, 340),
          ...L(["/docs", "/docs/quickstart", "/dashboard"], 410, 220),
          ...L(["/docs", "/templates", "/docs/api"], 180, 240),
        ],
      },
    ];
  var O = e.i(9982),
    F = e.i(71715);
  function U({ summary: e, labels: n, separator: r = " → " }) {
    let i = e.topPath?.join(r) ?? n.none,
      l = e.biggestDrop
        ? `${e.biggestDrop.page} ${n.at} ${n.columns[e.biggestDrop.column] ?? ""}`.trim()
        : n.none;
    return (0, t.jsxs)("dl", {
      "aria-live": "polite",
      className:
        "flex flex-wrap items-center gap-x-5 gap-y-1.5 border-border border-t px-4 py-3 text-xs",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center gap-1.5",
          children: [
            (0, t.jsx)("dt", {
              className: "text-muted-foreground",
              children: n.conversion,
            }),
            (0, t.jsx)("dd", {
              className: "font-mono font-medium tabular-nums",
              children: (0, t.jsx)(F.NumberTicker, {
                value: e.conversion,
                decimals: 1,
                format: (e) => e.toFixed(1),
                suffix: "%",
                animateOnMount: !1,
                duration: 0.5,
              }),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex min-w-0 items-center gap-1.5",
          children: [
            (0, t.jsx)("dt", {
              className: "shrink-0 text-muted-foreground",
              children: n.topPath,
            }),
            (0, t.jsx)("dd", {
              className: "min-w-0 truncate font-medium",
              children: (0, t.jsx)(O.ActionSwapText, { value: i, children: i }),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex min-w-0 items-center gap-1.5",
          children: [
            (0, t.jsx)("dt", {
              className: "shrink-0 text-muted-foreground",
              children: n.biggestDrop,
            }),
            (0, t.jsx)("dd", {
              className: "min-w-0 truncate font-medium",
              children: (0, t.jsx)(O.ActionSwapText, { value: l, children: l }),
            }),
          ],
        }),
      ],
    });
  }
  var I = e.i(872289);
  function R({ goals: e, goalId: n, onGoalChange: r, labels: i }) {
    return (0, t.jsxs)("header", {
      className: "flex flex-wrap items-center justify-between gap-3 px-4 pt-4",
      children: [
        (0, t.jsxs)("div", {
          className: "min-w-0",
          children: [
            (0, t.jsx)("h3", {
              className: "font-medium text-sm",
              children: i.title,
            }),
            (0, t.jsx)("p", {
              className: "mt-0.5 text-muted-foreground text-xs",
              children: i.description,
            }),
          ],
        }),
        e.length > 1
          ? (0, t.jsx)(I.Tabs, {
              value: n,
              onValueChange: r,
              variant: "pill",
              children: (0, t.jsx)(I.TabsList, {
                "aria-label": i.goalsAriaLabel,
                children: e.map((e) =>
                  (0, t.jsx)(
                    I.TabsTrigger,
                    { value: e.id, className: "text-xs", children: e.label },
                    e.id,
                  ),
                ),
              }),
            })
          : null,
      ],
    });
  }
  let D = "outcome:converted",
    _ = "outcome:dropped",
    V = (e, t) => `${e}:${t}`;
  function q({
    goals: e = P,
    goalId: l,
    defaultGoalId: a,
    onGoalChange: s,
    onHighlightChange: o,
    pageColors: u = C,
    palette: c = A,
    convertedColor: d = T,
    formatValue: m = r.formatCompactValue,
    height: f = 300,
    labels: h,
    className: p,
  }) {
    let g = { ...S, ...h },
      [x, b] = (0, n.useState)(a ?? e[0]?.id ?? ""),
      y = l ?? x,
      j = e.find((e) => e.id === y) ?? e[0],
      k = Math.max(g.columns.length, 2),
      L = (0, n.useMemo)(
        () =>
          (function (
            e,
            {
              columns: t,
              convertedLabel: n,
              droppedLabel: r,
              pageColors: i,
              palette: l = A,
              convertedColor: a = T,
            },
          ) {
            let s = new Map(),
              o = new Map(),
              u = new Map(),
              c = (e, t, n) => {
                let r = `${e}->${t}`,
                  i = u.get(r) ?? { source: e, target: t, value: 0 };
                ((i.value += n), u.set(r, i));
              };
            for (let n of e) {
              let e = n.pages.slice(0, t - 1).map((e, t) => {
                let r = V(t, e);
                return (
                  o.has(r) ||
                    o.set(r, {
                      id: r,
                      label: e,
                      column: t,
                      color:
                        i[e] ??
                        (function (e, t) {
                          let n = 0;
                          for (let t of e) n = (31 * n + t.charCodeAt(0)) >>> 0;
                          return t[n % t.length];
                        })(e, l),
                    }),
                  s.set(r, (s.get(r) ?? 0) + n.users),
                  r
                );
              });
              e.push("converted" === n.outcome ? D : _);
              for (let t = 1; t < e.length; t++) c(e[t - 1], e[t], n.users);
            }
            let d = [...o.values()].sort(
                (e, t) =>
                  e.column - t.column ||
                  (s.get(t.id) ?? 0) - (s.get(e.id) ?? 0),
              ),
              m = t - 1;
            return {
              nodes: [
                ...d,
                { id: D, label: n, column: m, color: a },
                { id: _, label: r, column: m, muted: !0 },
              ],
              links: [...u.values()],
            };
          })(j?.journeys ?? [], {
            columns: k,
            convertedLabel: j?.convertedLabel ?? "",
            droppedLabel: g.droppedLabel,
            pageColors: u,
            palette: c,
            convertedColor: d,
          }),
        [j, k, g.droppedLabel, u, c, d],
      ),
      O = (0, n.useMemo)(
        () =>
          (function (e) {
            let t = 0,
              n = 0,
              r = null,
              i = new Map();
            for (let l of e) {
              if (((t += l.users), "converted" === l.outcome)) {
                ((n += l.users), (!r || l.users > r.users) && (r = l));
                continue;
              }
              let e = l.pages.length - 1,
                a = l.pages[e];
              if (void 0 === a) continue;
              let s = V(e, a),
                o = i.get(s) ?? { page: a, column: e, users: 0 };
              ((o.users += l.users), i.set(s, o));
            }
            let l =
              [...i.values()].sort((e, t) => t.users - e.users)[0] ?? null;
            return {
              total: t,
              conversion: t ? (n / t) * 100 : 0,
              topPath: r?.pages ?? null,
              biggestDrop: l,
            };
          })(j?.journeys ?? []),
        [j],
      );
    return (0, t.jsxs)("section", {
      "aria-label": g.title,
      className: (0, i.cn)(
        "mx-auto w-full max-w-3xl overflow-clip rounded-2xl border border-border bg-background",
        p,
      ),
      children: [
        (0, t.jsx)(R, {
          goals: e,
          goalId: j?.id ?? "",
          onGoalChange: (e) => {
            (void 0 === l && b(e), s?.(e));
          },
          labels: g,
        }),
        (0, t.jsx)("div", {
          className: "px-2 pt-4 pb-3",
          children: (0, t.jsxs)(E, {
            nodes: L.nodes,
            links: L.links,
            columns: g.columns,
            height: f,
            formatValue: m,
            onHighlightedChange: o,
            label: g.chartAriaLabel,
            children: [
              (0, t.jsx)($, {}),
              (0, t.jsxs)(M, {
                children: [
                  (0, t.jsx)(v, {}),
                  (0, t.jsx)(w, {}),
                  (0, t.jsx)(N, { unit: g.users, shareOf: g.shareOf }),
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)(U, { summary: O, labels: g }),
      ],
    });
  }
  e.s(
    [
      "UserJourneysSankeyPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsx)(q, {}),
        });
      },
    ],
    438071,
  );
}
