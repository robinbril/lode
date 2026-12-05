// Module 749296
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(768877),
    r = e.i(689664),
    a = e.i(935829),
    n = e.i(77071),
    i = e.i(882303),
    l = e.i(271645),
    o = e.i(824524),
    u = e.i(71715),
    d = e.i(802312),
    c = e.i(872289),
    m = e.i(647163);
  let x = [
      { seats: 10, percent: 10 },
      { seats: 25, percent: 20 },
      { seats: 50, percent: 25 },
    ],
    h = [
      "Unlimited projects and shared spaces",
      "Admin controls and member permissions",
      "Centralized billing for your whole team",
      "Priority support from real people",
    ],
    f = ({ seats: e, billing: t }) =>
      `/signup?plan=team&seats=${e}&billing=${t}`;
  e.s([
    "TeamCalculator",
    0,
    function ({
      title: e = "Good work gets better together.",
      description:
        p = "One workspace for your whole team. Find your fit, see the full price, and leave room to grow.",
      seatPriceCents: g = 2400,
      currency: b = "$",
      defaultSeats: y = 10,
      yearlyDiscountPercent: v = 20,
      volumeTiers: j = x,
      features: N = h,
      checkoutHref: w = f,
      className: k,
    }) {
      let [M, T] = (0, l.useState)(Math.min(100, Math.max(2, Math.round(y)))),
        [C, S] = (0, l.useState)("monthly"),
        $ = (0, l.useId)(),
        E = [...j].sort((e, t) => e.seats - t.seats),
        R = E.filter((e) => M >= e.seats).at(-1),
        P = E.find((e) => e.seats > M),
        A = Math.max(0, Math.min(100, R?.percent ?? 0)),
        z = Math.max(0, Math.min(100, v)),
        U = Math.max(0, Math.round(g)) * M,
        F = Math.round((U * A) / 100),
        I = "yearly" === C ? Math.round(((U - F) * z) / 100) : 0,
        D = U - F - I,
        L = "yearly" === C ? 12 * D : D,
        O = (e) =>
          `${b}${(e / 100).toLocaleString("en-US", { minimumFractionDigits: e % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
      return (0, t.jsx)("section", {
        className: (0, m.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          k,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-5xl",
          children: [
            (0, t.jsxs)("div", {
              className: "mb-9 max-w-xl",
              children: [
                (0, t.jsx)("p", {
                  className: "mb-3 text-xs font-medium text-muted-foreground",
                  children: "Made for teams",
                }),
                (0, t.jsx)("h2", {
                  className: "text-balance text-4xl font-medium tracking-tight",
                  children: e,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-4 text-sm leading-6 text-muted-foreground sm:text-base",
                  children: p,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "grid overflow-hidden rounded-3xl border border-border lg:grid-cols-[1.3fr_1fr]",
              children: [
                (0, t.jsxs)("div", {
                  className: "min-w-0 p-6 sm:p-8",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-3",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "grid size-10 place-items-center rounded-full bg-muted",
                          children: (0, t.jsx)(i.Users, {
                            "aria-hidden": !0,
                            className: "size-5",
                            strokeWidth: 1.5,
                          }),
                        }),
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("h3", {
                              className: "text-xl font-medium",
                              children: "Your team, your size.",
                            }),
                            (0, t.jsx)("p", {
                              className: "mt-1 text-xs text-muted-foreground",
                              children: "From 2 to 100 people",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mb-4 mt-8 flex items-center justify-between gap-4",
                      children: [
                        (0, t.jsx)("p", {
                          className: "text-sm font-medium",
                          children: "Team members",
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, t.jsx)(o.Button, {
                              variant: "outline",
                              "aria-label": "Remove one seat",
                              disabled: 2 === M,
                              onClick: () => T((e) => Math.max(2, e - 1)),
                              className: "size-9 p-0 hover:bg-muted",
                              children: (0, t.jsx)(a.Minus, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            }),
                            (0, t.jsx)("output", {
                              className:
                                "min-w-10 text-center text-xl font-medium tabular-nums",
                              "aria-label": "Selected seats",
                              children: M,
                            }),
                            (0, t.jsx)(o.Button, {
                              variant: "outline",
                              "aria-label": "Add one seat",
                              disabled: 100 === M,
                              onClick: () => T((e) => Math.min(100, e + 1)),
                              className: "size-9 p-0 hover:bg-muted",
                              children: (0, t.jsx)(n.Plus, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)(d.RangeSlider, {
                      "aria-label": "Team size",
                      min: 2,
                      max: 100,
                      step: 1,
                      value: M,
                      onValueChange: T,
                      showTicks: !1,
                      className: "h-10",
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-2 flex justify-between text-xs text-muted-foreground",
                      children: [
                        (0, t.jsx)("span", { children: "2 people" }),
                        (0, t.jsx)("span", { children: "100 people" }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-5 min-h-10 text-xs leading-5 text-muted-foreground",
                      children: P
                        ? `At ${P.seats} seats, save ${P.percent}% on every seat. Discounts apply automatically.`
                        : `You’ve unlocked our highest volume discount: ${A}%.`,
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-6 flex flex-wrap gap-2",
                      children: E.map((e) =>
                        (0, t.jsxs)(
                          "span",
                          {
                            className: (0, m.cn)(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs",
                              R?.seats === e.seats
                                ? "border-foreground text-foreground"
                                : "border-border text-muted-foreground",
                            ),
                            children: [
                              R?.seats === e.seats &&
                                (0, t.jsx)(r.Check, {
                                  "aria-hidden": !0,
                                  className: "size-3",
                                }),
                              e.seats,
                              "+ seats · ",
                              e.percent,
                              "% off",
                            ],
                          },
                          e.seats,
                        ),
                      ),
                    }),
                    (0, t.jsxs)("div", {
                      className: "mt-8 border-t border-border pt-6",
                      children: [
                        (0, t.jsx)("p", {
                          className: "mb-4 text-xs font-medium",
                          children: "Every seat comes with",
                        }),
                        (0, t.jsx)("ul", {
                          className: "space-y-3",
                          children: N.map((e) =>
                            (0, t.jsxs)(
                              "li",
                              {
                                className:
                                  "flex gap-2.5 text-sm text-muted-foreground",
                                children: [
                                  (0, t.jsx)(r.Check, {
                                    "aria-hidden": !0,
                                    className:
                                      "mt-0.5 size-4 shrink-0 text-foreground",
                                  }),
                                  e,
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "flex min-w-0 flex-col border-t border-border p-6 sm:p-8 lg:border-l lg:border-t-0",
                  children: [
                    (0, t.jsx)(c.Tabs, {
                      value: C,
                      onValueChange: (e) => S(e),
                      children: (0, t.jsx)(c.TabsList, {
                        "aria-label": "Team billing period",
                        children: ["monthly", "yearly"].map((e) =>
                          (0, t.jsx)(
                            c.TabsTrigger,
                            {
                              id: `${$}-${e}`,
                              value: e,
                              tabIndex: C === e ? 0 : -1,
                              className:
                                "h-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                              onKeyDown: (t) => {
                                if (
                                  ![
                                    "ArrowLeft",
                                    "ArrowRight",
                                    "Home",
                                    "End",
                                  ].includes(t.key)
                                )
                                  return;
                                t.preventDefault();
                                let s =
                                  "Home" === t.key
                                    ? "monthly"
                                    : "End" === t.key || "monthly" === e
                                      ? "yearly"
                                      : "monthly";
                                (S(s),
                                  document
                                    .getElementById(`${$}-${s}`)
                                    ?.focus());
                              },
                              children: "monthly" === e ? "Monthly" : "Yearly",
                            },
                            e,
                          ),
                        ),
                      }),
                    }),
                    (0, t.jsx)("p", {
                      className: "mb-3 mt-7 text-sm text-muted-foreground",
                      children: "Your team total",
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex flex-wrap items-baseline gap-2",
                      children: [
                        (0, t.jsx)(u.NumberTicker, {
                          value: D,
                          format: O,
                          animateOnMount: !1,
                          duration: 0.35,
                          className: "text-5xl font-medium tracking-tight",
                        }),
                        (0, t.jsx)("span", {
                          className: "text-sm text-muted-foreground",
                          children: "/ month",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("p", {
                      className: "mt-3 text-xs text-muted-foreground",
                      children: [
                        "yearly" === C
                          ? `${O(L)} billed yearly`
                          : `${O(L)} billed monthly`,
                        " ",
                        "· ",
                        M,
                        " seats",
                      ],
                    }),
                    (0, t.jsxs)("dl", {
                      className:
                        "my-7 space-y-4 border-y border-border py-6 text-sm",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex justify-between gap-3",
                          children: [
                            (0, t.jsxs)("dt", {
                              className: "text-muted-foreground",
                              children: [M, " seats × ", O(g)],
                            }),
                            (0, t.jsx)("dd", {
                              className: "tabular-nums",
                              children: O(U),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex justify-between gap-3",
                          children: [
                            (0, t.jsxs)("dt", {
                              className: "text-muted-foreground",
                              children: ["Volume discount (", A, "%)"],
                            }),
                            (0, t.jsxs)("dd", {
                              className: "tabular-nums",
                              children: ["−", O(F)],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex justify-between gap-3",
                          children: [
                            (0, t.jsxs)("dt", {
                              className: "text-muted-foreground",
                              children: [
                                "Yearly savings (",
                                "yearly" === C ? z : 0,
                                "%)",
                              ],
                            }),
                            (0, t.jsxs)("dd", {
                              className: "tabular-nums",
                              children: ["−", O(I)],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "mb-6 text-xs leading-5 text-muted-foreground",
                      children:
                        "monthly" === C
                          ? `Choose yearly billing to save another ${z}% after your volume discount.`
                          : `You save ${O((F + I) * 12)} a year compared with standard monthly pricing.`,
                    }),
                    (0, t.jsxs)(o.ButtonLink, {
                      href: w({
                        seats: M,
                        billing: C,
                        monthlyCents: D,
                        dueCents: L,
                      }),
                      className: "mt-auto h-9 w-full",
                      children: [
                        "Start with ",
                        M,
                        " seats",
                        " ",
                        (0, t.jsx)(s.ArrowRight, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-3 text-center text-xs text-muted-foreground",
                      children: "Taxes calculated at checkout.",
                    }),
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
