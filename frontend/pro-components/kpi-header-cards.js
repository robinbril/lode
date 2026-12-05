// Module 723779
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(71715),
    n = e.i(647163),
    i = e.i(329801);
  e.s([
    "KpiHeaderCards",
    0,
    function ({
      metrics: e,
      comparisonLabel: s = "over last month",
      className: a,
      compact: l = !1,
    }) {
      return (0, t.jsx)("section", {
        "aria-label": "Key performance indicators",
        className: (0, n.cn)("@container w-full min-w-0", a),
        children:
          0 === e.length
            ? (0, t.jsx)("p", {
                className:
                  "rounded-2xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground",
                children: "No metrics to display.",
              })
            : (0, t.jsx)("dl", {
                className: (0, n.cn)(
                  "grid grid-cols-1 gap-3",
                  l
                    ? "@lg:grid-cols-2 @5xl:grid-cols-4"
                    : "@2xl:grid-cols-2 @4xl:grid-cols-4",
                ),
                children: e.map((e) => {
                  let a = e.format?.style === "percent",
                    o =
                      a && void 0 !== e.previous
                        ? e.value - e.previous
                        : (0, i.reportChange)(e.value, e.previous),
                    c =
                      null !== o &&
                      0 !== o &&
                      (!1 === e.increaseIsPositive ? o < 0 : o > 0);
                  return (0, t.jsxs)(
                    "div",
                    {
                      className: (0, n.cn)(
                        "flex min-w-0 flex-col rounded-3xl border border-border p-1.5",
                        l ? "bg-background" : "bg-muted",
                      ),
                      children: [
                        (0, t.jsxs)("dt", {
                          className:
                            "flex items-center gap-3 px-4 py-3 text-muted-foreground",
                          children: [
                            (0, t.jsx)("span", {
                              "aria-hidden": "true",
                              className:
                                "grid size-9 shrink-0 place-items-center rounded-full border border-border [&>svg]:size-4",
                              children: e.icon,
                            }),
                            (0, t.jsx)("span", {
                              className: (0, n.cn)(
                                "font-mono font-medium uppercase tracking-tight",
                                l ? "text-xs" : "whitespace-nowrap text-xl",
                              ),
                              children: e.label,
                            }),
                          ],
                        }),
                        (0, t.jsxs)("dd", {
                          className: (0, n.cn)(
                            "flex flex-1 flex-col justify-between gap-4 rounded-2xl bg-background p-4",
                            l && "border border-border",
                          ),
                          children: [
                            (0, t.jsx)("div", {
                              className: "flex min-h-9 items-center",
                              children: (0, t.jsxs)("div", {
                                className:
                                  "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1",
                                children: [
                                  (0, t.jsx)(r.NumberTicker, {
                                    value: e.value,
                                    format: () =>
                                      (0, i.formatReportValue)(
                                        e.value,
                                        e.format,
                                      ),
                                    duration: 0.6,
                                    stagger: 0.02,
                                    className:
                                      "whitespace-nowrap text-2xl font-medium tabular-nums tracking-tight text-foreground @5xl:text-3xl",
                                  }),
                                  e.unit &&
                                    (0, t.jsx)("span", {
                                      className:
                                        "text-sm text-muted-foreground",
                                      children: e.unit,
                                    }),
                                ],
                              }),
                            }),
                            e.note &&
                              (0, t.jsx)("p", {
                                className: "text-xs text-muted-foreground",
                                children: e.note,
                              }),
                            void 0 !== e.previous &&
                              (0, t.jsx)("p", {
                                className:
                                  "flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground",
                                children:
                                  null === o
                                    ? "No comparison"
                                    : (0, t.jsxs)(t.Fragment, {
                                        children: [
                                          (0, t.jsx)(r.NumberTicker, {
                                            value: o,
                                            prefix: o > 0 ? "+" : void 0,
                                            suffix: a ? " pp" : "%",
                                            format: () =>
                                              (0, i.formatReportValue)(o, {
                                                decimals: 1,
                                              }),
                                            duration: 0.6,
                                            stagger: 0.02,
                                            className: (0, n.cn)(
                                              "whitespace-nowrap font-medium tabular-nums",
                                              0 === o
                                                ? "text-muted-foreground"
                                                : c
                                                  ? "text-success-foreground"
                                                  : "text-destructive",
                                            ),
                                          }),
                                          (0, t.jsx)("span", { children: s }),
                                        ],
                                      }),
                              }),
                          ],
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
              }),
      });
    },
  ]);
}
