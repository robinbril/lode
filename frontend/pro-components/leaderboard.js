// Module 803466
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(387652),
    n = e.i(772328),
    i = e.i(271645),
    r = e.i(88653),
    s = e.i(624006),
    o = e.i(532181),
    l = e.i(872289),
    d = e.i(647163);
  let u = {
      title: "Leaderboard",
      subtitle: "Points from merged reviews",
      periodAriaLabel: "Leaderboard period",
      podiumAriaLabel: "Top three",
      listAriaLabel: "Rankings",
      you: "You",
      up: "Up",
      down: "Down",
      noChange: "No change",
      ranked: "ranked",
      points: "pts",
      yourRank: "you",
    },
    c = [
      {
        ring: "ring-amber-500/70",
        plinth:
          "border-amber-500/25 bg-linear-to-b from-amber-500/15 to-amber-500/0",
        text: "text-amber-700 dark:text-amber-300",
      },
      {
        ring: "ring-sky-500/70",
        plinth: "border-sky-500/25 bg-linear-to-b from-sky-500/15 to-sky-500/0",
        text: "text-sky-700 dark:text-sky-300",
      },
      {
        ring: "ring-orange-500/70",
        plinth:
          "border-orange-500/25 bg-linear-to-b from-orange-500/15 to-orange-500/0",
        text: "text-orange-700 dark:text-orange-300",
      },
    ],
    m = new Intl.NumberFormat("en-US"),
    f = (e) => m.format(e);
  function x(e) {
    return [...e]
      .sort((e, t) => t.score - e.score || e.name.localeCompare(t.name))
      .map((e, t) => ({ ...e, rank: t + 1 }));
  }
  let h = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&crop=faces&fm=webp&q=80&w=96&h=96`,
    p = {
      mira: { name: "Mira Okafor", avatar: h("1494790108377-be9c29b29330") },
      jonas: { name: "Jonas Hale", avatar: h("1539571696357-5a69c17a67c6") },
      amara: { name: "Amara Diallo", avatar: h("1531123897727-8f129e1688ce") },
      theo: { name: "Theo Lindqvist", avatar: h("1507003211169-0a1dd7228f2d") },
      ines: { name: "Ines Varga", avatar: h("1438761681033-6461ffad8d80") },
      kai: { name: "Kai Moriyama", avatar: h("1506794778202-cad84cf45f1d") },
      lena: { name: "Lena Sato", avatar: h("1534528741775-53994a69daeb") },
      sofia: { name: "Sofia Reyes", avatar: h("1544005313-94ddf0286df2") },
      alex: { name: "Alex Moreno", avatar: h("1472099645785-5658abf4ff4e") },
      nina: { name: "Nina Calder", avatar: h("1529626455594-4ff0802cfb7e") },
      sam: { name: "Sam Ortega", avatar: h("1500648767791-00dcc994a43e") },
    };
  function g(e, t, a) {
    return {
      id: e,
      label: t,
      entries: a.map(([e, t, a]) => ({
        id: e,
        ...p[e],
        score: t,
        previousRank: a,
      })),
    };
  }
  let b = [
    g("today", "Today", [
      ["mira", 412, 2],
      ["jonas", 388, 1],
      ["amara", 371, 3],
      ["theo", 340, 6],
      ["ines", 326, 4],
      ["sam", 301, 5],
      ["kai", 297, 7],
      ["lena", 264, 9],
      ["sofia", 231, 8],
      ["alex", 205, 10],
      ["nina", 188, 11],
    ]),
    g("week", "Week", [
      ["amara", 2940, 2],
      ["kai", 2815, 1],
      ["mira", 2760, 3],
      ["sam", 2610, 7],
      ["lena", 2480, 4],
      ["theo", 2395, 5],
      ["jonas", 2310, 6],
      ["ines", 2150, 8],
      ["nina", 1980, 9],
      ["sofia", 1870, 11],
      ["alex", 1720, 10],
    ]),
    g("all", "All time", [
      ["theo", 48210, 1],
      ["ines", 46980, 3],
      ["mira", 45120, 2],
      ["alex", 41760, 4],
      ["jonas", 40330, 5],
      ["amara", 38900, 7],
      ["nina", 36450, 6],
      ["kai", 35020, 8],
      ["sofia", 31880, 9],
      ["lena", 29540, 10],
      ["sam", 22310, 11],
    ]),
  ];
  var v = e.i(824524),
    y = e.i(71715),
    j = e.i(237581),
    w = e.i(635416),
    k = e.i(96892),
    N = e.i(935829);
  function M({ delta: e, version: a, labels: i, className: r }) {
    let s = (0, n.useReducedMotion)(),
      l = Math.abs(e),
      u = 0 === e ? i.noChange : `${e > 0 ? i.up : i.down} ${l}`,
      c = e > 0 ? k.ArrowUp : e < 0 ? w.ArrowDown : N.Minus;
    return (0, t.jsxs)(
      o.motion.span,
      {
        initial: !s && { opacity: 0, y: e < 0 ? -3 : 3 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.2 * !s,
          delay: s || 0 === a ? 0 : 0.22,
          ease: j.EASE_OUT,
        },
        className: (0, d.cn)(
          "inline-flex items-center justify-end gap-0.5 font-mono text-xs tabular-nums",
          e > 0 && "text-emerald-600 dark:text-emerald-400",
          e < 0 && "text-rose-600 dark:text-rose-400",
          0 === e && "text-muted-foreground/70",
          r,
        ),
        children: [
          (0, t.jsx)("span", { className: "sr-only", children: u }),
          (0, t.jsx)(c, {
            className: "size-3 shrink-0",
            strokeWidth: 2.25,
            "aria-hidden": "true",
          }),
          0 === e
            ? null
            : (0, t.jsx)("span", { "aria-hidden": "true", children: l }),
        ],
      },
      a,
    );
  }
  let S = ["h-24", "h-16", "h-12"],
    E = [1, 0, 2],
    T = [0.24, 0.12, 0.04];
  function A({
    entries: e,
    deltas: a,
    version: i,
    currentUserId: s,
    tones: l,
    labels: u,
    formatScore: c,
    inView: m,
    entering: f,
    onSelect: x,
  }) {
    let h = !!(0, n.useReducedMotion)(),
      p = m || h;
    return (0, t.jsx)("ol", {
      "aria-label": u.podiumAriaLabel,
      className: "grid grid-cols-3 items-end gap-2 px-4 pt-5",
      children: E.map((n) => {
        let m = e[n],
          g = l[n],
          b = m?.id === s;
        return (0, t.jsxs)(
          "li",
          {
            className: "flex min-w-0 flex-col items-center",
            children: [
              (0, t.jsx)("div", {
                className: "relative grid w-full place-items-center pb-3",
                children: (0, t.jsx)(r.AnimatePresence, {
                  mode: "popLayout",
                  initial: !1,
                  children: m
                    ? (0, t.jsx)(
                        o.motion.div,
                        {
                          initial: !h && { opacity: 0, y: 10 },
                          animate: p
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 10 },
                          exit: h
                            ? { opacity: 0, transition: { duration: 0 } }
                            : {
                                opacity: 0,
                                y: -6,
                                transition: { duration: 0.15, ease: j.EASE_IN },
                              },
                          transition: {
                            duration: h ? 0 : f ? 0.45 : 0.22,
                            delay: h ? 0 : f ? 0.5 + 0.06 * n : 0,
                            ease: j.EASE_OUT,
                          },
                          className:
                            "flex w-full min-w-0 flex-col items-center text-center",
                          children: (0, t.jsx)(_, {
                            entry: m,
                            first: 0 === n,
                            isYou: b,
                            tone: g,
                            delta: a[m.id] ?? 0,
                            version: i,
                            labels: u,
                            formatScore: c,
                            entering: f,
                            onSelect: x,
                          }),
                        },
                        m.id,
                      )
                    : null,
                }),
              }),
              (0, t.jsxs)("div", {
                className: (0, d.cn)("relative w-full", S[n]),
                children: [
                  (0, t.jsx)(o.motion.div, {
                    "aria-hidden": !0,
                    initial: !h && { scaleY: 0 },
                    animate: { scaleY: +!!p },
                    transition: {
                      duration: 0.6 * !h,
                      delay: h ? 0 : T[n],
                      ease: j.EASE_OUT,
                    },
                    className: (0, d.cn)(
                      "absolute inset-0 origin-bottom rounded-t-2xl border border-b-0",
                      g?.plinth,
                    ),
                  }),
                  (0, t.jsx)(o.motion.span, {
                    "aria-hidden": !0,
                    initial: !h && { opacity: 0 },
                    animate: { opacity: +!!p },
                    transition: {
                      duration: 0.3 * !h,
                      delay: h ? 0 : T[n] + 0.4,
                      ease: j.EASE_OUT,
                    },
                    className: (0, d.cn)(
                      "absolute inset-x-0 top-2 text-center font-medium font-mono text-lg tabular-nums",
                      g?.text,
                    ),
                    children: n + 1,
                  }),
                ],
              }),
            ],
          },
          n,
        );
      }),
    });
  }
  function _({
    entry: e,
    first: a,
    isYou: n,
    tone: i,
    delta: r,
    version: s,
    labels: o,
    formatScore: l,
    entering: u,
    onSelect: c,
  }) {
    let m = (0, t.jsx)("span", {
      className: "block w-full truncate font-medium text-sm",
      children: e.name,
    });
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("img", {
          src: e.avatar,
          alt: "",
          width: a ? 56 : 44,
          height: a ? 56 : 44,
          loading: "lazy",
          className: (0, d.cn)(
            "shrink-0 rounded-full object-cover ring-2 ring-offset-2 ring-offset-background",
            a ? "size-14" : "size-11",
            i?.ring,
          ),
        }),
        (0, t.jsxs)("div", {
          className: "mt-2.5 w-full min-w-0 px-1",
          children: [
            c
              ? (0, t.jsx)(v.Button, {
                  variant: "plain",
                  whileHover: void 0,
                  whileTap: void 0,
                  onClick: () => c(e),
                  className: "block w-full",
                  children: m,
                })
              : m,
            (0, t.jsxs)("span", {
              className: "mt-0.5 flex items-center justify-center gap-1.5",
              children: [
                (0, t.jsx)(y.NumberTicker, {
                  value: e.score,
                  format: l,
                  duration: 0.6,
                  stagger: 0.03,
                  animateOnMount: u,
                  className: "font-mono text-muted-foreground text-xs",
                }),
                (0, t.jsx)(M, { delta: r, version: s, labels: o }),
              ],
            }),
            n
              ? (0, t.jsx)("span", {
                  className:
                    "mt-1 inline-flex rounded-full px-1.5 text-muted-foreground text-xs shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_3px_rgba(255,255,255,0.08)]",
                  children: o.you,
                })
              : null,
          ],
        }),
      ],
    });
  }
  var R = e.i(349130);
  function I({ rank: e, delta: a, className: n }) {
    return (0, t.jsx)("span", {
      className: (0, d.cn)(
        "flex justify-center font-mono text-muted-foreground text-xs tabular-nums",
        n,
      ),
      children: (0, t.jsx)(R.DigitSwap, {
        value: e,
        direction: a < 0 ? "down" : "up",
      }),
    });
  }
  let L = { duration: 0.22, ease: j.EASE_OUT },
    O = {
      hidden: { opacity: 0, y: 6, filter: "blur(3px)" },
      shown: ({ index: e, stagger: t }) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: t ? 0.4 : 0.22,
          delay: t ? 0.75 + 0.045 * e : 0,
          ease: j.EASE_OUT,
        },
      }),
      exit: { opacity: 0, transition: { duration: 0.15, ease: j.EASE_IN } },
    },
    U = (0, i.forwardRef)(function (
      {
        entry: e,
        delta: a,
        version: i,
        isYou: r,
        labels: s,
        formatScore: l,
        onSelect: u,
        layoutId: c,
        index: m,
        inView: f,
        stagger: x,
        className: h,
      },
      p,
    ) {
      let g = (0, n.useReducedMotion)(),
        b = (0, d.cn)(
          "block truncate text-left text-sm leading-5",
          r ? "font-medium" : "font-normal",
        );
      return (0, t.jsxs)(o.motion.li, {
        ref: p,
        layout: !g && "position",
        layoutId: g ? void 0 : c,
        custom: { index: m, stagger: x },
        variants: O,
        initial: !g && "hidden",
        animate: f || g ? "shown" : "hidden",
        exit: g ? void 0 : "exit",
        transition: { layout: L },
        className: (0, d.cn)(
          "grid grid-cols-[1.75rem_minmax(0,1fr)_2.25rem_4.5rem] items-center gap-x-3",
          "relative rounded-xl px-2 py-2",
          r && "bg-primary/5",
          u &&
            "transition-colors duration-150 hover:bg-muted/50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-inset",
          h,
        ),
        children: [
          (0, t.jsx)(I, { rank: e.rank, delta: a }),
          (0, t.jsxs)("span", {
            className: "flex min-w-0 items-center gap-2.5",
            children: [
              (0, t.jsx)("img", {
                src: e.avatar,
                alt: "",
                width: 28,
                height: 28,
                loading: "lazy",
                className: "size-7 shrink-0 rounded-full object-cover",
              }),
              u
                ? (0, t.jsx)(v.Button, {
                    type: "button",
                    variant: "plain",
                    onClick: u,
                    whileHover: void 0,
                    whileTap: void 0,
                    className: (0, d.cn)(
                      b,
                      "min-w-0 max-w-full focus-visible:ring-0 focus-visible:ring-offset-0 after:absolute after:inset-0 after:content-['']",
                    ),
                    children: e.name,
                  })
                : (0, t.jsx)("span", {
                    className: (0, d.cn)(b, "min-w-0"),
                    children: e.name,
                  }),
              r
                ? (0, t.jsx)("span", {
                    className:
                      "shrink-0 rounded-full px-1.5 text-muted-foreground text-xs shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_3px_rgba(255,255,255,0.08)]",
                    children: s.you,
                  })
                : null,
            ],
          }),
          (0, t.jsx)(M, { delta: a, version: i, labels: s }),
          (0, t.jsx)(y.NumberTicker, {
            value: e.score,
            format: l,
            duration: 0.6,
            stagger: 0.03,
            animateOnMount: x,
            className: (0, d.cn)(
              "justify-end font-mono text-sm",
              r ? "font-medium" : "text-foreground/85",
            ),
          }),
        ],
      });
    });
  function C({
    periods: e = b,
    defaultPeriodId: m,
    periodId: h,
    onPeriodChange: p,
    currentUserId: g = "sam",
    visibleCount: v = 7,
    labels: y,
    formatScore: j = f,
    podiumTones: w = c,
    onSelectEntry: k,
    onListActiveChange: N,
    className: M,
  }) {
    let S = { ...u, ...y },
      E = (0, n.useReducedMotion)(),
      T = (0, i.useId)(),
      _ = (0, i.useRef)(null),
      R = (0, a.useInView)(_, { once: !0, amount: 0.3 }),
      [I, O] = (0, i.useState)(m ?? e[0]?.id ?? ""),
      $ = h ?? I,
      P = e.find((e) => e.id === $) ?? e[0],
      [z, F] = (0, i.useState)(!1);
    (0, i.useEffect)(() => {
      if (!R || z) return;
      let e = window.setTimeout(() => F(!0), 1500);
      return () => window.clearTimeout(e);
    }, [R, z]);
    let V = (0, i.useMemo)(() => x(P?.entries ?? []), [P]),
      { deltas: D, version: B } = (function (e) {
        let t = e.map((e) => e.id).join("|"),
          [a, n] = (0, i.useState)(() => ({
            key: t,
            version: 0,
            deltas: Object.fromEntries(
              e.map((e) => [
                e.id,
                null == e.previousRank ? 0 : e.previousRank - e.rank,
              ]),
            ),
          }));
        if (a.key === t) return a;
        let r = new Map(a.key.split("|").map((e, t) => [e, t + 1])),
          s = {};
        for (let t of e) {
          let e = r.get(t.id);
          s[t.id] = null == e ? 0 : e - t.rank;
        }
        let o = { key: t, version: a.version + 1, deltas: s };
        return (n(o), o);
      })(V),
      Y = V.slice(0, 3),
      q = V.slice(3, Math.max(3, v)),
      H = V.find((e) => e.id === g),
      K = H && H.rank > Math.max(3, v) ? H : null,
      W = V.reduce((e, t) => e + t.score, 0),
      G = (e, t) => ({
        entry: e,
        delta: D[e.id] ?? 0,
        version: B,
        isYou: e.id === g,
        labels: S,
        formatScore: j,
        onSelect: k && P ? () => k(e, P.id) : void 0,
        layoutId: `${T}-${e.id}`,
        index: t,
        inView: R,
        stagger: !z,
      });
    return (0, t.jsxs)("div", {
      ref: _,
      onPointerEnter: () => N?.(!0),
      onPointerLeave: () => N?.(!1),
      onFocus: () => N?.(!0),
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || N?.(!1);
      },
      className: (0, d.cn)(
        "mx-auto w-full max-w-md overflow-clip rounded-3xl border border-border bg-background text-foreground",
        M,
      ),
      children: [
        (0, t.jsxs)("header", {
          className: "flex items-center gap-3 px-4 pt-4",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)("h3", {
                  className: "truncate font-medium text-sm",
                  children: S.title,
                }),
                (0, t.jsx)("p", {
                  className: "truncate text-muted-foreground text-xs",
                  children: S.subtitle,
                }),
              ],
            }),
            (0, t.jsx)(l.Tabs, {
              value: P?.id ?? "",
              onValueChange: (e) => {
                (void 0 === h && O(e), p?.(e));
              },
              children: (0, t.jsx)(l.TabsList, {
                "aria-label": S.periodAriaLabel,
                children: e.map((e) =>
                  (0, t.jsx)(
                    l.TabsTrigger,
                    { value: e.id, className: "text-xs", children: e.label },
                    e.id,
                  ),
                ),
              }),
            }),
          ],
        }),
        (0, t.jsx)(A, {
          entries: Y,
          deltas: D,
          version: B,
          currentUserId: g,
          tones: w,
          labels: S,
          formatScore: j,
          inView: R,
          entering: !z,
          onSelect: k && P ? (e) => k(e, P.id) : void 0,
        }),
        (0, t.jsx)(s.LayoutGroup, {
          id: T,
          children: (0, t.jsxs)("div", {
            className: "border-border border-t px-2 py-2",
            children: [
              (0, t.jsx)("ol", {
                "aria-label": S.listAriaLabel,
                start: 4,
                children: (0, t.jsx)(r.AnimatePresence, {
                  initial: !1,
                  mode: "popLayout",
                  children: q.map((e, a) =>
                    (0, t.jsx)(U, { ...G(e, a) }, e.id),
                  ),
                }),
              }),
              K
                ? (0, t.jsx)("ol", {
                    "aria-label": S.you,
                    start: K.rank,
                    className: "mt-1 border-border border-t border-dashed pt-1",
                    children: (0, t.jsx)(U, { ...G(K, q.length) }),
                  })
                : null,
            ],
          }),
        }),
        (0, t.jsxs)(o.motion.footer, {
          layout: !E && "position",
          transition: { layout: L },
          className:
            "border-border border-t px-4 py-2.5 font-mono text-muted-foreground text-xs tabular-nums",
          children: [
            V.length,
            " ",
            S.ranked,
            " · ",
            j(W),
            " ",
            S.points,
            H
              ? (0, t.jsxs)(t.Fragment, {
                  children: [" ", "· ", S.yourRank, " #", H.rank],
                })
              : null,
          ],
        }),
      ],
    });
  }
  let $ = (e, t) => e + Math.floor(Math.random() * (t - e + 1));
  e.s(
    [
      "LeaderboardPreview",
      0,
      function () {
        let e = (0, n.useReducedMotion)(),
          r = (0, i.useRef)(null),
          s = (0, a.useInView)(r, { amount: 0.3 }),
          [o, l] = (0, i.useState)(b),
          [d, u] = (0, i.useState)(b[0].id),
          [c, m] = (0, i.useState)(!1),
          f = s && !e && !c;
        return (
          (0, i.useEffect)(() => {
            if (!f) return;
            let e = window.setInterval(() => {
              l((e) =>
                e.map((e) =>
                  e.id === d
                    ? (function (e) {
                        let t = x(e.entries);
                        if (t.length < 2) return e;
                        let a = t[0].score,
                          n = new Map(),
                          i = t.find((e) => "sam" === e.id),
                          r =
                            i &&
                            i.rank > 1 &&
                            i.rank <= 10 &&
                            0.3 > Math.random()
                              ? i.rank - 1
                              : $(1, Math.min(t.length - 1, 8)),
                          s = t[r],
                          o = t[r - 1].score - s.score;
                        n.set(
                          s.id,
                          0.6 > Math.random()
                            ? o + $(1, Math.max(2, Math.round(0.03 * a)))
                            : $(1, Math.max(2, Math.round(0.02 * a))),
                        );
                        let l = t[$(0, t.length - 1)];
                        return (
                          n.has(l.id) ||
                            n.set(
                              l.id,
                              $(1, Math.max(2, Math.round(0.015 * a))),
                            ),
                          {
                            ...e,
                            entries: e.entries.map((e) =>
                              n.has(e.id)
                                ? { ...e, score: e.score + (n.get(e.id) ?? 0) }
                                : e,
                            ),
                          }
                        );
                      })(e)
                    : e,
                ),
              );
            }, 2800);
            return () => window.clearInterval(e);
          }, [f, d]),
          (0, t.jsx)("div", {
            ref: r,
            className: "w-full px-4 py-10",
            children: (0, t.jsx)(C, {
              periods: o,
              periodId: d,
              onPeriodChange: u,
              visibleCount: 7,
              onListActiveChange: m,
            }),
          })
        );
      },
    ],
    803466,
  );
}
