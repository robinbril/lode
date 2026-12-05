// Module 638406
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(689664),
    n = e.i(935829),
    i = e.i(532181),
    r = e.i(772328),
    s = e.i(271645),
    o = e.i(605535);
  e.i(345538);
  var l = e.i(997659),
    d = e.i(356352),
    c = e.i(852141),
    u = e.i(939597),
    m = e.i(237581),
    x = e.i(647163);
  let p = {
      id: "forma",
      name: "Forma",
      note: "A workspace that grows with you",
    },
    f = [
      { id: "essentials", name: "Essentials", note: "The basics, ready to go" },
      {
        id: "custom",
        name: "Custom stack",
        note: "Build and maintain your own",
      },
    ],
    h = [
      {
        id: "projects",
        name: "Projects",
        values: {
          forma: "Unlimited",
          essentials: "Up to 10",
          custom: "Unlimited",
        },
      },
      {
        id: "members",
        name: "Team members",
        values: {
          forma: "Unlimited",
          essentials: "Up to 5",
          custom: "Unlimited",
        },
      },
      {
        id: "knowledge",
        name: "Shared knowledge base",
        values: { forma: !0, essentials: !1, custom: "Separate tool" },
      },
      {
        id: "search",
        name: "Search across your work",
        values: { forma: !0, essentials: !0, custom: "Manual setup" },
      },
      {
        id: "automation",
        name: "Workflow automation",
        values: { forma: !0, essentials: !1, custom: "Manual setup" },
      },
      {
        id: "export",
        name: "Export your data",
        values: { forma: !0, essentials: !0, custom: !0 },
      },
      {
        id: "support",
        name: "Support",
        values: {
          forma: "Priority",
          essentials: "Community",
          custom: "Self-managed",
        },
      },
    ];
  function v({ value: e }) {
    return "string" == typeof e
      ? (0, t.jsx)("span", { children: e })
      : void 0 === e
        ? (0, t.jsx)("span", {
            className: "text-muted-foreground",
            children: "Not specified",
          })
        : (0, t.jsxs)("span", {
            className: "inline-flex items-center gap-2",
            children: [
              (0, t.jsx)("span", {
                className:
                  "flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-foreground",
                children: e
                  ? (0, t.jsx)(a.Check, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    })
                  : (0, t.jsx)(n.Minus, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    }),
              }),
              (0, t.jsx)("span", {
                className: "sr-only sm:not-sr-only",
                children: e ? "Included" : "Not included",
              }),
            ],
          });
  }
  e.s([
    "HeadToHeadComparison",
    0,
    function ({
      eyebrow: e = "Find your fit",
      title: a = "The details make the difference.",
      description:
        n = "Compare the essentials, then focus on what matters to your team.",
      product: g = p,
      alternatives: b = f,
      features: y = h,
      footnote:
        j = "Illustrative products and features. Replace with your own comparison data.",
      className: w,
    }) {
      let N = (0, r.useReducedMotion)(),
        [k, S] = (0, s.useState)(b[0]?.id ?? ""),
        [C, E] = (0, s.useState)(!1),
        A = b.find((e) => e.id === k) ?? b[0];
      if (!A) return null;
      let I = (e) => e.values[g.id] !== e.values[A.id],
        M = y.filter(I).length,
        R = C ? y.filter(I) : y;
      return (0, t.jsx)("section", {
        className: (0, x.cn)(
          "w-full bg-background px-4 py-20 text-foreground sm:px-8 sm:py-24",
          w,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-5xl",
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto max-w-2xl text-center",
              children: [
                (0, t.jsx)("p", {
                  className: "text-sm font-medium text-muted-foreground",
                  children: e,
                }),
                (0, t.jsx)("h2", {
                  className:
                    "mt-4 text-balance text-4xl font-medium tracking-tight",
                  children: a,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-5 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                  children: n,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "mt-10 flex flex-wrap items-center justify-between gap-4",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-3",
                  children: [
                    (0, t.jsxs)("span", {
                      className: "text-sm text-muted-foreground",
                      children: ["Compare ", g.name, " with"],
                    }),
                    (0, t.jsxs)(l.AnimatedSelect, {
                      value: A.id,
                      onValueChange: S,
                      children: [
                        (0, t.jsx)(u.AnimatedSelectTrigger, {
                          "aria-label": "Compare against",
                          className: "w-auto min-w-40",
                        }),
                        (0, t.jsx)(d.AnimatedSelectContent, {
                          children: b.map((e) =>
                            (0, t.jsx)(
                              c.AnimatedSelectItem,
                              {
                                value: e.id,
                                description: e.note,
                                children: e.name,
                              },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)(o.Checkbox, {
                  checked: C,
                  onCheckedChange: E,
                  label: "Only differences",
                  className: "text-sm",
                }),
              ],
            }),
            (0, t.jsx)(i.motion.div, {
              initial: !N && { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.15 },
              transition: { duration: 0.4 * !N, ease: m.EASE_OUT },
              className:
                "mt-6 overflow-hidden rounded-3xl border border-border bg-background",
              children: (0, t.jsxs)("table", {
                className: "w-full table-fixed text-left",
                children: [
                  (0, t.jsxs)("caption", {
                    className: "sr-only",
                    children: [
                      g.name,
                      " compared with ",
                      A.name,
                      C ? ", differences only" : "",
                    ],
                  }),
                  (0, t.jsxs)("colgroup", {
                    children: [
                      (0, t.jsx)("col", { className: "w-2/5" }),
                      (0, t.jsx)("col", { className: "w-[30%]" }),
                      (0, t.jsx)("col", { className: "w-[30%]" }),
                    ],
                  }),
                  (0, t.jsx)("thead", {
                    children: (0, t.jsxs)("tr", {
                      children: [
                        (0, t.jsx)("th", {
                          scope: "col",
                          className:
                            "px-4 py-7 align-bottom text-sm font-medium text-muted-foreground sm:px-6",
                          children: "What you get",
                        }),
                        [g, A].map((e) =>
                          (0, t.jsxs)(
                            "th",
                            {
                              scope: "col",
                              className:
                                "break-words px-3 py-7 align-top sm:px-6",
                              children: [
                                (0, t.jsx)("span", {
                                  className: "block text-xl font-medium",
                                  children: e.name,
                                }),
                                (0, t.jsx)("span", {
                                  className:
                                    "mt-2 hidden text-xs font-normal leading-5 text-muted-foreground sm:block",
                                  children: e.note,
                                }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                  }),
                  (0, t.jsxs)("tbody", {
                    children: [
                      R.map((e) =>
                        (0, t.jsxs)(
                          "tr",
                          {
                            className: "border-t border-border",
                            children: [
                              (0, t.jsx)("th", {
                                scope: "row",
                                className:
                                  "break-words px-4 py-5 text-xs font-medium leading-5 sm:px-6 sm:text-sm",
                                children: e.name,
                              }),
                              [g, A].map((a) =>
                                (0, t.jsx)(
                                  "td",
                                  {
                                    className:
                                      "break-words px-3 py-5 text-xs leading-5 sm:px-6 sm:text-sm",
                                    children: (0, t.jsx)(
                                      i.motion.div,
                                      {
                                        initial: !N && { opacity: 0 },
                                        animate: { opacity: 1 },
                                        transition: {
                                          duration: 0.18 * !N,
                                          ease: m.EASE_OUT,
                                        },
                                        children: (0, t.jsx)(v, {
                                          value: e.values[a.id],
                                        }),
                                      },
                                      `${a.id}-${String(e.values[a.id])}`,
                                    ),
                                  },
                                  a.id,
                                ),
                              ),
                            ],
                          },
                          e.id,
                        ),
                      ),
                      !R.length &&
                        (0, t.jsx)("tr", {
                          children: (0, t.jsx)("td", {
                            colSpan: 3,
                            className:
                              "border-t border-border px-6 py-10 text-center text-sm text-muted-foreground",
                            children: y.length
                              ? "Both options match on every listed feature."
                              : "No features to compare yet.",
                          }),
                        }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsxs)("div", {
              className:
                "mt-5 flex flex-wrap items-start justify-between gap-3 text-xs leading-5 text-muted-foreground",
              children: [
                (0, t.jsx)("p", { className: "max-w-lg", children: j }),
                (0, t.jsxs)("output", {
                  children: [
                    M,
                    " ",
                    1 === M ? "difference" : "differences",
                    " across",
                    " ",
                    y.length,
                    " ",
                    1 === y.length ? "feature" : "features",
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
