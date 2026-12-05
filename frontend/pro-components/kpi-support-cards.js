// Module 698193
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(880849),
    r = e.i(71715),
    n = e.i(513904),
    s = e.i(647163),
    a = e.i(329801);
  e.s([
    "KpiSupportCards",
    0,
    function ({
      metrics: e,
      comparisonLabel: l = "vs last month",
      compact: c = !1,
      className: o,
    }) {
      return (0, t.jsx)("section", {
        "aria-label": "Key performance indicators",
        className: (0, s.cn)("@container w-full min-w-0", o),
        children:
          0 === e.length
            ? (0, t.jsx)("p", {
                className:
                  "rounded-2xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground",
                children: "No metrics to display.",
              })
            : (0, t.jsx)("section", {
                "aria-label": "Metric cards",
                tabIndex: 0,
                className:
                  "overflow-x-auto rounded-2xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                children: (0, t.jsx)("dl", {
                  className:
                    "flex flex-col gap-px bg-border @lg:w-max @lg:min-w-full @lg:flex-row",
                  children: e.map((e) => {
                    let o = e.change,
                      u =
                        void 0 !== o &&
                        0 !== o &&
                        (!1 === e.increaseIsPositive ? o < 0 : o > 0);
                    return (0, t.jsxs)(
                      "div",
                      {
                        className: (0, s.cn)(
                          "@container/metric flex min-w-0 flex-col justify-between bg-background p-4 @lg:flex-1",
                          c
                            ? "gap-5 @lg:min-w-56"
                            : "gap-8 @lg:min-w-80 @lg:p-5",
                        ),
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              (0, t.jsx)("span", {
                                "aria-hidden": "true",
                                className:
                                  "grid size-9 shrink-0 place-items-center rounded-full border border-border bg-muted text-muted-foreground [&>svg]:size-4",
                                children: e.icon,
                              }),
                              (0, t.jsx)("dt", {
                                className: (0, s.cn)(
                                  "min-w-0 flex-1 whitespace-nowrap font-mono uppercase tracking-tight text-muted-foreground",
                                  c
                                    ? "text-sm font-normal"
                                    : "text-xl font-medium",
                                ),
                                children: e.label,
                              }),
                              e.actions &&
                                e.actions.length > 0 &&
                                (0, t.jsxs)(n.AnimatedDropdown, {
                                  children: [
                                    (0, t.jsx)(n.AnimatedDropdownTrigger, {
                                      "aria-label": `Actions for ${e.label}`,
                                      className:
                                        "-mr-2 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                      children: (0, t.jsx)(i.EllipsisVertical, {
                                        "aria-hidden": !0,
                                        className: "size-4",
                                      }),
                                    }),
                                    (0, t.jsx)(n.AnimatedDropdownContent, {
                                      align: "end",
                                      className: "min-w-44",
                                      children: e.actions.map((e) =>
                                        (0, t.jsx)(
                                          n.AnimatedDropdownItem,
                                          {
                                            disabled: e.disabled,
                                            onSelect: e.onSelect,
                                            children: e.label,
                                          },
                                          e.id,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, t.jsxs)("dd", {
                            className:
                              "flex flex-col items-start gap-x-4 gap-y-2 @sm/metric:flex-row @sm/metric:flex-wrap @sm/metric:items-center @sm/metric:justify-between",
                            children: [
                              (0, t.jsxs)("div", {
                                className: "flex min-h-9 items-center gap-2",
                                children: [
                                  (0, t.jsx)(r.NumberTicker, {
                                    value: e.value,
                                    format: () =>
                                      (0, a.formatReportValue)(
                                        e.value,
                                        e.format,
                                      ),
                                    duration: 0.6,
                                    stagger: 0.02,
                                    className:
                                      "whitespace-nowrap text-3xl font-medium tabular-nums tracking-tight",
                                  }),
                                  e.unit &&
                                    (0, t.jsx)("span", {
                                      className:
                                        "font-mono text-base text-muted-foreground",
                                      children: e.unit,
                                    }),
                                ],
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground",
                                children:
                                  void 0 === o
                                    ? (e.note ?? "No comparison")
                                    : (0, t.jsxs)(t.Fragment, {
                                        children: [
                                          (0, t.jsx)("span", {
                                            className: (0, s.cn)(
                                              "font-mono font-medium tabular-nums",
                                              0 === o
                                                ? "text-muted-foreground"
                                                : u
                                                  ? "text-success-foreground"
                                                  : "text-destructive",
                                            ),
                                            children: (0, t.jsx)(
                                              r.NumberTicker,
                                              {
                                                value: o,
                                                prefix: o > 0 ? "+" : void 0,
                                                suffix: "%",
                                                format: () =>
                                                  (0, a.formatReportValue)(o, {
                                                    decimals:
                                                      +!Number.isInteger(o),
                                                  }),
                                                duration: 0.6,
                                                stagger: 0.02,
                                                className: "whitespace-nowrap",
                                              },
                                            ),
                                          }),
                                          (0, t.jsx)("span", { children: l }),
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
              }),
      });
    },
  ]);
}
