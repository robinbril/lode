// Module 332784
{
  ("use strict");
  let t, a;
  var i = e.i(843476),
    n = e.i(532181),
    s = e.i(647163),
    r = e.i(271645);
  let o = new Intl.NumberFormat("en-US"),
    l = new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1,
    }),
    d = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }),
    c = {
      count: (e) => o.format(Math.round(e)),
      compact: (e) => l.format(e).toLowerCase(),
      duration: (e) => {
        let t = Math.max(0, Math.round(e)),
          a = Math.floor(t / 60);
        return a > 0 ? `${a}m ${String(t % 60).padStart(2, "0")}s` : `${t}s`;
      },
      percent: (e) => `${Math.round(e)}%`,
      day: (e) => d.format(e),
    },
    u = { good: 40, bad: 60 },
    m = {
      good: "text-emerald-700 dark:text-emerald-400",
      fair: "text-amber-700 dark:text-amber-400",
      bad: "text-rose-700 dark:text-rose-400",
    };
  function x(e, t) {
    return e <= t.good ? "good" : e >= t.bad ? "bad" : "fair";
  }
  function h(e, t) {
    let a = new Date(`${e}T00:00:00Z`);
    return (a.setUTCDate(a.getUTCDate() - t), a);
  }
  var p = e.i(237581);
  let g = { duration: 0.22, ease: p.EASE_OUT },
    f = { duration: 0.15, ease: p.EASE_IN },
    v = { duration: 0.6, ease: p.EASE_OUT },
    y = (e) =>
      `inset(0 ${(100 - 100 * Math.max(0.02, Math.min(1, e))).toFixed(2)}% 0 0 round 0.5rem)`;
  function b(e, t) {
    return {
      initial: e ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: e
        ? { duration: 0.2 }
        : { duration: 0.5, ease: p.EASE_OUT, delay: 0.07 * t },
    };
  }
  function w({
    values: e,
    endDate: t,
    title: a,
    unit: o,
    formatters: l,
    strokeClassName: d,
    fillClassName: c,
    dotClassName: u,
    reduce: m,
  }) {
    let [x, p] = (0, r.useState)(null),
      g = e.length - 1,
      f = x ?? g,
      y = Math.max(1, ...e),
      b = (e) => (e / Math.max(g, 1)) * 320,
      j = (e) => 76 - (e / y) * 72,
      N = e
        .map((e, t) => `${t ? "L" : "M"}${b(t).toFixed(1)},${j(e).toFixed(1)}`)
        .join(" "),
      k = `${N} L320,80 L0,80 Z`,
      M = e.indexOf(y),
      T = (e) => {
        let t = e.currentTarget.getBoundingClientRect();
        p(
          Math.round(
            Math.min(
              1,
              Math.max(0, (e.clientX - t.left) / Math.max(t.width, 1)),
            ) * g,
          ),
        );
      };
    return (0, i.jsxs)("div", {
      className: "flex min-w-0 flex-col gap-2",
      children: [
        (0, i.jsxs)("div", {
          className: "flex items-baseline justify-between gap-2 text-xs",
          children: [
            (0, i.jsx)("span", {
              className: "text-muted-foreground",
              children: a,
            }),
            (0, i.jsxs)("span", {
              className: "font-mono tabular-nums",
              children: [
                (0, i.jsxs)("span", {
                  className: "text-muted-foreground",
                  children: [l.day(h(t, g - f)), " ·", " "],
                }),
                l.count(e[f] ?? 0),
                " ",
                o,
              ],
            }),
          ],
        }),
        (0, i.jsxs)("div", {
          className: "relative h-20 touch-pan-y",
          onPointerMove: T,
          onPointerDown: T,
          onPointerLeave: () => p(null),
          children: [
            (0, i.jsxs)("svg", {
              viewBox: "0 0 320 80",
              preserveAspectRatio: "none",
              className: "absolute inset-0 size-full overflow-visible",
              role: "img",
              "aria-label": `${a}: ${e.length} days, peak ${l.count(y)} ${o} on ${l.day(h(t, g - M))}, last day ${l.count(e[g] ?? 0)} ${o}`,
              children: [
                [0.5, 1].map((e) =>
                  (0, i.jsx)(
                    "line",
                    {
                      x1: 0,
                      x2: 320,
                      y1: j(y * e),
                      y2: j(y * e),
                      strokeDasharray: "3 4",
                      vectorEffect: "non-scaling-stroke",
                      className: "stroke-border",
                    },
                    e,
                  ),
                ),
                (0, i.jsxs)(n.motion.g, {
                  initial: {
                    clipPath: m ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
                  },
                  animate: { clipPath: "inset(0% 0% 0% 0%)" },
                  transition: m ? { duration: 0 } : v,
                  children: [
                    (0, i.jsx)("path", { d: k, className: c }),
                    (0, i.jsx)("path", {
                      d: N,
                      fill: "none",
                      strokeWidth: 1.75,
                      strokeLinejoin: "round",
                      strokeLinecap: "round",
                      vectorEffect: "non-scaling-stroke",
                      className: d,
                    }),
                  ],
                }),
              ],
            }),
            null !== x
              ? (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)("span", {
                      "aria-hidden": !0,
                      className:
                        "pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-foreground/20",
                      style: { left: `${(b(f) / 320) * 100}%` },
                    }),
                    (0, i.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, s.cn)(
                        "pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background",
                        u,
                      ),
                      style: {
                        left: `${(b(f) / 320) * 100}%`,
                        top: `${(j(e[f] ?? 0) / 80) * 100}%`,
                      },
                    }),
                  ],
                })
              : null,
          ],
        }),
      ],
    });
  }
  function j({
    stats: e,
    endDate: t,
    labels: a,
    formatters: r,
    colors: o,
    bounceBands: l,
    toneClassNames: d,
    reduce: c,
  }) {
    let u = e.referrers.slice(0, 3),
      m = Math.max(1, u[0]?.visits ?? 1),
      h = [
        {
          key: "visitors",
          label: a.visitors,
          value: r.count(e.visitors),
          className: "@md:hidden",
        },
        {
          key: "avg",
          label: a.avgTime,
          value: r.duration(e.avgSeconds),
          className: "@xl:hidden",
        },
        {
          key: "bounce",
          label: a.bounceRate,
          value: r.percent(e.bounceRate),
          className: "@sm:hidden",
          tone: d[x(e.bounceRate, l)],
        },
        { key: "entry", label: a.entryRate, value: r.percent(e.entryRate) },
        { key: "exit", label: a.exitRate, value: r.percent(e.exitRate) },
      ];
    return (0, i.jsxs)(n.motion.div, {
      ...{
        initial: c ? { opacity: 0 } : { opacity: 0, y: 6 },
        animate: {
          opacity: 1,
          y: 0,
          transition: c
            ? { duration: 0.15 }
            : { duration: 0.32, ease: p.EASE_OUT, delay: 0.05 },
        },
      },
      className:
        "grid gap-4 px-3 pt-1 pb-4 @lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] @lg:gap-6",
      children: [
        (0, i.jsx)(w, {
          values: e.daily,
          endDate: t,
          title: a.dailyViews,
          unit: a.viewsTotal,
          formatters: r,
          strokeClassName: o.stroke,
          fillClassName: o.fill,
          dotClassName: o.dot,
          reduce: c,
        }),
        (0, i.jsxs)("div", {
          className: "flex min-w-0 flex-col gap-3",
          children: [
            (0, i.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [
                (0, i.jsx)("span", {
                  className: "text-xs text-muted-foreground",
                  children: a.referrers,
                }),
                (0, i.jsx)("ul", {
                  className: "flex flex-col",
                  children: u.map((e, t) =>
                    (0, i.jsxs)(
                      "li",
                      {
                        className:
                          "relative flex h-7 items-center gap-2 px-2 text-xs",
                        children: [
                          (0, i.jsx)(n.motion.span, {
                            "aria-hidden": !0,
                            className: (0, s.cn)(
                              "absolute inset-y-0.5 left-0 w-full",
                              o.bar,
                            ),
                            initial: !c && { clipPath: y(0) },
                            animate: { clipPath: y(e.visits / m) },
                            transition: c
                              ? { duration: 0 }
                              : { ...g, delay: 0.1 + 0.04 * t },
                          }),
                          (0, i.jsx)("span", {
                            className: "relative min-w-0 flex-1 truncate",
                            children: e.name,
                          }),
                          (0, i.jsx)("span", {
                            className: "relative font-mono tabular-nums",
                            children: r.count(e.visits),
                          }),
                        ],
                      },
                      e.name,
                    ),
                  ),
                }),
              ],
            }),
            (0, i.jsx)("dl", {
              className: "flex flex-wrap gap-x-4 gap-y-1 text-xs",
              children: h.map((e) =>
                (0, i.jsxs)(
                  "div",
                  {
                    className: (0, s.cn)(
                      "flex items-baseline gap-1.5",
                      e.className,
                    ),
                    children: [
                      (0, i.jsx)("dt", {
                        className: "text-muted-foreground",
                        children: e.label,
                      }),
                      (0, i.jsx)("dd", {
                        className: (0, s.cn)("font-mono tabular-nums", e.tone),
                        children: e.value,
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            }),
          ],
        }),
      ],
    });
  }
  var N = e.i(716327),
    k = e.i(289421),
    M = e.i(824524),
    T = e.i(71715);
  e.i(422626);
  var C = e.i(332021);
  let S = "w-20 @md:w-24",
    $ = "hidden w-24 @md:table-cell",
    E = "hidden w-24 @xl:table-cell",
    R = "hidden w-20 @sm:table-cell",
    q = "hidden w-24 @2xl:table-cell",
    D = "w-10",
    P = { duration: 0.4, startOnView: !1, animateOnMount: !1 };
  function L({
    page: e,
    stats: t,
    period: a,
    share: r,
    expanded: o,
    onToggle: l,
    detailId: d,
    delay: c,
    labels: u,
    formatters: m,
    barClassName: h,
    sparklineClassName: p,
    bounceBands: v,
    toneClassNames: b,
    reduce: w,
    ref: j,
  }) {
    let A = "h-10 px-2 text-right font-mono text-xs tabular-nums";
    return (0, i.jsxs)(n.motion.tr, {
      ref: j,
      layout: !w && "position",
      ...{
        initial: w ? { opacity: 0 } : { opacity: 0, y: 6 },
        animate: {
          opacity: 1,
          y: 0,
          transition: w ? { duration: 0.15 } : { ...g, delay: c },
        },
        exit: { opacity: 0, transition: f },
        transition: { layout: w ? { duration: 0 } : g },
      },
      onClick: l,
      className: (0, s.cn)(
        "group cursor-pointer transition-colors duration-200 [&>td:first-child]:rounded-l-xl [&>td:last-child]:rounded-r-xl [&>td]:transition-colors [&>td]:duration-200",
        o
          ? "[&>td:first-child]:rounded-bl-none [&>td:last-child]:rounded-br-none [&>td]:bg-muted/50"
          : "hover:[&>td]:bg-muted/40 has-[:focus-visible]:[&>td]:bg-muted/40",
      ),
      children: [
        (0, i.jsxs)("td", {
          className: "relative h-10 min-w-0 px-2",
          children: [
            (0, i.jsx)(n.motion.span, {
              "aria-hidden": !0,
              className: (0, s.cn)("absolute inset-y-1.5 left-1 right-1", h),
              initial: !w && { clipPath: y(0) },
              animate: { clipPath: y(r) },
              transition: w ? { duration: 0 } : { ...g, delay: c },
            }),
            (0, i.jsx)("span", {
              className: "relative block truncate px-1.5 font-mono text-xs",
              title: e.path,
              children: e.path,
            }),
          ],
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)(A, S),
          children: (0, i.jsx)(T.NumberTicker, {
            value: t.views,
            format: m.count,
            ...P,
          }),
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)(A, "text-muted-foreground", $),
          children: (0, i.jsx)(T.NumberTicker, {
            value: t.visitors,
            format: m.count,
            ...P,
          }),
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)(A, "text-muted-foreground", E),
          children: (0, i.jsx)(T.NumberTicker, {
            value: t.avgSeconds,
            format: m.duration,
            ...P,
          }),
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)(
            A,
            "transition-colors duration-200",
            b[x(t.bounceRate, v)],
            R,
          ),
          children: (0, i.jsx)(T.NumberTicker, {
            value: t.bounceRate,
            format: m.percent,
            ...P,
          }),
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)("h-10 px-2", q),
          children: (0, i.jsx)(
            k.Sparkline,
            {
              values: t.daily,
              strokeClassName: p,
              strokeWidth: 1.5,
              width: 80,
              height: 24,
              delay: c,
              className: "ml-auto block h-6 w-20",
            },
            a,
          ),
        }),
        (0, i.jsx)("td", {
          className: (0, s.cn)("h-10 pr-1 pl-0 text-right", D),
          children: (0, i.jsx)(C.MorphicTooltip, {
            content: o ? u.hide : u.show,
            children: (0, i.jsx)(M.Button, {
              type: "button",
              size: "icon",
              variant: "ghost",
              "aria-expanded": o,
              "aria-controls": o ? d : void 0,
              "aria-label": o ? u.collapse(e.path) : u.expand(e.path),
              onClick: (e) => {
                (e.stopPropagation(), l());
              },
              className: "size-8 text-muted-foreground hover:text-foreground",
              children: (0, i.jsx)(N.ChevronDown, {
                "aria-hidden": !0,
                className: (0, s.cn)(
                  "size-4 transition-transform duration-200 ease-out motion-reduce:transition-none",
                  o && "rotate-180",
                ),
              }),
            }),
          }),
        }),
      ],
    });
  }
  function A({
    column: e,
    label: t,
    sort: a,
    onSort: r,
    numeric: o = !1,
    reduce: l,
    className: d,
  }) {
    let c = a.key === e;
    return (0, i.jsx)("th", {
      scope: "col",
      "aria-sort": c
        ? "asc" === a.direction
          ? "ascending"
          : "descending"
        : "none",
      className: (0, s.cn)(
        "h-9 px-2 font-normal",
        o ? "text-right" : "text-left",
        d,
      ),
      children: (0, i.jsxs)(M.Button, {
        type: "button",
        variant: "plain",
        onClick: () => r(e),
        whileHover: void 0,
        whileTap: void 0,
        className: (0, s.cn)(
          "group/sort inline-flex items-center gap-1 text-xs transition-colors duration-200 hover:text-foreground",
          o && "flex-row-reverse",
          c ? "text-foreground" : "text-muted-foreground",
        ),
        children: [
          t,
          (0, i.jsx)(n.motion.span, {
            "aria-hidden": !0,
            className: (0, s.cn)(
              "inline-flex transition-opacity duration-200",
              c ? "opacity-100" : "opacity-0 group-hover/sort:opacity-40",
            ),
            initial: !1,
            animate: { rotate: c && "asc" === a.direction ? 180 : 0 },
            transition: l ? { duration: 0 } : g,
            children: (0, i.jsx)(N.ChevronDown, { className: "size-3.5" }),
          }),
        ],
      }),
    });
  }
  var F = e.i(772328);
  let U = {
      title: "Top pages",
      search: "Filter paths",
      searchLabel: "Filter pages by path",
      periods: "Period",
      page: "Page",
      views: "Views",
      visitors: "Visitors",
      avgTime: "Avg time",
      bounceRate: "Bounce",
      trend: "Daily views",
      table: "Top pages by views",
      details: "Details",
      expand: (e) => `Show details for ${e}`,
      collapse: (e) => `Hide details for ${e}`,
      show: "Show details",
      hide: "Hide details",
      dailyViews: "Daily views",
      referrers: "Top referrers",
      entryRate: "Entry rate",
      exitRate: "Exit rate",
      emptyTitle: "No pages match",
      emptyHint: (e) => `Nothing under "${e}" in this period.`,
      pages: "pages",
      viewsTotal: "views",
      avg: "avg",
      previous: "Previous page",
      next: "Next page",
      range: (e, t, a) => `${e}–${t} of ${a}`,
    },
    O = [
      { id: "7d", label: "7d" },
      { id: "30d", label: "30d" },
    ],
    B = { key: "views", direction: "desc" };
  function I({
    title: e,
    hint: t,
    accentClassName: a = "text-sky-500",
    reduce: s,
  }) {
    return (0, i.jsxs)(n.motion.div, {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.2 },
      className: "flex flex-col items-center gap-2 px-6 py-10 text-center",
      children: [
        (0, i.jsxs)("svg", {
          viewBox: "0 0 96 64",
          className: "h-16 w-24 text-muted-foreground",
          fill: "none",
          "aria-hidden": "true",
          children: [
            (0, i.jsx)("rect", {
              x: "8",
              y: "6",
              width: "64",
              height: "50",
              rx: "8",
              className: "stroke-border",
              strokeWidth: "1.5",
            }),
            (0, i.jsx)("path", {
              d: "M8 17h64",
              className: "stroke-border",
              strokeWidth: "1.5",
            }),
            [12, 17, 22].map((e) =>
              (0, i.jsx)(
                "circle",
                {
                  cx: e + 2,
                  cy: "11.5",
                  r: "1.5",
                  fill: "currentColor",
                  opacity: "0.35",
                },
                e,
              ),
            ),
            [26, 34, 42].map((e, t) =>
              (0, i.jsx)(
                "rect",
                {
                  x: "16",
                  y: e,
                  width: [38, 28, 22][t],
                  height: "4",
                  rx: "2",
                  fill: "currentColor",
                  opacity: 0.18,
                },
                e,
              ),
            ),
            (0, i.jsxs)(n.motion.g, {
              className: a,
              initial: !s && { opacity: 0, x: 10, y: -4 },
              animate: { opacity: 1, x: 0, y: 0 },
              transition: { duration: 0.5, ease: p.EASE_OUT, delay: 0.1 },
              children: [
                (0, i.jsx)("circle", {
                  cx: "66",
                  cy: "38",
                  r: "11",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  className: "fill-background",
                }),
                (0, i.jsx)("path", {
                  d: "M74 46l8 8",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                }),
                (0, i.jsx)("path", {
                  d: "M62 38h8",
                  stroke: "currentColor",
                  strokeWidth: "1.75",
                  strokeLinecap: "round",
                  opacity: "0.6",
                }),
              ],
            }),
          ],
        }),
        (0, i.jsx)("p", { className: "text-sm font-medium", children: e }),
        (0, i.jsx)("p", {
          className: "max-w-xs text-xs text-muted-foreground",
          children: t,
        }),
      ],
    });
  }
  var z = e.i(24071),
    _ = e.i(867927);
  function V({
    totals: e,
    from: t,
    to: a,
    total: n,
    page: s,
    pageCount: r,
    onPageChange: o,
    labels: l,
    formatters: d,
  }) {
    return (0, i.jsxs)("div", {
      className:
        "flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted-foreground",
      children: [
        e
          ? (0, i.jsxs)("p", {
              className: "font-mono tabular-nums",
              children: [
                d.count(e.pages),
                " ",
                l.pages,
                " ·",
                " ",
                d.compact(e.views),
                " ",
                l.viewsTotal,
                " · ",
                l.avg,
                " ",
                d.duration(e.avgSeconds),
              ],
            })
          : (0, i.jsx)("span", {}),
        r > 1
          ? (0, i.jsxs)("div", {
              className: "flex items-center gap-1",
              children: [
                (0, i.jsx)("span", {
                  className: "mr-1 font-mono tabular-nums",
                  "aria-live": "polite",
                  children: l.range(t, a, n),
                }),
                (0, i.jsx)(C.MorphicTooltip, {
                  content: l.previous,
                  disabled: 0 === s,
                  children: (0, i.jsx)(M.Button, {
                    type: "button",
                    size: "icon",
                    variant: "ghost",
                    "aria-label": l.previous,
                    disabled: 0 === s,
                    onClick: () => o(s - 1),
                    className: "size-8",
                    children: (0, i.jsx)(z.ChevronLeft, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  }),
                }),
                (0, i.jsx)(C.MorphicTooltip, {
                  content: l.next,
                  disabled: s >= r - 1,
                  children: (0, i.jsx)(M.Button, {
                    type: "button",
                    size: "icon",
                    variant: "ghost",
                    "aria-label": l.next,
                    disabled: s >= r - 1,
                    onClick: () => o(s + 1),
                    className: "size-8",
                    children: (0, i.jsx)(_.ChevronRight, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  }),
                }),
              ],
            })
          : null,
      ],
    });
  }
  var W = e.i(566595),
    H = e.i(784046),
    Z = e.i(872289);
  function K({
    query: e,
    onQueryChange: t,
    periods: a,
    period: n,
    onPeriodChange: s,
    labels: r,
  }) {
    return (0, i.jsxs)("div", {
      className:
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 @md:grid-cols-[minmax(0,1fr)_auto_auto]",
      children: [
        (0, i.jsx)("h3", {
          className: "truncate text-sm font-medium",
          children: r.title,
        }),
        (0, i.jsx)(H.Input, {
          type: "search",
          value: e,
          onChange: t,
          placeholder: r.search,
          "aria-label": r.searchLabel,
          leftIcon: (0, i.jsx)(W.Search, { "aria-hidden": !0 }),
          className:
            "col-span-2 row-start-2 @md:col-span-1 @md:col-start-2 @md:row-start-1 @md:w-52",
          classNames: { field: "h-8", input: "text-xs pl-9" },
        }),
        (0, i.jsx)(Z.Tabs, {
          value: n,
          onValueChange: s,
          variant: "pill",
          className: "col-start-2 row-start-1 @md:col-start-3",
          children: (0, i.jsx)(Z.TabsList, {
            "aria-label": r.periods,
            children: a.map((e) =>
              (0, i.jsx)(
                Z.TabsTrigger,
                {
                  value: e.id,
                  className: "h-7 px-3 text-xs",
                  children: e.label,
                },
                e.id,
              ),
            ),
          }),
        }),
      ],
    });
  }
  let Q = {
      "7d": { pages: 1284, views: 412300, avgSeconds: 102 },
      "30d": { pages: 2106, views: 1708900, avgSeconds: 98 },
    },
    X = [
      "Direct",
      "google.com",
      "news.ycombinator.com",
      "github.com",
      "x.com",
      "reddit.com",
      "newsletter",
      "bing.com",
    ],
    G = (e, t, a) => Math.min(a, Math.max(t, e));
  function J(e, t, a) {
    let i,
      n,
      s,
      r,
      o = 7 === t ? 1 : 4.05 + (a() - 0.5) * 0.5,
      l = Math.round(e.views * o),
      d = Math.round(l * G(e.unique * (7 === t ? 1 : 0.94), 0.2, 0.95)),
      c = 7 === t ? 0 : (a() - 0.5) * 8;
    return {
      views: l,
      visitors: d,
      avgSeconds: Math.round(e.avg * (7 === t ? 1 : 0.96 + 0.08 * a())),
      bounceRate: Math.round(G(e.bounce + c, 5, 95)),
      entryRate: Math.round(G(e.entry + c / 2, 1, 99)),
      exitRate: Math.round(G(e.exit + c / 2, 1, 99)),
      daily:
        ((n = (i = Array.from({ length: t }, (i, n) => {
          let s = (6 - ((t - 1 - n) % 7) + 7) % 7,
            r = 0 === s || 6 === s;
          return Math.max(
            0.05,
            (e.weekday ? (r ? 0.62 : 1) : r ? 1.18 : 0.92) *
              (1 + e.trend * (n - t)) *
              (0.85 + 0.3 * a()),
          );
        })).reduce((e, t) => e + t, 0)),
        (s = i.map((e) => Math.round((e / n) * l))),
        (s[t - 1] += l - s.reduce((e, t) => e + t, 0)),
        s),
      referrers:
        ((r = e.mix.reduce((e, t) => e + t, 0)),
        e.mix
          .map((e, t) => ({
            name: X[t],
            visits: Math.round((e / r) * d * 0.92),
          }))
          .sort((e, t) => t.visits - e.visits)),
    };
  }
  let Y =
    ((t = 48213),
    (a = () => {
      let e = Math.imul((t += 0x6d2b79f5) ^ (t >>> 15), 1 | t);
      return (
        (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ (e >>> 14)) >>> 0) /
        0x100000000
      );
    }),
    [
      {
        path: "/",
        views: 38420,
        unique: 0.71,
        avg: 48,
        bounce: 38,
        entry: 61,
        exit: 22,
        trend: 0.004,
        weekday: !0,
        mix: [9, 7, 2, 1, 3, 1, 1, 1],
      },
      {
        path: "/pricing",
        views: 21960,
        unique: 0.64,
        avg: 96,
        bounce: 29,
        entry: 24,
        exit: 31,
        trend: 0.008,
        weekday: !0,
        mix: [6, 5, 1, 1, 2, 1, 2, 1],
      },
      {
        path: "/docs/getting-started",
        views: 17340,
        unique: 0.58,
        avg: 214,
        bounce: 33,
        entry: 42,
        exit: 18,
        trend: 0.006,
        weekday: !0,
        mix: [3, 8, 1, 4, 1, 1, 1, 1],
      },
      {
        path: "/blog/edge-caching-notes",
        views: 14870,
        unique: 0.83,
        avg: 252,
        bounce: 71,
        entry: 88,
        exit: 74,
        trend: -0.03,
        weekday: !1,
        mix: [2, 3, 9, 1, 4, 3, 1, 1],
      },
      {
        path: "/changelog",
        views: 11200,
        unique: 0.52,
        avg: 74,
        bounce: 46,
        entry: 35,
        exit: 41,
        trend: 0.002,
        weekday: !0,
        mix: [7, 2, 1, 2, 3, 1, 5, 1],
      },
      {
        path: "/docs/api/events",
        views: 9840,
        unique: 0.47,
        avg: 186,
        bounce: 27,
        entry: 29,
        exit: 16,
        trend: 0.005,
        weekday: !0,
        mix: [3, 7, 1, 5, 1, 1, 1, 1],
      },
      {
        path: "/integrations",
        views: 8310,
        unique: 0.62,
        avg: 68,
        bounce: 41,
        entry: 33,
        exit: 28,
        trend: 0.003,
        weekday: !0,
        mix: [5, 6, 1, 2, 1, 1, 1, 2],
      },
      {
        path: "/signup",
        views: 7650,
        unique: 0.88,
        avg: 57,
        bounce: 18,
        entry: 12,
        exit: 9,
        trend: 0.007,
        weekday: !0,
        mix: [8, 3, 1, 1, 2, 1, 2, 1],
      },
      {
        path: "/blog/self-hosting-guide",
        views: 6920,
        unique: 0.81,
        avg: 301,
        bounce: 64,
        entry: 82,
        exit: 66,
        trend: 0.01,
        weekday: !1,
        mix: [2, 7, 2, 2, 2, 4, 1, 1],
      },
      {
        path: "/docs/sdk/react",
        views: 6180,
        unique: 0.5,
        avg: 168,
        bounce: 31,
        entry: 38,
        exit: 21,
        trend: 0.004,
        weekday: !0,
        mix: [2, 6, 1, 6, 1, 1, 1, 1],
      },
      {
        path: "/customers",
        views: 5430,
        unique: 0.69,
        avg: 83,
        bounce: 44,
        entry: 27,
        exit: 36,
        trend: 0,
        weekday: !0,
        mix: [5, 4, 1, 1, 2, 1, 2, 1],
      },
      {
        path: "/compare/self-hosted",
        views: 4870,
        unique: 0.77,
        avg: 132,
        bounce: 52,
        entry: 71,
        exit: 45,
        trend: 0.012,
        weekday: !0,
        mix: [2, 9, 1, 1, 1, 2, 1, 3],
      },
      {
        path: "/docs/guides/funnels",
        views: 4210,
        unique: 0.55,
        avg: 197,
        bounce: 35,
        entry: 40,
        exit: 24,
        trend: 0.003,
        weekday: !0,
        mix: [2, 7, 1, 3, 1, 1, 1, 1],
      },
      {
        path: "/about",
        views: 3690,
        unique: 0.74,
        avg: 61,
        bounce: 49,
        entry: 19,
        exit: 43,
        trend: -0.002,
        weekday: !0,
        mix: [6, 4, 1, 2, 2, 1, 1, 1],
      },
      {
        path: "/blog/privacy-by-default",
        views: 3340,
        unique: 0.86,
        avg: 224,
        bounce: 68,
        entry: 84,
        exit: 70,
        trend: -0.012,
        weekday: !1,
        mix: [1, 3, 3, 1, 6, 5, 2, 1],
      },
      {
        path: "/status",
        views: 2980,
        unique: 0.43,
        avg: 22,
        bounce: 77,
        entry: 74,
        exit: 81,
        trend: 0.001,
        weekday: !0,
        mix: [9, 1, 1, 2, 3, 1, 1, 1],
      },
      {
        path: "/docs/self-host/docker",
        views: 2640,
        unique: 0.51,
        avg: 243,
        bounce: 26,
        entry: 46,
        exit: 19,
        trend: 0.009,
        weekday: !0,
        mix: [2, 6, 1, 7, 1, 2, 1, 1],
      },
      {
        path: "/careers",
        views: 2210,
        unique: 0.79,
        avg: 79,
        bounce: 58,
        entry: 51,
        exit: 49,
        trend: 0,
        weekday: !0,
        mix: [4, 5, 2, 1, 2, 1, 1, 1],
      },
      {
        path: "/security",
        views: 1960,
        unique: 0.66,
        avg: 117,
        bounce: 39,
        entry: 37,
        exit: 33,
        trend: 0.004,
        weekday: !0,
        mix: [5, 5, 1, 2, 1, 1, 1, 1],
      },
      {
        path: "/blog/weekly-digest-48",
        views: 1740,
        unique: 0.9,
        avg: 141,
        bounce: 62,
        entry: 79,
        exit: 58,
        trend: 0.02,
        weekday: !1,
        mix: [3, 1, 1, 1, 2, 1, 9, 1],
      },
    ].map((e, t) => ({
      id: `page-${t + 1}`,
      path: e.path,
      stats: { "7d": J(e, 7, a), "30d": J(e, 30, a) },
    })));
  var ee = e.i(88653);
  function et({ id: e, reduce: t, children: a, ref: s }) {
    return (0, i.jsx)(n.motion.tr, {
      ref: s,
      id: e,
      layout: !t && "position",
      initial: !1,
      exit: { opacity: 0, transition: f },
      transition: { layout: t ? { duration: 0 } : g },
      children: (0, i.jsx)("td", {
        colSpan: 7,
        className: "rounded-b-xl bg-muted/50 p-0",
        children: a,
      }),
    });
  }
  function ea({
    rows: e,
    period: t,
    endDate: a,
    maxViews: n,
    sort: o,
    onSort: l,
    expandedId: d,
    onExpandedChange: c,
    cascade: u,
    labels: m,
    formatters: x,
    colors: h,
    bounceBands: p,
    toneClassNames: g,
    empty: f,
    reduce: v,
  }) {
    let y = (0, r.useId)(),
      b = { sort: o, onSort: l, reduce: v };
    return (0, i.jsxs)("div", {
      className: "relative -mx-1 overflow-x-auto px-1",
      children: [
        (0, i.jsxs)("table", {
          className: "w-full table-fixed border-separate border-spacing-0",
          children: [
            (0, i.jsx)("caption", { className: "sr-only", children: m.table }),
            (0, i.jsx)("thead", {
              children: (0, i.jsxs)("tr", {
                children: [
                  (0, i.jsx)(A, {
                    column: "path",
                    label: m.page,
                    className: "pl-3.5",
                    ...b,
                  }),
                  (0, i.jsx)(A, {
                    column: "views",
                    label: m.views,
                    numeric: !0,
                    className: S,
                    ...b,
                  }),
                  (0, i.jsx)(A, {
                    column: "visitors",
                    label: m.visitors,
                    numeric: !0,
                    className: $,
                    ...b,
                  }),
                  (0, i.jsx)(A, {
                    column: "avgSeconds",
                    label: m.avgTime,
                    numeric: !0,
                    className: E,
                    ...b,
                  }),
                  (0, i.jsx)(A, {
                    column: "bounceRate",
                    label: m.bounceRate,
                    numeric: !0,
                    className: R,
                    ...b,
                  }),
                  (0, i.jsx)("th", {
                    scope: "col",
                    className: (0, s.cn)(
                      "h-9 px-2 text-right text-xs font-normal text-muted-foreground",
                      q,
                    ),
                    children: m.trend,
                  }),
                  (0, i.jsx)("th", {
                    scope: "col",
                    className: D,
                    children: (0, i.jsx)("span", {
                      className: "sr-only",
                      children: m.details,
                    }),
                  }),
                ],
              }),
            }),
            (0, i.jsx)("tbody", {
              children: (0, i.jsx)(ee.AnimatePresence, {
                initial: u,
                mode: "popLayout",
                children: e.flatMap(({ page: e, stats: s }, r) => {
                  let o = d === e.id,
                    l = `${y}-${e.id}`,
                    f = (0, i.jsx)(
                      L,
                      {
                        page: e,
                        stats: s,
                        period: t,
                        share: s.views / n,
                        expanded: o,
                        onToggle: () => c(o ? null : e.id),
                        detailId: l,
                        delay: u ? 0.04 * r : 0,
                        labels: m,
                        formatters: x,
                        barClassName: h.bar,
                        sparklineClassName: h.sparkline,
                        bounceBands: p,
                        toneClassNames: g,
                        reduce: v,
                      },
                      e.id,
                    );
                  return o
                    ? [
                        f,
                        (0, i.jsx)(
                          et,
                          {
                            id: l,
                            reduce: v,
                            children: (0, i.jsx)(
                              j,
                              {
                                stats: s,
                                endDate: a,
                                labels: m,
                                formatters: x,
                                colors: h,
                                bounceBands: p,
                                toneClassNames: g,
                                reduce: v,
                              },
                              t,
                            ),
                          },
                          `${e.id}-detail`,
                        ),
                      ]
                    : [f];
                }),
              }),
            }),
          ],
        }),
        0 === e.length ? f : null,
      ],
    });
  }
  let ei = {
    bar: "bg-sky-500/15 dark:bg-sky-500/20",
    sparkline: "stroke-sky-500",
    stroke: "stroke-sky-500",
    fill: "fill-sky-500/15 dark:fill-sky-500/20",
    dot: "bg-sky-500",
    accent: "text-sky-500",
  };
  function en({
    pages: e = Y,
    periods: t = O,
    period: a,
    defaultPeriod: o,
    onPeriodChange: l,
    totals: d = Q,
    endDate: x = "2026-11-28",
    defaultSort: h = B,
    pageSize: p = 8,
    colors: g,
    bounceBands: f = u,
    toneClassNames: v,
    formatters: y,
    labels: w,
    className: j,
  }) {
    let N = { ...U, ...w },
      k = { ...c, ...y },
      M = { ...ei, ...g },
      T = { ...m, ...v },
      S = (0, F.useReducedMotion)() ?? !1,
      [$, E] = (0, r.useState)(o ?? t[0]?.id ?? ""),
      R = a ?? $,
      [q, D] = (0, r.useState)(""),
      [P, L] = (0, r.useState)(h),
      [A, z] = (0, r.useState)(0),
      [_, W] = (0, r.useState)(null),
      [H, Z] = (0, r.useState)(!0);
    (0, r.useEffect)(() => {
      let e = window.setTimeout(() => Z(!1), 700);
      return () => window.clearTimeout(e);
    }, []);
    let X = (function ({
      pages: e,
      period: t,
      query: a,
      sort: i,
      page: n,
      pageSize: s,
    }) {
      let o = (0, r.useMemo)(
          () =>
            e.flatMap((e) => {
              let a = e.stats[t];
              return a ? [{ page: e, stats: a }] : [];
            }),
          [e, t],
        ),
        l = (0, r.useMemo)(
          () => Math.max(1, ...o.map((e) => e.stats.views)),
          [o],
        ),
        d = (0, r.useMemo)(() => {
          let e = a.trim().toLowerCase(),
            t = e ? o.filter((t) => t.page.path.toLowerCase().includes(e)) : o,
            n = "asc" === i.direction ? 1 : -1;
          return [...t].sort(
            (e, t) =>
              ("path" === i.key
                ? e.page.path.localeCompare(t.page.path)
                : e.stats[i.key] - t.stats[i.key]) * n ||
              t.stats.views - e.stats.views,
          );
        }, [o, a, i]),
        c = Math.max(1, Math.ceil(d.length / s)),
        u = Math.min(n, c - 1),
        m = d.slice(u * s, (u + 1) * s);
      return {
        rows: m,
        total: d.length,
        page: u,
        pageCount: c,
        from: d.length ? u * s + 1 : 0,
        to: u * s + m.length,
        maxViews: l,
      };
    })({
      pages: e,
      period: R,
      query: q,
      sort: P,
      page: A,
      pageSize: Math.max(1, p),
    });
    return (0, i.jsx)("div", {
      className: (0, s.cn)(
        "@container mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-2xl border border-border bg-background p-3 sm:p-4",
        j,
      ),
      children: (0, i.jsxs)(C.MorphicTooltipProvider, {
        delay: 200,
        children: [
          (0, i.jsx)(n.motion.div, {
            ...b(S, 0),
            className: "px-1",
            children: (0, i.jsx)(K, {
              query: q,
              onQueryChange: (e) => {
                (D(e), z(0));
              },
              periods: t,
              period: R,
              onPeriodChange: (e) => {
                (void 0 === a && E(e), l?.(e));
              },
              labels: N,
            }),
          }),
          (0, i.jsx)(n.motion.div, {
            ...b(S, 1),
            children: (0, i.jsx)(ea, {
              rows: X.rows,
              period: R,
              endDate: x,
              maxViews: X.maxViews,
              sort: P,
              onSort: (e) => {
                (L(
                  P.key === e
                    ? {
                        key: e,
                        direction: "asc" === P.direction ? "desc" : "asc",
                      }
                    : { key: e, direction: "path" === e ? "asc" : "desc" },
                ),
                  z(0));
              },
              expandedId: _,
              onExpandedChange: W,
              cascade: H,
              labels: N,
              formatters: k,
              colors: M,
              bounceBands: f,
              toneClassNames: T,
              reduce: S,
              empty: (0, i.jsx)(I, {
                title: N.emptyTitle,
                hint: N.emptyHint(q.trim()),
                accentClassName: M.accent,
                reduce: S,
              }),
            }),
          }),
          (0, i.jsx)(n.motion.div, {
            ...b(S, 2),
            className: "border-border border-t px-1 pt-3",
            children: (0, i.jsx)(V, {
              totals: d[R],
              from: X.from,
              to: X.to,
              total: X.total,
              page: X.page,
              pageCount: X.pageCount,
              onPageChange: z,
              labels: N,
              formatters: k,
            }),
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "TopPagesTablePreview",
      0,
      function () {
        return (0, i.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, i.jsx)(en, {}),
        });
      },
    ],
    332784,
  );
}
