// Module 255939
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(856423),
    r = e.i(566595),
    s = e.i(88653),
    a = e.i(532181),
    n = e.i(772328),
    o = e.i(271645),
    l = e.i(824524),
    d = e.i(784046),
    c = e.i(872289),
    u = e.i(237581),
    m = e.i(647163),
    p = e.i(263676);
  function h({ selected: e, onRemove: i, onClear: r }) {
    let o = (0, n.useReducedMotion)(),
      d = e.slice(0, 3),
      c = e.length - d.length,
      m = e.length;
    return (0, t.jsxs)("footer", {
      className:
        "mt-4 flex flex-wrap items-center gap-3 border-border border-t pt-4",
      children: [
        (0, t.jsxs)("output", {
          "aria-live": "polite",
          className:
            "flex items-center gap-1 text-muted-foreground text-xs tabular-nums",
          children: [
            (0, t.jsx)("span", {
              className:
                "relative inline-flex overflow-hidden font-medium text-foreground",
              children: (0, t.jsx)(s.AnimatePresence, {
                initial: !1,
                mode: "popLayout",
                children: (0, t.jsx)(
                  a.motion.span,
                  {
                    animate: { y: 0, opacity: 1 },
                    exit: { y: o ? 0 : "-100%", opacity: 0 },
                    initial: { y: o ? 0 : "100%", opacity: 0 },
                    transition: { duration: 0.22, ease: u.EASE_OUT },
                    children: m,
                  },
                  m,
                ),
              }),
            }),
            " ",
            1 === m ? "source" : "sources",
            " in context",
          ],
        }),
        (0, t.jsx)("ul", {
          className: "flex min-w-0 flex-1 flex-wrap items-center gap-1.5",
          children: (0, t.jsxs)(s.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: [
              d.map((e) =>
                (0, t.jsxs)(
                  a.motion.li,
                  {
                    animate: { opacity: 1, scale: 1 },
                    className:
                      "flex max-w-48 items-center gap-1 rounded-full border border-border py-0.5 pr-0.5 pl-2.5 text-xs",
                    exit: { opacity: 0, scale: o ? 1 : 0.8 },
                    initial: { opacity: 0, scale: o ? 1 : 0.8 },
                    layout: !o && "position",
                    transition: o ? { duration: 0 } : u.SPRING_LAYOUT,
                    children: [
                      (0, t.jsx)("span", {
                        className: "truncate",
                        children: e.title,
                      }),
                      (0, t.jsx)(l.Button, {
                        "aria-label": `Remove ${e.title} from context`,
                        className: "size-6 shrink-0",
                        onClick: () => i(e.id),
                        size: "icon",
                        variant: "ghost",
                        children: (0, t.jsx)(p.X, {
                          "aria-hidden": !0,
                          className: "size-3",
                        }),
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
              c > 0
                ? (0, t.jsxs)(
                    a.motion.li,
                    {
                      animate: { opacity: 1 },
                      className: "px-1 text-muted-foreground text-xs",
                      exit: { opacity: 0 },
                      initial: { opacity: 0 },
                      layout: !o && "position",
                      children: ["+", c, " more"],
                    },
                    "more",
                  )
                : null,
            ],
          }),
        }),
        (0, t.jsx)(l.Button, {
          disabled: 0 === m,
          onClick: r,
          variant: "ghost",
          children: "Clear",
        }),
      ],
    });
  }
  var x = e.i(375775),
    f = e.i(689664),
    b = e.i(709270);
  let g = {
      Guide:
        "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
      Specification:
        "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
      Documentation:
        "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    },
    y = [
      {
        id: "apg",
        title: "ARIA Authoring Practices Guide",
        publisher: "W3C",
        kind: "Guide",
        excerpt:
          "Patterns and working examples for building accessible widgets, with keyboard behavior spelled out for each one.",
        url: "https://www.w3.org/WAI/ARIA/apg/",
        updated: "Pattern library",
      },
      {
        id: "wcag22",
        title: "Web Content Accessibility Guidelines 2.2",
        publisher: "W3C",
        kind: "Specification",
        excerpt:
          "The success criteria most accessibility reviews are measured against, grouped by perceivable, operable, understandable, and robust.",
        url: "https://www.w3.org/TR/WCAG22/",
        updated: "W3C Recommendation",
      },
      {
        id: "focus-visible",
        title: "Understanding Focus Visible",
        publisher: "W3C",
        kind: "Guide",
        excerpt:
          "Why keyboard users need a clear focus indicator, and what counts as visible enough to pass.",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html",
        updated: "Understanding WCAG",
      },
      {
        id: "reduced-motion",
        title: "prefers-reduced-motion",
        publisher: "MDN",
        kind: "Documentation",
        excerpt:
          "The media feature for detecting when someone has asked their system to minimize non-essential motion.",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
        updated: "CSS reference",
      },
      {
        id: "dialog-role",
        title: "ARIA: dialog role",
        publisher: "MDN",
        kind: "Documentation",
        excerpt:
          "How to label a dialog, where focus should go when it opens, and how to return it when it closes.",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/dialog_role",
        updated: "ARIA reference",
      },
      {
        id: "learn-a11y",
        title: "Learn Accessibility",
        publisher: "web.dev",
        kind: "Guide",
        excerpt:
          "A course covering semantics, focus, color, and motion, with short exercises you can try in the browser.",
        url: "https://web.dev/learn/accessibility",
        updated: "Course",
      },
    ],
    v = (0, o.forwardRef)(function (
      { source: e, query: i, selected: r, onToggle: o },
      d,
    ) {
      let c = (0, n.useReducedMotion)(),
        p = /^https?:\/\//.test(e.url) ? e.url : void 0;
      return (0, t.jsxs)(a.motion.li, {
        animate: { opacity: 1, y: 0 },
        className: (0, m.cn)(
          "relative flex gap-4 rounded-2xl border bg-background p-4 transition-colors duration-200 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring",
          r
            ? "border-foreground/30"
            : "border-border hover:border-foreground/15",
        ),
        exit: { opacity: 0, transition: { duration: 0.12 } },
        initial: c ? { opacity: 0 } : { opacity: 0, y: 6 },
        layout: !c && "position",
        ref: d,
        transition: { duration: 0.25, ease: u.EASE_OUT },
        children: [
          (0, t.jsx)("span", {
            "aria-hidden": !0,
            className: (0, m.cn)(
              "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-200",
              r
                ? "border-foreground bg-foreground text-background"
                : "border-border",
            ),
            children: (0, t.jsx)(s.AnimatePresence, {
              initial: !1,
              children: r
                ? (0, t.jsx)(a.motion.span, {
                    animate: { scale: 1, opacity: 1 },
                    exit: {
                      scale: 0.4,
                      opacity: 0,
                      transition: { duration: 0.1 },
                    },
                    initial: { scale: c ? 1 : 0.4, opacity: 0 },
                    transition: c ? { duration: 0 } : u.SPRING_BOUNCE,
                    children: (0, t.jsx)(f.Check, {
                      className: "size-3.5",
                      strokeWidth: 2.5,
                    }),
                  })
                : null,
            }),
          }),
          (0, t.jsxs)("div", {
            className: "min-w-0 flex-1",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "flex flex-wrap items-center gap-2 text-muted-foreground text-xs",
                children: [
                  (0, t.jsx)("span", {
                    className: (0, m.cn)(
                      "rounded-full border px-2 py-0.5 font-medium",
                      g[e.kind] ??
                        "border-border bg-muted text-muted-foreground",
                    ),
                    children: e.kind,
                  }),
                  (0, t.jsx)("span", { children: e.publisher }),
                  (0, t.jsx)("span", { "aria-hidden": !0, children: "·" }),
                  (0, t.jsx)("span", { children: e.updated }),
                ],
              }),
              (0, t.jsxs)("a", {
                className:
                  "group relative z-10 mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full font-medium text-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                href: p,
                rel: "noreferrer",
                target: "_blank",
                children: [
                  (0, t.jsx)("span", {
                    className: "truncate",
                    children: (0, t.jsx)(b.HighlightMatch, {
                      query: i,
                      text: e.title,
                    }),
                  }),
                  (0, t.jsx)(x.ArrowUpRight, {
                    "aria-hidden": !0,
                    className:
                      "size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                  }),
                ],
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-1.5 line-clamp-2 text-muted-foreground text-sm leading-relaxed",
                children: (0, t.jsx)(b.HighlightMatch, {
                  query: i,
                  text: e.excerpt,
                }),
              }),
            ],
          }),
          (0, t.jsx)(l.Button, {
            "aria-label": `${r ? "Remove" : "Add"} ${e.title} ${r ? "from" : "to"} context`,
            "aria-pressed": r,
            className:
              "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
            onClick: o,
            type: "button",
            variant: "plain",
            whileHover: void 0,
            whileTap: void 0,
          }),
        ],
      });
    });
  function j({
    sources: e = y,
    title: p = "Research library",
    description:
      x = "Pick the references your assistant should read before it answers.",
    defaultSelectedIds: f = [],
    selectedIds: b,
    onSelectionChange: g,
    className: w,
  }) {
    let N = (0, o.useId)(),
      k = (0, n.useReducedMotion)(),
      A = ["All", ...new Set(e.map((e) => e.kind))],
      [C, S] = (0, o.useState)(""),
      [R, z] = (0, o.useState)("All"),
      [T, I] = (0, o.useState)([...f]),
      $ = b ? [...b] : T,
      U = C.trim().toLowerCase().split(/\s+/).filter(Boolean),
      W = e.filter((e) => {
        if ("All" !== R && e.kind !== R) return !1;
        let t = `${e.title} ${e.publisher} ${e.excerpt}`.toLowerCase();
        return U.every((e) => t.includes(e));
      });
    function P(e) {
      (b || I(e), g?.(e));
    }
    return (0, t.jsxs)("section", {
      "aria-label": "Research sources",
      className: (0, m.cn)(
        "w-full max-w-2xl rounded-3xl border border-border bg-background p-5 sm:p-6",
        w,
      ),
      children: [
        (0, t.jsxs)("header", {
          className: "flex items-start justify-between gap-4",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)("p", {
                  className: "mb-1 text-muted-foreground text-xs",
                  children: "Sources & references",
                }),
                (0, t.jsx)("h2", {
                  className: "font-medium text-xl",
                  children: p,
                }),
                (0, t.jsx)("p", {
                  className: "mt-1.5 text-muted-foreground text-sm",
                  children: x,
                }),
              ],
            }),
            (0, t.jsx)("span", {
              className:
                "grid size-10 shrink-0 place-items-center rounded-full bg-muted",
              children: (0, t.jsx)(i.BookOpen, {
                "aria-hidden": !0,
                className: "size-4",
              }),
            }),
          ],
        }),
        (0, t.jsx)(d.Input, {
          "aria-label": "Search sources",
          className: "my-5 w-full",
          leftIcon: (0, t.jsx)(r.Search, { "aria-hidden": !0 }),
          onChange: S,
          placeholder: "Search your sources…",
          type: "search",
          value: C,
        }),
        (0, t.jsxs)("div", {
          className: "mb-3 flex flex-wrap items-center justify-between gap-3",
          children: [
            (0, t.jsx)(c.Tabs, {
              onValueChange: z,
              value: R,
              variant: "pill",
              children: (0, t.jsx)(c.TabsList, {
                "aria-label": "Source type",
                className: "flex-wrap",
                children: A.map((e, i) =>
                  (0, t.jsx)(
                    c.TabsTrigger,
                    {
                      "aria-controls": `${N}-results`,
                      className: "text-xs",
                      id: `${N}-${i}`,
                      onKeyDown: (e) => {
                        let t = i;
                        if ("ArrowRight" === e.key) t = (i + 1) % A.length;
                        else if ("ArrowLeft" === e.key)
                          t = (i - 1 + A.length) % A.length;
                        else if ("Home" === e.key) t = 0;
                        else {
                          if ("End" !== e.key) return;
                          t = A.length - 1;
                        }
                        (e.preventDefault(),
                          z(A[t]),
                          document.getElementById(`${N}-${t}`)?.focus());
                      },
                      tabIndex: R === e ? 0 : -1,
                      value: e,
                      children: e,
                    },
                    e,
                  ),
                ),
              }),
            }),
            (0, t.jsxs)("p", {
              "aria-live": "polite",
              className: "text-muted-foreground text-xs",
              children: [W.length, " of ", e.length],
            }),
          ],
        }),
        (0, t.jsx)("div", {
          "aria-labelledby": `${N}-${A.indexOf(R)}`,
          className: "min-h-60",
          id: `${N}-results`,
          role: "tabpanel",
          children: W.length
            ? (0, t.jsx)("ul", {
                className: "space-y-2",
                children: (0, t.jsx)(s.AnimatePresence, {
                  initial: !1,
                  mode: "popLayout",
                  children: W.map((e) =>
                    (0, t.jsx)(
                      v,
                      {
                        onToggle: () => {
                          var t;
                          return (
                            (t = e.id),
                            void P(
                              $.includes(t)
                                ? $.filter((e) => e !== t)
                                : [...$, t],
                            )
                          );
                        },
                        query: C,
                        selected: $.includes(e.id),
                        source: e,
                      },
                      e.id,
                    ),
                  ),
                }),
              })
            : (0, t.jsxs)(a.motion.div, {
                animate: { opacity: 1, y: 0 },
                className:
                  "flex flex-col items-center rounded-2xl border border-dashed border-border px-5 py-12 text-center",
                initial: !k && { opacity: 0, y: 6 },
                transition: { duration: 0.25, ease: u.EASE_OUT },
                children: [
                  (0, t.jsx)("span", {
                    className:
                      "grid size-11 place-items-center rounded-full bg-muted",
                    children: (0, t.jsx)(r.Search, {
                      "aria-hidden": !0,
                      className: "size-4 text-muted-foreground",
                    }),
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-4 font-medium text-sm",
                    children: "No matching sources",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-1 text-muted-foreground text-sm",
                    children: "Try another search or source type.",
                  }),
                  (0, t.jsx)(l.Button, {
                    className: "mt-4",
                    onClick: () => {
                      (S(""), z("All"));
                    },
                    variant: "outline",
                    children: "Clear filters",
                  }),
                ],
              }),
        }),
        (0, t.jsx)(h, {
          onClear: () => P([]),
          onRemove: (e) => P($.filter((t) => t !== e)),
          selected: e.filter((e) => $.includes(e.id)),
        }),
      ],
    });
  }
  e.s(
    [
      "ResearchSourcesPreview",
      0,
      function () {
        return (0, t.jsx)(j, {
          defaultSelectedIds: ["apg", "reduced-motion"],
          title: "Building accessible interfaces",
        });
      },
    ],
    255939,
  );
}
