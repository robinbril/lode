// Module 361912
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(13285),
    i = e.i(271645),
    a = e.i(71715),
    r = e.i(647163);
  let s = {
      title: "Context window",
      used: (e, t) => `${e} of ${t} tokens`,
      left: (e) => `${e} left`,
      pinned: "Pinned",
      actions: { compact: "Compact", clear: "Clear", unpin: "Unpin" },
      done: { compact: "Summarized", clear: "Cleared", unpin: "Unpinned" },
      threshold: (e) => `Auto-compacts at ${e}%`,
      near: "Getting full. Compact to keep the agent sharp.",
      full: "Nearly full. Older context will be dropped.",
      autoCompacted: (e) => `Auto-compacted, freed ${e}`,
      compactAll: "Compact now",
    },
    l = (e) =>
      e >= 1e3
        ? `${(e / 1e3).toFixed(e >= 1e5 ? 0 : 1)}k`
        : String(Math.round(e)),
    o = { name: "Sonnet 5.5", limit: 2e5 },
    c = [
      {
        id: "system",
        label: "System prompt",
        tokens: 3200,
        detail: "Instructions",
        color: "bg-slate-400",
      },
      {
        id: "tools",
        label: "Tool definitions",
        tokens: 11800,
        detail: "14 tools",
        color: "bg-sky-500",
      },
      {
        id: "files",
        label: "Pinned files",
        tokens: 31400,
        detail: "6 files",
        color: "bg-emerald-500",
        action: "unpin",
      },
      {
        id: "conversation",
        label: "Conversation",
        tokens: 58600,
        detail: "38 messages",
        color: "bg-blue-600",
        action: "compact",
        growth: 2400,
      },
      {
        id: "results",
        label: "Tool results",
        tokens: 24100,
        detail: "21 calls",
        color: "bg-amber-400",
        action: "clear",
        growth: 3200,
      },
    ];
  var u = e.i(456420);
  let d = {
    name: "minimize-2",
    size: 24,
    node: [
      ["path", { d: "m14 10 7-7", key: "oa77jy" }],
      ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
      ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
      ["path", { d: "M4 14h6v6", key: "rmj7iw" }],
    ],
  };
  d.node;
  let m = (0, u.default)(d);
  var x = e.i(88653),
    p = e.i(532181),
    f = e.i(772328),
    h = e.i(824524),
    g = e.i(237581);
  let b = { duration: 0 },
    v = { opacity: 1, scale: 1, filter: "blur(0px)" },
    y = { opacity: 1, y: 0, filter: "blur(0px)" },
    j = {
      ok: "text-muted-foreground",
      near: "text-amber-600 dark:text-amber-400",
      full: "text-rose-600 dark:text-rose-400",
    };
  function N({
    level: e,
    autoCompactAt: n,
    autoFreed: i,
    canCompact: a,
    labels: s,
    onCompact: o,
  }) {
    let c = (0, f.useReducedMotion)(),
      u =
        null !== i
          ? {
              key: "auto",
              tone: "text-emerald-600 dark:text-emerald-400",
              text: s.autoCompacted(l(i)),
            }
          : "full" === e
            ? { key: "full", tone: j.full, text: s.full }
            : "near" === e
              ? { key: "near", tone: j.near, text: s.near }
              : {
                  key: "ok",
                  tone: j.ok,
                  text: null === n ? "" : s.threshold(Math.round(100 * n)),
                };
    return (0, t.jsxs)("footer", {
      className:
        "flex min-h-12 items-center justify-between gap-3 border-border border-t px-4 py-2",
      children: [
        (0, t.jsx)("span", {
          className: "relative min-w-0 flex-1 overflow-hidden",
          children: (0, t.jsx)(x.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: (0, t.jsx)(
              p.motion.p,
              {
                "aria-live": "polite",
                initial: !c && { opacity: 0, y: 8, filter: "blur(3px)" },
                animate: y,
                exit: c
                  ? { opacity: 0, transition: b }
                  : {
                      opacity: 0,
                      y: -8,
                      filter: "blur(3px)",
                      transition: { duration: 0.15, ease: g.EASE_IN },
                    },
                transition: c ? b : { duration: 0.3, ease: g.EASE_OUT },
                className: (0, r.cn)("truncate text-xs", u.tone),
                children: u.text,
              },
              u.key,
            ),
          }),
        }),
        (0, t.jsxs)(h.Button, {
          size: "sm",
          variant: "ok" === e ? "secondary" : "primary",
          disabled: !a,
          onClick: o,
          className: "h-8 shrink-0 px-3 text-xs",
          children: [
            (0, t.jsx)(m, { className: "size-3", "aria-hidden": "true" }),
            s.compactAll,
          ],
        }),
      ],
    });
  }
  var w = e.i(827374),
    k = e.i(212837);
  function M({
    categories: e,
    used: n,
    limit: i,
    autoCompactAt: s,
    tone: o,
    activeId: c,
    onActiveChange: u,
    labels: d,
  }) {
    let [m, x] = [l(n), l(i)],
      p = e
        .filter((e) => e.tokens > 0)
        .map(({ id: e, label: t, color: n, tokens: i }) => ({
          id: e,
          label: t,
          color: n,
          value: i,
        }));
    return (0, t.jsxs)("div", {
      className: "px-4 pt-3.5 pb-4",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-baseline justify-between gap-3 text-xs",
          children: [
            (0, t.jsxs)("p", {
              className: "text-muted-foreground",
              children: [
                (0, t.jsx)("span", {
                  className: "sr-only",
                  children: d.used(m, x),
                }),
                (0, t.jsxs)("span", {
                  "aria-hidden": "true",
                  children: [
                    (0, t.jsx)(a.NumberTicker, {
                      value: n,
                      format: l,
                      animateOnMount: !1,
                      className:
                        "font-medium text-foreground text-sm tabular-nums",
                    }),
                    " ",
                    "of ",
                    x,
                    " tokens",
                  ],
                }),
              ],
            }),
            (0, t.jsx)("p", {
              className: (0, r.cn)(
                "font-mono tabular-nums transition-colors",
                o,
              ),
              children: d.left(l(Math.max(i - n, 0))),
            }),
          ],
        }),
        (0, t.jsx)(w.SegmentedMeter, {
          segments: p,
          max: i,
          activeId: c,
          onActiveChange: u,
          formatValue: (e) => `${l(e)} tokens`,
          label: d.title,
          children: (0, t.jsxs)("div", {
            className: "relative mt-3",
            children: [
              (0, t.jsx)(k.SegmentedMeterTrack, {}),
              null === s
                ? null
                : (0, t.jsx)("span", {
                    "aria-hidden": "true",
                    style: { left: `${100 * s}%` },
                    className:
                      "pointer-events-none absolute -top-1.5 -bottom-1.5 w-px bg-foreground/40",
                  }),
            ],
          }),
        }),
      ],
    });
  }
  let S = (e) => ({
      categories: e,
      done: {},
      autoFreed: null,
      turn: 0,
      doneAt: {},
    }),
    A = [0.55, 1, 0.3, 0.8, 0.45, 0.9, 0.65];
  function E(e, t) {
    let n = "compact" === t ? Math.round(0.12 * e.tokens) : 0;
    return {
      ...e,
      tokens: n,
      detail:
        "compact" === t ? "Summary" : "clear" === t ? "0 calls" : "0 files",
    };
  }
  let C = {
      compact: "Summary and new messages",
      clear: "New calls",
      unpin: "New files",
    },
    T = (e) => "compact" === e.action || "clear" === e.action,
    P = (e) => e.reduce((e, t) => e + t.tokens, 0);
  function $(e, t) {
    switch (t.type) {
      case "grow": {
        if (P(e.categories) >= t.ceiling * t.limit) return e;
        let n = A[e.turn % A.length],
          i = (t) => void 0 !== e.done[t] && e.turn - (e.doneAt[t] ?? 0) < 3;
        return {
          ...e,
          turn: e.turn + 1,
          categories: e.categories.map((t) => {
            if (!t.growth || i(t.id)) return t;
            let a = e.done[t.id];
            return {
              ...t,
              tokens: t.tokens + Math.round(t.growth * n),
              detail: a ? C[a] : t.detail,
            };
          }),
          done: Object.fromEntries(
            Object.entries(e.done).filter(([t]) => {
              let n = e.categories.find((e) => e.id === t);
              return !n?.growth || i(t);
            }),
          ),
        };
      }
      case "act": {
        let n = e.categories.find((e) => e.id === t.id);
        if (!n?.action || e.done[n.id]) return e;
        let i = n.action;
        return {
          ...e,
          categories: e.categories.map((e) => (e.id === t.id ? E(e, i) : e)),
          done: { ...e.done, [n.id]: i },
          doneAt: { ...e.doneAt, [n.id]: e.turn },
        };
      }
      case "compact": {
        let n = e.categories.filter((t) => T(t) && !e.done[t.id]);
        if (!n.length) return e;
        let i = P(e.categories),
          a = e.categories.map((e) =>
            n.includes(e) && e.action ? E(e, e.action) : e,
          );
        return {
          ...e,
          categories: a,
          done: {
            ...e.done,
            ...Object.fromEntries(
              n.flatMap((e) => (e.action ? [[e.id, e.action]] : [])),
            ),
          },
          doneAt: {
            ...e.doneAt,
            ...Object.fromEntries(n.map((t) => [t.id, e.turn])),
          },
          autoFreed: t.auto ? i - P(a) : e.autoFreed,
        };
      }
      case "dismiss":
        return { ...e, autoFreed: null };
    }
  }
  var F = e.i(689664),
    I = e.i(806537),
    O = e.i(957618);
  function R({
    category: e,
    done: n,
    dimmed: i,
    labels: s,
    onActiveChange: o,
    onAct: c,
  }) {
    let u = (0, f.useReducedMotion)(),
      d = (0, O.useHoverCapable)(),
      m = n ? "done" : e.action ? "action" : "pinned";
    return (0, t.jsxs)("li", {
      onPointerEnter: d ? () => o(e.id) : void 0,
      onPointerLeave: d ? () => o(null) : void 0,
      className: (0, r.cn)(
        "group flex h-11 items-center gap-3 px-4 text-xs transition-opacity duration-200",
        i && "opacity-50",
      ),
      children: [
        (0, t.jsx)("span", {
          "aria-hidden": "true",
          className: (0, r.cn)("size-2 shrink-0 rounded-full", e.color),
        }),
        (0, t.jsxs)("span", {
          className: "min-w-0 flex-1 truncate",
          children: [
            (0, t.jsx)("span", {
              className: "text-foreground text-sm",
              children: e.label,
            }),
            (0, t.jsx)("span", {
              className: "ml-2 text-muted-foreground",
              children: e.detail,
            }),
          ],
        }),
        (0, t.jsx)(a.NumberTicker, {
          value: e.tokens,
          format: l,
          animateOnMount: !1,
          className: "shrink-0 font-mono text-muted-foreground tabular-nums",
        }),
        (0, t.jsx)("span", {
          className: "grid w-24 shrink-0 justify-items-end",
          children: (0, t.jsx)(x.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: (0, t.jsxs)(
              p.motion.span,
              {
                initial: !u && { opacity: 0, scale: 0.8, filter: "blur(3px)" },
                animate: v,
                exit: u
                  ? { opacity: 0, transition: b }
                  : {
                      opacity: 0,
                      scale: 0.8,
                      filter: "blur(3px)",
                      transition: { duration: 0.12, ease: g.EASE_IN },
                    },
                transition: u ? b : g.SPRING_SWAP,
                className: "flex items-center",
                children: [
                  "pinned" === m
                    ? (0, t.jsxs)("span", {
                        className:
                          "flex items-center gap-1 text-muted-foreground",
                        children: [
                          (0, t.jsx)(I.Lock, {
                            className: "size-3",
                            "aria-hidden": "true",
                          }),
                          s.pinned,
                        ],
                      })
                    : null,
                  "done" === m && n
                    ? (0, t.jsxs)("span", {
                        className:
                          "flex items-center gap-1 text-emerald-600 dark:text-emerald-400",
                        children: [
                          (0, t.jsx)(F.Check, {
                            className: "size-3",
                            strokeWidth: 3,
                            "aria-hidden": "true",
                          }),
                          s.done[n],
                        ],
                      })
                    : null,
                  "action" === m && e.action
                    ? (0, t.jsx)(h.Button, {
                        variant: "ghost",
                        size: "sm",
                        onClick: c,
                        onFocus: () => o(e.id),
                        onBlur: () => o(null),
                        "aria-label": `${s.actions[e.action]} ${e.label.toLowerCase()}`,
                        className: (0, r.cn)(
                          "h-7 px-2.5 text-xs",
                          d &&
                            "opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100",
                        ),
                        children: s.actions[e.action],
                      })
                    : null,
                ],
              },
              m,
            ),
          }),
        }),
      ],
    });
  }
  var z = e.i(387652);
  function L({
    model: e = o,
    defaultCategories: l = c,
    autoCompactAt: u = 0.85,
    labels: d,
    simulate: m = !0,
    speed: x = 1,
    onCategoriesChange: p,
    className: f,
  }) {
    let h = { ...s, ...d },
      g = (0, i.useId)(),
      b = (0, i.useRef)(null),
      [v, y] = (0, i.useState)(null),
      {
        categories: w,
        done: k,
        autoFreed: A,
        used: E,
        share: C,
        act: F,
        compact: I,
      } = (function ({
        defaultCategories: e,
        limit: t,
        autoCompactAt: n,
        simulate: a,
        speed: r,
        targetRef: s,
        onCategoriesChange: l,
      }) {
        let [o, c] = (0, i.useReducer)($, e, S),
          u = (0, z.useInView)(s, { amount: 0.3 }),
          d = P(o.categories),
          m = t > 0 ? d / t : 0,
          x = (0, i.useRef)(l);
        x.current = l;
        let p = (0, i.useRef)(!0);
        return (
          (0, i.useEffect)(() => {
            if (!a || !u) return;
            let e = window.setInterval(
              () => c({ type: "grow", limit: t, ceiling: 0.96 }),
              1800 / r,
            );
            return () => window.clearInterval(e);
          }, [a, u, r, t]),
          (0, i.useEffect)(() => {
            null === n || m < n || c({ type: "compact", auto: !0 });
          }, [m, n]),
          (0, i.useEffect)(() => {
            if (null === o.autoFreed) return;
            let e = window.setTimeout(() => c({ type: "dismiss" }), 3200);
            return () => window.clearTimeout(e);
          }, [o.autoFreed]),
          (0, i.useEffect)(() => {
            if (p.current) {
              p.current = !1;
              return;
            }
            x.current?.(o.categories);
          }, [o.categories]),
          {
            ...o,
            used: d,
            share: m,
            act: (e) => c({ type: "act", id: e }),
            compact: () => c({ type: "compact" }),
          }
        );
      })({
        defaultCategories: l,
        limit: e.limit,
        autoCompactAt: u,
        simulate: m,
        speed: x,
        targetRef: b,
        onCategoriesChange: p,
      }),
      O = C >= 0.9 ? "full" : C >= 0.7 ? "near" : "ok",
      U = w.some((e) => T(e) && !k[e.id]);
    return (0, t.jsx)("div", {
      className: (0, r.cn)("w-full px-4 py-10 font-sans", f),
      children: (0, t.jsxs)("section", {
        ref: b,
        "aria-labelledby": g,
        className:
          "mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-1.5 text-foreground",
        children: [
          (0, t.jsxs)("header", {
            className: "flex items-center gap-2.5 px-3 pt-2 pb-3",
            children: [
              (0, t.jsx)("span", {
                className:
                  "flex size-7 shrink-0 items-center justify-center rounded-full bg-muted",
                children: (0, t.jsx)(n.Layers, {
                  className: "size-3.5 text-muted-foreground",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsxs)("div", {
                className: "min-w-0 flex-1",
                children: [
                  (0, t.jsx)("h2", {
                    id: g,
                    className: "truncate font-medium text-sm",
                    children: h.title,
                  }),
                  (0, t.jsx)("p", {
                    className: "truncate text-muted-foreground text-xs",
                    children: e.name,
                  }),
                ],
              }),
              (0, t.jsx)(a.NumberTicker, {
                value: Math.round(100 * C),
                suffix: "%",
                animateOnMount: !1,
                className: (0, r.cn)(
                  "shrink-0 font-medium text-xl tabular-nums transition-colors duration-300",
                  "ok" === O ? "text-foreground" : j[O],
                ),
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className:
              "overflow-clip rounded-2xl border border-border bg-background",
            children: [
              (0, t.jsx)(M, {
                categories: w,
                used: E,
                limit: e.limit,
                autoCompactAt: u,
                tone: j[O],
                activeId: v,
                onActiveChange: y,
                labels: h,
              }),
              (0, t.jsx)("ul", {
                className: "border-border border-t py-1",
                children: w.map((e) =>
                  (0, t.jsx)(
                    R,
                    {
                      category: e,
                      done: k[e.id],
                      dimmed: null !== v && v !== e.id,
                      labels: h,
                      onActiveChange: y,
                      onAct: () => F(e.id),
                    },
                    e.id,
                  ),
                ),
              }),
              (0, t.jsx)(N, {
                level: O,
                autoCompactAt: u,
                autoFreed: A,
                canCompact: U,
                labels: h,
                onCompact: I,
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "ContextWindowMeterPreview",
      0,
      function () {
        return (0, t.jsx)(L, {});
      },
    ],
    361912,
  );
}
