// Module 255287
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(782924),
    r = e.i(235056),
    s = e.i(271645),
    n = e.i(824524),
    a = e.i(71715);
  e.i(422626);
  var l = e.i(332021),
    c = e.i(647163),
    u = e.i(329801);
  function o({ title: e, icon: i, updatedAt: d, metrics: m, className: p }) {
    let f = (0, s.useId)();
    return (0, t.jsxs)("section", {
      "aria-labelledby": f,
      className: (0, c.cn)(
        "@container w-full rounded-2xl border border-border bg-background p-5 sm:p-6",
        p,
      ),
      children: [
        (0, t.jsxs)("header", {
          className:
            "flex flex-wrap items-center justify-between gap-x-6 gap-y-3",
          children: [
            (0, t.jsxs)("div", {
              className: "flex min-w-0 items-center gap-3",
              children: [
                i &&
                  (0, t.jsx)("span", {
                    "aria-hidden": "true",
                    className:
                      "grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground [&>svg]:size-4",
                    children: i,
                  }),
                (0, t.jsx)("h3", {
                  id: f,
                  className: "text-xl font-medium text-foreground",
                  children: e,
                }),
              ],
            }),
            d &&
              (0, t.jsx)("time", {
                dateTime: d.dateTime,
                className: "text-xs text-muted-foreground",
                children: d.label,
              }),
          ],
        }),
        0 === m.length
          ? (0, t.jsx)("p", {
              className: "mt-5 text-sm text-muted-foreground",
              children: "No metrics to display.",
            })
          : (0, t.jsx)("dl", {
              className: "mt-5 grid grid-cols-1 gap-5 @2xl:grid-cols-4",
              children: m.map((e) =>
                (0, t.jsxs)(
                  "div",
                  {
                    className:
                      "min-w-0 border-t border-border pt-5 first:border-t-0 first:pt-0 @2xl:border-t-0 @2xl:border-l @2xl:pl-5 @2xl:pt-0 @2xl:first:col-span-2 @2xl:first:border-l-0 @2xl:first:pl-0",
                    children: [
                      (0, t.jsxs)("dt", {
                        className:
                          "flex min-h-9 items-center gap-1 text-sm text-muted-foreground",
                        children: [
                          (0, t.jsx)("span", {
                            className: "whitespace-nowrap",
                            children: e.label,
                          }),
                          e.description &&
                            (0, t.jsx)(l.MorphicTooltip, {
                              content: e.description,
                              side: "top",
                              children: (0, t.jsx)(n.Button, {
                                variant: "ghost",
                                size: "icon",
                                "aria-label": `About ${e.label}`,
                                "aria-description": e.description,
                                className:
                                  "size-9 shrink-0 rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                children: (0, t.jsx)(r.CircleHelp, {
                                  "aria-hidden": "true",
                                  className: "size-3.5",
                                }),
                              }),
                            }),
                        ],
                      }),
                      (0, t.jsxs)("dd", {
                        className:
                          "mt-1 flex min-h-7 flex-wrap items-center gap-x-2 gap-y-1",
                        children: [
                          (0, t.jsx)(a.NumberTicker, {
                            value: e.value,
                            format: () =>
                              (0, u.formatReportValue)(e.value, e.format),
                            duration: 0.6,
                            stagger: 0.02,
                            className:
                              "whitespace-nowrap text-xl font-medium tabular-nums tracking-tight text-foreground",
                          }),
                          void 0 !== e.limit &&
                            (0, t.jsxs)("span", {
                              className:
                                "inline-flex items-center gap-1 text-sm text-muted-foreground",
                              children: [
                                (0, t.jsx)("span", {
                                  "aria-hidden": "true",
                                  children: "/",
                                }),
                                (0, t.jsx)("span", {
                                  className: "sr-only",
                                  children: "of",
                                }),
                                (0, t.jsx)(a.NumberTicker, {
                                  value: e.limit,
                                  format: () =>
                                    (0, u.formatReportValue)(
                                      e.limit ?? 0,
                                      e.format,
                                    ),
                                  duration: 0.6,
                                  stagger: 0.02,
                                  className: "whitespace-nowrap tabular-nums",
                                }),
                              ],
                            }),
                          e.unit &&
                            (0, t.jsx)("span", {
                              className: "text-sm text-muted-foreground",
                              children: e.unit,
                            }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
      ],
    });
  }
  e.s(
    [
      "KpiSummaryCardPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full max-w-4xl p-4 sm:p-6",
          children: (0, t.jsx)(o, {
            title: "Budget overview",
            icon: (0, t.jsx)(i.BriefcaseBusiness, {}),
            updatedAt: {
              label: "Last reviewed Sep 30, 2026",
              dateTime: "2026-09-30",
            },
            metrics: [
              {
                id: "available",
                label: "Available budget",
                value: 84750.25,
                limit: 12e4,
                format: { style: "currency", decimals: 2 },
                description:
                  "Budget remaining after approved purchases and commitments.",
              },
              {
                id: "committed",
                label: "Committed spend",
                value: 35249.75,
                format: { style: "currency", decimals: 2 },
                description:
                  "Approved spending already allocated from the current budget.",
              },
              {
                id: "period",
                label: "Budget period",
                value: 12,
                unit: "months",
                description: "The duration covered by this budget allocation.",
              },
            ],
          }),
        });
      },
    ],
    255287,
  );
}
