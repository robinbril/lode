// Module 702527
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(88653),
    i = e.i(532181),
    r = e.i(772328),
    n = e.i(271645),
    s = e.i(872289),
    l = e.i(237581),
    o = e.i(647163),
    d = e.i(263676),
    c = e.i(18643),
    u = e.i(824524),
    m = e.i(349130),
    x = e.i(802312);
  let h = {
      low: {
        label: "Low risk",
        tone: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      },
      medium: {
        label: "Medium risk",
        tone: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      },
      high: {
        label: "High risk",
        tone: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
      },
    },
    p = [
      {
        id: "eth-liquid",
        name: "Ethereum staking",
        strategy: "Liquid staking",
        symbol: "ETH",
        network: "Ethereum",
        apy: 3.82,
        apyHistory: [3.61, 3.7, 3.66, 3.74, 3.79, 3.72, 3.8, 3.85, 3.78, 3.82],
        tvl: 124e7,
        lockDays: 0,
        risk: "low",
        usdPrice: 2412.38,
        available: 3.184,
        precision: 8,
      },
      {
        id: "usdc-lending",
        name: "Stable yield",
        strategy: "Overcollateralized lending",
        symbol: "USDC",
        network: "Ethereum",
        apy: 6.41,
        apyHistory: [5.92, 6.1, 6.35, 6.2, 6.48, 6.55, 6.3, 6.44, 6.38, 6.41],
        tvl: 812e6,
        lockDays: 0,
        risk: "low",
        usdPrice: 1,
        available: 6240.5,
        precision: 6,
      },
      {
        id: "arb-delegation",
        name: "Arbitrum delegation",
        strategy: "Governance staking",
        symbol: "ARB",
        network: "Arbitrum",
        apy: 7.24,
        apyHistory: [7.8, 7.62, 7.55, 7.4, 7.48, 7.31, 7.36, 7.2, 7.28, 7.24],
        tvl: 964e5,
        lockDays: 21,
        risk: "medium",
        usdPrice: 0.62,
        available: 820,
        precision: 4,
      },
      {
        id: "link-pool",
        name: "Chainlink pool",
        strategy: "Oracle network staking",
        symbol: "LINK",
        network: "Ethereum",
        apy: 4.5,
        apyHistory: [4.5, 4.5, 4.48, 4.5, 4.52, 4.5, 4.49, 4.5, 4.5, 4.5],
        tvl: 638e6,
        lockDays: 28,
        risk: "medium",
        usdPrice: 14.82,
        available: 42.6,
        precision: 6,
      },
      {
        id: "wbtc-basis",
        name: "Bitcoin basis vault",
        strategy: "Delta-neutral basis trade",
        symbol: "WBTC",
        network: "Ethereum",
        apy: 9.86,
        apyHistory: [7.9, 8.6, 10.4, 9.2, 11.1, 9.8, 8.9, 10.2, 9.5, 9.86],
        tvl: 582e5,
        lockDays: 7,
        risk: "high",
        usdPrice: 60284.1,
        available: 0.0815,
        precision: 8,
      },
      {
        id: "op-staking",
        name: "Optimism staking",
        strategy: "Sequencer rewards",
        symbol: "OP",
        network: "Optimism",
        apy: 5.12,
        apyHistory: [4.7, 4.82, 4.9, 4.86, 5, 4.95, 5.08, 5.04, 5.1, 5.12],
        tvl: 417e5,
        lockDays: 14,
        risk: "medium",
        usdPrice: 1.48,
        available: 0,
        precision: 4,
      },
    ],
    b = [
      { vaultId: "eth-liquid", staked: 12.5, rewards: 0.08421337 },
      { vaultId: "usdc-lending", staked: 2500, rewards: 18.42651 },
    ],
    f = [
      { id: "6m", label: "6M", months: 6 },
      { id: "1y", label: "1Y", months: 12 },
      { id: "2y", label: "2Y", months: 24 },
    ],
    g = {
      title: "Earn",
      totalStaked: "Total staked",
      rewardsEarned: "Rewards earned",
      averageApy: "Average APY",
      positions: "Your positions",
      vaults: "Vaults",
      all: "All",
      flexible: "Flexible",
      locked: "Locked",
      stake: "Stake",
      addMore: "Add",
      claim: "Claim",
      claimed: "Claimed",
      claiming: "Claiming",
      apy: "APY",
      tvl: "TVL",
      lockup: "Unstaking",
      available: "Available",
      amount: "Amount",
      estimatedRewards: "Estimated rewards",
      projection: "Projected rewards",
      unlock: "Unstaking period",
      confirming: "Confirming",
      staked: "Staked",
      nothingAvailable: (e) => `No ${e} available`,
      insufficient: (e) => `Not enough ${e}`,
      enterAmount: "Enter an amount",
    };
  function y(e, t, a) {
    let i = t / 100 / 12;
    return Array.from({ length: a }, (t, a) => e * ((1 + i) ** (a + 1) - 1));
  }
  let v = (e, t) => (0 === e ? t : `${e} days`),
    k = (e) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(Number.isFinite(e) ? e : 0),
    w = (e, t) =>
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: Math.min(t, 2),
        maximumFractionDigits: t,
      }).format(Number.isFinite(e) ? e : 0);
  function j({
    vault: e,
    amount: a,
    horizon: o,
    onHorizonChange: d,
    labels: c,
  }) {
    let u = (0, n.useId)(),
      x = (0, r.useReducedMotion)(),
      h = f.find((e) => e.id === o) ?? f[1],
      p = y(a, e.apy, h.months),
      b = y(Math.max(e.available, a), e.apy, h.months).at(-1),
      g = p.at(-1) ?? 0;
    return (0, t.jsxs)("div", {
      className: "rounded-3xl border border-border bg-background p-5",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start justify-between gap-3",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: c.estimatedRewards,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-1 truncate text-2xl font-medium tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400",
                  children: (0, t.jsx)(m.DigitSwap, {
                    value: `+${w(g, Math.min(e.precision, 6))}`,
                  }),
                }),
                (0, t.jsxs)("p", {
                  className:
                    "mt-0.5 text-xs text-muted-foreground tabular-nums",
                  children: [e.symbol, " · ≈ ", k(g * e.usdPrice)],
                }),
              ],
            }),
            (0, t.jsx)(s.Tabs, {
              value: h.id,
              onValueChange: d,
              children: (0, t.jsx)(s.TabsList, {
                "aria-label": c.projection,
                children: f.map((e, a) =>
                  (0, t.jsx)(
                    s.TabsTrigger,
                    {
                      value: e.id,
                      id: `${u}-${e.id}`,
                      tabIndex: h.id === e.id ? 0 : -1,
                      className: "h-7 px-2.5 text-xs",
                      onKeyDown: (e) => {
                        let t =
                          "ArrowRight" === e.key
                            ? 1
                            : "ArrowLeft" === e.key
                              ? -1
                              : 0;
                        if (!t) return;
                        e.preventDefault();
                        let i = f[(a + t + f.length) % f.length];
                        (d(i.id),
                          document.getElementById(`${u}-${i.id}`)?.focus());
                      },
                      children: e.label,
                    },
                    e.id,
                  ),
                ),
              }),
            }),
          ],
        }),
        (0, t.jsx)(
          "div",
          {
            role: "img",
            "aria-label": `${c.projection}: ${w(g, 6)} ${e.symbol} after ${h.label}`,
            className: "mt-5 flex h-24 items-end gap-1",
            children: p.map((e, a) =>
              (0, t.jsx)(
                i.motion.span,
                {
                  className:
                    "h-full flex-1 origin-bottom rounded-t-sm bg-emerald-500/80",
                  initial: !x && { scaleY: 0, opacity: 0 },
                  animate: {
                    scaleY: b ? Math.max(0.02, e / b) : 0.02,
                    opacity: 1,
                  },
                  transition: x
                    ? { duration: 0 }
                    : {
                        scaleY: { ...l.SPRING_LAYOUT, delay: 0.018 * a },
                        opacity: {
                          duration: 0.2,
                          ease: l.EASE_OUT,
                          delay: 0.018 * a,
                        },
                      },
                },
                a,
              ),
            ),
          },
          h.id,
        ),
        (0, t.jsxs)("div", {
          className: "mt-2 flex justify-between text-xs text-muted-foreground",
          children: [
            (0, t.jsx)("span", { children: "Month 1" }),
            (0, t.jsxs)("span", { children: ["Month ", h.months] }),
          ],
        }),
      ],
    });
  }
  var N = e.i(504256),
    T = e.i(252900),
    S = e.i(551859),
    C = e.i(579057);
  function A({
    vault: e,
    open: a,
    onOpenChange: i,
    onExitComplete: r,
    labels: s,
    onStake: l,
  }) {
    let [o, h] = (0, n.useState)(""),
      [p, b] = (0, n.useState)("1y"),
      [f, g] = (0, C.useTradeSubmit)(900),
      y = (0, n.useRef)(void 0);
    if (((0, n.useEffect)(() => () => clearTimeout(y.current), []), !e))
      return null;
    let P = (0, T.parseAmount)(o),
      D = e.available,
      E = P > D,
      R = D > 0 ? Math.min(100, (P / D) * 100) : 0,
      M = P > 0 && !E,
      I = (t) => {
        let a = (D * t) / 100;
        h(t <= 0 ? "" : String(Number(a.toFixed(e.precision))));
      };
    return (0, t.jsxs)(c.AnimatedModal, {
      open: a,
      onOpenChange: i,
      onExitComplete: () => {
        (h(""), b("1y"), r());
      },
      panelClassName: "max-h-dvh max-w-md overflow-y-auto rounded-3xl p-5",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start gap-3",
          children: [
            (0, t.jsx)(N.CryptoTokenIcon, {
              symbol: e.symbol,
              network: e.network,
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsxs)(c.AnimatedModalTitle, {
                  className: "truncate text-xl font-medium",
                  children: [s.stake, " ", e.symbol],
                }),
                (0, t.jsxs)(c.AnimatedModalDescription, {
                  className: "mt-0.5 truncate text-sm text-muted-foreground",
                  children: [e.name, " · ", e.apy.toFixed(2), "% ", s.apy],
                }),
              ],
            }),
            (0, t.jsx)(u.Button, {
              size: "icon",
              variant: "ghost",
              "aria-label": "Close",
              onClick: () => i(!1),
              className: "-mt-1 shrink-0",
              children: (0, t.jsx)(d.X, { className: "size-4" }),
            }),
          ],
        }),
        (0, t.jsx)(S.TradePanel, {
          className: "mt-5",
          label: s.amount,
          amount: (0, t.jsx)(S.TradeAmountInput, {
            value: o,
            onChange: (t) => h((0, T.sanitizeAmount)(t, e.precision)),
            label: `${s.amount} (${e.symbol})`,
            invalid: E,
          }),
          token: (0, t.jsx)("span", {
            className: "shrink-0 text-sm font-medium text-muted-foreground",
            children: e.symbol,
          }),
          footer: (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)(m.DigitSwap, { value: k(P * e.usdPrice) }),
              (0, t.jsxs)("span", {
                className: "flex items-center gap-2",
                children: [
                  s.available,
                  " ",
                  w(D, 4),
                  D > 0
                    ? (0, t.jsx)(S.TradeMaxButton, {
                        label: "Max",
                        onClick: () => I(100),
                      })
                    : null,
                ],
              }),
            ],
          }),
        }),
        (0, t.jsxs)("div", {
          className: "mt-3 flex items-center gap-3",
          children: [
            (0, t.jsx)(x.RangeSlider, {
              value: Math.round(R),
              onValueChange: I,
              min: 0,
              max: 100,
              step: 1,
              showTicks: !1,
              disabled: D <= 0,
              "aria-label": `Share of available ${e.symbol}`,
              formatValueText: (e) => `${e}%`,
              className: "h-9 min-w-0 flex-1",
            }),
            (0, t.jsx)("span", {
              className: "w-12 shrink-0 text-right text-sm tabular-nums",
              children: (0, t.jsx)(m.DigitSwap, { value: `${Math.round(R)}%` }),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "mt-4",
          children: (0, t.jsx)(j, {
            vault: e,
            amount: E ? D : P,
            horizon: p,
            onHorizonChange: b,
            labels: s,
          }),
        }),
        (0, t.jsxs)("dl", {
          className: "mt-3 px-2",
          children: [
            (0, t.jsxs)(S.TradeDetailRow, {
              label: s.apy,
              children: [e.apy.toFixed(2), "%"],
            }),
            (0, t.jsx)(S.TradeDetailRow, {
              label: s.unlock,
              children: v(e.lockDays, s.flexible),
            }),
          ],
        }),
        (0, t.jsx)(u.StatefulButton, {
          type: "button",
          size: "lg",
          state: f,
          disabled: !M && "idle" === f,
          onClick: () =>
            g(
              () => l(e, P),
              () => {
                y.current = setTimeout(() => i(!1), 700);
              },
            ),
          loadingText: s.confirming,
          successText: s.staked,
          className: "mt-4 h-12 w-full text-base",
          children:
            D <= 0
              ? (0, t.jsx)(S.TradeCtaLabel, {
                  kind: "empty",
                  children: s.nothingAvailable(e.symbol),
                })
              : E
                ? (0, t.jsx)(S.TradeCtaLabel, {
                    kind: "insufficient",
                    children: s.insufficient(e.symbol),
                  })
                : M
                  ? (0, t.jsxs)(S.TradeCtaLabel, {
                      kind: "ready",
                      children: [
                        s.stake,
                        (0, t.jsx)(m.DigitSwap, { value: w(P, 6) }),
                        e.symbol,
                      ],
                    })
                  : (0, t.jsx)(S.TradeCtaLabel, {
                      kind: "idle",
                      children: s.enterAmount,
                    }),
        }),
      ],
    });
  }
  function P({ rows: e, labels: a }) {
    let i = e.reduce((e, t) => e + t.staked * t.vault.usdPrice, 0),
      r = e.reduce((e, t) => e + t.rewards * t.vault.usdPrice, 0),
      n = i
        ? e.reduce((e, t) => e + t.staked * t.vault.usdPrice * t.vault.apy, 0) /
          i
        : 0,
      s = [
        { label: a.totalStaked, value: k(i) },
        {
          label: a.rewardsEarned,
          value: new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 4,
            maximumFractionDigits: 4,
          }).format(r),
          accent: !0,
        },
        { label: a.averageApy, value: `${n.toFixed(2)}%` },
      ];
    return (0, t.jsx)("dl", {
      className:
        "grid grid-cols-1 divide-y divide-border rounded-3xl border border-border bg-background sm:grid-cols-3 sm:divide-x sm:divide-y-0",
      children: s.map((e) =>
        (0, t.jsxs)(
          "div",
          {
            className: "px-5 py-4",
            children: [
              (0, t.jsx)("dt", {
                className: "text-xs text-muted-foreground",
                children: e.label,
              }),
              (0, t.jsx)("dd", {
                className: e.accent
                  ? "mt-1.5 text-2xl font-medium tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400"
                  : "mt-1.5 text-2xl font-medium tracking-tight tabular-nums",
                children: (0, t.jsx)(m.DigitSwap, { value: e.value }),
              }),
            ],
          },
          e.label,
        ),
      ),
    });
  }
  function D({ row: e, labels: a, onClaim: i, onAdd: r }) {
    let [n, s] = (0, C.useTradeSubmit)(1400),
      { vault: l } = e;
    return (0, t.jsxs)("div", {
      className: "flex flex-wrap items-center gap-x-3 gap-y-3 py-3.5",
      children: [
        (0, t.jsx)(N.CryptoTokenIcon, { symbol: l.symbol, network: l.network }),
        (0, t.jsxs)("div", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsx)("p", {
              className: "truncate text-sm font-medium",
              children: l.name,
            }),
            (0, t.jsxs)("p", {
              className:
                "mt-0.5 truncate text-xs text-muted-foreground tabular-nums",
              children: [
                w(e.staked, 4),
                " ",
                l.symbol,
                " ·",
                " ",
                k(e.staked * l.usdPrice),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "text-right",
          children: [
            (0, t.jsx)("p", {
              className:
                "text-sm font-medium tabular-nums text-emerald-600 dark:text-emerald-400",
              children: (0, t.jsx)(m.DigitSwap, {
                value: `+${w(e.rewards, l.precision)}`,
              }),
            }),
            (0, t.jsxs)("p", {
              className: "mt-0.5 text-xs text-muted-foreground",
              children: [l.symbol, " · ", l.apy.toFixed(2), "% ", a.apy],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex w-full gap-2 sm:w-auto",
          children: [
            (0, t.jsx)(u.Button, {
              type: "button",
              variant: "outline",
              onClick: r,
              "aria-label": `${a.addMore} ${l.symbol} to ${l.name}`,
              className: "flex-1 bg-background sm:flex-none",
              children: a.addMore,
            }),
            (0, t.jsx)(u.StatefulButton, {
              type: "button",
              state: n,
              disabled: e.rewards <= 0 && "idle" === n,
              onClick: () => s(i),
              loadingText: a.claiming,
              successText: a.claimed,
              "aria-label": `${a.claim} ${l.name} rewards`,
              className: "min-w-24 flex-1 sm:flex-none",
              children: a.claim,
            }),
          ],
        }),
      ],
    });
  }
  function E({ rows: e, labels: n, onClaim: s, onAdd: o }) {
    let d = (0, r.useReducedMotion)();
    return e.length
      ? (0, t.jsxs)("section", {
          className: "mt-10",
          children: [
            (0, t.jsx)("h3", {
              className: "text-xl font-medium",
              children: n.positions,
            }),
            (0, t.jsx)("ul", {
              className: "mt-2 divide-y divide-border",
              children: (0, t.jsx)(a.AnimatePresence, {
                initial: !1,
                mode: "popLayout",
                children: e.map((e) =>
                  (0, t.jsx)(
                    i.motion.li,
                    {
                      layout: !d && "position",
                      initial: d
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10, filter: "blur(4px)" },
                      animate: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.45, ease: l.EASE_OUT },
                      },
                      exit: {
                        opacity: 0,
                        transition: { duration: 0.15, ease: l.EASE_IN },
                      },
                      transition: l.SPRING_LAYOUT,
                      children: (0, t.jsx)(D, {
                        row: e,
                        labels: n,
                        onClaim: () => s(e.vault.id),
                        onAdd: () => o(e.vault.id),
                      }),
                    },
                    e.vault.id,
                  ),
                ),
              }),
            }),
          ],
        })
      : null;
  }
  var R = e.i(806537),
    M = e.i(456420);
  let I = {
    name: "lock-open",
    size: 24,
    node: [
      [
        "rect",
        {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
          key: "1w4ew1",
        },
      ],
      ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }],
    ],
    aliases: ["unlock"],
  };
  I.node;
  let $ = (0, M.default)(I);
  var U = e.i(289421);
  function F({ vault: e, labels: a, index: i, staked: r, onStake: n }) {
    let s,
      l = h[e.risk],
      d = e.apyHistory ?? [],
      c = d.length > 1 && d[d.length - 1] >= d[0],
      m = e.lockDays ? R.Lock : $;
    return (0, t.jsxs)("article", {
      className:
        "flex h-full flex-col rounded-3xl border border-border bg-background p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring hover:border-foreground/20",
      children: [
        (0, t.jsxs)("header", {
          className: "flex items-start gap-3",
          children: [
            (0, t.jsx)(N.CryptoTokenIcon, {
              symbol: e.symbol,
              network: e.network,
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)("h4", {
                  className: "truncate text-sm font-medium",
                  children: e.name,
                }),
                (0, t.jsx)("p", {
                  className: "mt-0.5 truncate text-xs text-muted-foreground",
                  children: e.strategy,
                }),
              ],
            }),
            (0, t.jsx)("span", {
              className: (0, o.cn)(
                "shrink-0 rounded-full border px-2 py-0.5 text-xs",
                l.tone,
              ),
              children: l.label,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-5 flex items-end justify-between gap-3",
          children: [
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: a.apy,
                }),
                (0, t.jsxs)("p", {
                  className:
                    "mt-1 text-3xl font-medium tracking-tight tabular-nums",
                  children: [
                    e.apy.toFixed(2),
                    (0, t.jsx)("span", {
                      className: "text-lg text-muted-foreground",
                      children: "%",
                    }),
                  ],
                }),
              ],
            }),
            d.length > 1
              ? (0, t.jsx)(U.Sparkline, {
                  values: d,
                  delay: 0.15 + 0.06 * i,
                  strokeClassName: c ? "stroke-emerald-500" : "stroke-red-500",
                  label: `${e.name} APY trend`,
                  className: "mb-2 h-8 w-24",
                })
              : null,
          ],
        }),
        (0, t.jsxs)("dl", {
          className:
            "mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs",
          children: [
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("dt", {
                  className: "text-muted-foreground",
                  children: a.tvl,
                }),
                (0, t.jsx)("dd", {
                  className: "mt-1 font-medium tabular-nums",
                  children:
                    ((s = e.tvl),
                    new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(s)),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("dt", {
                  className: "text-muted-foreground",
                  children: a.lockup,
                }),
                (0, t.jsxs)("dd", {
                  className: "mt-1 flex items-center gap-1.5 font-medium",
                  children: [
                    (0, t.jsx)(m, {
                      className: "size-3 text-muted-foreground",
                      "aria-hidden": "true",
                    }),
                    v(e.lockDays, a.flexible),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)(u.Button, {
          type: "button",
          variant: r ? "outline" : "primary",
          onClick: n,
          "aria-label": `${r ? a.addMore : a.stake} ${e.name}`,
          className: (0, o.cn)("mt-5 w-full", r && "bg-background"),
          children: r ? `${a.addMore} ${e.symbol}` : `${a.stake} ${e.symbol}`,
        }),
      ],
    });
  }
  var O = e.i(387652);
  function L(e, t, a) {
    if (!t) return e.rewards;
    let i = Math.max(0, a - e.anchor);
    return e.rewards + ((e.staked * t.apy) / 100 / 31536e3) * i;
  }
  let _ = ["all", "flexible", "locked"];
  function B({
    vaults: e = p,
    positions: d = b,
    labels: c,
    onStake: u,
    onClaim: m,
    demo: x = !0,
    className: h,
  }) {
    let f = { ...g, ...c },
      y = (0, n.useId)(),
      v = (0, r.useReducedMotion)(),
      k = (0, n.useRef)(null),
      w = (function (e) {
        let t = (0, r.useReducedMotion)(),
          a = (0, O.useInView)(e, { amount: 0.1 }),
          i = (0, n.useRef)(null),
          [s, l] = (0, n.useState)(0);
        return (
          (0, n.useEffect)(() => {
            if (t || !a) return;
            i.current ??= Date.now();
            let e = i.current,
              r = () => l((Date.now() - e) / 1e3);
            r();
            let n = setInterval(r, 1e3);
            return () => clearInterval(n);
          }, [t, a]),
          s
        );
      })(k),
      [j, N] = (0, n.useState)(() => [...e]),
      [T, S] = (0, n.useState)(() => d.map((e) => ({ ...e, anchor: 0 }))),
      [D, R] = (0, n.useState)("all"),
      [M, I] = (0, n.useState)(null),
      [$, U] = (0, n.useState)(!1),
      Y = (e) => j.find((t) => t.id === e),
      z = T.flatMap((e) => {
        let t = Y(e.vaultId);
        return t ? [{ vault: t, staked: e.staked, rewards: L(e, t, w) }] : [];
      }),
      H = j.filter(
        (e) =>
          "all" === D || ("flexible" === D ? 0 === e.lockDays : e.lockDays > 0),
      ),
      G = (e) => {
        (I(e), U(!0));
      },
      V = async (e, t) => {
        (await (u?.({ vaultId: e.id, amount: t }) ??
          (x ? (0, C.demoConfirm)() : void 0)),
          x &&
            (S((a) => {
              let i = a.find((t) => t.vaultId === e.id);
              return i
                ? a.map((a) =>
                    a === i
                      ? {
                          ...a,
                          rewards: L(a, e, w),
                          staked: a.staked + t,
                          anchor: w,
                        }
                      : a,
                  )
                : [...a, { vaultId: e.id, staked: t, rewards: 0, anchor: w }];
            }),
            N((a) =>
              a.map((a) =>
                a.id === e.id
                  ? { ...a, available: Math.max(0, a.available - t) }
                  : a,
              ),
            )));
      },
      K = async (e) => {
        let t = z.find((t) => t.vault.id === e);
        (await (m?.({ vaultId: e, rewards: t?.rewards ?? 0 }) ??
          (x ? (0, C.demoConfirm)() : void 0)),
          x &&
            S((t) =>
              t.map((t) =>
                t.vaultId === e ? { ...t, rewards: 0, anchor: w } : t,
              ),
            ));
      };
    return (0, t.jsxs)("section", {
      ref: k,
      "aria-label": f.title,
      className: (0, o.cn)(
        "w-full bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16",
        h,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "mx-auto max-w-3xl",
          children: [
            (0, t.jsx)("h2", {
              className: "text-xl font-medium",
              children: f.title,
            }),
            (0, t.jsx)("div", {
              className: "mt-6",
              children: (0, t.jsx)(P, { rows: z, labels: f }),
            }),
            (0, t.jsx)(E, { rows: z, labels: f, onClaim: K, onAdd: G }),
            (0, t.jsxs)("section", {
              className: "mt-10",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "flex flex-wrap items-center justify-between gap-3",
                  children: [
                    (0, t.jsx)("h3", {
                      className: "text-xl font-medium",
                      children: f.vaults,
                    }),
                    (0, t.jsx)(s.Tabs, {
                      value: D,
                      onValueChange: (e) => R(e),
                      children: (0, t.jsx)(s.TabsList, {
                        "aria-label": f.vaults,
                        children: _.map((e, a) =>
                          (0, t.jsx)(
                            s.TabsTrigger,
                            {
                              value: e,
                              id: `${y}-filter-${e}`,
                              tabIndex: D === e ? 0 : -1,
                              className: "h-8 px-3 text-xs",
                              onKeyDown: (e) => {
                                let t =
                                  "ArrowRight" === e.key
                                    ? 1
                                    : "ArrowLeft" === e.key
                                      ? -1
                                      : 0;
                                if (!t) return;
                                e.preventDefault();
                                let i = _[(a + t + _.length) % _.length];
                                (R(i),
                                  document
                                    .getElementById(`${y}-filter-${i}`)
                                    ?.focus());
                              },
                              children: f[e],
                            },
                            e,
                          ),
                        ),
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)("ul", {
                  className: "mt-4 grid gap-3 sm:grid-cols-2",
                  children: (0, t.jsx)(a.AnimatePresence, {
                    initial: !1,
                    mode: "popLayout",
                    children: H.map((e, a) =>
                      (0, t.jsx)(
                        i.motion.li,
                        {
                          layout: !v && "position",
                          initial: v
                            ? { opacity: 0 }
                            : { opacity: 0, y: 12, scale: 0.98 },
                          animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: { duration: 0.4, ease: l.EASE_OUT },
                          },
                          exit: {
                            opacity: 0,
                            transition: { duration: 0.15, ease: l.EASE_IN },
                          },
                          transition: l.SPRING_LAYOUT,
                          children: (0, t.jsx)(F, {
                            vault: e,
                            labels: f,
                            index: a,
                            staked: T.some((t) => t.vaultId === e.id),
                            onStake: () => G(e.id),
                          }),
                        },
                        e.id,
                      ),
                    ),
                  }),
                }),
              ],
            }),
            x
              ? (0, t.jsx)("p", {
                  className: "mt-6 text-xs text-muted-foreground",
                  children:
                    "Demo vaults · Sample yields, balances, and rewards",
                })
              : null,
          ],
        }),
        (0, t.jsx)(A, {
          vault: M ? Y(M) : void 0,
          open: $,
          onOpenChange: U,
          onExitComplete: () => I(null),
          labels: f,
          onStake: V,
        }),
      ],
    });
  }
  e.s(
    [
      "CryptoStakingPreview",
      0,
      function () {
        return (0, t.jsx)(B, { demo: !0 });
      },
    ],
    702527,
  );
}
