// Module 415655
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(88653),
    n = e.i(532181),
    i = e.i(772328),
    s = e.i(271645),
    r = e.i(349130),
    o = e.i(930149),
    l = e.i(237581),
    d = e.i(647163),
    c = e.i(504256),
    u = e.i(252900),
    m = e.i(584026),
    p = e.i(726909),
    x = e.i(689664),
    h = e.i(730274),
    g = e.i(263676),
    f = e.i(824524),
    j = e.i(482022);
  function y({ step: e, hash: s, explorerUrl: r, labels: o }) {
    let c = (0, i.useReducedMotion)(),
      m = e >= o.steps.length;
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)("ol", {
          className: "relative grid grid-cols-3",
          children: [
            (0, t.jsx)("span", {
              "aria-hidden": "true",
              className:
                "absolute top-3 right-[16.66%] left-[16.66%] h-px bg-border",
              children: (0, t.jsx)(n.motion.span, {
                initial: !1,
                animate: { scaleX: Math.min(e, 2) / 2 },
                transition: { duration: 0.6 * !c, ease: l.EASE_OUT },
                className: "absolute inset-0 origin-left bg-foreground",
              }),
            }),
            o.steps.map((i, s) => {
              let r = s < e,
                o = s === e;
              return (0, t.jsxs)(
                "li",
                {
                  "aria-current": o ? "step" : void 0,
                  className: "relative flex flex-col items-center gap-2",
                  children: [
                    (0, t.jsxs)("span", {
                      className: "relative grid size-6 place-items-center",
                      children: [
                        o && !c
                          ? (0, t.jsx)(n.motion.span, {
                              "aria-hidden": "true",
                              className:
                                "absolute inset-0 rounded-full bg-foreground/15",
                              animate: { scale: [1, 1.7], opacity: [0.8, 0] },
                              transition: {
                                duration: 1.2,
                                repeat: 1 / 0,
                                ease: l.EASE_OUT,
                              },
                            })
                          : null,
                        (0, t.jsx)("span", {
                          className: (0, d.cn)(
                            "relative grid size-6 place-items-center rounded-full border transition-colors duration-300",
                            r
                              ? "border-foreground bg-foreground text-background"
                              : o
                                ? "border-foreground bg-background"
                                : "border-border bg-background",
                          ),
                          children: (0, t.jsx)(a.AnimatePresence, {
                            initial: !1,
                            children: r
                              ? (0, t.jsx)(
                                  n.motion.span,
                                  {
                                    initial: c
                                      ? { opacity: 0 }
                                      : { scale: 0, opacity: 0 },
                                    animate: { scale: 1, opacity: 1 },
                                    transition: l.SPRING_BOUNCE,
                                    children: (0, t.jsx)(x.Check, {
                                      className: "size-3.5",
                                      strokeWidth: 2.5,
                                      "aria-hidden": "true",
                                    }),
                                  },
                                  "check",
                                )
                              : o
                                ? (0, t.jsx)("span", {
                                    className:
                                      "size-1.5 rounded-full bg-foreground",
                                  })
                                : null,
                          }),
                        }),
                      ],
                    }),
                    (0, t.jsx)("span", {
                      className: (0, d.cn)(
                        "text-xs transition-colors duration-300",
                        r || o ? "text-foreground" : "text-muted-foreground",
                      ),
                      children: i,
                    }),
                  ],
                },
                i,
              );
            }),
          ],
        }),
        s
          ? (0, t.jsxs)(n.motion.div, {
              initial: c ? { opacity: 0 } : { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3, ease: l.EASE_OUT },
              className:
                "mt-3 flex items-center justify-between gap-3 border-t border-border pt-2.5",
              children: [
                (0, t.jsx)("span", {
                  className: "font-mono text-xs text-muted-foreground",
                  children: (0, u.shortAddress)(s),
                }),
                m && r
                  ? (0, t.jsxs)(f.ButtonLink, {
                      href: r(s),
                      target: "_blank",
                      rel: "noreferrer",
                      variant: "ghost",
                      className: "h-8 gap-1.5 px-3 text-xs",
                      children: [
                        o.viewTx,
                        (0, t.jsx)(j.ExternalLink, {
                          className: "size-3.5",
                          "aria-hidden": "true",
                        }),
                      ],
                    })
                  : null,
              ],
            })
          : null,
      ],
    });
  }
  let N = { swap: p.ArrowLeftRight, send: h.Send, approve: m.ShieldCheck },
    b = {
      open: {
        height: "auto",
        opacity: 1,
        transition: { duration: 0.3, ease: l.EASE_OUT },
      },
      closed: {
        height: 0,
        opacity: 0,
        transition: { duration: 0.22, ease: l.EASE_IN },
      },
    },
    M = (e, t) => ({
      initial: e ? { opacity: 0 } : { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, ease: l.EASE_OUT, delay: 0.08 + 0.05 * t },
    });
  function v({
    kind: e,
    network: s,
    status: r,
    hash: o,
    labels: u,
    headerAside: m,
    children: p,
    approveDisabled: h,
    explorerUrl: j,
    onApprove: M,
    onReject: A,
  }) {
    let w = (0, i.useReducedMotion)(),
      k = N[e],
      S =
        "confirmed" === r
          ? { label: u.confirmed, icon: x.Check, tone: "text-foreground" }
          : "rejected" === r
            ? { label: u.rejected, icon: g.X, tone: "text-muted-foreground" }
            : "failed" === r
              ? { label: u.failed, icon: g.X, tone: "text-destructive" }
              : null;
    return (0, t.jsxs)(n.motion.div, {
      initial: w ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(6px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: { duration: 0.45, ease: l.EASE_OUT },
      className: (0, d.cn)(
        "w-full max-w-sm overflow-hidden rounded-3xl border bg-background transition-colors duration-300",
        "rejected" === r ? "border-dashed border-border" : "border-border",
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center gap-2.5 px-3.5 pt-3.5 pb-3",
          children: [
            (0, t.jsx)("span", {
              className:
                "grid size-7 shrink-0 place-items-center rounded-full bg-muted",
              children: (0, t.jsx)(k, {
                className: "size-3.5",
                "aria-hidden": "true",
              }),
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)("p", {
                  className: "text-sm font-medium text-foreground",
                  children: u.titles[e],
                }),
                (0, t.jsxs)("p", {
                  className:
                    "flex items-center gap-1.5 text-xs capitalize text-muted-foreground",
                  children: [
                    (0, t.jsx)(c.CryptoNetworkIcon, {
                      network: s,
                      className: "size-3.5",
                    }),
                    s,
                  ],
                }),
              ],
            }),
            (0, t.jsx)(a.AnimatePresence, {
              mode: "popLayout",
              initial: !1,
              children: S
                ? (0, t.jsxs)(
                    n.motion.span,
                    {
                      initial: w ? { opacity: 0 } : { opacity: 0, scale: 0.8 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0 },
                      transition: l.SPRING_SWAP,
                      className: (0, d.cn)(
                        "inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium",
                        S.tone,
                      ),
                      children: [
                        (0, t.jsx)(S.icon, {
                          className: "size-3",
                          strokeWidth: 2.5,
                          "aria-hidden": "true",
                        }),
                        S.label,
                      ],
                    },
                    S.label,
                  )
                : "pending" === r
                  ? (0, t.jsx)(
                      n.motion.span,
                      { exit: { opacity: 0 }, children: m },
                      "aside",
                    )
                  : null,
            }),
          ],
        }),
        (0, t.jsxs)(n.motion.div, {
          initial: !1,
          animate: "rejected" === r ? "closed" : "open",
          variants: b,
          className: "overflow-hidden",
          children: [
            (0, t.jsx)("div", { className: "px-3.5", children: p }),
            (0, t.jsx)("div", {
              className: "p-3.5",
              children: (0, t.jsx)(a.AnimatePresence, {
                mode: "wait",
                initial: !1,
                children:
                  "pending" === r || "signing" === r || "failed" === r
                    ? (0, t.jsxs)(
                        n.motion.div,
                        {
                          exit: {
                            opacity: 0,
                            transition: { duration: 0.15, ease: l.EASE_IN },
                          },
                          className: "grid grid-cols-2 gap-2",
                          children: [
                            (0, t.jsx)(f.Button, {
                              type: "button",
                              variant: "outline",
                              disabled: "signing" === r,
                              onClick: A,
                              className: "h-9",
                              children: u.reject,
                            }),
                            (0, t.jsx)(f.StatefulButton, {
                              type: "button",
                              state: "signing" === r ? "loading" : "idle",
                              loadingText: u.signing,
                              disabled: h,
                              onClick: M,
                              className: "h-9",
                              children: "failed" === r ? u.retry : u.approve,
                            }),
                          ],
                        },
                        "decide",
                      )
                    : "submitted" === r || "confirmed" === r
                      ? (0, t.jsx)(
                          n.motion.div,
                          {
                            initial: w ? { opacity: 0 } : { opacity: 0, y: 8 },
                            animate: { opacity: 1, y: 0 },
                            transition: { duration: 0.35, ease: l.EASE_OUT },
                            children: (0, t.jsx)(y, {
                              step: "confirmed" === r ? 3 : 1,
                              hash: o,
                              explorerUrl: j,
                              labels: u,
                            }),
                          },
                          "track",
                        )
                      : null,
              }),
            }),
          ],
        }),
      ],
    });
  }
  function A({ label: e, children: a, index: s }) {
    let r = (0, i.useReducedMotion)();
    return (0, t.jsxs)(n.motion.div, {
      ...M(r, s),
      className: "flex items-center justify-between gap-3 py-1 text-xs",
      children: [
        (0, t.jsx)("span", { className: "text-muted-foreground", children: e }),
        (0, t.jsx)("span", {
          className: "text-right font-medium text-foreground tabular-nums",
          children: a,
        }),
      ],
    });
  }
  function w({
    token: e,
    amount: a,
    spender: s,
    spenderName: r,
    status: o,
    hash: l,
    labels: d,
    explorerUrl: p,
    onApprove: x,
    onReject: h,
  }) {
    let g = (0, i.useReducedMotion)();
    return (0, t.jsxs)(v, {
      kind: "approve",
      network: e.network,
      status: o,
      hash: l,
      labels: d,
      explorerUrl: p,
      onApprove: x,
      onReject: h,
      children: [
        (0, t.jsxs)(n.motion.div, {
          ...M(g, 0),
          className:
            "flex items-center gap-3 rounded-2xl border border-border p-3",
          children: [
            (0, t.jsx)(c.CryptoTokenIcon, {
              symbol: e.symbol,
              network: e.network,
              className: "size-8",
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: d.allowance,
                }),
                (0, t.jsxs)("p", {
                  className:
                    "truncate text-base font-medium text-foreground tabular-nums",
                  children: [(0, u.tradeAmount)(a, e.precision), " ", e.symbol],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)(n.motion.p, {
          ...M(g, 1),
          className:
            "mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground",
          children: [
            (0, t.jsx)(m.ShieldCheck, {
              className: "size-3.5 shrink-0",
              "aria-hidden": "true",
            }),
            d.exactAmount,
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-1.5",
          children: [
            (0, t.jsxs)(A, {
              label: d.spender,
              index: 2,
              children: [
                r,
                " ",
                (0, t.jsx)("span", {
                  className: "font-mono font-normal text-muted-foreground",
                  children: (0, u.shortAddress)(s),
                }),
              ],
            }),
            (0, t.jsx)(A, {
              label: d.networkFee,
              index: 3,
              children: (0, u.tradeUsd)(u.CRYPTO_TRADE_NETWORK_FEE_USD),
            }),
          ],
        }),
      ],
    });
  }
  var k = e.i(635416),
    S = e.i(291323);
  function L({
    token: e,
    amount: a,
    recipient: r,
    contact: o,
    status: l,
    hash: d,
    labels: m,
    explorerUrl: p,
    onApprove: x,
    onReject: h,
  }) {
    let g = (0, i.useReducedMotion)(),
      [f] = (0, s.useState)(() => e.balance - a);
    return (0, t.jsxs)(v, {
      kind: "send",
      network: e.network,
      status: l,
      hash: d,
      labels: m,
      explorerUrl: p,
      onApprove: x,
      onReject: h,
      children: [
        (0, t.jsxs)("div", {
          className: "rounded-2xl border border-border p-3",
          children: [
            (0, t.jsxs)(n.motion.div, {
              ...M(g, 0),
              className: "flex items-center gap-3",
              children: [
                (0, t.jsx)(c.CryptoTokenIcon, {
                  symbol: e.symbol,
                  network: e.network,
                  className: "size-8",
                }),
                (0, t.jsxs)("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-xs text-muted-foreground",
                      children: m.sending,
                    }),
                    (0, t.jsxs)("p", {
                      className:
                        "truncate text-base font-medium text-foreground tabular-nums",
                      children: [
                        (0, u.tradeAmount)(a, e.precision),
                        " ",
                        e.symbol,
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("span", {
                  className: "text-xs text-muted-foreground tabular-nums",
                  children: (0, u.tradeUsd)(a * e.usdPrice),
                }),
              ],
            }),
            (0, t.jsxs)(n.motion.div, {
              ...M(g, 1),
              className: "my-1.5 flex items-center gap-3",
              children: [
                (0, t.jsx)("span", {
                  className: "grid size-8 place-items-center",
                  children: (0, t.jsx)("span", {
                    className:
                      "grid size-6 place-items-center rounded-full bg-muted",
                    children: (0, t.jsx)(k.ArrowDown, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    }),
                  }),
                }),
                (0, t.jsx)("span", { className: "h-px flex-1 bg-border" }),
              ],
            }),
            (0, t.jsxs)(n.motion.div, {
              ...M(g, 2),
              className: "flex items-center gap-3",
              children: [
                o?.avatar
                  ? (0, t.jsx)("img", {
                      src: o.avatar,
                      alt: "",
                      className:
                        "size-8 shrink-0 rounded-full bg-muted object-cover",
                    })
                  : (0, t.jsx)("span", {
                      className:
                        "grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium",
                      children: r.slice(0, 2),
                    }),
                (0, t.jsxs)("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    (0, t.jsxs)("p", {
                      className:
                        "flex items-center gap-1 truncate text-sm font-medium text-foreground",
                      children: [
                        o?.name ?? (0, u.shortAddress)(r),
                        o
                          ? (0, t.jsx)(S.BadgeCheck, {
                              className:
                                "size-3.5 shrink-0 text-muted-foreground",
                              "aria-label": "Saved contact",
                            })
                          : null,
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "truncate font-mono text-xs text-muted-foreground",
                      children: (0, u.shortAddress)(o?.address ?? r),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-1.5",
          children: [
            (0, t.jsx)(A, {
              label: m.networkFee,
              index: 3,
              children: (0, u.tradeUsd)(u.CRYPTO_TRADE_NETWORK_FEE_USD),
            }),
            (0, t.jsxs)(A, {
              label: m.balanceAfter,
              index: 4,
              children: [
                (0, u.tradeAmount)(Math.max(0, f), e.precision),
                " ",
                e.symbol,
              ],
            }),
          ],
        }),
      ],
    });
  }
  var z = e.i(825398);
  let D = {
      agentName: "Atlas",
      agentStatus: "Wallet agent",
      greeting: "What should we move today?",
      greetingBody:
        "Ask in plain words. I prepare every transaction as a card, and nothing is signed until you approve it.",
      placeholder: "Ask to swap, send, or approve",
      send: "Send message",
      thinking: "Thinking",
      suggestions: "Try asking",
      approve: "Approve",
      reject: "Decline",
      signing: "Confirm in wallet",
      confirmed: "Confirmed",
      rejected: "Declined",
      failed: "Failed",
      retry: "Try again",
      refreshQuote: "Refresh quote",
      quoteExpires: "Quote refreshes in",
      viewTx: "View on explorer",
      steps: ["Sign", "Submitted", "Confirmed"],
      networkFee: "Network fee",
      pay: "You pay",
      sending: "You send",
      receive: "You receive",
      rate: "Rate",
      minimumReceived: "Minimum received",
      priceImpact: "Price impact",
      balanceAfter: "Balance after",
      allowance: "Allowance",
      exactAmount: "Exact amount only",
      spender: "Spender",
      titles: { swap: "Swap", send: "Send", approve: "Token approval" },
      declinedReply: "No problem. I cancelled that, and nothing was signed.",
      failedReply: "The transaction didn’t go through. Your funds didn’t move.",
      confirmedReply: (e, t) => `Done. ${t}`,
    },
    T = [
      { kind: "swap", title: "Swap tokens", prompt: "Swap 0.5 ETH to USDC" },
      {
        kind: "send",
        title: "Pay a contact",
        prompt: "Send 120 USDC to lena.eth",
      },
      {
        kind: "approve",
        title: "Set an allowance",
        prompt: "Approve 500 USDC for Uniswap",
      },
    ],
    C = u.CRYPTO_TRADE_TOKENS,
    I = u.CRYPTO_TRADE_CONTACTS,
    E = [],
    U = (e, t) =>
      e.find(
        (e) => e.symbol.toLowerCase() === t.toLowerCase() && e.balance > 0,
      ) ?? e.find((e) => e.symbol.toLowerCase() === t.toLowerCase()),
    O = (e) =>
      new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(e),
    R = (e) => new Promise((t) => setTimeout(t, e)),
    P = [0, 0.0031, -0.0018, 0.0024, -0.0041, 0.0012];
  function Y({ seconds: e, labels: a, onRefresh: s }) {
    let r = (0, i.useReducedMotion)();
    return e <= 0
      ? (0, t.jsxs)(f.Button, {
          type: "button",
          variant: "outline",
          onClick: s,
          className: "h-8 gap-1.5 px-3 text-xs",
          children: [
            (0, t.jsx)(z.RotateCw, {
              className: "size-3.5",
              "aria-hidden": "true",
            }),
            a.refreshQuote,
          ],
        })
      : (0, t.jsxs)("span", {
          className:
            "flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums",
          children: [
            (0, t.jsx)("span", {
              className: "sr-only",
              children: a.quoteExpires,
            }),
            (0, t.jsxs)("svg", {
              viewBox: "0 0 20 20",
              className: "size-4 -rotate-90",
              "aria-hidden": "true",
              children: [
                (0, t.jsx)("circle", {
                  cx: "10",
                  cy: "10",
                  r: "8",
                  fill: "none",
                  strokeWidth: "2.5",
                  className: "stroke-border",
                }),
                (0, t.jsx)(n.motion.circle, {
                  cx: "10",
                  cy: "10",
                  r: "8",
                  fill: "none",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  className: "stroke-foreground",
                  initial: !1,
                  animate: { pathLength: e / 30 },
                  transition: { duration: +!r, ease: "linear" },
                }),
              ],
            }),
            e,
            "s",
          ],
        });
  }
  function G({ label: e, token: a, amount: s, index: o }) {
    let l = (0, i.useReducedMotion)();
    return (0, t.jsxs)(n.motion.div, {
      ...M(l, o),
      className: "flex items-center gap-3",
      children: [
        (0, t.jsx)(c.CryptoTokenIcon, {
          symbol: a.symbol,
          network: a.network,
          className: "size-8",
        }),
        (0, t.jsxs)("div", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsx)("p", {
              className: "text-xs text-muted-foreground",
              children: e,
            }),
            (0, t.jsxs)("p", {
              className:
                "truncate text-base font-medium text-foreground tabular-nums",
              children: [
                (0, t.jsx)(r.DigitSwap, {
                  value: (0, u.tradeAmount)(s, a.precision),
                }),
                " ",
                a.symbol,
              ],
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className: "text-xs text-muted-foreground tabular-nums",
          children: (0, t.jsx)(r.DigitSwap, {
            value: (0, u.tradeUsd)(s * a.usdPrice),
          }),
        }),
      ],
    });
  }
  function Q({
    from: e,
    to: a,
    amountIn: o,
    status: l,
    hash: d,
    labels: c,
    explorerUrl: m,
    onApprove: p,
    onReject: x,
  }) {
    let [h, g] = (0, s.useState)(0),
      [f, j] = (0, s.useState)(30),
      y = "pending" === l;
    (0, s.useEffect)(() => {
      if (!y) return;
      let e = setInterval(() => j((e) => Math.max(0, e - 1)), 1e3);
      return () => clearInterval(e);
    }, [y]);
    let N = 1 + P[h % P.length],
      b = (0, u.quoteSwap)(e, a, o),
      w = b.amountOut * N,
      S = (0, i.useReducedMotion)();
    return (0, t.jsxs)(v, {
      kind: "swap",
      network: e.network,
      status: l,
      hash: d,
      labels: c,
      explorerUrl: m,
      approveDisabled: f <= 0,
      headerAside: (0, t.jsx)(Y, {
        seconds: f,
        labels: c,
        onRefresh: () => {
          (g((e) => e + 1), j(30));
        },
      }),
      onApprove: () => p({ amountOut: w }),
      onReject: x,
      children: [
        (0, t.jsxs)("div", {
          className: "rounded-2xl border border-border p-3",
          children: [
            (0, t.jsx)(G, { label: c.pay, token: e, amount: o, index: 0 }),
            (0, t.jsxs)(n.motion.div, {
              ...M(S, 1),
              className: "my-1.5 flex items-center gap-3",
              children: [
                (0, t.jsx)("span", {
                  className: "grid size-8 place-items-center",
                  children: (0, t.jsx)("span", {
                    className:
                      "grid size-6 place-items-center rounded-full bg-muted",
                    children: (0, t.jsx)(k.ArrowDown, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    }),
                  }),
                }),
                (0, t.jsx)("span", { className: "h-px flex-1 bg-border" }),
              ],
            }),
            (0, t.jsx)(G, { label: c.receive, token: a, amount: w, index: 2 }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-1.5",
          children: [
            (0, t.jsxs)(A, {
              label: c.rate,
              index: 3,
              children: [
                "1 ",
                e.symbol,
                " =",
                " ",
                (0, t.jsx)(r.DigitSwap, {
                  value: (0, u.tradeAmount)(b.rate * N, a.precision),
                }),
                " ",
                a.symbol,
              ],
            }),
            (0, t.jsxs)(A, {
              label: c.priceImpact,
              index: 4,
              children: [(100 * b.impact).toFixed(2), "%"],
            }),
            (0, t.jsxs)(A, {
              label: c.minimumReceived,
              index: 5,
              children: [
                (0, t.jsx)(r.DigitSwap, {
                  value: (0, u.tradeAmount)(b.minimumReceived * N, a.precision),
                }),
                " ",
                a.symbol,
              ],
            }),
            (0, t.jsx)(A, {
              label: c.networkFee,
              index: 6,
              children: (0, u.tradeUsd)(u.CRYPTO_TRADE_NETWORK_FEE_USD),
            }),
          ],
        }),
      ],
    });
  }
  function B({
    message: e,
    tokens: a,
    contacts: n,
    labels: i,
    explorerUrl: s,
    onApprove: r,
    onReject: o,
  }) {
    let { action: l, status: d = "pending", hash: c } = e;
    if (!l) return null;
    let u = (e) => a.find((t) => t.id === e),
      m = { status: d, hash: c, labels: i, explorerUrl: s, onReject: o };
    if ("swap" === l.kind) {
      let e = u(l.from),
        a = u(l.to);
      return e && a
        ? (0, t.jsx)(Q, {
            ...m,
            from: e,
            to: a,
            amountIn: l.amountIn,
            onApprove: r,
          })
        : null;
    }
    let p = u(l.token);
    return p
      ? "send" === l.kind
        ? (0, t.jsx)(L, {
            ...m,
            token: p,
            amount: l.amount,
            recipient: l.recipient,
            contact: n.find((e) => e.id === l.recipient),
            onApprove: () => r(),
          })
        : (0, t.jsx)(w, {
            ...m,
            token: p,
            amount: l.amount,
            spender: l.spender,
            spenderName: l.spenderName,
            onApprove: () => r(),
          })
      : null;
  }
  var Z = e.i(42143);
  function W({ running: e }) {
    return (0, t.jsx)("span", {
      className: "grid size-4 shrink-0 place-items-center",
      children: (0, t.jsx)(a.AnimatePresence, {
        mode: "popLayout",
        initial: !1,
        children: e
          ? (0, t.jsx)(
              n.motion.span,
              {
                exit: { opacity: 0, transition: { duration: 0.1 } },
                className:
                  "size-3 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground motion-reduce:animate-none",
              },
              "spin",
            )
          : (0, t.jsx)(
              n.motion.span,
              {
                initial: { scale: 0.4, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                transition: l.SPRING_SWAP,
                className:
                  "grid size-4 place-items-center rounded-full bg-foreground text-background",
                children: (0, t.jsx)(x.Check, {
                  className: "size-2.5",
                  strokeWidth: 3,
                  "aria-hidden": "true",
                }),
              },
              "done",
            ),
      }),
    });
  }
  function V({ steps: e }) {
    let a = (0, i.useReducedMotion)();
    return e?.length
      ? (0, t.jsx)("ol", {
          className: "grid min-w-0 gap-1.5",
          children: e.map((e) => {
            let i = "running" === e.state;
            return (0, t.jsxs)(
              n.motion.li,
              {
                initial: a ? { opacity: 0 } : { opacity: 0, y: 4 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.25, ease: l.EASE_OUT },
                className: "flex min-w-0 items-center gap-2 text-xs",
                children: [
                  (0, t.jsx)(W, { running: i }),
                  (0, t.jsx)("span", {
                    className: (0, d.cn)(
                      "shrink-0 font-medium transition-colors duration-300",
                      i ? "text-muted-foreground" : "text-foreground",
                    ),
                    children: e.label,
                  }),
                  e.detail
                    ? (0, t.jsx)("span", {
                        className: "min-w-0 truncate text-muted-foreground",
                        children: e.detail,
                      })
                    : null,
                ],
              },
              e.label,
            );
          }),
        })
      : null;
  }
  function H({ variant: e = "mint", className: a }) {
    return (0, t.jsx)(Z.TeammateAvatar, {
      variant: e,
      animated: !0,
      className: (0, d.cn)("size-7", a),
    });
  }
  function F({ text: e }) {
    let a = (0, i.useReducedMotion)();
    return (0, t.jsx)(n.motion.div, {
      initial: a ? { opacity: 0 } : { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, ease: l.EASE_OUT },
      className:
        "ml-auto max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-lg bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground",
      children: e,
    });
  }
  function q({ text: e, stream: a }) {
    let s = (0, i.useReducedMotion)();
    if (!a || s)
      return (0, t.jsx)("p", {
        className: "text-sm leading-relaxed text-foreground",
        children: e,
      });
    let r = e.split(" ");
    return (0, t.jsxs)("p", {
      className: "text-sm leading-relaxed text-foreground",
      children: [
        (0, t.jsx)("span", { className: "sr-only", children: e }),
        (0, t.jsx)("span", {
          "aria-hidden": "true",
          children: r.map((e, a) =>
            (0, t.jsxs)(
              n.motion.span,
              {
                initial: { opacity: 0, filter: "blur(4px)" },
                animate: { opacity: 1, filter: "blur(0px)" },
                transition: {
                  duration: 0.3,
                  ease: l.EASE_OUT,
                  delay: 0.022 * a,
                },
                children: [e, a < r.length - 1 ? " " : ""],
              },
              a,
            ),
          ),
        }),
      ],
    });
  }
  function K({ label: e }) {
    let a = (0, i.useReducedMotion)();
    return (0, t.jsxs)("span", {
      className: "flex h-7 items-center gap-1 text-sm text-muted-foreground",
      children: [
        e,
        [0, 1, 2].map((e) =>
          (0, t.jsx)(
            n.motion.span,
            {
              "aria-hidden": "true",
              className: "size-1 rounded-full bg-muted-foreground",
              animate: a ? void 0 : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] },
              transition: { duration: 0.9, repeat: 1 / 0, delay: 0.15 * e },
            },
            e,
          ),
        ),
      ],
    });
  }
  function J({ delay: e, children: t }) {
    let [a, n] = (0, s.useState)(e <= 0);
    return (
      (0, s.useEffect)(() => {
        if (a) return;
        let t = setTimeout(() => n(!0), 1e3 * e);
        return () => clearTimeout(t);
      }, [e, a]),
      a ? t : null
    );
  }
  function X({ message: e, stream: a, thinkingLabel: s, card: r }) {
    let o = (0, i.useReducedMotion)(),
      d = a && !o ? 0.022 * e.text.split(" ").length + 0.15 : 0;
    return (0, t.jsxs)(n.motion.div, {
      initial: o ? { opacity: 0 } : { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, ease: l.EASE_OUT },
      className: "flex min-w-0 gap-3",
      children: [
        (0, t.jsx)(H, {}),
        (0, t.jsxs)("div", {
          className: "flex min-w-0 flex-1 flex-col gap-3 pt-1",
          children: [
            e.working && !e.steps?.length ? (0, t.jsx)(K, { label: s }) : null,
            (0, t.jsx)(V, { steps: e.steps }),
            e.text ? (0, t.jsx)(q, { text: e.text, stream: a }) : null,
            r && !e.working ? (0, t.jsx)(J, { delay: d, children: r }) : null,
          ],
        }),
      ],
    });
  }
  var _ = e.i(375775),
    $ = e.i(957618);
  let ee = { swap: p.ArrowLeftRight, send: h.Send, approve: m.ShieldCheck };
  function et({ labels: e, suggestions: a, disabled: s, onPick: r }) {
    let o = (0, i.useReducedMotion)(),
      d = (0, $.useHoverCapable)(),
      c = (e) => ({
        initial: o
          ? { opacity: 0 }
          : { opacity: 0, y: 12, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: { duration: 0.5, ease: l.EASE_OUT, delay: e },
      });
    return (0, t.jsxs)("div", {
      className: "flex flex-1 flex-col justify-center py-8 sm:py-10",
      children: [
        (0, t.jsx)(n.motion.div, {
          ...c(0),
          children: (0, t.jsx)(H, { className: "size-12" }),
        }),
        (0, t.jsx)(n.motion.h1, {
          ...c(0.06),
          className: "mt-6 text-balance text-3xl font-medium text-foreground",
          children: e.greeting,
        }),
        (0, t.jsx)(n.motion.p, {
          ...c(0.12),
          className:
            "mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground",
          children: e.greetingBody,
        }),
        (0, t.jsx)("p", { className: "sr-only", children: e.suggestions }),
        (0, t.jsx)("ul", {
          className: "mt-8 grid gap-3 sm:grid-cols-3",
          children: a.map((e, a) => {
            let i = ee[e.kind];
            return (0, t.jsxs)(
              n.motion.li,
              {
                ...c(0.2 + 0.06 * a),
                whileHover: !d || o || s ? void 0 : "hover",
                className:
                  "group relative rounded-3xl border border-border bg-background p-4 transition-colors duration-300 hover:border-foreground/25 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
                children: [
                  (0, t.jsxs)(n.motion.div, {
                    variants: { hover: { y: -2 } },
                    transition: l.SPRING_SWAP,
                    className:
                      "grid h-full grid-cols-[auto_1fr_auto] items-center gap-3 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-0",
                    children: [
                      (0, t.jsx)("span", {
                        className:
                          "grid size-9 place-items-center rounded-full bg-muted sm:col-start-1 sm:row-start-1",
                        children: (0, t.jsx)(i, {
                          className: "size-4",
                          "aria-hidden": "true",
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "min-w-0 sm:col-span-2 sm:row-start-2 sm:mt-6",
                        children: [
                          (0, t.jsx)("p", {
                            className: "text-sm font-medium text-foreground",
                            children: e.title,
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-1 truncate text-xs text-muted-foreground",
                            children: e.prompt,
                          }),
                        ],
                      }),
                      (0, t.jsx)(n.motion.span, {
                        variants: { hover: { x: 2, y: -2, opacity: 1 } },
                        initial: { opacity: 0.4 },
                        transition: l.SPRING_SWAP,
                        className:
                          "text-muted-foreground sm:col-start-2 sm:row-start-1",
                        children: (0, t.jsx)(_.ArrowUpRight, {
                          className: "size-4",
                          "aria-hidden": "true",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsx)(f.Button, {
                    type: "button",
                    variant: "plain",
                    "aria-label": e.prompt,
                    disabled: s,
                    onClick: () => r(e.prompt),
                    whileHover: void 0,
                    whileTap: void 0,
                    className:
                      "absolute inset-0 size-full outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                  }),
                ],
              },
              e.prompt,
            );
          }),
        }),
      ],
    });
  }
  let ea = 0,
    en = () => ((ea += 1), `m${Date.now().toString(36)}${ea}`);
  function ei({
    initialMessages: e = E,
    tokens: m = C,
    contacts: p = I,
    labels: x,
    suggestions: h = T,
    walletAddress: g = "0x7a3d9e1fb2c4a5d6e7f8091a2b3c4d5e6f70b41c",
    network: f = "ethereum",
    explorerUrl: j = (e) => `https://etherscan.io/tx/${e}`,
    respond: y,
    onSign: N,
    waitForReceipt: b,
    onReject: M,
    className: v,
  }) {
    let A,
      w,
      k,
      S = { ...D, ...x },
      L = (0, i.useReducedMotion)() ?? !1,
      {
        messages: z,
        tokens: P,
        thinking: Y,
        ask: G,
        approve: Q,
        reject: Z,
      } = (function ({
        initialMessages: e,
        tokens: t,
        contacts: a,
        labels: n,
        respond: i,
        onSign: r,
        waitForReceipt: o,
        onReject: l,
      }) {
        let [d, c] = (0, s.useState)(e),
          [m, p] = (0, s.useState)(t),
          [x, h] = (0, s.useState)(!1),
          g = (0, s.useRef)(!0);
        (0, s.useEffect)(
          () => (
            (g.current = !0),
            () => {
              g.current = !1;
            }
          ),
          [],
        );
        let f = (e) => g.current && c((t) => [...t, e]),
          j = (e, t) =>
            g.current &&
            c((a) => a.map((a) => (a.id === e ? { ...a, ...t } : a))),
          y = async (e) => {
            if (!e.trim() || x) return;
            f({ id: en(), role: "user", text: e.trim() });
            let t = en();
            (f({ id: t, role: "agent", text: "", working: !0, steps: [] }),
              h(!0));
            try {
              let n = { tokens: m, contacts: a },
                s = i
                  ? await i(e, n)
                  : await R(500).then(() =>
                      (function (e, { tokens: t, contacts: a }) {
                        let n = e.trim(),
                          i = n.match(
                            /(?:swap|convert|trade)\s+([\d.]+)\s+(\w+)\s+(?:to|for|into)\s+(\w+)/i,
                          );
                        if (i) {
                          let e = U(t, i[2]),
                            a = U(t, i[3]),
                            n = Number.parseFloat(i[1]);
                          return e && a && e.id !== a.id
                            ? n > e.balance
                              ? {
                                  text: `You have ${O(e.balance)} ${e.symbol}, which isn’t enough for that swap.`,
                                }
                              : {
                                  text: `Here’s the best route I found for ${O(n)} ${e.symbol}. Review it and approve when you’re ready.`,
                                  steps: [
                                    {
                                      label: "Checked balance",
                                      detail: `${O(e.balance)} ${e.symbol} available`,
                                    },
                                    {
                                      label: "Compared 4 routes",
                                      detail: "Uniswap v3 · 0.05% pool",
                                    },
                                    {
                                      label: "Simulated swap",
                                      detail: "No reverts, 0.5% max slippage",
                                    },
                                  ],
                                  action: {
                                    kind: "swap",
                                    from: e.id,
                                    to: a.id,
                                    amountIn: n,
                                  },
                                }
                            : {
                                text: "I couldn’t find that pair in your wallet’s tokens.",
                              };
                        }
                        let s = n.match(
                          /(?:send|pay|transfer)\s+([\d.]+)\s+(\w+)\s+to\s+(\S+)/i,
                        );
                        if (s) {
                          let e = U(t, s[2]),
                            n = Number.parseFloat(s[1]),
                            i = s[3].replace(/[.,!?]$/, ""),
                            r = a.find(
                              (e) => e.name.toLowerCase() === i.toLowerCase(),
                            );
                          return e
                            ? r || (0, u.isRecipient)(i)
                              ? n > e.balance
                                ? {
                                    text: `You only have ${O(e.balance)} ${e.symbol} on ${e.network}.`,
                                  }
                                : {
                                    text: `Ready to send ${O(n)} ${e.symbol} to ${r?.name ?? i}. The address matches your saved contact.`,
                                    steps: [
                                      {
                                        label: r
                                          ? `Resolved ${r.name}`
                                          : "Checked address",
                                        detail: r
                                          ? (0, u.shortAddress)(r.address)
                                          : (0, u.shortAddress)(i),
                                      },
                                      {
                                        label: "Checked balance",
                                        detail: `${O(e.balance)} ${e.symbol} available`,
                                      },
                                      {
                                        label: "Simulated transfer",
                                        detail: "No reverts",
                                      },
                                    ],
                                    action: {
                                      kind: "send",
                                      token: e.id,
                                      amount: n,
                                      recipient: r?.id ?? i,
                                    },
                                  }
                              : {
                                  text: "That recipient doesn’t look like an address or ENS name.",
                                }
                            : { text: `I don’t see ${s[2]} in your wallet.` };
                        }
                        let r = n.match(
                          /approve\s+([\d.]+)\s+(\w+)(?:\s+for\s+(\w+))?/i,
                        );
                        if (r) {
                          let e = U(t, r[2]);
                          if (!e)
                            return {
                              text: `I don’t see ${r[2]} in your wallet.`,
                            };
                          let a = r[3] ?? "Uniswap";
                          return {
                            text: `This lets ${a} spend up to ${O(Number.parseFloat(r[1]))} ${e.symbol}. I capped it at the exact amount instead of unlimited.`,
                            steps: [
                              {
                                label: "Verified spender",
                                detail: `${a} router`,
                              },
                              {
                                label: "Read current allowance",
                                detail: `0 ${e.symbol}`,
                              },
                            ],
                            action: {
                              kind: "approve",
                              token: e.id,
                              amount: Number.parseFloat(r[1]),
                              spender:
                                "0x3fC91A3afd70395Cd496C647d5a6CC9D4B2b7FAD",
                              spenderName: a,
                            },
                          };
                        }
                        return {
                          text: "I can swap tokens, send to a contact or address, and set token approvals. Try “Swap 0.5 ETH to USDC”.",
                        };
                      })(e, n),
                    ),
                r = s.steps ?? [];
              for (let e = 0; e < r.length; e += 1) {
                let a = r
                  .slice(0, e + 1)
                  .map((t, a) => ({
                    ...t,
                    state: a === e ? "running" : "done",
                  }));
                (j(t, { steps: a }), await R(520));
              }
              j(t, {
                working: !1,
                steps: r.map((e) => ({ ...e, state: "done" })),
                text: s.text,
                action: s.action,
                status: s.action ? "pending" : void 0,
              });
            } catch {
              j(t, { working: !1, text: n.failedReply });
            } finally {
              g.current && h(!1);
            }
          },
          N = (e) => m.find((t) => t.id === e),
          b = async (e, t = {}) => {
            let i = d.find((t) => t.id === e);
            if (i?.role !== "agent" || !i.action) return;
            let { action: s } = i;
            j(e, { status: "signing" });
            try {
              let { hash: i } = r
                ? await r(s, t)
                : await R(1300).then(() => ({
                    hash: ((e) => {
                      let t = 0x811c9dc5,
                        a = "0x";
                      for (let n = 0; n < 64; n += 1)
                        ((t ^= e.charCodeAt(n % e.length) + n),
                          (a += (
                            15 & (t = Math.imul(t, 0x1000193) >>> 0)
                          ).toString(16)));
                      return a;
                    })(e),
                  }));
              (j(e, { status: "submitted", hash: i }),
                await (o ? o(i) : R(1800)),
                j(e, { status: "confirmed" }));
              let l = ((e, t) => {
                if ("swap" === e.kind) {
                  let a = N(e.from),
                    n = N(e.to);
                  if (!a || !n) return "";
                  let i =
                    t.amountOut ?? (0, u.quoteSwap)(a, n, e.amountIn).amountOut;
                  return (
                    p((t) =>
                      t.map((t) =>
                        t.id === a.id
                          ? { ...t, balance: t.balance - e.amountIn }
                          : t.id === n.id
                            ? { ...t, balance: t.balance + i }
                            : t,
                      ),
                    ),
                    `You swapped ${(0, u.tradeAmount)(e.amountIn, a.precision)} ${a.symbol} for ${(0, u.tradeAmount)(i, n.precision)} ${n.symbol}.`
                  );
                }
                let n = N(e.token);
                if (!n) return "";
                if ("send" === e.kind) {
                  p((t) =>
                    t.map((t) =>
                      t.id === n.id
                        ? { ...t, balance: t.balance - e.amount }
                        : t,
                    ),
                  );
                  let t = a.find((t) => t.id === e.recipient);
                  return `${(0, u.tradeAmount)(e.amount, n.precision)} ${n.symbol} is on its way to ${t?.name ?? (0, u.shortAddress)(e.recipient)}.`;
                }
                return `${e.spenderName} can now spend up to ${(0, u.tradeAmount)(e.amount, n.precision)} ${n.symbol}.`;
              })(s, t);
              f({ id: en(), role: "agent", text: n.confirmedReply(s, l) });
            } catch {
              j(e, { status: "failed" });
            }
          };
        return {
          messages: d,
          tokens: m,
          thinking: x,
          ask: y,
          approve: b,
          reject: (e) => {
            let t = d.find((t) => t.id === e);
            t?.role === "agent" &&
              t.action &&
              (j(e, { status: "rejected" }),
              l?.(t.action),
              f({ id: en(), role: "agent", text: n.declinedReply }));
          },
        };
      })({
        initialMessages: e,
        tokens: m,
        contacts: p,
        labels: S,
        respond: y,
        onSign: N,
        waitForReceipt: b,
        onReject: M,
      }),
      [W] = (0, s.useState)(() => new Set(e.map((e) => e.id))),
      V = P.reduce((e, t) => e + t.balance * t.usdPrice, 0),
      {
        scroller: q,
        content: K,
        pin: J,
      } = ((A = (0, s.useRef)(null)),
      (w = (0, s.useRef)(null)),
      (k = (0, s.useRef)(!0)),
      (0, s.useEffect)(() => {
        let e = A.current,
          t = w.current;
        if (!e || !t) return;
        let a = () => {
            k.current = e.scrollHeight - e.scrollTop - e.clientHeight < 80;
          },
          n = t.offsetHeight,
          i = new ResizeObserver(() => {
            let a = t.offsetHeight > n;
            ((n = t.offsetHeight),
              a &&
                k.current &&
                e.scrollTo({
                  top: e.scrollHeight,
                  behavior: L ? "auto" : "smooth",
                }));
          });
        return (
          e.addEventListener("scroll", a, { passive: !0 }),
          i.observe(t),
          () => {
            (e.removeEventListener("scroll", a), i.disconnect());
          }
        );
      }, [L]),
      {
        scroller: A,
        content: w,
        pin: () => {
          k.current = !0;
        },
      }),
      _ = (e) => {
        (J(), G(e));
      },
      $ = 0 === z.length;
    return (0, t.jsxs)("div", {
      className: (0, d.cn)("flex h-dvh w-full flex-col bg-background", v),
      children: [
        (0, t.jsxs)("header", {
          className: "flex h-16 shrink-0 items-center gap-3 px-4 sm:px-6",
          children: [
            (0, t.jsx)(H, { className: "size-8" }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)("p", {
                  className: "text-sm font-medium text-foreground",
                  children: S.agentName,
                }),
                (0, t.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: S.agentStatus,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "flex items-center gap-2 rounded-full bg-muted py-1 pr-3 pl-1 text-sm",
              children: [
                (0, t.jsx)(c.CryptoNetworkIcon, {
                  network: f,
                  className: "size-6",
                }),
                (0, t.jsx)("span", {
                  className:
                    "hidden font-mono text-xs text-muted-foreground sm:inline",
                  children: (0, u.shortAddress)(g),
                }),
                (0, t.jsx)("span", {
                  className: "font-medium text-foreground tabular-nums",
                  children: (0, t.jsx)(r.DigitSwap, {
                    value: (0, u.tradeUsd)(V),
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("div", {
          ref: q,
          className: "min-h-0 flex-1 overflow-x-hidden overflow-y-auto",
          children: (0, t.jsx)("div", {
            ref: K,
            role: "log",
            "aria-live": "polite",
            className:
              "mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 sm:px-8",
            children: (0, t.jsx)(a.AnimatePresence, {
              mode: "wait",
              initial: !1,
              children: $
                ? (0, t.jsx)(
                    n.motion.div,
                    {
                      exit: { opacity: 0, transition: { duration: 0.15 } },
                      className: "flex flex-1 flex-col",
                      children: (0, t.jsx)(et, {
                        labels: S,
                        suggestions: h,
                        disabled: Y,
                        onPick: _,
                      }),
                    },
                    "welcome",
                  )
                : (0, t.jsx)(
                    n.motion.div,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { duration: 0.2, ease: l.EASE_OUT },
                      className: "flex flex-col gap-6 py-8",
                      children: z.map((e) =>
                        "user" === e.role
                          ? (0, t.jsx)(F, { text: e.text }, e.id)
                          : (0, t.jsx)(
                              X,
                              {
                                message: e,
                                stream: !W.has(e.id),
                                thinkingLabel: S.thinking,
                                card: e.action
                                  ? (0, t.jsx)(B, {
                                      message: e,
                                      tokens: P,
                                      contacts: p,
                                      labels: S,
                                      explorerUrl: j,
                                      onApprove: (t) => Q(e.id, t),
                                      onReject: () => Z(e.id),
                                    })
                                  : void 0,
                              },
                              e.id,
                            ),
                      ),
                    },
                    "thread",
                  ),
            }),
          }),
        }),
        (0, t.jsx)("div", {
          className: "mx-auto w-full max-w-3xl px-4 pb-2 sm:px-8 sm:pb-3",
          children: (0, t.jsx)(o.AgentChatPill, {
            models: [],
            showOptions: !1,
            allowFileUpload: !1,
            placeholder: S.placeholder,
            status: Y ? "streaming" : "ready",
            onSubmit: ({ text: e }) => _(e),
            className: "max-w-none",
          }),
        }),
      ],
    });
  }
  e.s(
    [
      "CryptoAgentChatPreview",
      0,
      function () {
        return (0, t.jsx)(ei, { className: "h-[46rem]" });
      },
    ],
    415655,
  );
}
