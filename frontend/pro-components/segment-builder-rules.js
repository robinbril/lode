// Module 562398
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(886048),
    a = e.i(375775),
    n = e.i(88653),
    i = e.i(532181),
    o = e.i(772328),
    l = e.i(271645),
    s = e.i(237581),
    u = e.i(647163);
  function d({ count: e, format: c, duration: m = 2400 }) {
    let p = (0, o.useReducedMotion)() ?? !1,
      x = (0, l.useRef)(e),
      [f, h] = (0, l.useState)(null);
    (0, l.useEffect)(() => {
      let t = e - x.current;
      if (((x.current = e), 0 === t)) return;
      h((e) => ({ id: (e?.id ?? 0) + 1, diff: t }));
      let r = window.setTimeout(() => h(null), m);
      return () => window.clearTimeout(r);
    }, [e, m]);
    let v = (f?.diff ?? 0) > 0,
      g = v ? a.ArrowUpRight : r.ArrowDownRight;
    return (0, t.jsx)(n.AnimatePresence, {
      mode: "popLayout",
      initial: !1,
      children: f
        ? (0, t.jsxs)(
            i.motion.span,
            {
              initial: p
                ? { opacity: 0 }
                : { opacity: 0, y: 4, filter: "blur(2px)" },
              animate: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.22, ease: s.EASE_OUT },
              },
              exit: {
                opacity: 0,
                transition: { duration: 0.15, ease: s.EASE_IN },
              },
              className: (0, u.cn)(
                "inline-flex items-center gap-0.5 rounded-full border px-1.5 font-mono text-[11px] tabular-nums leading-5",
                v
                  ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
              ),
              children: [
                (0, t.jsx)(g, {
                  "aria-hidden": !0,
                  className: "size-3 shrink-0",
                }),
                v ? "+" : "−",
                c(Math.abs(f.diff)),
              ],
            },
            f.id,
          )
        : null,
    });
  }
  var c = e.i(824524);
  let m = { duration: 0.22, ease: s.EASE_OUT },
    p = { duration: 0.15, ease: s.EASE_IN };
  function x(e) {
    return { layout: e ? { duration: 0 } : m };
  }
  function f(e, t = 0) {
    return {
      initial: e ? { opacity: 0 } : { opacity: 0, y: 6 },
      animate: {
        opacity: 1,
        y: 0,
        transition: e ? { duration: 0.15 } : { ...m, delay: t },
      },
      exit: { opacity: 0, transition: p },
      transition: x(e),
    };
  }
  function h(e) {
    return {
      initial: e
        ? { opacity: 0 }
        : { opacity: 0, y: "60%", filter: "blur(2px)" },
      animate: {
        opacity: 1,
        y: "0%",
        filter: "blur(0px)",
        transition: e
          ? { duration: 0.12 }
          : { duration: 0.2, ease: s.EASE_OUT },
      },
      exit: {
        opacity: 0,
        y: e ? "0%" : "-60%",
        filter: e ? "blur(0px)" : "blur(2px)",
        transition: { duration: 0.12, ease: s.EASE_IN },
      },
    };
  }
  function v(e, t) {
    return {
      initial: e ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: e
          ? { duration: 0.2 }
          : { duration: 0.5, ease: s.EASE_OUT, delay: 0.07 * t },
      },
      transition: x(e),
    };
  }
  function g({ join: e, labels: r, hint: a, onToggle: l, className: s }) {
    let d = (0, o.useReducedMotion)() ?? !1;
    return (0, t.jsxs)("div", {
      className: (0, u.cn)("flex items-center gap-2 py-1 pl-4", s),
      children: [
        (0, t.jsx)("span", {
          "aria-hidden": !0,
          className: "h-3 w-px bg-border",
        }),
        (0, t.jsx)(c.Button, {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: l,
          "aria-label": `${r[e]}. ${a}`,
          className: (0, u.cn)(
            "relative h-6 min-w-11 overflow-hidden px-2.5 font-mono text-[11px] uppercase tracking-wide",
            "or" === e
              ? "border-amber-500/30 text-amber-700 dark:text-amber-300"
              : "text-muted-foreground",
          ),
          children: (0, t.jsx)(n.AnimatePresence, {
            mode: "popLayout",
            initial: !1,
            children: (0, t.jsx)(
              i.motion.span,
              { ...h(d), className: "block", children: r[e] },
              e,
            ),
          }),
        }),
      ],
    });
  }
  var b = e.i(456420);
  let y = {
    name: "list-plus",
    size: 24,
    node: [
      ["path", { d: "M16 5H3", key: "m91uny" }],
      ["path", { d: "M11 12H3", key: "51ecnj" }],
      ["path", { d: "M16 19H3", key: "zzsher" }],
      ["path", { d: "M18 9v6", key: "1twb98" }],
      ["path", { d: "M21 12h-6", key: "bt1uis" }],
    ],
  };
  y.node;
  let j = (0, b.default)(y);
  var w = e.i(77071),
    k = e.i(759659);
  e.i(422626);
  var N = e.i(332021),
    S = e.i(263676);
  e.i(345538);
  var M = e.i(997659),
    C = e.i(356352),
    A = e.i(852141),
    E = e.i(939597),
    R = e.i(784046);
  let T = "h-9 w-full px-3.5 text-sm";
  function $({
    input: e,
    value: r,
    onChange: a,
    options: n = [],
    placeholder: i,
    unit: o,
    label: l,
    choose: s,
  }) {
    if ("option" === e)
      return (0, t.jsxs)(M.AnimatedSelect, {
        value: r || void 0,
        onValueChange: a,
        children: [
          (0, t.jsx)(E.AnimatedSelectTrigger, {
            "aria-label": l,
            className: T,
            children: (0, t.jsx)(E.AnimatedSelectValue, { placeholder: s }),
          }),
          (0, t.jsx)(C.AnimatedSelectContent, {
            searchable: n.length > 6,
            minWidth: 200,
            children: n.map((e) =>
              (0, t.jsx)(
                A.AnimatedSelectItem,
                { value: e.value, children: e.label },
                e.value,
              ),
            ),
          }),
        ],
      });
    let u = "number" === e;
    return (0, t.jsx)(R.Input, {
      "aria-label": l,
      type: u ? "number" : "text",
      inputMode: u ? "numeric" : void 0,
      min: u ? 0 : void 0,
      value: r,
      onChange: a,
      placeholder: i,
      rightIcon: o
        ? (0, t.jsx)("span", {
            className: "pointer-events-none pr-3.5 text-xs",
            children: o,
          })
        : void 0,
      classNames: {
        field: "h-9",
        input: o
          ? "font-mono tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none pr-16"
          : u
            ? "font-mono tabular-nums"
            : void 0,
      },
    });
  }
  function I(e, t) {
    return t?.input ?? e?.input ?? "text";
  }
  function z(e, t) {
    let r = I(e, t);
    return "option" === r
      ? (e?.options?.[0]?.value ?? "")
      : r === e?.input
        ? (e?.defaultValue ?? "")
        : "";
  }
  function P(e, t, r, a = t[0]?.id ?? "") {
    let n = t.find((e) => e.id === a),
      i = r.find((e) => e.id === n?.operators[0]);
    return { id: e, property: a, operator: i?.id ?? "", value: z(n, i) };
  }
  function _(e, t) {
    let r = 0,
      a = () => ((r += 1), `${t}-${r}`),
      n = (e, t) => ({
        id: t ? "root" : a(),
        join: e.join,
        rules: e.rules.map((e) => ({ ...e, id: a() })),
        groups: e.groups.map((e) => n(e, !1)),
      });
    return { name: e.name, root: n(e.root, !0) };
  }
  function V(e) {
    let t = e.rules
        .map((e) => `${e.property}:${e.operator}:${e.value.trim()}`)
        .join("|"),
      r = e.groups.map(V).join(",");
    return `${e.join}(${t}${r ? `;${r}` : ""})`;
  }
  function L({
    rule: e,
    properties: r,
    operators: a,
    onPropertyChange: n,
    onOperatorChange: i,
    onValueChange: o,
    onRemove: l,
    labels: s,
  }) {
    let u = r.find((t) => t.id === e.property),
      d = a.find((t) => t.id === e.operator),
      m = (u?.operators ?? [])
        .map((e) => a.find((t) => t.id === e))
        .filter((e) => !!e),
      p = I(u, d);
    return (0, t.jsxs)("div", {
      className:
        "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-start gap-2 @xl:grid-cols-[10rem_9rem_minmax(0,1fr)_auto]",
      children: [
        (0, t.jsxs)(M.AnimatedSelect, {
          value: e.property,
          onValueChange: n,
          children: [
            (0, t.jsx)(E.AnimatedSelectTrigger, {
              "aria-label": s.property,
              className: T,
              children: (0, t.jsx)(E.AnimatedSelectValue, {
                className: "[&>svg]:hidden @md:[&>svg]:block",
              }),
            }),
            (0, t.jsx)(C.AnimatedSelectContent, {
              minWidth: 200,
              children: r.map((e) =>
                (0, t.jsx)(
                  A.AnimatedSelectItem,
                  { value: e.id, icon: e.icon, children: e.label },
                  e.id,
                ),
              ),
            }),
          ],
        }),
        (0, t.jsxs)(M.AnimatedSelect, {
          value: e.operator,
          onValueChange: i,
          children: [
            (0, t.jsx)(E.AnimatedSelectTrigger, {
              "aria-label": s.operator,
              className: T,
            }),
            (0, t.jsx)(C.AnimatedSelectContent, {
              minWidth: 160,
              children: m.map((e) =>
                (0, t.jsx)(
                  A.AnimatedSelectItem,
                  { value: e.id, children: e.label },
                  e.id,
                ),
              ),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className:
            "col-span-2 row-start-2 min-w-0 @xl:col-span-1 @xl:col-start-3 @xl:row-start-1",
          children: (0, t.jsx)(
            $,
            {
              input: p,
              value: e.value,
              onChange: o,
              options: u?.options,
              placeholder: u?.placeholder,
              unit: d?.unit ?? u?.unit,
              label: `${u?.label ?? s.value} ${s.value.toLowerCase()}`,
              choose: s.choose,
            },
            `${e.property}-${p}`,
          ),
        }),
        (0, t.jsx)(N.MorphicTooltip, {
          content: s.removeRule,
          className: "col-start-3 row-start-1 @xl:col-start-4",
          children: (0, t.jsx)(c.Button, {
            type: "button",
            variant: "ghost",
            size: "icon",
            "aria-label": s.removeRule,
            onClick: l,
            className: "size-9 text-muted-foreground",
            children: (0, t.jsx)(S.X, {
              "aria-hidden": !0,
              className: "size-4",
            }),
          }),
        }),
      ],
    });
  }
  function O({
    group: e,
    depth: r = 0,
    properties: a,
    operators: o,
    actions: l,
    cascade: s,
    allowGroups: d,
    reduce: m,
    labels: p,
  }) {
    let h = [
        ...e.rules.map((e) => ({ kind: "rule", id: e.id, rule: e })),
        ...e.groups.map((e) => ({ kind: "group", id: e.id, child: e })),
      ],
      v = { and: p.and, or: p.or };
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-2",
      children: [
        0 === h.length
          ? (0, t.jsx)(i.motion.p, {
              layout: "position",
              transition: x(m),
              className: "px-1 py-2 text-muted-foreground text-xs",
              children: p.empty,
            })
          : null,
        (0, t.jsx)("ul", {
          "aria-label": p.rules,
          className: "flex flex-col",
          children: (0, t.jsx)(n.AnimatePresence, {
            mode: "popLayout",
            initial: !1,
            children: h.map((n, u) =>
              (0, t.jsxs)(
                i.motion.li,
                {
                  layout: "position",
                  ...f(m, s ? 0.045 * u : 0),
                  children: [
                    u > 0
                      ? (0, t.jsx)(g, {
                          join: e.join,
                          labels: v,
                          hint: p.toggleJoin,
                          onToggle: () => l.toggleJoin(e.id),
                        })
                      : null,
                    "rule" === n.kind
                      ? (0, t.jsx)(L, {
                          rule: n.rule,
                          properties: a,
                          operators: o,
                          onPropertyChange: (t) => l.setProperty(e.id, n.id, t),
                          onOperatorChange: (t) => l.setOperator(e.id, n.id, t),
                          onValueChange: (t) => l.setValue(e.id, n.id, t),
                          onRemove: () => l.removeRule(e.id, n.id),
                          labels: p,
                        })
                      : (0, t.jsx)("div", {
                          className: "rounded-xl border border-border p-2.5",
                          children: (0, t.jsx)(O, {
                            group: n.child,
                            depth: r + 1,
                            properties: a,
                            operators: o,
                            actions: l,
                            cascade: s,
                            allowGroups: !1,
                            reduce: m,
                            labels: p,
                          }),
                        }),
                  ],
                },
                n.id,
              ),
            ),
          }),
        }),
        (0, t.jsxs)(i.motion.div, {
          layout: "position",
          transition: x(m),
          className: (0, u.cn)(
            "flex items-center gap-1",
            h.length > 0 && "pt-1",
          ),
          children: [
            (0, t.jsxs)(c.Button, {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: () => l.addRule(e.id),
              children: [
                (0, t.jsx)(w.Plus, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                p.addRule,
              ],
            }),
            d && 0 === r
              ? (0, t.jsxs)(c.Button, {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  onClick: l.addGroup,
                  children: [
                    (0, t.jsx)(j, { "aria-hidden": !0, className: "size-3.5" }),
                    p.addGroup,
                  ],
                })
              : null,
            r > 0
              ? (0, t.jsx)(N.MorphicTooltip, {
                  content: p.removeGroup,
                  className: "ml-auto",
                  children: (0, t.jsx)(c.Button, {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    "aria-label": p.removeGroup,
                    onClick: () => l.removeGroup(e.id),
                    className: "size-8 text-muted-foreground",
                    children: (0, t.jsx)(k.Trash2, {
                      "aria-hidden": !0,
                      className: "size-3.5",
                    }),
                  }),
                })
              : null,
          ],
        }),
      ],
    });
  }
  var U = e.i(671240);
  function B({ saved: e, activeId: r, onLoad: a, label: o, reduce: l }) {
    return 0 === e.length
      ? null
      : (0, t.jsx)("div", {
          className:
            "-mx-4 -my-1 overflow-x-auto px-4 py-1 [scrollbar-width:none]",
          children: (0, t.jsxs)("ul", {
            "aria-label": o,
            className: "flex w-max items-center gap-1.5",
            children: [
              (0, t.jsx)("li", {
                "aria-hidden": !0,
                className: "pr-1 text-muted-foreground",
                children: (0, t.jsx)(U.Bookmark, { className: "size-3.5" }),
              }),
              (0, t.jsx)(n.AnimatePresence, {
                mode: "popLayout",
                initial: !1,
                children: e.map((e) => {
                  let n = e.id === r;
                  return (0, t.jsx)(
                    i.motion.li,
                    {
                      layout: "position",
                      ...f(l),
                      children: (0, t.jsx)(c.Button, {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        "aria-pressed": n,
                        onClick: () => a(e),
                        className: (0, u.cn)(
                          "h-7 px-3 font-normal transition-colors duration-150",
                          n
                            ? "border-foreground/25 bg-muted text-foreground"
                            : "text-muted-foreground",
                        ),
                        children: e.segment.name,
                      }),
                    },
                    e.id,
                  );
                }),
              }),
            ],
          }),
        });
  }
  let D = {
      name: "Segment name",
      users: "users",
      ofAll: "of all users",
      estimating: "Estimating…",
      saved: "Saved",
      rules: "Segment rules",
      empty: "No rules yet, so everyone matches.",
      and: "and",
      or: "or",
      toggleJoin: "Switch how rules combine",
      addRule: "Add rule",
      addGroup: "Add group",
      removeRule: "Remove rule",
      removeGroup: "Remove group",
      property: "Property",
      operator: "Operator",
      value: "Value",
      choose: "Choose",
      trend: "Daily active, last 30 days",
      breakdown: "By plan",
      save: "Save segment",
      saving: "Saving",
      savedDone: "Saved",
      reset: "Reset",
    },
    G = [
      { id: "free", label: "Free", color: "bg-sky-500" },
      { id: "pro", label: "Pro", color: "bg-teal-500" },
      { id: "team", label: "Team", color: "bg-amber-500" },
      { id: "enterprise", label: "Enterprise", color: "bg-rose-500" },
    ];
  function F({ rules: e, groups: t, join: r }) {
    if (0 === e) return "No rules · all users";
    let a = [`${e} ${1 === e ? "rule" : "rules"}`];
    return (
      t > 0 && a.push(`${t} ${1 === t ? "group" : "groups"}`),
      a.push("and" === r ? "match all" : "match any"),
      a.join(" · ")
    );
  }
  function H(e) {
    return new Intl.NumberFormat("en-US").format(Math.round(e));
  }
  function W(e) {
    let t = 0x811c9dc5;
    for (let r = 0; r < e.length; r += 1)
      ((t ^= e.charCodeAt(r)), (t = Math.imul(t, 0x1000193)));
    return t >>> 0;
  }
  function q(e) {
    return (W(e) % 1e4) / 1e4;
  }
  function K(e) {
    return Number.isFinite(e) ? Math.min(1, Math.max(0.005, e)) : 1;
  }
  function J(e) {
    if ("" === e.trim()) return null;
    let t = Number(e);
    return Number.isFinite(t) && t >= 0 ? t : null;
  }
  function X(e, t) {
    let r = J(e);
    return null === r ? 1 : K(1 - 0.5 ** (r / t));
  }
  function Y(e, t) {
    let r = J(e);
    return null === r ? 1 : K(Math.exp(-r / t));
  }
  function Q(e) {
    let t = e.trim().toLowerCase();
    return t ? K((0.08 + 0.4 * q(t)) / Math.max(1, t.length / 3)) : 1;
  }
  let Z = { free: 0.58, pro: 0.27, team: 0.11, enterprise: 0.04 };
  function ee(e, { properties: t, breakdownIds: r }) {
    let a = Math.round(
        48260 *
          (function e(t, r) {
            var a, n;
            return (
              (a = [
                ...t.rules.map((e) =>
                  (function (e, t) {
                    let r = t.find((t) => t.id === e.property);
                    if (!r) return 1;
                    if (r.narrow) return K(r.narrow(e.operator, e.value));
                    let a = e.value.trim();
                    if (!a) return 1;
                    if ("contains" === e.operator) {
                      let e = (r.options ?? []).filter((e) =>
                        e.label.toLowerCase().includes(a.toLowerCase()),
                      );
                      return 0 === e.length
                        ? Q(a)
                        : K(e.reduce((e, t) => e + (t.share ?? 0.05), 0));
                    }
                    if ("option" === r.input) {
                      let t =
                        r.options?.find((e) => e.value === a)?.share ?? 0.1;
                      return K("is_not" === e.operator ? 1 - t : t);
                    }
                    return "number" === r.input
                      ? null === J(a)
                        ? 1
                        : Y(a, 10)
                      : Q(a);
                  })(e, r),
                ),
                ...t.groups.map((t) => e(t, r)),
              ]),
              (n = t.join),
              0 === a.length
                ? 1
                : "and" === n
                  ? a.reduce((e, t) => e * t, 1)
                  : 1 - a.reduce((e, t) => e * (1 - t), 1)
            );
          })(e, t),
      ),
      n = W(V(e)),
      i = (n % 628) / 100,
      o = 0.16 + 0.12 * q(`${n}`),
      l = Array.from({ length: 30 }, (e, t) => {
        let r = 1 + 0.1 * Math.sin(t / 4.2 + i) + 0.04 * Math.sin(1.7 * t + i);
        return Math.round(
          a *
            o *
            (t % 7 == 5 || t % 7 == 6 ? 0.82 : 1) *
            r *
            (0.9 + (t / 29) * 0.18),
        );
      }),
      s = (function (e, t) {
        let r = new Map(t.map((e) => [e, Z[e] ?? 1 / t.length]));
        if ("and" === e.join) {
          for (let a of e.rules)
            if ("plan" === a.property && r.has(a.value))
              for (let e of t)
                ("is" === a.operator ? e === a.value : e !== a.value) ||
                  r.set(e, 0);
        }
        let a = [...r.values()].reduce((e, t) => e + t, 0) || 1;
        return t.map((e) => ({ id: e, share: (r.get(e) ?? 0) / a }));
      })(e, r).map(({ id: e, share: t }) => ({
        id: e,
        value: Math.round(a * t),
      }));
    return { count: a, total: 48260, daily: l, breakdown: s };
  }
  var et = e.i(512046),
    er = e.i(474544),
    ea = e.i(870387),
    en = e.i(91511);
  let ei = {
    name: "monitor-smartphone",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8",
          key: "10dyio",
        },
      ],
      ["path", { d: "M10 19v-3.96 3.15", key: "1irgej" }],
      ["path", { d: "M7 19h5", key: "qswx4l" }],
      [
        "rect",
        { width: "6", height: "10", x: "16", y: "12", rx: "2", key: "1egngj" },
      ],
    ],
  };
  ei.node;
  let eo = (0, b.default)(ei);
  var el = e.i(549676);
  let es = [
      { id: "is", label: "is" },
      { id: "is_not", label: "is not" },
      { id: "contains", label: "contains", input: "text" },
      { id: "greater_than", label: "greater than", input: "number" },
      { id: "in_last", label: "in last", input: "number", unit: "days" },
    ],
    eu = [
      {
        id: "country",
        label: "Country",
        icon: en.Globe,
        input: "option",
        operators: ["is", "is_not", "contains"],
        placeholder: "Country name",
        options: [
          { value: "us", label: "United States", share: 0.34 },
          { value: "de", label: "Germany", share: 0.11 },
          { value: "gb", label: "United Kingdom", share: 0.09 },
          { value: "in", label: "India", share: 0.08 },
          { value: "br", label: "Brazil", share: 0.06 },
          { value: "jp", label: "Japan", share: 0.05 },
          { value: "ca", label: "Canada", share: 0.04 },
        ],
      },
      {
        id: "plan",
        label: "Plan",
        icon: ea.CreditCard,
        input: "option",
        operators: ["is", "is_not"],
        options: [
          { value: "free", label: "Free", share: 0.58 },
          { value: "pro", label: "Pro", share: 0.27 },
          { value: "team", label: "Team", share: 0.11 },
          { value: "enterprise", label: "Enterprise", share: 0.04 },
        ],
      },
      {
        id: "device",
        label: "Device",
        icon: eo,
        input: "option",
        operators: ["is", "is_not"],
        options: [
          { value: "desktop", label: "Desktop", share: 0.61 },
          { value: "mobile", label: "Mobile", share: 0.33 },
          { value: "tablet", label: "Tablet", share: 0.06 },
        ],
      },
      {
        id: "signed_up",
        label: "Signed up",
        icon: et.CalendarPlus,
        input: "number",
        operators: ["in_last"],
        defaultValue: "90",
        placeholder: "90",
        narrow: (e, t) => X(t, 240),
      },
      {
        id: "sessions",
        label: "Sessions",
        icon: el.MousePointerClick,
        input: "number",
        operators: ["greater_than"],
        defaultValue: "5",
        placeholder: "5",
        unit: "sessions",
        narrow: (e, t) => Y(t, 14),
      },
      {
        id: "last_seen",
        label: "Last seen",
        icon: er.Clock,
        input: "number",
        operators: ["in_last"],
        defaultValue: "7",
        placeholder: "7",
        narrow: (e, t) => X(t, 6),
      },
    ],
    ed = {
      name: "Engaged Pro users",
      root: {
        id: "root",
        join: "and",
        rules: [
          { id: "r1", property: "plan", operator: "is", value: "pro" },
          { id: "r2", property: "last_seen", operator: "in_last", value: "14" },
          {
            id: "r3",
            property: "sessions",
            operator: "greater_than",
            value: "5",
          },
        ],
        groups: [],
      },
    },
    ec = [
      { id: "engaged-pro", segment: ed },
      {
        id: "new-mobile",
        segment: {
          name: "New on mobile",
          root: {
            id: "root",
            join: "and",
            rules: [
              { id: "m1", property: "device", operator: "is", value: "mobile" },
              {
                id: "m2",
                property: "signed_up",
                operator: "in_last",
                value: "30",
              },
            ],
            groups: [],
          },
        },
      },
      {
        id: "paid-europe",
        segment: {
          name: "Paid teams in Europe",
          root: {
            id: "root",
            join: "and",
            rules: [
              { id: "e1", property: "plan", operator: "is_not", value: "free" },
            ],
            groups: [
              {
                id: "e-g1",
                join: "or",
                rules: [
                  {
                    id: "e2",
                    property: "country",
                    operator: "is",
                    value: "de",
                  },
                  {
                    id: "e3",
                    property: "country",
                    operator: "is",
                    value: "gb",
                  },
                ],
                groups: [],
              },
            ],
          },
        },
      },
    ];
  var em = e.i(395925);
  function ep({ summary: e, saveState: r, onSave: a, onReset: n, labels: i }) {
    return (0, t.jsxs)("div", {
      className:
        "flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-border border-t pt-3",
      children: [
        (0, t.jsx)("p", {
          className: "truncate text-muted-foreground text-xs",
          children: e,
        }),
        (0, t.jsxs)("div", {
          className: "ml-auto flex items-center gap-1.5",
          children: [
            (0, t.jsxs)(c.Button, {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: n,
              children: [
                (0, t.jsx)(em.RotateCcw, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                i.reset,
              ],
            }),
            (0, t.jsx)(c.StatefulButton, {
              type: "button",
              size: "sm",
              state: r,
              onClick: a,
              loadingText: i.saving,
              successText: i.savedDone,
              className: "min-w-32",
              children: i.save,
            }),
          ],
        }),
      ],
    });
  }
  var ex = e.i(882303),
    ef = e.i(71715);
  function eh({
    name: e,
    onNameChange: r,
    count: a,
    total: l,
    estimating: s,
    formatNumber: c,
    labels: m,
  }) {
    let p = (0, o.useReducedMotion)() ?? !1,
      x = l > 0 ? (a / l) * 100 : 0;
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-2",
      children: [
        (0, t.jsx)(R.Input, {
          "aria-label": m.name,
          value: e,
          onChange: r,
          spellCheck: !1,
          classNames: {
            root: "-ml-2.5",
            field:
              "h-9 border-transparent hover:border-border has-[:focus]:border-muted-foreground/40",
            input: "pl-2.5 font-medium text-base",
          },
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-wrap items-center gap-x-3 gap-y-1",
          children: [
            (0, t.jsxs)("span", {
              className: "inline-flex items-center gap-2",
              children: [
                (0, t.jsx)("span", {
                  className:
                    "grid size-8 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground",
                  children: (0, t.jsx)(ex.Users, {
                    "aria-hidden": !0,
                    className: "size-4",
                  }),
                }),
                (0, t.jsxs)("span", {
                  className: (0, u.cn)(
                    "inline-flex items-baseline gap-1.5 transition-opacity duration-200",
                    s && "opacity-50",
                  ),
                  children: [
                    (0, t.jsx)(ef.NumberTicker, {
                      value: a,
                      locale: !0,
                      duration: 0.5,
                      startOnView: !1,
                      animateOnMount: !1,
                      className: "font-mono text-3xl font-medium tabular-nums",
                    }),
                    (0, t.jsx)("span", {
                      className: "text-muted-foreground text-sm",
                      children: m.users,
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)(d, { count: a, format: c }),
            (0, t.jsx)("span", {
              className:
                "relative ml-auto inline-flex h-5 min-w-36 items-center justify-end overflow-hidden text-muted-foreground text-xs",
              children: (0, t.jsx)(n.AnimatePresence, {
                mode: "popLayout",
                initial: !1,
                children: s
                  ? (0, t.jsxs)(
                      i.motion.span,
                      {
                        ...h(p),
                        className: "inline-flex items-center gap-1.5",
                        children: [
                          (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className:
                              "size-1.5 rounded-full bg-sky-500 motion-safe:animate-pulse",
                          }),
                          m.estimating,
                        ],
                      },
                      "estimating",
                    )
                  : (0, t.jsxs)(
                      i.motion.span,
                      {
                        ...h(p),
                        className: "inline-flex items-baseline gap-1",
                        children: [
                          (0, t.jsx)(ef.NumberTicker, {
                            value: x,
                            decimals: 1,
                            duration: 0.4,
                            startOnView: !1,
                            animateOnMount: !1,
                            suffix: "%",
                            className: "font-mono text-foreground tabular-nums",
                          }),
                          m.ofAll,
                        ],
                      },
                      "share",
                    ),
              }),
            }),
          ],
        }),
        (0, t.jsx)("p", {
          "aria-live": "polite",
          className: "sr-only",
          children: s
            ? m.estimating
            : `${c(a)} ${m.users}, ${x.toFixed(1)}% ${m.ofAll}`,
        }),
      ],
    });
  }
  var ev = e.i(827374),
    eg = e.i(785721),
    eb = e.i(212837);
  function ey({
    values: e,
    colorClassName: r = "text-sky-500",
    label: a,
    className: n,
  }) {
    let d,
      c,
      m,
      p = (0, o.useReducedMotion)() ?? !1,
      x = (0, l.useId)(),
      { line: f, area: h } =
        ((d = Math.max(...e, 1)),
        (c = 320 / Math.max(e.length - 1, 1)),
        {
          line: (m = e
            .map((e, t) => [t * c, 69 - (e / d) * 60.720000000000006])
            .map(
              ([e, t], r) =>
                `${0 === r ? "M" : "L"}${e.toFixed(1)} ${t.toFixed(1)}`,
            )
            .join(" ")),
          area: `${m} L320 72 L0 72 Z`,
        }),
      v = p ? { duration: 0 } : { duration: 0.5, ease: s.EASE_OUT };
    return (0, t.jsxs)("svg", {
      viewBox: "0 0 320 72",
      preserveAspectRatio: "none",
      role: "img",
      "aria-label": a,
      className: (0, u.cn)("h-18 w-full overflow-visible", r, n),
      children: [
        (0, t.jsx)("defs", {
          children: (0, t.jsxs)("linearGradient", {
            id: x,
            x1: "0",
            x2: "0",
            y1: "0",
            y2: "1",
            children: [
              (0, t.jsx)("stop", {
                offset: "0%",
                stopColor: "currentColor",
                stopOpacity: 0.22,
              }),
              (0, t.jsx)("stop", {
                offset: "100%",
                stopColor: "currentColor",
                stopOpacity: 0,
              }),
            ],
          }),
        }),
        (0, t.jsx)(i.motion.path, {
          initial: !1,
          animate: { d: h },
          transition: v,
          fill: `url(#${x})`,
        }),
        (0, t.jsx)(i.motion.path, {
          initial: !p && { opacity: 0 },
          animate: { d: f, opacity: 1 },
          transition: {
            d: v,
            opacity: p
              ? { duration: 0 }
              : { duration: 0.6, ease: s.EASE_OUT, delay: 0.2 },
          },
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.75,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          vectorEffect: "non-scaling-stroke",
        }),
      ],
    });
  }
  function ej({
    estimate: e,
    breakdownSeries: r,
    trendColorClassName: a,
    estimating: n,
    formatNumber: i,
    labels: o,
  }) {
    let l = e.daily.at(-1) ?? 0,
      s = r
        .map((t) => ({
          ...t,
          value: e.breakdown.find((e) => e.id === t.id)?.value ?? 0,
        }))
        .filter((e) => e.value > 0),
      d = Math.max(
        s.reduce((e, t) => e + t.value, 0),
        1,
      );
    return (0, t.jsxs)("div", {
      className: (0, u.cn)(
        "grid gap-4 transition-opacity duration-200 @xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @xl:gap-6",
        n && "opacity-60",
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex min-w-0 flex-col gap-2",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-baseline justify-between gap-2 text-xs",
              children: [
                (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children: o.trend,
                }),
                (0, t.jsx)(ef.NumberTicker, {
                  value: l,
                  locale: !0,
                  duration: 0.4,
                  startOnView: !1,
                  animateOnMount: !1,
                  className: "font-mono text-foreground tabular-nums",
                }),
              ],
            }),
            (0, t.jsx)(ey, {
              values: e.daily,
              colorClassName: a,
              label: `${o.trend}: ${i(l)} today`,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex min-w-0 flex-col gap-3",
          children: [
            (0, t.jsx)("span", {
              className: "text-muted-foreground text-xs",
              children: o.breakdown,
            }),
            (0, t.jsxs)(ev.SegmentedMeter, {
              segments: s,
              max: d,
              formatValue: i,
              label: o.breakdown,
              children: [
                (0, t.jsx)(eb.SegmentedMeterTrack, {}),
                (0, t.jsx)(eg.SegmentedMeterLegend, {
                  className: "mt-2 gap-x-3 gap-y-0 text-xs",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function ew({
    defaultSegment: e = ed,
    properties: r = eu,
    operators: a = es,
    savedSegments: n = ec,
    estimate: s = ee,
    estimateDelay: d = 380,
    breakdownSeries: c = G,
    trendColorClassName: m = "text-sky-500",
    allowGroups: p = !0,
    onChange: x,
    onSave: f,
    formatNumber: h = H,
    formatSummary: g = F,
    labels: b,
    className: y,
  }) {
    let j = { ...D, ...b },
      w = (0, o.useReducedMotion)() ?? !1,
      k = (function ({ initial: e, properties: t, operators: r, onChange: a }) {
        let [n, i] = (0, l.useState)(e),
          [o, s] = (0, l.useState)(!1),
          u = (0, l.useRef)(0),
          d = (e) => ((u.current += 1), `${e}-${u.current}`),
          c = (e, t = !1) => {
            (i(e), s(t), a?.(e));
          },
          m = (e, t) =>
            c({
              ...n,
              root: (function e(t, r, a) {
                return t.id === r
                  ? a(t)
                  : { ...t, groups: t.groups.map((t) => e(t, r, a)) };
              })(n.root, e, t),
            }),
          p = (e, t, r) =>
            m(e, (e) => ({
              ...e,
              rules: e.rules.map((e) => (e.id === t ? r(e) : e)),
            }));
        return {
          segment: n,
          cascade: o,
          rename: (e) => c({ ...n, name: e }),
          addRule: (e) =>
            m(e, (e) => ({ ...e, rules: [...e.rules, P(d("rule"), t, r)] })),
          removeRule: (e, t) =>
            m(e, (e) => ({ ...e, rules: e.rules.filter((e) => e.id !== t) })),
          setProperty: (e, a, n) => p(e, a, (e) => ({ ...P(e.id, t, r, n) })),
          setOperator: (e, a, n) =>
            p(e, a, (e) => {
              let a = t.find((t) => t.id === e.property),
                i = r.find((t) => t.id === e.operator),
                o = r.find((e) => e.id === n),
                l = (i?.input ?? a?.input) === (o?.input ?? a?.input);
              return { ...e, operator: n, value: l ? e.value : z(a, o) };
            }),
          setValue: (e, t, r) => p(e, t, (e) => ({ ...e, value: r })),
          toggleJoin: (e) =>
            m(e, (e) => ({ ...e, join: "and" === e.join ? "or" : "and" })),
          addGroup: () =>
            m(n.root.id, (e) => ({
              ...e,
              groups: [
                ...e.groups,
                {
                  id: d("group"),
                  join: "or",
                  rules: [P(d("rule"), t, r)],
                  groups: [],
                },
              ],
            })),
          removeGroup: (e) =>
            m(n.root.id, (t) => ({
              ...t,
              groups: t.groups.filter((t) => t.id !== e),
            })),
          load: (e) => c(_(e, d("load")), !0),
          reset: () => c(_(e, d("reset")), !0),
        };
      })({ initial: e, properties: r, operators: a, onChange: x }),
      { segment: S } = k,
      M = (function ({
        initialSaved: e,
        initialActiveId: t,
        onSave: r,
        minLoading: a = 700,
        successFor: n = 1600,
      }) {
        let [i, o] = (0, l.useState)(e),
          [s, u] = (0, l.useState)(t),
          [d, c] = (0, l.useState)("idle"),
          m = (0, l.useRef)(0),
          p = (0, l.useRef)(null);
        (0, l.useEffect)(
          () => () => {
            null !== p.current && window.clearTimeout(p.current);
          },
          [],
        );
        let x = async (e) => {
          if ("loading" === d) return;
          (null !== p.current && window.clearTimeout(p.current), c("loading"));
          try {
            await Promise.all([
              r?.(e),
              new Promise((e) => window.setTimeout(e, a)),
            ]);
          } catch {
            (c("error"), (p.current = window.setTimeout(() => c("idle"), n)));
            return;
          }
          let t = i.find((t) => t.segment.name === e.name);
          m.current += 1;
          let l = t?.id ?? `saved-${m.current}`;
          (o(
            t
              ? i.map((t) => (t.id === l ? { id: l, segment: e } : t))
              : [...i, { id: l, segment: e }],
          ),
            u(l),
            c("success"),
            (p.current = window.setTimeout(() => c("idle"), n)));
        };
        return { saved: i, activeId: s, setActiveId: u, state: d, save: x };
      })({
        initialSaved: n,
        initialActiveId: n.find((t) => t.segment.name === e.name)?.id ?? null,
        onSave: f,
      }),
      { estimate: C, estimating: A } = (function ({
        root: e,
        estimate: t,
        context: r,
        delay: a = 380,
      }) {
        let [n, i] = (0, l.useState)(() => t(e, r)),
          [o, s] = (0, l.useState)(!1),
          u = V(e),
          d = (0, l.useRef)(u),
          c = (0, l.useRef)({ root: e, estimate: t, context: r });
        return (
          (0, l.useEffect)(() => {
            c.current = { root: e, estimate: t, context: r };
          }),
          (0, l.useEffect)(() => {
            if (u === d.current) return void s(!1);
            s(!0);
            let e = window.setTimeout(() => {
              let e = c.current;
              ((d.current = u), i(e.estimate(e.root, e.context)), s(!1));
            }, a);
            return () => window.clearTimeout(e);
          }, [u, a]),
          { estimate: n, estimating: o }
        );
      })({
        root: S.root,
        estimate: s,
        context: { properties: r, breakdownIds: c.map((e) => e.id) },
        delay: d,
      }),
      E = g({
        rules: (function e(t) {
          return t.groups.reduce((t, r) => t + e(r), t.rules.length);
        })(S.root),
        groups: S.root.groups.length,
        join: S.root.join,
      });
    return (0, t.jsx)(N.MorphicTooltipProvider, {
      children: (0, t.jsxs)("div", {
        className: (0, u.cn)(
          "@container mx-auto flex w-full max-w-2xl flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-background p-4",
          y,
        ),
        children: [
          n.length > 0
            ? (0, t.jsx)(i.motion.div, {
                ...v(w, 0),
                children: (0, t.jsx)(B, {
                  saved: M.saved,
                  activeId: M.activeId,
                  onLoad: (e) => {
                    (k.load(e.segment), M.setActiveId(e.id));
                  },
                  label: j.saved,
                  reduce: w,
                }),
              })
            : null,
          (0, t.jsx)(i.motion.div, {
            ...v(w, 1),
            children: (0, t.jsx)(eh, {
              name: S.name,
              onNameChange: k.rename,
              count: C.count,
              total: C.total,
              estimating: A,
              formatNumber: h,
              labels: j,
            }),
          }),
          (0, t.jsx)(i.motion.div, {
            ...v(w, 2),
            children: (0, t.jsx)(O, {
              group: S.root,
              properties: r,
              operators: a,
              actions: k,
              cascade: k.cascade,
              allowGroups: p,
              reduce: w,
              labels: j,
            }),
          }),
          (0, t.jsx)(i.motion.div, {
            layout: "position",
            ...v(w, 3),
            children: (0, t.jsx)(ej, {
              estimate: C,
              breakdownSeries: c,
              trendColorClassName: m,
              estimating: A,
              formatNumber: h,
              labels: j,
            }),
          }),
          (0, t.jsx)(i.motion.div, {
            layout: "position",
            ...v(w, 4),
            children: (0, t.jsx)(ep, {
              summary: E,
              saveState: M.state,
              onSave: () => M.save(S),
              onReset: () => {
                (k.reset(),
                  M.setActiveId(
                    M.saved.find((t) => t.segment.name === e.name)?.id ?? null,
                  ));
              },
              labels: j,
            }),
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "SegmentBuilderRulesPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsx)(ew, {}),
        });
      },
    ],
    562398,
  );
}
