// Module 803280
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(271645),
    a = e.i(18643),
    n = e.i(824524),
    i = e.i(306555),
    l = e.i(375775),
    s = e.i(786563),
    o = e.i(532181),
    c = e.i(772328),
    u = e.i(349130),
    d = e.i(237581),
    m = e.i(647163),
    x = e.i(657344),
    p = e.i(549901);
  function f({ title: e, aside: r, children: a, className: n }) {
    return (0, t.jsxs)("section", {
      className: (0, m.cn)("mt-10", n),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-baseline justify-between gap-3",
          children: [
            (0, t.jsx)("h3", { className: "text-xl font-medium", children: e }),
            r
              ? (0, t.jsx)("span", {
                  className: "text-xs text-muted-foreground",
                  children: r,
                })
              : null,
          ],
        }),
        (0, t.jsx)("div", { className: "mt-4", children: a }),
      ],
    });
  }
  function h({ low: e, high: r, current: a, lowLabel: n, highLabel: i }) {
    let l = (0, c.useReducedMotion)(),
      s = r > e ? Math.min(100, Math.max(0, ((a - e) / (r - e)) * 100)) : 50;
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)("div", {
          role: "meter",
          "aria-label": "Current price within the period range",
          "aria-valuemin": e,
          "aria-valuemax": r,
          "aria-valuenow": a,
          "aria-valuetext": `${(0, p.cryptoUsd)(a)}, between ${(0, p.cryptoUsd)(e)} and ${(0, p.cryptoUsd)(r)}`,
          className: "relative h-2 rounded-full bg-muted",
          children: [
            (0, t.jsx)(o.motion.div, {
              className:
                "absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-500/50 via-amber-500/50 to-emerald-500/60",
              style: { width: "100%", originX: 0 },
              initial: !l && { scaleX: 0 },
              animate: { scaleX: s / 100 },
              transition: l ? { duration: 0 } : d.SPRING_LAYOUT,
            }),
            (0, t.jsx)(o.motion.div, {
              className: "absolute inset-0",
              initial: !l && { x: "0%" },
              animate: { x: `${s}%` },
              transition: l ? { duration: 0 } : d.SPRING_LAYOUT,
              children: (0, t.jsx)("span", {
                className:
                  "absolute top-1/2 left-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground",
              }),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "mt-3 flex justify-between text-xs text-muted-foreground tabular-nums",
          children: [
            (0, t.jsxs)("span", {
              children: [
                n,
                (0, t.jsx)("span", {
                  className: "ml-1.5 font-medium text-foreground",
                  children: (0, p.cryptoUsd)(e),
                }),
              ],
            }),
            (0, t.jsxs)("span", {
              children: [
                i,
                (0, t.jsx)("span", {
                  className: "ml-1.5 font-medium text-foreground",
                  children: (0, p.cryptoUsd)(r),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function b({ stats: e }) {
    return (0, t.jsx)("dl", {
      className: "grid grid-cols-2 gap-2",
      children: e.map((e) =>
        (0, t.jsxs)(
          "div",
          {
            className:
              "rounded-2xl border border-border bg-background px-4 py-3",
            children: [
              (0, t.jsx)("dt", {
                className: "truncate text-xs text-muted-foreground",
                children: e.label,
              }),
              (0, t.jsx)("dd", {
                className: "mt-1.5 truncate text-sm font-medium tabular-nums",
                children: e.value,
              }),
            ],
          },
          e.label,
        ),
      ),
    });
  }
  function y({ performance: e }) {
    let r = e.unrealizedReturn + e.realizedReturn,
      a = [
        {
          label: "Unrealized return",
          value: e.unrealizedReturn,
          percent: e.unrealizedPercent,
        },
        {
          label: "Realized return",
          value: e.realizedReturn,
          percent: e.realizedPercent,
        },
      ];
    return (0, t.jsxs)("div", {
      className: "rounded-3xl border border-border bg-background p-5",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-end justify-between gap-4",
          children: [
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: "Total return",
                }),
                (0, t.jsx)("p", {
                  className: "mt-1.5 text-2xl font-medium tracking-tight",
                  children: (0, t.jsx)(x.CryptoChange, { value: r }),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "text-right",
              children: [
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: "Average cost",
                }),
                (0, t.jsx)("p", {
                  className: "mt-1.5 text-sm font-medium tabular-nums",
                  children: (0, p.cryptoUsd)(e.averageCost),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("dl", {
          className: "mt-4 space-y-2.5 border-t border-border pt-4 text-sm",
          children: a.map((e) =>
            (0, t.jsxs)(
              "div",
              {
                className: "flex items-baseline justify-between gap-4",
                children: [
                  (0, t.jsx)("dt", {
                    className: "text-muted-foreground",
                    children: e.label,
                  }),
                  (0, t.jsx)("dd", {
                    className: "text-right",
                    children: (0, t.jsx)(x.CryptoChange, {
                      value: e.value,
                      percent: e.percent,
                    }),
                  }),
                ],
              },
              e.label,
            ),
          ),
        }),
      ],
    });
  }
  var v = e.i(588400),
    g = e.i(649409),
    j = e.i(504256),
    w = e.i(372485);
  function N({
    asset: e = p.CRYPTO_ASSETS[0],
    history: a,
    defaultRange: S = "1W",
    description: A,
    stats: k,
    performance: C,
    watching: O,
    onWatchingChange: E,
    demo: P = !0,
    onSend: I,
    onReceive: T,
    className: D,
  }) {
    let R = (0, r.useId)(),
      M = (0, c.useReducedMotion)(),
      [L, U] = (0, r.useState)(!1),
      $ = O ?? L,
      z = a ?? (P ? (0, p.cryptoSampleHistory)(e.usdPrice) : {}),
      B = (0, w.useCryptoHistory)(z, S),
      H = B.points.map((e) => e.value),
      W = H.length ? Math.min(...H) : 0,
      F = H.length ? Math.max(...H) : 0,
      V =
        A ??
        ("ETH" === e.symbol
          ? "Ethereum is a network for apps, digital assets, and smart contracts. ETH is its native asset, used to pay network fees and help secure the network through staking."
          : void 0),
      Z = (0, p.cryptoAssetValue)(e);
    return (0, t.jsxs)("section", {
      "aria-label": `${e.name} asset details`,
      className: (0, m.cn)(
        "w-full bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16",
        D,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "mx-auto max-w-lg",
          children: [
            (0, t.jsxs)("header", {
              className: "flex items-center justify-between gap-4",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-3",
                  children: [
                    (0, t.jsx)(j.CryptoTokenIcon, {
                      symbol: e.symbol,
                      network: e.network,
                      className: "size-11",
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("h2", {
                          className: "truncate text-xl font-medium",
                          children: e.name,
                        }),
                        (0, t.jsxs)("p", {
                          className: "mt-1 text-xs text-muted-foreground",
                          children: [e.symbol, " · ", e.network],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)(n.Button, {
                  size: "icon",
                  variant: "outline",
                  "aria-label": $
                    ? "Remove from watchlist"
                    : "Add to watchlist",
                  "aria-pressed": $,
                  onClick: () => {
                    (void 0 === O && U(!$), E?.(!$));
                  },
                  className: "bg-background",
                  children: (0, t.jsx)(
                    o.motion.span,
                    {
                      initial: !M && !!$ && { scale: 0.4 },
                      animate: { scale: 1 },
                      transition: d.SPRING_BOUNCE,
                      className: (0, m.cn)(
                        "flex",
                        $ && "text-amber-500 dark:text-amber-400",
                      ),
                      children: (0, t.jsx)(s.Star, {
                        className: "size-4",
                        fill: $ ? "currentColor" : "none",
                      }),
                    },
                    String($),
                  ),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "mt-10",
              children: [
                (0, t.jsx)("p", {
                  className: "text-sm text-muted-foreground",
                  children: B.focusLabel ?? "Current price",
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-1 text-4xl font-medium tracking-tight tabular-nums sm:text-5xl",
                  children: (0, t.jsx)(u.DigitSwap, {
                    value: (0, p.cryptoUsd)(B.value ?? e.usdPrice),
                  }),
                }),
                (0, t.jsx)("p", {
                  className: "mt-3 h-5 text-sm text-muted-foreground",
                  "aria-live": "polite",
                  children:
                    B.points.length > 1
                      ? (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)(x.CryptoChange, {
                              value: B.change,
                              percent: B.percent,
                            }),
                            B.focusLabel ? " since start" : ` \xb7 ${B.range}`,
                          ],
                        })
                      : "Price history unavailable",
                }),
              ],
            }),
            (0, t.jsx)("div", {
              id: `${R}-chart`,
              role: "tabpanel",
              className: "mt-8",
              children: (0, t.jsx)(v.CryptoPriceChart, {
                points: B.points,
                scrubIndex: B.scrubIndex,
                onScrub: B.setScrubIndex,
                trend: B.trend,
                label: `${e.name} price, ${B.range}`,
                formatValue: p.cryptoUsd,
                className: "h-52 sm:h-60",
              }),
            }),
            B.ranges.length > 1
              ? (0, t.jsx)("div", {
                  className: "mt-4 flex justify-center",
                  children: (0, t.jsx)(g.CryptoRangeTabs, {
                    id: R,
                    ranges: B.ranges,
                    value: B.range,
                    onValueChange: B.setRange,
                    label: "Price period",
                    controls: `${R}-chart`,
                  }),
                })
              : null,
            (0, t.jsx)(f, {
              title: "Your position",
              children: (0, t.jsxs)("div", {
                className: "flex flex-wrap items-baseline gap-x-3 gap-y-1",
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "text-3xl font-medium tracking-tight tabular-nums",
                    children: (0, t.jsx)(u.DigitSwap, {
                      value: (0, p.cryptoUsd)(Z),
                    }),
                  }),
                  (0, t.jsxs)("p", {
                    className: "text-sm text-muted-foreground tabular-nums",
                    children: [(0, p.cryptoAmount)(e.balance), " ", e.symbol],
                  }),
                ],
              }),
            }),
            B.points.length > 1
              ? (0, t.jsx)(f, {
                  title: "Price range",
                  aside: B.range,
                  children: (0, t.jsx)(h, {
                    low: W,
                    high: F,
                    current: e.usdPrice,
                    lowLabel: "Low",
                    highLabel: "High",
                  }),
                })
              : null,
            C
              ? (0, t.jsx)(f, {
                  title: "Performance",
                  aside: "All time",
                  children: (0, t.jsx)(y, { performance: C }),
                })
              : null,
            (0, t.jsx)(f, {
              title: "Stats",
              children: (0, t.jsx)(b, {
                stats: k ?? [
                  { label: "Network", value: e.network },
                  { label: "Symbol", value: e.symbol },
                ],
              }),
            }),
            V
              ? (0, t.jsx)(f, {
                  title: `About ${e.name}`,
                  children: (0, t.jsx)("p", {
                    className: "text-sm leading-6 text-muted-foreground",
                    children: V,
                  }),
                })
              : null,
            P
              ? (0, t.jsx)("p", {
                  className: "mt-8 text-xs text-muted-foreground",
                  children: "Demo asset · Sample prices and balance",
                })
              : null,
          ],
        }),
        I || T
          ? (0, t.jsxs)("div", {
              className:
                "sticky bottom-0 z-10 mx-auto mt-8 flex max-w-lg gap-3 bg-background pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
              children: [
                I
                  ? (0, t.jsxs)(n.Button, {
                      variant: "outline",
                      onClick: I,
                      className: "flex-1 bg-background",
                      children: [
                        (0, t.jsx)(l.ArrowUpRight, { className: "size-4" }),
                        "Send",
                      ],
                    })
                  : null,
                T
                  ? (0, t.jsxs)(n.Button, {
                      onClick: T,
                      className: "flex-1",
                      children: [
                        (0, t.jsx)(i.ArrowDownLeft, { className: "size-4" }),
                        "Receive",
                      ],
                    })
                  : null,
              ],
            })
          : null,
      ],
    });
  }
  e.s(
    [
      "CryptoAssetDetailPreview",
      0,
      function () {
        let [e, i] = (0, r.useState)(null);
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(N, {
              demo: !0,
              performance: {
                averageCost: 2100,
                unrealizedReturn: 426,
                unrealizedPercent: 14.29,
                realizedReturn: 185.5,
              },
              stats: [
                { label: "Market cap", value: "$288.6B" },
                { label: "Fully diluted valuation", value: "$288.6B" },
                { label: "24h volume", value: "$14.2B" },
                { label: "Circulating supply", value: "120.2M ETH" },
                { label: "All-time high", value: "$4,891.70" },
              ],
              onSend: () => i("Send"),
              onReceive: () => i("Receive"),
            }),
            (0, t.jsxs)(a.AnimatedModal, {
              open: null !== e,
              onOpenChange: (e) => {
                e || i(null);
              },
              panelClassName: "max-w-sm rounded-2xl p-6",
              children: [
                (0, t.jsxs)(a.AnimatedModalTitle, {
                  className: "text-xl font-medium",
                  children: [e, " preview"],
                }),
                (0, t.jsx)(a.AnimatedModalDescription, {
                  className: "mt-3 text-sm leading-6 text-muted-foreground",
                  children:
                    "This sample wallet lets you explore the interface. Sending and receiving become available when your app connects a wallet.",
                }),
                (0, t.jsx)(n.Button, {
                  onClick: () => i(null),
                  className: "mt-5 h-9 rounded-full",
                  children: "Got it",
                }),
              ],
            }),
          ],
        });
      },
    ],
    803280,
  );
}
