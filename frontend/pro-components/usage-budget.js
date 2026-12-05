// Module 892997
{
  ("use strict");
  var s = e.i(843476),
    t = e.i(671028),
    a = e.i(935829),
    i = e.i(77071),
    n = e.i(532181),
    d = e.i(772328),
    r = e.i(271645),
    l = e.i(824524),
    o = e.i(349130),
    m = e.i(237581),
    c = e.i(647163);
  function u({
    resources: e,
    initialBudget: x = 100,
    period: h = "September",
    onBudgetChange: g,
    className: f,
  }) {
    let b = (0, d.useReducedMotion)(),
      [j, p] = (0, r.useState)(Math.max(25, x)),
      [N, v] = (0, r.useState)(j),
      y = e.reduce((e, s) => e + Math.max(0, s.amount), 0),
      M = Math.min(100, Math.round((y / j) * 100)),
      w = Math.round(M / 2.5),
      $ = Math.round(Math.min(100, (y / N) * 100) / 2.5),
      k = w >= $,
      z = j >= N ? "up" : "down";
    function S(e) {
      (v(j), p(e), g?.(e));
    }
    return (0, s.jsxs)("section", {
      "aria-label": "Usage budget",
      className: (0, c.cn)(
        "w-full max-w-lg rounded-3xl border border-border bg-background p-5 sm:p-6",
        f,
      ),
      children: [
        (0, s.jsxs)("header", {
          className: "flex items-center justify-between",
          children: [
            (0, s.jsx)("h2", {
              className: "text-xl font-medium",
              children: "Usage budget",
            }),
            (0, s.jsx)("span", {
              className: "text-xs text-muted-foreground",
              children: h,
            }),
          ],
        }),
        (0, s.jsxs)("div", {
          className: "my-7 flex items-end justify-between gap-4",
          children: [
            (0, s.jsxs)("div", {
              children: [
                (0, s.jsx)("p", {
                  className: "mb-2 text-sm text-muted-foreground",
                  children: "Total used",
                }),
                (0, s.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, s.jsx)(o.DigitSwap, {
                      value: `$${y.toFixed(2)}`,
                      className: "text-4xl font-medium tracking-tight",
                    }),
                    (0, s.jsxs)("span", {
                      className:
                        "flex items-center gap-1 text-sm text-muted-foreground",
                      children: [
                        "/ ",
                        (0, s.jsx)(o.DigitSwap, {
                          value: `$${j}`,
                          direction: z,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsx)("span", {
              className:
                "flex size-11 items-center justify-center rounded-full bg-muted",
              children: (0, s.jsx)(t.Gauge, { className: "size-5" }),
            }),
          ],
        }),
        (0, s.jsx)("div", {
          className: "flex h-9 items-center gap-1",
          "aria-hidden": "true",
          children: Array.from({ length: 40 }, (e, s) => s).map((e) => {
            let t = e < w,
              a = e >= Math.min(w, $) && e < Math.max(w, $),
              i = k ? e - $ : $ - 1 - e;
            return (0, s.jsx)(
              "span",
              {
                className:
                  "relative h-full min-w-0 flex-1 overflow-hidden rounded-full bg-primary/10",
                children: (0, s.jsx)(n.motion.span, {
                  initial: !b && { scaleY: 0, opacity: 0 },
                  animate: { scaleY: +!!t, opacity: +!!t },
                  transition: {
                    duration: 0.24 * !b,
                    ease: m.EASE_OUT,
                    delay: b || !a ? 0 : Math.min(0.025 * Math.max(0, i), 0.25),
                  },
                  className:
                    "absolute inset-0 origin-bottom rounded-full bg-primary",
                }),
              },
              e,
            );
          }),
        }),
        (0, s.jsx)("p", {
          className: "mt-3 text-xs text-muted-foreground",
          children:
            y > j
              ? `$${(y - j).toFixed(2)} over budget`
              : `$${(j - y).toFixed(2)} remaining this month \xb7 ${M}% used`,
        }),
        (0, s.jsx)("dl", {
          className: "my-6 divide-y divide-border",
          children: e.map((e) =>
            (0, s.jsxs)(
              "div",
              {
                className: "flex items-center justify-between gap-4 py-3",
                children: [
                  (0, s.jsxs)("dt", {
                    children: [
                      (0, s.jsx)("span", {
                        className: "block text-sm font-medium",
                        children: e.name,
                      }),
                      (0, s.jsx)("span", {
                        className: "text-xs text-muted-foreground",
                        children: e.detail,
                      }),
                    ],
                  }),
                  (0, s.jsxs)("dd", {
                    className: "text-sm tabular-nums",
                    children: ["$", Math.max(0, e.amount).toFixed(2)],
                  }),
                ],
              },
              e.id,
            ),
          ),
        }),
        (0, s.jsxs)("div", {
          className:
            "flex items-center justify-between gap-4 border-t border-border pt-4",
          children: [
            (0, s.jsxs)("div", {
              children: [
                (0, s.jsx)("p", {
                  className: "text-sm font-medium",
                  children: "Monthly limit",
                }),
                (0, s.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: "Adjust in $25 increments",
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "flex items-center gap-3",
              children: [
                (0, s.jsx)(l.Button, {
                  size: "icon",
                  variant: "ghost",
                  "aria-label": "Decrease budget",
                  disabled: j <= 25,
                  onClick: () => S(Math.max(25, j - 25)),
                  className: "size-9 border border-border rounded-full h-9",
                  children: (0, s.jsx)(a.Minus, { className: "size-4" }),
                }),
                (0, s.jsx)("output", {
                  className:
                    "flex h-9 min-w-12 items-center justify-center text-sm leading-none tabular-nums",
                  children: (0, s.jsx)(o.DigitSwap, {
                    value: `$${j}`,
                    direction: z,
                  }),
                }),
                (0, s.jsx)(l.Button, {
                  size: "icon",
                  variant: "ghost",
                  "aria-label": "Increase budget",
                  onClick: () => S(j + 25),
                  className: "size-9 border border-border rounded-full h-9",
                  children: (0, s.jsx)(i.Plus, { className: "size-4" }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "UsageBudgetPreview",
      0,
      function () {
        return (0, s.jsx)(u, {
          initialBudget: 100,
          resources: [
            {
              id: "inference",
              name: "Model inference",
              amount: 38.4,
              detail: "1.8M tokens across 3 models",
            },
            {
              id: "tools",
              name: "Tool calls",
              amount: 12.6,
              detail: "420 searches and browser actions",
            },
            {
              id: "storage",
              name: "Knowledge storage",
              amount: 4.8,
              detail: "2.4 GB indexed",
            },
          ],
        });
      },
    ],
    892997,
  );
}
