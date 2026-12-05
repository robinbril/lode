// Module 815165
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(772328),
    n = e.i(271645),
    l = e.i(647163),
    o = e.i(957618);
  let a = new Intl.NumberFormat("en-US"),
    i = "color-mix(in srgb, var(--foreground) 5%, transparent)";
  function s(e, t) {
    let r = [],
      n = [];
    for (let l = 0; l < t; l++) {
      let t = 0,
        o = 0;
      for (let r of e)
        l < r.values.length && ((t += r.values[l]), (o += r.base));
      if (0 === o) break;
      (r.push(t), n.push(o));
    }
    return { values: r, bases: n };
  }
  let u = (0, n.createContext)(null);
  function c() {
    let e = (0, n.useContext)(u);
    if (!e) throw Error("CohortGrid parts must be inside CohortGrid");
    return e;
  }
  function d({
    lowLabel: e = "0%",
    highLabel: r = "100%",
    steps: n = 5,
    className: o,
  }) {
    let { color: a } = c();
    return (0, t.jsxs)("span", {
      "aria-hidden": "true",
      className: (0, l.cn)(
        "inline-flex items-center gap-1 text-xs text-muted-foreground",
        o,
      ),
      children: [
        (0, t.jsx)("span", {
          className: "mr-0.5 font-mono tabular-nums",
          children: e,
        }),
        Array.from({ length: n }, (e, r) => {
          let l = n > 1 ? r / (n - 1) : 1;
          return (0, t.jsx)(
            "span",
            {
              className: "relative size-3 overflow-clip rounded-sm",
              style: { background: i },
              children: (0, t.jsx)("span", {
                className:
                  "absolute inset-0 transition-[background-color] duration-500",
                style: { backgroundColor: a, opacity: 0.08 + 0.92 * l },
              }),
            },
            l,
          );
        }),
        (0, t.jsx)("span", {
          className: "ml-0.5 font-mono tabular-nums",
          children: r,
        }),
      ],
    });
  }
  var m = e.i(532181),
    p = e.i(237581),
    f = e.i(824524),
    x = e.i(349130);
  function h({ row: e, col: r }) {
    let {
        cellAt: n,
        labelOf: o,
        periodName: a,
        formatRatio: s,
        formatValue: u,
        unit: d,
        color: v,
        strongTextClassName: g,
        active: b,
        setActive: y,
        focus: w,
        setFocus: j,
        onKeyDown: N,
        tooltipId: k,
        delay: E,
        reduce: C,
      } = c(),
      { value: L, base: R, ratio: T, strength: A } = n(e, r),
      S = b?.row === e && b?.col === r,
      $ = null !== b && b.row !== e && b.col !== r,
      M = { row: e, col: r },
      P = `${u(L)} of ${u(R)}${d ? ` ${d}` : ""}`,
      D = p.EASE_OUT_CSS;
    return (0, t.jsx)(m.motion.div, {
      initial: !C && { opacity: 0, y: 6, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: {
        duration: 0.5,
        ease: p.EASE_OUT,
        delay: E + (e + r) * 0.04,
      },
      children: (0, t.jsxs)(f.Button, {
        type: "button",
        variant: "plain",
        "data-cohort-cell": `${e}-${r}`,
        tabIndex: w.row === e && w.col === r ? 0 : -1,
        "aria-label": `${o(e)}, ${a(r)}: ${s(T)} retained, ${P}`,
        "aria-describedby": S ? k : void 0,
        onPointerEnter: (e) => {
          "touch" !== e.pointerType && y(M);
        },
        onFocus: () => {
          (j(M), y(M));
        },
        onBlur: () => y(null),
        onClick: () => y(M),
        onKeyDown: (e) => N(e, M),
        whileHover: void 0,
        className:
          "group relative flex h-8 w-full min-w-11 items-center justify-center focus-visible:ring-0 focus-visible:ring-offset-0",
        children: [
          (0, t.jsxs)("span", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 rounded-md",
            style: {
              background: i,
              opacity: $ ? 0.3 : 1,
              transition: `opacity 200ms ${D}`,
            },
            children: [
              (0, t.jsx)("span", {
                className: "absolute inset-0 rounded-md",
                style: {
                  backgroundColor: v,
                  opacity: 0.08 + 0.92 * A,
                  transition: `opacity 500ms ${D}, background-color 500ms ${D}`,
                },
              }),
              (0, t.jsx)("span", {
                className: (0, l.cn)(
                  "absolute inset-0 rounded-md border transition-colors duration-150",
                  S ? "border-foreground/60" : "border-transparent",
                ),
              }),
              (0, t.jsx)("span", {
                className:
                  "absolute -inset-0.5 rounded-lg ring-ring group-focus-visible:ring-2",
              }),
            ],
          }),
          (0, t.jsx)("span", {
            "aria-hidden": "true",
            className: (0, l.cn)(
              "pointer-events-none relative font-mono text-xs tabular-nums",
              A >= 0.58 ? g : "text-foreground",
            ),
            style: {
              opacity: $ ? 0.35 : 1,
              transition: `opacity 200ms ${D}, color 500ms ${D}`,
            },
            children: (0, t.jsx)(x.DigitSwap, { value: s(T) }),
          }),
        ],
      }),
    });
  }
  function v({ children: e, className: r }) {
    let {
        rows: n,
        periods: o,
        periodLabel: a,
        cohortHeader: i,
        formatValue: s,
        rowCount: u,
        avgIndex: d,
        lengthOf: f,
        labelOf: x,
        active: g,
        setActive: b,
        gridRef: y,
        ariaLabel: w,
        delay: j,
        reduce: N,
      } = c(),
      k = Array.from({ length: o }, (e, t) => t);
    return (0, t.jsxs)("div", {
      className: (0, l.cn)(
        "relative max-w-full overflow-x-auto overscroll-x-contain",
        r,
      ),
      children: [
        (0, t.jsxs)("table", {
          ref: y,
          "aria-label": w,
          className: "w-full border-separate border-spacing-0",
          onPointerLeave: (e) => {
            "touch" !== e.pointerType && b(null);
          },
          children: [
            (0, t.jsx)("thead", {
              children: (0, t.jsxs)("tr", {
                children: [
                  (0, t.jsx)("th", {
                    scope: "col",
                    className:
                      "sticky left-0 z-10 bg-background pr-3 pb-1.5 text-left text-xs font-normal text-muted-foreground",
                    children: i,
                  }),
                  k.map((e) =>
                    (0, t.jsx)(
                      "th",
                      {
                        scope: "col",
                        className: (0, l.cn)(
                          "px-0.5 pb-1.5 text-center font-mono text-xs font-normal transition-colors duration-200",
                          g?.col === e
                            ? "text-foreground"
                            : "text-muted-foreground",
                        ),
                        children: a(e),
                      },
                      e,
                    ),
                  ),
                ],
              }),
            }),
            (0, t.jsx)("tbody", {
              children: Array.from({ length: u }, (e, r) => {
                let o,
                  a = r === d,
                  i = f(r),
                  u = a ? "average" : n[r].id;
                return (0, t.jsxs)(
                  "tr",
                  {
                    children: [
                      (0, t.jsx)("th", {
                        scope: "row",
                        className: (0, l.cn)(
                          "sticky left-0 z-10 bg-background pr-3 text-left font-normal",
                          a && "pt-2",
                        ),
                        children: (0, t.jsxs)(m.motion.span, {
                          ...((o = 0.04 * r),
                          {
                            initial: !N && {
                              opacity: 0,
                              y: 6,
                              filter: "blur(4px)",
                            },
                            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                            transition: {
                              duration: 0.5,
                              ease: p.EASE_OUT,
                              delay: j + o,
                            },
                          }),
                          className: (0, l.cn)(
                            "flex items-baseline gap-2 whitespace-nowrap text-xs transition-colors duration-200",
                            g?.row === r
                              ? "text-foreground"
                              : a
                                ? "font-medium text-foreground"
                                : "text-muted-foreground",
                          ),
                          children: [
                            (0, t.jsx)("span", { children: x(r) }),
                            a
                              ? null
                              : (0, t.jsx)("span", {
                                  className:
                                    "font-mono text-muted-foreground tabular-nums",
                                  children: s(n[r].base),
                                }),
                          ],
                        }),
                      }),
                      k.map((e) =>
                        (0, t.jsx)(
                          "td",
                          {
                            className: (0, l.cn)("p-0.5", a && "pt-2"),
                            children:
                              e < i
                                ? (0, t.jsx)(h, { row: r, col: e })
                                : (0, t.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "block h-8 min-w-11",
                                  }),
                          },
                          e,
                        ),
                      ),
                    ],
                  },
                  u,
                );
              }),
            }),
          ],
        }),
        e,
      ],
    });
  }
  var g = e.i(124741);
  function b({ children: e, side: r = "right", className: o }) {
    let {
        gridRef: a,
        tooltipId: i,
        tooltip: s,
        formatValue: u,
        formatRatio: d,
        unit: m,
      } = c(),
      p = s ? `${s.cell.row}-${s.cell.col}` : null,
      [f, x] = (0, n.useState)(null),
      h = (0, n.useMemo)(
        () => ({
          get current() {
            return p
              ? (a.current?.querySelector(`[data-cohort-cell="${p}"]`) ?? null)
              : null;
          },
        }),
        [a, p],
      );
    return (0, t.jsx)(
      g.Tooltip,
      {
        open: null !== s && f !== p,
        onOpenChange: (e) => {
          e || x(p);
        },
        id: i,
        side: r,
        anchorRef: h,
        className: (0, l.cn)("text-left", o),
        content:
          s &&
          ("function" == typeof e
            ? e(s)
            : (e ??
              (0, t.jsxs)("span", {
                className: "grid gap-0.5",
                children: [
                  (0, t.jsxs)("span", {
                    className: "text-muted-foreground",
                    children: [s.cohort, " · ", s.period],
                  }),
                  (0, t.jsxs)("span", {
                    className: "flex items-baseline gap-2",
                    children: [
                      (0, t.jsx)("span", {
                        className: "font-mono font-medium tabular-nums",
                        children: d(s.ratio),
                      }),
                      (0, t.jsxs)("span", {
                        className:
                          "font-mono text-muted-foreground tabular-nums",
                        children: [
                          u(s.value),
                          " / ",
                          u(s.base),
                          m ? ` ${m}` : "",
                        ],
                      }),
                    ],
                  }),
                ],
              }))),
      },
      p ?? "closed",
    );
  }
  function y({ children: e, className: i, ...c }) {
    let m = (function ({
      rows: e,
      periods: t,
      periodLabel: l = (e) => `W${e}`,
      periodName: i = (e) => `Week ${e}`,
      cohortHeader: u = "Cohort",
      unit: c = "",
      formatValue: d = (e) => a.format(Math.round(e)),
      formatRatio: m = (e) => `${Math.round(100 * e)}%`,
      color: p = "var(--color-teal-500)",
      strongTextClassName: f = "text-teal-950",
      maxRatio: x = 1,
      showAverage: h = !0,
      averageLabel: v = "All cohorts",
      delay: g = 0,
      ariaLabel: b = "Cohort retention",
      activeCell: y,
      defaultActiveCell: w = null,
      onActiveCellChange: j,
    }) {
      let N = (0, r.useReducedMotion)() ?? !1,
        k = (0, o.useHoverCapable)(),
        E = (0, n.useRef)(null),
        C = (0, n.useId)(),
        L = t ?? Math.max(1, ...e.map((e) => e.values.length)),
        R = (0, n.useMemo)(() => s(e, L), [e, L]),
        T = h && R.values.length > 0 ? e.length : -1,
        A = e.length + +(T >= 0),
        S = (t) =>
          t === T ? R.values.length : Math.min(e[t]?.values.length ?? 0, L),
        $ = (e) =>
          null !== e &&
          e.row >= 0 &&
          e.row < A &&
          e.col >= 0 &&
          e.col < S(e.row),
        M = (t, r) => {
          let n = t === T,
            l = n ? R.values[r] : e[t].values[r],
            o = n ? R.bases[r] : e[t].base,
            a = o > 0 ? l / o : 0;
          return {
            value: l,
            base: o,
            ratio: a,
            strength: Math.max(0, Math.min(1, a / Math.max(x, 1e-4))),
          };
        },
        P = (t) => (t === T ? v : (e[t]?.label ?? "")),
        [D, U] = (0, n.useState)(w),
        O = void 0 === y ? D : y,
        F = $(O) ? O : null,
        H = (e) => {
          (e && F ? e.row === F.row && e.col === F.col : e === F) ||
            (void 0 === y && U(e), j?.(e));
        },
        [B, I] = (0, n.useState)({ row: 0, col: 0 }),
        _ = $(B) ? B : { row: 0, col: 0 },
        z = F
          ? {
              cell: F,
              cohort: P(F.row),
              period: i(F.col),
              average: F.row === T,
              ...M(F.row, F.col),
            }
          : null;
      return {
        rows: e,
        periods: L,
        periodLabel: l,
        periodName: i,
        cohortHeader: u,
        unit: c,
        formatValue: d,
        formatRatio: m,
        color: p,
        strongTextClassName: f,
        delay: g,
        ariaLabel: b,
        averageLabel: v,
        average: R,
        avgIndex: T,
        rowCount: A,
        lengthOf: S,
        cellAt: M,
        labelOf: P,
        active: F,
        setActive: H,
        focus: _,
        setFocus: I,
        onKeyDown: (e, t) => {
          var r;
          let { row: n, col: l } = t,
            o = null;
          if ("ArrowRight" === e.key) o = { row: n, col: l + 1 };
          else if ("ArrowLeft" === e.key) o = { row: n, col: l - 1 };
          else if ("Home" === e.key) o = { row: n, col: 0 };
          else if ("End" === e.key) o = { row: n, col: S(n) - 1 };
          else if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
            let t = "ArrowDown" === e.key ? 1 : -1;
            for (let e = n + t; e >= 0 && e < A; e += t)
              if (l < S(e)) {
                o = { row: e, col: l };
                break;
              }
            if (!o) return void e.preventDefault();
          } else if ("Escape" === e.key) return void H(null);
          else return;
          (e.preventDefault(),
            $(o) &&
              (I((r = o)),
              E.current
                ?.querySelector(`[data-cohort-cell="${r.row}-${r.col}"]`)
                ?.focus()));
        },
        tooltip: z,
        gridRef: E,
        tooltipId: C,
        reduce: N,
        canHover: k,
      };
    })(c);
    return (0, t.jsx)(u.Provider, {
      value: m,
      children: (0, t.jsx)("div", {
        className: (0, l.cn)("min-w-0 max-w-full", i),
        children:
          void 0 === e
            ? (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsx)(v, { children: (0, t.jsx)(b, {}) }),
                  (0, t.jsx)(d, { className: "mt-3" }),
                ],
              })
            : e,
      }),
    });
  }
  let w = {
      title: "Retention",
      description: "Weekly signup cohorts, last 8 weeks",
      metricsAriaLabel: "Retention metric",
      gridAriaLabel: "Weekly cohort retention",
      cohortHeader: "Cohort",
      averageLabel: "All cohorts",
      averageFirst: "Avg W1",
      best: "Best",
      trend: "Latest vs prev",
      trendUnit: "pts",
      legendLow: "0%",
      legendHigh: "100%",
    },
    j = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }),
    N = [
      {
        id: "users",
        label: "Users",
        unit: "users",
        color: "var(--color-teal-500)",
        strongTextClassName: "text-teal-950",
      },
      {
        id: "revenue",
        label: "Revenue",
        color: "var(--color-sky-500)",
        strongTextClassName: "text-sky-950",
        formatValue: (e) => j.format(e),
      },
    ],
    k = (e, t) => ({
      base: e,
      values: [e, ...t.map((t) => Math.round((e * t) / 100))],
    }),
    E = [
      [
        "Sep 29",
        1240,
        22320,
        [41, 33, 29, 26, 24, 23, 22],
        [72, 66, 64, 63, 64, 66, 68],
      ],
      [
        "Oct 6",
        1385,
        24930,
        [44, 35, 30, 27, 25, 24],
        [75, 69, 67, 67, 69, 71],
      ],
      ["Oct 13", 1162, 19750, [39, 31, 27, 25, 23], [68, 62, 60, 61, 62]],
      ["Oct 20", 1508, 28650, [46, 37, 32, 29], [78, 72, 71, 73]],
      ["Oct 27", 1620, 31590, [48, 38, 33], [81, 76, 75]],
      ["Nov 3", 1447, 26770, [45, 36], [77, 72]],
      ["Nov 10", 1712, 34240, [50], [84]],
      ["Nov 17", 1834, 35760, [], []],
    ].map(([e, t, r, n, l]) => ({
      id: e.toLowerCase().replace(/\s+/g, "-"),
      label: e,
      series: { users: k(t, n), revenue: k(r, l) },
    }));
  var C = e.i(886048),
    L = e.i(375775);
  function R(e, t = 0) {
    return {
      initial: !e && { opacity: 0, y: 8, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: { duration: 0.5, ease: p.EASE_OUT, delay: t },
    };
  }
  let T = (e) => `${(100 * e).toFixed(1)}%`;
  function A({ summary: e, labels: n, delay: o = 0 }) {
    let a = (0, r.useReducedMotion)() ?? !1,
      { averageFirst: i, best: s, trend: u } = e,
      c = (u ?? 0) >= 0,
      p = c ? L.ArrowUpRight : C.ArrowDownRight;
    return (0, t.jsxs)(m.motion.div, {
      ...R(a, o),
      className:
        "mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-3 text-xs",
      children: [
        (0, t.jsxs)("p", {
          "aria-live": "polite",
          className:
            "flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground",
          children: [
            null !== i
              ? (0, t.jsxs)("span", {
                  className: "inline-flex items-baseline gap-1.5",
                  children: [
                    n.averageFirst,
                    (0, t.jsx)(x.DigitSwap, {
                      value: T(i),
                      className: "font-mono text-foreground tabular-nums",
                    }),
                  ],
                })
              : null,
            s
              ? (0, t.jsxs)("span", {
                  className: "inline-flex items-baseline gap-1.5",
                  children: [
                    n.best,
                    (0, t.jsx)("span", {
                      className: "text-foreground",
                      children: s.label,
                    }),
                    (0, t.jsx)(x.DigitSwap, {
                      value: T(s.ratio),
                      className: "font-mono text-foreground tabular-nums",
                    }),
                  ],
                })
              : null,
            null !== u
              ? (0, t.jsxs)("span", {
                  className: "inline-flex items-center gap-1.5",
                  children: [
                    n.trend,
                    (0, t.jsxs)("span", {
                      className: (0, l.cn)(
                        "inline-flex items-center gap-0.5 font-mono tabular-nums",
                        c
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400",
                      ),
                      children: [
                        (0, t.jsx)(p, {
                          "aria-hidden": "true",
                          className: "size-3.5",
                        }),
                        (0, t.jsx)(x.DigitSwap, {
                          value: `${c ? "+" : "−"}${Math.abs(u).toFixed(1)}`,
                        }),
                        (0, t.jsx)("span", {
                          className: "ml-0.5",
                          children: n.trendUnit,
                        }),
                      ],
                    }),
                  ],
                })
              : null,
          ],
        }),
        (0, t.jsx)(d, { lowLabel: n.legendLow, highLabel: n.legendHigh }),
      ],
    });
  }
  var S = e.i(872289);
  function $({ metrics: e, metric: n, onMetricChange: l, labels: o }) {
    let a = (0, r.useReducedMotion)() ?? !1;
    return (0, t.jsxs)(m.motion.div, {
      ...R(a),
      className: "flex flex-wrap items-center justify-between gap-3",
      children: [
        (0, t.jsxs)("div", {
          className: "min-w-0",
          children: [
            (0, t.jsx)("h3", {
              className: "text-sm font-medium text-foreground",
              children: o.title,
            }),
            (0, t.jsx)("p", {
              className: "text-xs text-muted-foreground",
              children: o.description,
            }),
          ],
        }),
        e.length > 1
          ? (0, t.jsx)(S.Tabs, {
              value: n,
              onValueChange: l,
              variant: "pill",
              children: (0, t.jsx)(S.TabsList, {
                "aria-label": o.metricsAriaLabel,
                children: e.map((e) =>
                  (0, t.jsx)(
                    S.TabsTrigger,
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
  function M({
    cohorts: e = E,
    metrics: o = N,
    metric: a,
    defaultMetric: i,
    onMetricChange: u,
    periods: c,
    periodLabel: d,
    periodName: m,
    showAverage: p = !0,
    onActiveCellChange: f,
    labels: x,
    className: h,
  }) {
    let g = { ...w, ...x },
      j = (0, r.useReducedMotion)() ?? !1,
      [k, C] = (0, n.useState)(i ?? o[0]?.id ?? ""),
      L = a ?? k,
      R = o.find((e) => e.id === L) ?? o[0],
      T = (0, n.useMemo)(
        () =>
          e.map((e) => {
            let t = R ? e.series[R.id] : void 0;
            return {
              id: e.id,
              label: e.label,
              base: t?.base ?? 0,
              values: t?.values ?? [],
            };
          }),
        [e, R],
      ),
      S = (0, n.useMemo)(() => {
        let e, t, r;
        return (
          (t =
            (e = s(T, 2)).values.length > 1 ? e.values[1] / e.bases[1] : null),
          {
            averageFirst: t,
            best: (r = T.map((e) => ({
              label: e.label,
              ratio:
                e.values.length > 1 && e.base > 0 ? e.values[1] / e.base : null,
            })).filter((e) => null !== e.ratio)).reduce(
              (e, t) => (null === e || t.ratio > e.ratio ? t : e),
              null,
            ),
            trend:
              r.length > 1
                ? (r[r.length - 1].ratio - r[r.length - 2].ratio) * 100
                : null,
          }
        );
      }, [T]),
      P =
        c ??
        Math.max(
          1,
          ...e.flatMap((e) =>
            Object.values(e.series).map((e) => e.values.length),
          ),
        );
    return (0, t.jsxs)("section", {
      className: (0, l.cn)(
        "mx-auto w-full max-w-xl rounded-2xl border border-border bg-background p-4",
        h,
      ),
      children: [
        (0, t.jsx)($, {
          metrics: o,
          metric: R?.id ?? "",
          onMetricChange: (e) => {
            (void 0 === a && C(e), u?.(e));
          },
          labels: g,
        }),
        (0, t.jsxs)(y, {
          rows: T,
          periods: P,
          periodLabel: d,
          periodName: m,
          cohortHeader: g.cohortHeader,
          averageLabel: g.averageLabel,
          ariaLabel: g.gridAriaLabel,
          unit: R?.unit ?? "",
          formatValue: R?.formatValue,
          color: R?.color,
          strongTextClassName: R?.strongTextClassName,
          maxRatio: R?.maxRatio,
          showAverage: p,
          onActiveCellChange: f,
          delay: 0.07,
          className: "mt-4",
          children: [
            (0, t.jsx)(v, { children: (0, t.jsx)(b, {}) }),
            (0, t.jsx)(A, {
              summary: S,
              labels: g,
              delay: 0.35000000000000003 * !j,
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "RetentionCohortsGridPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsx)(M, {}),
        });
      },
    ],
    815165,
  );
}
