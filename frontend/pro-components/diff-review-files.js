// Module 752428
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(456420);
  let i = {
    name: "file-diff",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6",
        },
      ],
      ["path", { d: "M9 10h6", key: "9gxzsh" }],
      ["path", { d: "M12 13V7", key: "h0r20n" }],
      ["path", { d: "M9 17h6", key: "r8uit2" }],
    ],
  };
  i.node;
  let s = (0, a.default)(i);
  var n = e.i(271645),
    r = e.i(827374),
    l = e.i(212837),
    d = e.i(647163);
  let o = {
      title: "Review changes",
      reviewed: (e, t) => `${e} of ${t} reviewed`,
      files: (e) => `${e} ${1 === e ? "file" : "files"}`,
      statuses: { added: "New", modified: "Edited", deleted: "Deleted" },
      accept: "Accept",
      reject: "Reject",
      undo: "Undo",
      decided: { accepted: "Accepted", rejected: "Rejected" },
      lines: (e) => `${e} ${1 === e ? "line" : "lines"}`,
      hunks: (e) => `${e} ${1 === e ? "change" : "changes"}`,
      acceptAll: "Accept all",
      rejectAll: "Reject all",
      messageLabel: "Commit message",
      messagePlaceholder: "Describe the change",
      commit: (e) => `Commit ${e} ${1 === e ? "change" : "changes"}`,
      nothingKept: "Every change was rejected.",
      committed: (e) => `Committed ${e}`,
      reviewAgain: "Review again",
    },
    c = {
      added: "text-emerald-600 dark:text-emerald-400",
      modified: "text-amber-600 dark:text-amber-400",
      deleted: "text-rose-600 dark:text-rose-400",
    },
    m = (e) => {
      let t = 0,
        a = 0;
      for (let i of e)
        for (let e of i.lines)
          ("add" === e.type && (t += 1), "remove" === e.type && (a += 1));
      return { added: t, removed: a };
    },
    u = { name: "Atlas", task: "Add rate limits to the API" },
    x = [
      {
        id: "rate-limit",
        path: "src/middleware/rate-limit.ts",
        status: "added",
        hunks: [
          {
            id: "rate-limit-1",
            oldStart: 0,
            newStart: 1,
            lines: [
              {
                type: "add",
                text: "// 120 requests a minute for each API key",
              },
              { type: "add", text: "export const rateLimit = limiter({" },
              { type: "add", text: "  window: 60_000," },
              { type: "add", text: "  max: 120," },
              {
                type: "add",
                text: '  key: (req) => req.headers.get("x-api-key"),',
              },
              { type: "add", text: "});" },
            ],
          },
        ],
      },
      {
        id: "orders",
        path: "src/routes/orders.ts",
        status: "modified",
        hunks: [
          {
            id: "orders-1",
            oldStart: 6,
            newStart: 6,
            lines: [
              { type: "context", text: "export const orders = new Hono();" },
              { type: "add", text: 'orders.use("*", rateLimit);' },
              { type: "context", text: "" },
            ],
          },
          {
            id: "orders-2",
            oldStart: 14,
            newStart: 15,
            scope: "orders.post",
            lines: [
              { type: "context", text: "  const body = await c.req.json();" },
              {
                type: "remove",
                text: "  return c.json(await createOrder(body));",
              },
              { type: "add", text: "  const order = await createOrder(body);" },
              { type: "add", text: "  return c.json(order, 201);" },
            ],
          },
        ],
      },
      {
        id: "config",
        path: "src/config.ts",
        status: "modified",
        hunks: [
          {
            id: "config-1",
            oldStart: 8,
            newStart: 8,
            scope: "config",
            lines: [
              { type: "context", text: "  region: env.REGION," },
              { type: "remove", text: "  throttle: true," },
              {
                type: "add",
                text: "  rateLimit: { max: 120, window: 60_000 },",
              },
              { type: "context", text: "};" },
            ],
          },
        ],
      },
      {
        id: "throttle",
        path: "src/legacy/throttle.ts",
        status: "deleted",
        hunks: [
          {
            id: "throttle-1",
            oldStart: 1,
            newStart: 0,
            lines: [
              {
                type: "remove",
                text: "export function throttle(ms: number) {",
              },
              { type: "remove", text: "  let last = 0;" },
              {
                type: "remove",
                text: "  return () => Date.now() - last > ms;",
              },
              { type: "remove", text: "}" },
            ],
          },
        ],
      },
    ];
  var p = e.i(689664),
    h = e.i(716327),
    f = e.i(935829),
    j = e.i(263676),
    g = e.i(88653),
    v = e.i(532181),
    y = e.i(772328),
    b = e.i(824524);
  let N = {
      add: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
      remove: "bg-rose-500/10 text-rose-800 dark:text-rose-200",
      context: "text-muted-foreground",
    },
    k = { add: "+", remove: "−", context: " " };
  function w({ hunk: e }) {
    let a, i;
    return (0, t.jsx)("pre", {
      className: "overflow-x-auto py-1 font-mono text-xs leading-5",
      children: ((a = e.oldStart),
      (i = e.newStart),
      e.lines.map((e) => {
        let t = "remove" === e.type ? a : i;
        return (
          "add" !== e.type && (a += 1),
          "remove" !== e.type && (i += 1),
          { ...e, number: t }
        );
      })).map((e, a) =>
        (0, t.jsxs)(
          "span",
          {
            className: (0, d.cn)("flex min-w-max", N[e.type]),
            children: [
              (0, t.jsx)("span", {
                "aria-hidden": "true",
                className:
                  "w-9 shrink-0 select-none pr-2 text-right text-muted-foreground/60",
                children: e.number,
              }),
              (0, t.jsx)("span", {
                "aria-hidden": "true",
                className: "w-4 shrink-0 select-none opacity-70",
                children: k[e.type],
              }),
              (0, t.jsx)("span", {
                className: "pr-4",
                children: e.text || " ",
              }),
            ],
          },
          a,
        ),
      ),
    });
  }
  var S = e.i(237581);
  let A = { duration: 0 },
    C = { duration: 0.22, ease: S.EASE_OUT },
    z = (e) => !e && { height: 0, opacity: 0 },
    M = { height: "auto", opacity: 1 },
    P = (e) =>
      e
        ? { height: 0, opacity: 0, transition: A }
        : {
            height: 0,
            opacity: 0,
            transition: { duration: 0.18, ease: S.EASE_IN },
          },
    R = (e) => (e ? A : C),
    E = (e) => !e && { opacity: 0, scale: 0.6, filter: "blur(3px)" },
    $ = { opacity: 1, scale: 1, filter: "blur(0px)" },
    B = (e) =>
      e
        ? { opacity: 0, transition: A }
        : {
            opacity: 0,
            scale: 0.6,
            filter: "blur(3px)",
            transition: { duration: 0.12, ease: S.EASE_IN },
          },
    I = (e) => (e ? A : S.SPRING_SWAP),
    T = { opacity: 1, y: 0, filter: "blur(0px)" },
    L = "h-7 px-2.5 text-xs";
  function _({ hunk: e, decision: a, locked: i, labels: s, onDecide: n }) {
    let r = (0, y.useReducedMotion)(),
      l = `@@ -${e.oldStart} +${e.newStart} @@`;
    return (0, t.jsxs)("div", {
      className: "border-border border-t",
      children: [
        (0, t.jsxs)(v.motion.div, {
          animate:
            "rejected" === a
              ? r
                ? {}
                : {
                    x: [0, -5, 5, -3, 0],
                    transition: { duration: 0.32, ease: S.EASE_OUT },
                  }
              : { x: 0 },
          className: "flex h-10 items-center gap-2 pr-2 pl-4",
          children: [
            (0, t.jsxs)("p", {
              className: (0, d.cn)(
                "min-w-0 flex-1 truncate font-mono text-muted-foreground text-xs",
                "rejected" === a && "line-through",
              ),
              children: [
                l,
                e.scope
                  ? (0, t.jsx)("span", {
                      className: "ml-2 text-foreground",
                      children: e.scope,
                    })
                  : null,
                a
                  ? (0, t.jsxs)("span", {
                      className: "ml-2",
                      children: ["· ", s.lines(e.lines.length)],
                    })
                  : null,
              ],
            }),
            (0, t.jsx)(g.AnimatePresence, {
              initial: !1,
              mode: "popLayout",
              children: (0, t.jsx)(
                v.motion.div,
                {
                  initial: E(r),
                  animate: $,
                  exit: B(r),
                  transition: I(r),
                  className: "flex shrink-0 items-center gap-1",
                  children: a
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsxs)("span", {
                            className: (0, d.cn)(
                              "flex items-center gap-1 text-xs",
                              "accepted" === a
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400",
                            ),
                            children: [
                              "accepted" === a
                                ? (0, t.jsx)(p.Check, {
                                    className: "size-3",
                                    strokeWidth: 3,
                                    "aria-hidden": "true",
                                  })
                                : (0, t.jsx)(j.X, {
                                    className: "size-3",
                                    strokeWidth: 3,
                                    "aria-hidden": "true",
                                  }),
                              s.decided[a],
                            ],
                          }),
                          i
                            ? null
                            : (0, t.jsx)(b.Button, {
                                variant: "ghost",
                                size: "sm",
                                onClick: () => n(null),
                                className: L,
                                children: s.undo,
                              }),
                        ],
                      })
                    : (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)(b.Button, {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => n("rejected"),
                            className: L,
                            children: s.reject,
                          }),
                          (0, t.jsx)(b.Button, {
                            variant: "secondary",
                            size: "sm",
                            onClick: () => n("accepted"),
                            className: L,
                            children: s.accept,
                          }),
                        ],
                      }),
                },
                a ?? "pending",
              ),
            }),
          ],
        }),
        (0, t.jsx)(g.AnimatePresence, {
          initial: !1,
          children: a
            ? null
            : (0, t.jsx)(
                v.motion.div,
                {
                  initial: z(r),
                  animate: M,
                  exit: P(r),
                  transition: R(r),
                  className: "overflow-clip",
                  children: (0, t.jsx)(w, { hunk: e }),
                },
                "lines",
              ),
        }),
      ],
    });
  }
  function O({
    file: e,
    decisions: a,
    open: i,
    locked: s,
    labels: r,
    onToggle: l,
    onDecide: o,
  }) {
    let u,
      x = (0, y.useReducedMotion)(),
      N = (0, n.useId)(),
      { added: k, removed: w } = m(e.hunks),
      S = e.path.lastIndexOf("/"),
      [A, C] = [e.path.slice(0, S + 1), e.path.slice(S + 1)],
      T = (u = e.hunks.map((e) => a[e.id])).some((e) => !e)
        ? "pending"
        : u.every((e) => "accepted" === e)
          ? "accepted"
          : u.every((e) => "rejected" === e)
            ? "rejected"
            : "mixed",
      L = e.hunks.filter((e) => !a[e.id]).length;
    return (0, t.jsxs)("li", {
      children: [
        (0, t.jsxs)(b.Button, {
          type: "button",
          variant: "plain",
          onClick: l,
          "aria-expanded": i,
          "aria-controls": N,
          className:
            "flex h-11 w-full items-center gap-2.5 px-4 text-left text-xs focus-visible:ring-inset focus-visible:ring-offset-0",
          children: [
            (0, t.jsx)("span", {
              className: (0, d.cn)("w-12 shrink-0 font-medium", c[e.status]),
              children: r.statuses[e.status],
            }),
            (0, t.jsxs)("span", {
              className: "min-w-0 flex-1 truncate font-mono",
              children: [
                (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children: A,
                }),
                (0, t.jsx)("span", {
                  className: "text-foreground",
                  children: C,
                }),
              ],
            }),
            (0, t.jsxs)("span", {
              className: "shrink-0 font-mono tabular-nums",
              children: [
                k
                  ? (0, t.jsxs)("span", {
                      className: "text-emerald-600 dark:text-emerald-400",
                      children: ["+", k],
                    })
                  : null,
                k && w ? " " : null,
                w
                  ? (0, t.jsxs)("span", {
                      className: "text-rose-600 dark:text-rose-400",
                      children: ["−", w],
                    })
                  : null,
              ],
            }),
            (0, t.jsx)("span", {
              className: "grid size-4 shrink-0 place-items-center",
              children: (0, t.jsx)(g.AnimatePresence, {
                initial: !1,
                mode: "popLayout",
                children: (0, t.jsxs)(
                  v.motion.span,
                  {
                    initial: E(x),
                    animate: $,
                    exit: B(x),
                    transition: I(x),
                    className: (0, d.cn)(
                      "grid size-4 place-items-center rounded-full",
                      "accepted" === T && "bg-emerald-500 text-white",
                      "rejected" === T && "bg-rose-500 text-white",
                      "mixed" === T && "bg-amber-500 text-white",
                      "pending" === T &&
                        "border border-border font-mono text-muted-foreground text-xs",
                    ),
                    children: [
                      "accepted" === T
                        ? (0, t.jsx)(p.Check, {
                            className: "size-2.5",
                            strokeWidth: 3.5,
                            "aria-hidden": "true",
                          })
                        : null,
                      "rejected" === T
                        ? (0, t.jsx)(j.X, {
                            className: "size-2.5",
                            strokeWidth: 3.5,
                            "aria-hidden": "true",
                          })
                        : null,
                      "mixed" === T
                        ? (0, t.jsx)(f.Minus, {
                            className: "size-2.5",
                            strokeWidth: 3.5,
                            "aria-hidden": "true",
                          })
                        : null,
                      "pending" === T
                        ? (0, t.jsx)("span", {
                            className: "sr-only",
                            children: L,
                          })
                        : null,
                    ],
                  },
                  T,
                ),
              }),
            }),
            (0, t.jsx)(v.motion.span, {
              animate: { rotate: 180 * !!i },
              transition: I(x),
              className: "shrink-0 text-muted-foreground",
              children: (0, t.jsx)(h.ChevronDown, {
                className: "size-3.5",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
        (0, t.jsx)(g.AnimatePresence, {
          initial: !1,
          children: i
            ? (0, t.jsx)(
                v.motion.div,
                {
                  id: N,
                  initial: z(x),
                  animate: M,
                  exit: P(x),
                  transition: R(x),
                  className: "overflow-clip",
                  children: e.hunks.map((e) =>
                    (0, t.jsx)(
                      _,
                      {
                        hunk: e,
                        decision: a[e.id],
                        locked: s,
                        labels: r,
                        onDecide: (t) => o(e.id, t),
                      },
                      e.id,
                    ),
                  ),
                },
                "hunks",
              )
            : null,
        }),
      ],
    });
  }
  let F = {
    name: "git-commit-horizontal",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
      ["line", { x1: "3", x2: "9", y1: "12", y2: "12", key: "1dyftd" }],
      ["line", { x1: "15", x2: "21", y1: "12", y2: "12", key: "oup4p8" }],
    ],
    aliases: ["git-commit"],
  };
  F.node;
  let U = (0, a.default)(F);
  var D = e.i(395925),
    G = e.i(784046);
  let W = "h-8 px-3 text-xs";
  function V({
    phase: e,
    pending: a,
    accepted: i,
    message: s,
    sha: n,
    labels: r,
    onMessageChange: l,
    onAcceptRest: d,
    onRejectRest: o,
    onCommit: c,
    onReset: m,
  }) {
    let u = (0, y.useReducedMotion)(),
      x = "committed" === e ? "committed" : a > 0 ? "deciding" : "commit";
    return (0, t.jsx)("div", {
      className: "overflow-clip px-0.5 pt-1.5",
      children: (0, t.jsx)(g.AnimatePresence, {
        initial: !1,
        mode: "popLayout",
        children: (0, t.jsxs)(
          v.motion.div,
          {
            initial: !u && { opacity: 0, y: 8, filter: "blur(3px)" },
            animate: T,
            exit: u
              ? { opacity: 0, transition: A }
              : {
                  opacity: 0,
                  y: -8,
                  filter: "blur(3px)",
                  transition: { duration: 0.15, ease: S.EASE_IN },
                },
            transition: u ? A : C,
            children: [
              "deciding" === x
                ? (0, t.jsxs)("div", {
                    className:
                      "flex h-10 items-center justify-end gap-1.5 px-1",
                    children: [
                      (0, t.jsx)(b.Button, {
                        variant: "ghost",
                        size: "sm",
                        onClick: o,
                        className: W,
                        children: r.rejectAll,
                      }),
                      (0, t.jsxs)(b.Button, {
                        size: "sm",
                        onClick: d,
                        className: W,
                        children: [
                          (0, t.jsx)(p.Check, {
                            className: "size-3",
                            "aria-hidden": "true",
                          }),
                          r.acceptAll,
                        ],
                      }),
                    ],
                  })
                : null,
              "commit" === x
                ? i > 0
                  ? (0, t.jsxs)("form", {
                      onSubmit: (e) => {
                        (e.preventDefault(), s.trim() && c());
                      },
                      className: "flex items-center gap-1.5",
                      children: [
                        (0, t.jsx)(G.Input, {
                          value: s,
                          onChange: l,
                          "aria-label": r.messageLabel,
                          placeholder: r.messagePlaceholder,
                          className: "min-w-0 flex-1",
                          classNames: { input: "font-mono text-xs" },
                        }),
                        (0, t.jsxs)(b.Button, {
                          type: "submit",
                          disabled: !s.trim(),
                          className: "h-10 shrink-0 px-4 text-xs",
                          children: [
                            (0, t.jsx)(U, {
                              className: "size-3.5",
                              "aria-hidden": "true",
                            }),
                            r.commit(i),
                          ],
                        }),
                      ],
                    })
                  : (0, t.jsxs)("div", {
                      className:
                        "flex h-10 items-center justify-between gap-3 px-3",
                      children: [
                        (0, t.jsx)("p", {
                          className: "text-muted-foreground text-xs",
                          children: r.nothingKept,
                        }),
                        (0, t.jsxs)(b.Button, {
                          variant: "ghost",
                          size: "sm",
                          onClick: m,
                          className: W,
                          children: [
                            (0, t.jsx)(D.RotateCcw, {
                              className: "size-3",
                              "aria-hidden": "true",
                            }),
                            r.reviewAgain,
                          ],
                        }),
                      ],
                    })
                : null,
              "committed" === x
                ? (0, t.jsxs)("div", {
                    className:
                      "flex h-10 items-center justify-between gap-3 px-3",
                    children: [
                      (0, t.jsxs)("p", {
                        "aria-live": "polite",
                        className:
                          "flex items-center gap-1.5 text-emerald-600 text-xs dark:text-emerald-400",
                        children: [
                          (0, t.jsx)(p.Check, {
                            className: "size-3.5",
                            strokeWidth: 3,
                            "aria-hidden": "true",
                          }),
                          r.committed(n),
                        ],
                      }),
                      (0, t.jsxs)(b.Button, {
                        variant: "ghost",
                        size: "sm",
                        onClick: m,
                        className: W,
                        children: [
                          (0, t.jsx)(D.RotateCcw, {
                            className: "size-3",
                            "aria-hidden": "true",
                          }),
                          r.reviewAgain,
                        ],
                      }),
                    ],
                  })
                : null,
            ],
          },
          x,
        ),
      }),
    });
  }
  function X({
    agent: e = u,
    files: a = x,
    defaultMessage: i = "feat: rate limit order routes",
    sha: c = "a1f3c9e",
    labels: p,
    onDecide: h,
    onCommit: f,
    className: j,
  }) {
    let g = { ...o, ...p },
      v = (0, n.useId)(),
      y = (function (e, t) {
        let [a, i] = (0, n.useState)({}),
          [s, r] = (0, n.useState)("reviewing"),
          l = (0, n.useMemo)(
            () => e.flatMap((e) => e.hunks.map((e) => e.id)),
            [e],
          ),
          d = (0, n.useMemo)(() => {
            let e = 0,
              t = 0;
            for (let i of l)
              ("accepted" === a[i] && (e += 1),
                "rejected" === a[i] && (t += 1));
            return {
              total: l.length,
              accepted: e,
              rejected: t,
              pending: l.length - e - t,
            };
          }, [l, a]),
          o = (0, n.useCallback)(
            (e, a) => {
              (i((t) => {
                let i = { ...t };
                return (a ? (i[e] = a) : delete i[e], i);
              }),
                t?.(e, a));
            },
            [t],
          ),
          c = (0, n.useCallback)(
            (e) => {
              let s = l.filter((e) => !a[e]);
              for (let a of (i((t) => {
                let a = { ...t };
                for (let t of s) a[t] ??= e;
                return a;
              }),
              s))
                t?.(a, e);
            },
            [l, a, t],
          );
        return {
          decisions: a,
          counts: d,
          phase: s,
          decide: o,
          decideRest: c,
          commit: (0, n.useCallback)(() => r("committed"), []),
          reset: (0, n.useCallback)(() => {
            (i({}), r("reviewing"));
          }, []),
        };
      })(a, h),
      { decisions: b, counts: N, phase: k } = y,
      [w, S] = (0, n.useState)(a[0] ? [a[0].id] : []),
      [A, C] = (0, n.useState)(i),
      z = "committed" === k,
      M = m(a.flatMap((e) => e.hunks));
    return (0, t.jsx)("div", {
      className: (0, d.cn)("w-full px-4 py-10 font-sans", j),
      children: (0, t.jsxs)("section", {
        "aria-labelledby": v,
        className:
          "mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-1.5 text-foreground",
        children: [
          (0, t.jsxs)("header", {
            className: "px-3 pt-2 pb-3",
            children: [
              (0, t.jsxs)("div", {
                className: "flex items-center gap-2.5",
                children: [
                  (0, t.jsx)("span", {
                    className:
                      "flex size-7 shrink-0 items-center justify-center rounded-full bg-muted",
                    children: (0, t.jsx)(s, {
                      className: "size-3.5 text-muted-foreground",
                      "aria-hidden": "true",
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "min-w-0 flex-1",
                    children: [
                      (0, t.jsx)("h2", {
                        id: v,
                        className: "truncate font-medium text-sm",
                        children: g.title,
                      }),
                      (0, t.jsxs)("p", {
                        className: "truncate text-muted-foreground text-xs",
                        children: [e.name, " · ", e.task],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("p", {
                    className: "shrink-0 font-mono text-xs tabular-nums",
                    children: [
                      (0, t.jsxs)("span", {
                        className: "text-emerald-600 dark:text-emerald-400",
                        children: ["+", M.added],
                      }),
                      " ",
                      (0, t.jsxs)("span", {
                        className: "text-rose-600 dark:text-rose-400",
                        children: ["−", M.removed],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "mt-3 flex items-center gap-3",
                children: [
                  (0, t.jsx)(r.SegmentedMeter, {
                    segments: [
                      {
                        id: "accepted",
                        label: g.decided.accepted,
                        color: "bg-emerald-500",
                        value: N.accepted,
                      },
                      {
                        id: "rejected",
                        label: g.decided.rejected,
                        color: "bg-rose-500",
                        value: N.rejected,
                      },
                    ].filter((e) => e.value > 0),
                    max: N.total,
                    formatValue: g.hunks,
                    label: g.reviewed(N.accepted + N.rejected, N.total),
                    className: "flex-1",
                    children: (0, t.jsx)(l.SegmentedMeterTrack, {}),
                  }),
                  (0, t.jsx)("p", {
                    "aria-live": "polite",
                    className:
                      "shrink-0 text-muted-foreground text-xs tabular-nums",
                    children: g.reviewed(N.accepted + N.rejected, N.total),
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("ul", {
            "aria-label": g.files(a.length),
            className: (0, d.cn)(
              "divide-y divide-border overflow-clip rounded-2xl border border-border bg-background transition-opacity duration-300",
              z && "opacity-70",
            ),
            children: a.map((e) =>
              (0, t.jsx)(
                O,
                {
                  file: e,
                  decisions: b,
                  open: w.includes(e.id),
                  locked: z,
                  labels: g,
                  onToggle: () => {
                    let t;
                    return (
                      (t = e.id),
                      S((e) =>
                        e.includes(t) ? e.filter((e) => e !== t) : [...e, t],
                      )
                    );
                  },
                  onDecide: (t, i) =>
                    ((e, t, i) => {
                      if ((y.decide(t, i), !i)) return;
                      let s = { ...b, [t]: i };
                      if (e.hunks.some((e) => !s[e.id])) return;
                      let n = a.find(
                        (t) => t.id !== e.id && t.hunks.some((e) => !s[e.id]),
                      );
                      S((t) => [
                        ...t.filter((t) => t !== e.id),
                        ...(n && !t.includes(n.id) ? [n.id] : []),
                      ]);
                    })(e, t, i),
                },
                e.id,
              ),
            ),
          }),
          (0, t.jsx)(V, {
            phase: k,
            pending: N.pending,
            accepted: N.accepted,
            message: A,
            sha: c,
            labels: g,
            onMessageChange: C,
            onAcceptRest: () => y.decideRest("accepted"),
            onRejectRest: () => y.decideRest("rejected"),
            onCommit: () => {
              (y.commit(),
                f?.(
                  A.trim(),
                  Object.keys(b).filter((e) => "accepted" === b[e]),
                ));
            },
            onReset: () => {
              (y.reset(), C(i), S(a[0] ? [a[0].id] : []));
            },
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "DiffReviewFilesPreview",
      0,
      function () {
        return (0, t.jsx)(X, {});
      },
    ],
    752428,
  );
}
