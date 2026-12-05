// Module 902646
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(271645),
    r = e.i(18643),
    i = e.i(824524),
    n = e.i(306555),
    l = e.i(375775),
    s = e.i(772382),
    o = e.i(580860),
    c = e.i(349130),
    d = e.i(647163),
    u = e.i(657344),
    m = e.i(532181),
    x = e.i(772328),
    p = e.i(827374),
    f = e.i(785721),
    h = e.i(418577),
    y = e.i(212837),
    v = e.i(289421),
    b = e.i(237581),
    g = e.i(504256),
    j = e.i(549901);
  let w = [
      { color: "bg-blue-500", text: "text-blue-500" },
      { color: "bg-teal-500", text: "text-teal-500" },
      { color: "bg-orange-500", text: "text-orange-500" },
      { color: "bg-amber-500", text: "text-amber-500" },
      { color: "bg-sky-500", text: "text-sky-500" },
      { color: "bg-rose-500", text: "text-rose-500" },
    ],
    S = "••••";
  function k({ assets: e, hidden: r, onSelectAsset: n }) {
    let l = (0, x.useReducedMotion)(),
      [s, o] = (0, a.useState)(null),
      N = [...e].sort(
        (e, t) => (0, j.cryptoAssetValue)(t) - (0, j.cryptoAssetValue)(e),
      ),
      A = N.reduce((e, t) => e + (0, j.cryptoAssetValue)(t), 0),
      C = N.map((e, t) => ({
        id: e.id,
        label: e.symbol,
        value: (0, j.cryptoAssetValue)(e),
        color: w[t % w.length].color,
      }));
    return N.length
      ? (0, t.jsxs)("div", {
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-baseline justify-between",
              children: [
                (0, t.jsx)("h3", {
                  className: "text-xl font-medium",
                  children: "Your assets",
                }),
                (0, t.jsxs)("span", {
                  className: "text-xs text-muted-foreground",
                  children: [N.length, " assets"],
                }),
              ],
            }),
            A > 0
              ? (0, t.jsxs)(p.SegmentedMeter, {
                  segments: C,
                  max: A,
                  activeId: s,
                  onActiveChange: o,
                  formatValue: (e) => `${((e / A) * 100).toFixed(1)}%`,
                  label: "Portfolio allocation",
                  className: "mt-4",
                  children: [
                    (0, t.jsx)(y.SegmentedMeterTrack, {
                      className: "mt-12",
                      children: (0, t.jsx)(h.SegmentedMeterTooltip, {}),
                    }),
                    (0, t.jsx)(f.SegmentedMeterLegend, {
                      className: "text-xs",
                    }),
                  ],
                })
              : null,
            (0, t.jsx)("ul", {
              className: "mt-4",
              children: N.map((e, a) => {
                let x = (0, j.cryptoSeriesChange)(e.priceHistory),
                  p = e.priceHistory?.filter((e) => e > 0) ?? [],
                  f = (0, t.jsxs)(t.Fragment, {
                    children: [
                      (0, t.jsx)(g.CryptoTokenIcon, {
                        symbol: e.symbol,
                        network: e.network,
                      }),
                      (0, t.jsxs)("span", {
                        className: "min-w-0 flex-1",
                        children: [
                          (0, t.jsx)("span", {
                            className: "block truncate text-sm font-medium",
                            children: e.name,
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "mt-1 block truncate text-xs text-muted-foreground tabular-nums",
                            children: r
                              ? S
                              : `${(0, j.cryptoAmount)(e.balance)} ${e.symbol}`,
                          }),
                        ],
                      }),
                      p.length > 1
                        ? (0, t.jsx)(v.Sparkline, {
                            values: p,
                            delay: l ? 0 : 0.2 + 0.05 * a,
                            strokeClassName:
                              (x ?? 0) >= 0
                                ? "stroke-emerald-500"
                                : "stroke-red-500",
                            className: "hidden h-7 w-16 sm:block",
                          })
                        : null,
                      (0, t.jsxs)("span", {
                        className: "w-24 shrink-0 text-right tabular-nums",
                        children: [
                          (0, t.jsx)("span", {
                            className: "block text-sm font-medium",
                            children: (0, t.jsx)(c.DigitSwap, {
                              value: r
                                ? S
                                : (0, j.cryptoUsd)((0, j.cryptoAssetValue)(e)),
                            }),
                          }),
                          (0, t.jsx)("span", {
                            className: "mt-1 block text-xs",
                            children:
                              null === x
                                ? (0, t.jsx)("span", {
                                    className: "text-muted-foreground",
                                    children: "—",
                                  })
                                : (0, t.jsx)(u.CryptoChange, { percent: x }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  h = (0, d.cn)(
                    "flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left transition-colors",
                    s === e.id && "bg-muted",
                  );
                return (0, t.jsx)(
                  m.motion.li,
                  {
                    initial: !l && { opacity: 0, y: 8, filter: "blur(4px)" },
                    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                    transition: {
                      duration: 0.45,
                      ease: b.EASE_OUT,
                      delay: 0.045 * a,
                    },
                    onMouseEnter: () => o(e.id),
                    onMouseLeave: () => o(null),
                    className: "-mx-2",
                    children: n
                      ? (0, t.jsx)(i.Button, {
                          type: "button",
                          variant: "plain",
                          onClick: () => n(e),
                          onFocus: () => o(e.id),
                          onBlur: () => o(null),
                          whileHover: void 0,
                          whileTap: void 0,
                          className: h,
                          children: f,
                        })
                      : (0, t.jsx)("div", { className: h, children: f }),
                  },
                  e.id,
                );
              }),
            }),
          ],
        })
      : (0, t.jsx)("p", {
          className: "py-8 text-sm text-muted-foreground",
          children: "No assets in this wallet yet.",
        });
  }
  var N = e.i(588400),
    A = e.i(649409),
    C = e.i(689664),
    E = e.i(508734),
    O = e.i(304585),
    T = e.i(250832),
    P = e.i(270904),
    M = e.i(9982);
  function I({
    walletName: e,
    walletAddress: r,
    demo: n,
    onReceive: l,
    onSettings: s,
  }) {
    let [o, c] = (0, a.useState)(!1),
      [d, u] = (0, a.useState)(!1);
    return (
      (0, a.useEffect)(() => {
        if (!o) return;
        let e = setTimeout(() => c(!1), 1500);
        return () => clearTimeout(e);
      }, [o]),
      (0, t.jsxs)("header", {
        className: "flex items-center justify-between gap-3",
        children: [
          (0, t.jsxs)("div", {
            className: "flex min-w-0 items-center gap-3",
            children: [
              (0, t.jsx)("span", {
                className:
                  "flex size-11 shrink-0 items-center justify-center rounded-full bg-muted",
                children: (0, t.jsx)(P.Wallet, {
                  className: "size-5",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsxs)("div", {
                className: "min-w-0",
                children: [
                  (0, t.jsx)("h2", {
                    className: "truncate text-xl font-medium",
                    children: e,
                  }),
                  r
                    ? (0, t.jsxs)(i.Button, {
                        variant: "plain",
                        type: "button",
                        className:
                          "mt-1 flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground",
                        "aria-label": o
                          ? "Wallet address copied"
                          : "Copy wallet address",
                        onClick: async () => {
                          try {
                            (await navigator.clipboard.writeText(r),
                              c(!0),
                              u(!1));
                          } catch {
                            u(!0);
                          }
                        },
                        children: [
                          (0, t.jsx)("span", {
                            className: "font-mono",
                            children: (0, j.shortCryptoAddress)(r),
                          }),
                          (0, t.jsx)(M.ActionSwapIcon, {
                            value: o ? "copied" : "copy",
                            animation: "cascade",
                            className: "size-3.5",
                            children: o
                              ? (0, t.jsx)(C.Check, { className: "size-3.5" })
                              : (0, t.jsx)(E.Copy, { className: "size-3.5" }),
                          }),
                        ],
                      })
                    : (0, t.jsx)("p", {
                        className: "mt-1 text-xs text-muted-foreground",
                        children: n ? "Demo wallet" : "Your portfolio",
                      }),
                  (0, t.jsx)("output", {
                    className: "sr-only",
                    children: d
                      ? "Unable to copy wallet address"
                      : o
                        ? "Wallet address copied"
                        : "",
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "flex shrink-0 gap-2",
            children: [
              l
                ? (0, t.jsx)(i.Button, {
                    size: "icon",
                    variant: "outline",
                    onClick: l,
                    "aria-label": "Receive with wallet address",
                    className: "bg-background",
                    children: (0, t.jsx)(O.ScanLine, { className: "size-4" }),
                  })
                : null,
              s
                ? (0, t.jsx)(i.Button, {
                    size: "icon",
                    variant: "outline",
                    onClick: s,
                    "aria-label": "Wallet settings",
                    className: "bg-background",
                    children: (0, t.jsx)(T.Settings2, { className: "size-4" }),
                  })
                : null,
            ],
          }),
        ],
      })
    );
  }
  var D = e.i(372485);
  function R({
    walletName: e = "Personal wallet",
    walletAddress: r,
    onSettings: m,
    assets: x = j.CRYPTO_ASSETS,
    history: p = j.CRYPTO_HISTORY,
    defaultRange: f = "1W",
    demo: h = !0,
    onSend: y,
    onReceive: v,
    onSelectAsset: b,
    className: g,
  }) {
    let w = (0, a.useId)(),
      [S, C] = (0, a.useState)(!1),
      E = (0, D.useCryptoHistory)(p, f),
      O = x.reduce((e, t) => e + (0, j.cryptoAssetValue)(t), 0),
      T = E.value ?? O;
    return (0, t.jsx)("section", {
      "aria-label": "Crypto portfolio",
      className: (0, d.cn)(
        "w-full bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16",
        g,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-lg",
        children: [
          (0, t.jsx)(I, {
            walletName: e,
            walletAddress: r,
            demo: h,
            onReceive: v,
            onSettings: m,
          }),
          (0, t.jsxs)("div", {
            className: "mt-10 flex flex-col items-center text-center",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "flex items-center gap-1 text-sm text-muted-foreground",
                children: [
                  E.focusLabel ?? "Total balance",
                  (0, t.jsx)(i.Button, {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => C(!S),
                    "aria-label": S ? "Show balances" : "Hide balances",
                    "aria-pressed": S,
                    className: "size-8",
                    children: S
                      ? (0, t.jsx)(o.EyeOff, { className: "size-4" })
                      : (0, t.jsx)(s.Eye, { className: "size-4" }),
                  }),
                ],
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-1 text-4xl font-medium tracking-tight tabular-nums sm:text-5xl",
                children: (0, t.jsx)(c.DigitSwap, {
                  value: S ? "••••••" : (0, j.cryptoUsd)(T),
                }),
              }),
              (0, t.jsx)("p", {
                className: "mt-3 h-5 text-sm text-muted-foreground",
                "aria-live": "polite",
                children: S
                  ? "Balance hidden"
                  : E.points.length > 1
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)(u.CryptoChange, {
                            value: E.change,
                            percent: E.percent,
                          }),
                          E.focusLabel ? " since start" : ` \xb7 ${E.range}`,
                        ],
                      })
                    : "No balance history yet",
              }),
              y || v
                ? (0, t.jsxs)("div", {
                    className: "mt-6 flex gap-2",
                    children: [
                      y
                        ? (0, t.jsxs)(i.Button, {
                            variant: "outline",
                            onClick: y,
                            className: "bg-background",
                            children: [
                              (0, t.jsx)(l.ArrowUpRight, {
                                className: "size-4",
                              }),
                              "Send",
                            ],
                          })
                        : null,
                      v
                        ? (0, t.jsxs)(i.Button, {
                            onClick: v,
                            children: [
                              (0, t.jsx)(n.ArrowDownLeft, {
                                className: "size-4",
                              }),
                              "Receive",
                            ],
                          })
                        : null,
                    ],
                  })
                : null,
            ],
          }),
          (0, t.jsx)("div", {
            id: `${w}-chart`,
            role: "tabpanel",
            className: "mt-8",
            children: (0, t.jsx)(N.CryptoPriceChart, {
              points: E.points,
              scrubIndex: E.scrubIndex,
              onScrub: E.setScrubIndex,
              trend: E.trend,
              label: `Portfolio balance, ${E.range}`,
              formatValue: (e) => (S ? "hidden" : (0, j.cryptoUsd)(e)),
              className: "h-48 sm:h-56",
            }),
          }),
          E.ranges.length > 1
            ? (0, t.jsx)("div", {
                className: "mt-4 flex justify-center",
                children: (0, t.jsx)(A.CryptoRangeTabs, {
                  id: w,
                  ranges: E.ranges,
                  value: E.range,
                  onValueChange: E.setRange,
                  label: "Portfolio period",
                  controls: `${w}-chart`,
                }),
              })
            : null,
          (0, t.jsx)("div", {
            className: "mt-10",
            children: (0, t.jsx)(k, { assets: x, hidden: S, onSelectAsset: b }),
          }),
          h
            ? (0, t.jsx)("p", {
                className: "mt-6 text-xs text-muted-foreground",
                children: "Demo portfolio · Sample balances and prices",
              })
            : null,
        ],
      }),
    });
  }
  e.s(
    [
      "CryptoPortfolioPreview",
      0,
      function () {
        let [e, n] = (0, a.useState)(null);
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(R, {
              demo: !0,
              walletAddress: "0x0000000000000000000000000000000000003567",
              onSettings: () => n("Settings"),
              onSend: () => n("Send"),
              onReceive: () => n("Receive"),
            }),
            (0, t.jsxs)(r.AnimatedModal, {
              open: null !== e,
              onOpenChange: (e) => {
                e || n(null);
              },
              panelClassName: "max-w-sm rounded-2xl p-6",
              children: [
                (0, t.jsxs)(r.AnimatedModalTitle, {
                  className: "text-xl font-medium",
                  children: [e, " preview"],
                }),
                (0, t.jsx)(r.AnimatedModalDescription, {
                  className: "mt-3 text-sm leading-6 text-muted-foreground",
                  children:
                    "This sample wallet lets you explore the interface. Sending and receiving become available when your app connects a wallet.",
                }),
                (0, t.jsx)(i.Button, {
                  onClick: () => n(null),
                  className: "mt-5 h-9 rounded-full",
                  children: "Got it",
                }),
              ],
            }),
          ],
        });
      },
    ],
    902646,
  );
}
