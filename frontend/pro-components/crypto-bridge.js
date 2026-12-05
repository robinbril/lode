// Module 793974
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(88653),
    n = e.i(532181),
    i = e.i(772328),
    r = e.i(271645),
    s = e.i(237581),
    o = e.i(647163),
    l = e.i(252900);
  let d = {
      title: "Bridge",
      from: "From",
      to: "To",
      flip: "Switch tokens",
      max: "Max",
      myWallet: "My wallet",
      sendTo: "Send to",
      recipientLabel: "Recipient on the destination network",
      recipientPlaceholder: "Address or ENS name",
      invalidRecipient: "Enter a valid address or .eth name",
      contacts: "Contacts",
      route: "Route",
      routes: "Choose a route",
      rate: "Rate",
      minimumReceived: "Minimum received",
      fee: "Fee",
      arrivesIn: "Arrives in",
      enterAmount: "Enter an amount",
      enterRecipient: "Enter a recipient",
      insufficient: (e) => `Not enough ${e}`,
      bridge: (e, t) => `Bridge to ${e} on ${t}`,
      swap: (e) => `Swap to ${e}`,
      signing: "Confirm in wallet",
      failed: "The bridge didn’t go through. Your funds didn’t move.",
      stages: {
        sign: "Sign in wallet",
        sent: "Source confirmation",
        relay: "Relaying",
        received: "Received",
      },
      stageDetail: {
        sign: () => "Approve the transfer in your wallet",
        sent: (e) => `Waiting for ${e} to confirm`,
        relay: () => "The solver is filling your transfer",
        received: (e) => `Delivered on ${e}`,
      },
      timeLeft: "left",
      received: (e, t, a) => `${e} arrived on ${t} for ${a}`,
      viewTx: "View on explorer",
      again: "Bridge again",
    },
    c = [
      {
        id: "relay",
        name: "Relay",
        etaSeconds: 18,
        feeUsd: 0.92,
        feeRate: 6e-4,
        tag: "Fastest",
      },
      {
        id: "across",
        name: "Across",
        etaSeconds: 75,
        feeUsd: 0.41,
        feeRate: 4e-4,
        tag: "Cheapest",
      },
      {
        id: "stargate",
        name: "Stargate",
        etaSeconds: 180,
        feeUsd: 1.1,
        feeRate: 6e-4,
      },
    ],
    u = (e) => (e < 60 ? `~${e}s` : `~${Math.round(e / 60)} min`);
  function m(e, t, a, n) {
    let i = e.symbol !== t.symbol,
      r = n * e.usdPrice,
      s = n > 0 ? r * a.feeRate + a.feeUsd + (i ? 0.003 * r : 0) : 0,
      o = Math.max(0, (r - s) / t.usdPrice);
    return {
      swapping: i,
      amountOut: o,
      feeUsd: s,
      rate: e.usdPrice / t.usdPrice,
      minimumReceived: i ? o * (1 - l.CRYPTO_TRADE_SLIPPAGE) : o,
    };
  }
  var x = e.i(635416),
    p = e.i(824524),
    h = e.i(349130),
    f = e.i(504256);
  function g({
    label: e,
    network: i,
    aside: r,
    amount: o,
    token: l,
    footer: d,
    children: c,
  }) {
    return (0, t.jsxs)("div", {
      className:
        "rounded-3xl border border-border bg-background px-5 pt-3.5 pb-4 transition-colors focus-within:border-foreground/30",
      children: [
        (0, t.jsxs)("div", {
          className: "flex h-7 items-center justify-between gap-3",
          children: [
            (0, t.jsxs)("span", {
              className:
                "flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground",
              children: [
                e,
                (0, t.jsx)("span", { "aria-hidden": "true", children: "·" }),
                (0, t.jsx)(a.AnimatePresence, {
                  mode: "popLayout",
                  initial: !1,
                  children: (0, t.jsxs)(
                    n.motion.span,
                    {
                      initial: { opacity: 0, y: 6, filter: "blur(4px)" },
                      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                      exit: { opacity: 0, y: -6, filter: "blur(4px)" },
                      transition: s.SPRING_SWAP,
                      className: "flex items-center gap-1.5 text-foreground",
                      children: [
                        (0, t.jsx)(f.CryptoNetworkIcon, {
                          network: i.id,
                          className: "size-4",
                        }),
                        i.name,
                      ],
                    },
                    i.id,
                  ),
                }),
              ],
            }),
            r,
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-2 flex items-center gap-3",
          children: [
            (0, t.jsx)("div", { className: "min-w-0 flex-1", children: o }),
            l,
          ],
        }),
        (0, t.jsx)("div", {
          className:
            "mt-2 flex min-h-6 items-center justify-between gap-3 text-xs text-muted-foreground tabular-nums",
          children: d,
        }),
        c,
      ],
    });
  }
  var b = e.i(477132),
    v = e.i(716327),
    j = e.i(270904),
    y = e.i(784046);
  function N({ contact: e }) {
    return (0, t.jsx)("span", {
      className:
        "grid size-5 shrink-0 place-items-center overflow-hidden rounded-full bg-muted",
      children: e?.avatar
        ? (0, t.jsx)("img", {
            src: e.avatar,
            alt: "",
            width: 20,
            height: 20,
            className: "size-full object-cover",
          })
        : (0, t.jsx)(j.Wallet, { className: "size-3", "aria-hidden": "true" }),
    });
  }
  let k = (e, t) =>
      e.find(
        (e) =>
          e.name.toLowerCase() === t.trim().toLowerCase() ||
          e.address.toLowerCase() === t.trim().toLowerCase(),
      ),
    w = (e, t, a) =>
      t.trim() ? (k(e, t)?.name ?? (0, l.shortAddress)(t.trim())) : a.myWallet;
  function T({
    value: e,
    contacts: a,
    labels: r,
    open: o,
    controls: l,
    onToggle: d,
  }) {
    let c = (0, i.useReducedMotion)(),
      u = e.trim() ? k(a, e) : void 0;
    return (0, t.jsxs)(p.Button, {
      type: "button",
      variant: "secondary",
      "aria-expanded": o,
      "aria-controls": l,
      "aria-label": `${r.sendTo}: ${w(a, e, r)}`,
      onClick: d,
      className: "h-7 gap-1.5 pr-2 pl-1 text-xs font-medium",
      children: [
        (0, t.jsx)(N, { contact: u }),
        w(a, e, r),
        (0, t.jsx)(n.motion.span, {
          animate: { rotate: 180 * !!o },
          transition: c ? { duration: 0 } : s.SPRING_SWAP,
          className: "flex text-muted-foreground",
          children: (0, t.jsx)(v.ChevronDown, {
            className: "size-3.5",
            "aria-hidden": "true",
          }),
        }),
      ],
    });
  }
  function A({ value: e, contacts: a, labels: n, onChange: i, onDone: s }) {
    let [d, c] = (0, r.useState)(!1),
      u = d && "" !== e.trim() && !(0, l.isRecipient)(e),
      m = [
        { id: "self", value: "", label: n.myWallet },
        ...a.map((e) => ({
          id: e.id,
          value: e.name,
          label: e.name,
          contact: e,
        })),
      ];
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-3 pt-3",
      children: [
        (0, t.jsx)(y.Input, {
          label: n.recipientLabel,
          value: e,
          onChange: i,
          onBlur: () => c(!0),
          onKeyDown: (t) => {
            "Enter" === t.key && (!e.trim() || (0, l.isRecipient)(e)) && s();
          },
          placeholder: n.recipientPlaceholder,
          autoComplete: "off",
          spellCheck: !1,
          leftIcon: (0, t.jsx)(b.AtSign, {}),
          error: u ? n.invalidRecipient : void 0,
          classNames: {
            label: "px-1 font-normal text-xs text-muted-foreground",
          },
        }),
        (0, t.jsxs)("div", {
          children: [
            (0, t.jsx)("p", { className: "sr-only", children: n.contacts }),
            (0, t.jsx)("ul", {
              className: "flex flex-wrap gap-1.5",
              children: m.map((n) => {
                let r = "" === n.value ? !e.trim() : k(a, e)?.id === n.id;
                return (0, t.jsx)(
                  "li",
                  {
                    children: (0, t.jsxs)(p.Button, {
                      type: "button",
                      variant: "outline",
                      "aria-pressed": r,
                      onClick: () => {
                        (i(n.value), c(!1), s());
                      },
                      className: (0, o.cn)(
                        "h-8 gap-1.5 bg-background pr-3 pl-1.5 text-xs",
                        r && "border-foreground/40",
                      ),
                      children: [
                        (0, t.jsx)(N, { contact: n.contact }),
                        n.label,
                      ],
                    }),
                  },
                  n.id,
                );
              }),
            }),
          ],
        }),
      ],
    });
  }
  var S = e.i(474544),
    C = e.i(364569),
    R = e.i(125071),
    P = e.i(551859);
  function E({
    routes: e,
    value: d,
    from: c,
    to: x,
    amountIn: f,
    labels: g,
    onChange: b,
  }) {
    let j = (0, i.useReducedMotion)(),
      y = (0, r.useId)(),
      [N, k] = (0, r.useState)(!1),
      w = m(c, x, d, f);
    return (0, t.jsxs)("div", {
      className: "px-2",
      children: [
        (0, t.jsxs)(p.Button, {
          type: "button",
          variant: "plain",
          onClick: () => k((e) => !e),
          "aria-expanded": N,
          "aria-controls": `${y}-routes`,
          whileHover: void 0,
          whileTap: void 0,
          className:
            "flex h-10 w-full items-center justify-between gap-3 text-sm text-muted-foreground",
          children: [
            (0, t.jsxs)("span", {
              className: "flex items-center gap-2",
              children: [
                (0, t.jsx)("span", {
                  className:
                    "grid size-6 place-items-center rounded-full bg-muted text-foreground",
                  children: (0, t.jsx)(C.Zap, {
                    className: "size-3.5",
                    "aria-hidden": "true",
                  }),
                }),
                (0, t.jsx)("span", {
                  className: "font-medium text-foreground",
                  children: d.name,
                }),
                (0, t.jsxs)("span", {
                  className: "flex items-center gap-1 tabular-nums",
                  children: [
                    (0, t.jsx)(S.Clock, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    }),
                    u(d.etaSeconds),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("span", {
              className: "flex items-center gap-1.5 tabular-nums",
              children: [
                f > 0
                  ? (0, t.jsx)(h.DigitSwap, {
                      value: (0, l.tradeUsd)(w.feeUsd),
                    })
                  : null,
                (0, t.jsx)(n.motion.span, {
                  animate: { rotate: 180 * !!N },
                  transition: j ? { duration: 0 } : s.SPRING_SWAP,
                  className: "flex",
                  children: (0, t.jsx)(v.ChevronDown, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)(a.AnimatePresence, {
          initial: !1,
          children: N
            ? (0, t.jsxs)(n.motion.div, {
                id: `${y}-routes`,
                variants: R.tradeRevealVariants,
                initial: "hidden",
                animate: "show",
                exit: "exit",
                className: "overflow-hidden",
                children: [
                  (0, t.jsxs)("fieldset", {
                    className: "pt-1 pb-2",
                    children: [
                      (0, t.jsx)("legend", {
                        className: "sr-only",
                        children: g.routes,
                      }),
                      (0, t.jsx)("div", {
                        className: "flex flex-col gap-1.5",
                        children: e.map((e) => {
                          let a = e.id === d.id,
                            i = m(c, x, e, f);
                          return (0, t.jsxs)(
                            "div",
                            {
                              className:
                                "relative flex items-center gap-3 rounded-2xl border border-border px-3 py-2.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                              children: [
                                a
                                  ? (0, t.jsx)(n.motion.span, {
                                      layoutId: j ? void 0 : `${y}-selected`,
                                      transition: s.SPRING_LAYOUT,
                                      "aria-hidden": "true",
                                      className:
                                        "pointer-events-none absolute -inset-px rounded-2xl border border-foreground/50",
                                    })
                                  : null,
                                (0, t.jsxs)("div", {
                                  className: "min-w-0 flex-1",
                                  children: [
                                    (0, t.jsxs)("p", {
                                      className:
                                        "flex items-center gap-2 text-sm font-medium text-foreground",
                                      children: [
                                        e.name,
                                        e.tag
                                          ? (0, t.jsx)("span", {
                                              className:
                                                "rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground",
                                              children: e.tag,
                                            })
                                          : null,
                                      ],
                                    }),
                                    (0, t.jsxs)("p", {
                                      className:
                                        "mt-0.5 text-xs text-muted-foreground tabular-nums",
                                      children: [
                                        u(e.etaSeconds),
                                        " · ",
                                        g.fee,
                                        " ",
                                        f > 0 ? (0, l.tradeUsd)(i.feeUsd) : "—",
                                      ],
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("span", {
                                  className: (0, o.cn)(
                                    "text-right text-sm font-medium tabular-nums transition-colors",
                                    a
                                      ? "text-foreground"
                                      : "text-muted-foreground",
                                  ),
                                  children: [
                                    (0, t.jsx)(h.DigitSwap, {
                                      value:
                                        f > 0
                                          ? (0, l.tradeAmount)(
                                              i.amountOut,
                                              x.precision,
                                            )
                                          : "0",
                                    }),
                                    " ",
                                    x.symbol,
                                  ],
                                }),
                                (0, t.jsx)(p.Button, {
                                  type: "button",
                                  variant: "plain",
                                  "aria-pressed": a,
                                  "aria-label": `${e.name}, ${u(e.etaSeconds)}`,
                                  onClick: () => b(e.id),
                                  whileHover: void 0,
                                  whileTap: void 0,
                                  className:
                                    "absolute inset-0 size-full outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                                }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("dl", {
                    className: "pb-1",
                    children: [
                      (0, t.jsxs)(P.TradeDetailRow, {
                        label: g.rate,
                        children: [
                          "1 ",
                          c.symbol,
                          " = ",
                          (0, l.tradeAmount)(w.rate, x.precision),
                          " ",
                          x.symbol,
                        ],
                      }),
                      (0, t.jsx)(P.TradeDetailRow, {
                        label: g.minimumReceived,
                        children:
                          f > 0
                            ? `${(0, l.tradeAmount)(w.minimumReceived, x.precision)} ${x.symbol}`
                            : "—",
                      }),
                    ],
                  }),
                ],
              })
            : null,
        }),
      ],
    });
  }
  function $({
    from: e,
    to: o,
    routes: d,
    route: c,
    networks: u,
    contacts: f,
    walletAddress: b,
    amount: v,
    recipient: j,
    labels: y,
    onAmountChange: N,
    onRecipientChange: w,
    onRouteChange: S,
    onPickToken: C,
    onFlip: I,
    onSubmit: D,
  }) {
    let O = (0, i.useReducedMotion)(),
      _ = (0, r.useId)(),
      [M, z] = (0, r.useState)(0),
      [U, L] = (0, r.useState)(!1),
      B = (0, l.parseAmount)(v),
      F = m(e, o, c, B),
      Y = B > e.balance,
      W = "" !== j.trim() && !(0, l.isRecipient)(j),
      G = B > 0 && !Y && !W && F.amountOut > 0,
      V = (e) => u.find((t) => t.id === e)?.name ?? e,
      q = e.network !== o.network;
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-3",
      children: [
        (0, t.jsxs)("div", {
          className: "relative flex flex-col gap-1.5",
          children: [
            (0, t.jsxs)("div", {
              className: "relative",
              children: [
                (0, t.jsx)(g, {
                  label: y.from,
                  network: { id: e.network, name: V(e.network) },
                  aside: (0, t.jsx)("span", {
                    className: "font-mono text-xs text-muted-foreground",
                    children: (0, l.shortAddress)(b),
                  }),
                  amount: (0, t.jsx)(P.TradeAmountInput, {
                    value: v,
                    onChange: (t) => N((0, l.sanitizeAmount)(t, e.precision)),
                    label: `${y.from} (${e.symbol} on ${V(e.network)})`,
                    invalid: Y,
                  }),
                  token: (0, t.jsx)(P.TradeTokenPill, {
                    token: e,
                    layoutId: `${_}-${e.id}`,
                    label: y.from,
                    onClick: () => C("from"),
                  }),
                  footer: (0, t.jsxs)(t.Fragment, {
                    children: [
                      (0, t.jsx)(h.DigitSwap, {
                        value: (0, l.tradeUsd)(B * e.usdPrice),
                      }),
                      (0, t.jsxs)("span", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, l.tradeAmount)(e.balance, e.precision),
                          " ",
                          e.symbol,
                          (0, t.jsx)(P.TradeMaxButton, {
                            label: y.max,
                            onClick: () => N(String(e.balance)),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, t.jsx)("div", {
                  className:
                    "absolute -bottom-6.25 left-1/2 z-10 -translate-x-1/2",
                  children: (0, t.jsx)(p.Button, {
                    type: "button",
                    size: "icon",
                    variant: "outline",
                    onClick: () => {
                      (z((e) => e + 1), I());
                    },
                    "aria-label": y.flip,
                    className:
                      "size-11 border-4 border-background bg-muted text-foreground hover:bg-muted",
                    children: (0, t.jsx)(n.motion.span, {
                      animate: { rotate: O ? 0 : 180 * M },
                      transition: s.SPRING_SWAP,
                      className: "flex",
                      children: (0, t.jsx)(x.ArrowDown, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    }),
                  }),
                }),
              ],
            }),
            (0, t.jsx)(g, {
              label: y.to,
              network: { id: o.network, name: V(o.network) },
              aside: (0, t.jsx)(T, {
                value: j,
                contacts: f,
                labels: y,
                open: U,
                controls: `${_}-recipient`,
                onToggle: () => L((e) => !e),
              }),
              amount: (0, t.jsx)(P.TradeAmountReadout, {
                value:
                  B > 0 ? (0, l.tradeAmount)(F.amountOut, o.precision) : "0",
                label: y.to,
              }),
              token: (0, t.jsx)(P.TradeTokenPill, {
                token: o,
                layoutId: `${_}-${o.id}`,
                label: y.to,
                onClick: () => C("to"),
              }),
              footer: (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsx)(h.DigitSwap, {
                    value: (0, l.tradeUsd)(F.amountOut * o.usdPrice),
                  }),
                  (0, t.jsxs)("span", {
                    children: [
                      y.minimumReceived,
                      " ",
                      B > 0
                        ? (0, l.tradeAmount)(F.minimumReceived, o.precision)
                        : "0",
                    ],
                  }),
                ],
              }),
              children: (0, t.jsx)(a.AnimatePresence, {
                initial: !1,
                children: U
                  ? (0, t.jsx)(n.motion.div, {
                      id: `${_}-recipient`,
                      variants: R.tradeRevealVariants,
                      initial: "hidden",
                      animate: "show",
                      exit: "exit",
                      className: "-mx-1 overflow-hidden px-1",
                      children: (0, t.jsx)(A, {
                        value: j,
                        contacts: f,
                        labels: y,
                        onChange: w,
                        onDone: () => L(!1),
                      }),
                    })
                  : null,
              }),
            }),
          ],
        }),
        (0, t.jsx)(E, {
          routes: d,
          value: c,
          from: e,
          to: o,
          amountIn: B,
          labels: y,
          onChange: S,
        }),
        (0, t.jsx)(p.StatefulButton, {
          type: "button",
          size: "lg",
          disabled: !G,
          onClick: () =>
            D({
              from: e.id,
              to: o.id,
              recipient: k(f, j)?.address ?? (j.trim() || b),
              route: c.id,
              amountIn: B,
              amountOut: F.amountOut,
              minimumReceived: F.minimumReceived,
            }),
          className: "h-12 w-full text-base",
          children: Y
            ? (0, t.jsx)(P.TradeCtaLabel, {
                kind: "insufficient",
                children: y.insufficient(e.symbol),
              })
            : B <= 0
              ? (0, t.jsx)(P.TradeCtaLabel, {
                  kind: "empty",
                  children: y.enterAmount,
                })
              : W
                ? (0, t.jsx)(P.TradeCtaLabel, {
                    kind: "recipient",
                    children: y.enterRecipient,
                  })
                : (0, t.jsx)(P.TradeCtaLabel, {
                    kind: `ready-${q}-${o.id}`,
                    children: q
                      ? y.bridge(o.symbol, V(o.network))
                      : y.swap(o.symbol),
                  }),
        }),
      ],
    });
  }
  var I = e.i(689664),
    D = e.i(482022),
    O = e.i(395925);
  let _ = { sign: 0, sent: 0.2, relay: 0.88, received: 1 };
  function M({ token: e, amount: r, network: o, live: l, done: d }) {
    let c = (0, i.useReducedMotion)();
    return (0, t.jsxs)("div", {
      className: "flex w-28 shrink-0 flex-col items-center text-center",
      children: [
        (0, t.jsxs)("span", {
          className: "relative grid size-14 place-items-center",
          children: [
            l && !c
              ? (0, t.jsx)(n.motion.span, {
                  "aria-hidden": "true",
                  className: "absolute inset-0 rounded-full bg-foreground/10",
                  animate: { scale: [1, 1.35], opacity: [0.9, 0] },
                  transition: {
                    duration: 1.4,
                    ease: s.EASE_OUT,
                    repeat: 1 / 0,
                  },
                })
              : null,
            (0, t.jsx)(f.CryptoTokenIcon, {
              symbol: e.symbol,
              network: e.network,
              className: "size-12",
            }),
            (0, t.jsx)(a.AnimatePresence, {
              children: d
                ? (0, t.jsx)(n.motion.span, {
                    initial: c ? { opacity: 0 } : { scale: 0, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    transition: s.SPRING_BOUNCE,
                    className:
                      "absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-foreground text-background ring-2 ring-background",
                    children: (0, t.jsx)(I.Check, {
                      className: "size-3",
                      strokeWidth: 3,
                      "aria-hidden": "true",
                    }),
                  })
                : null,
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className:
            "mt-2 whitespace-nowrap text-sm font-medium text-foreground tabular-nums",
          children: r,
        }),
        (0, t.jsx)("span", {
          className: "text-xs text-muted-foreground",
          children: o,
        }),
      ],
    });
  }
  function z({
    from: e,
    to: a,
    amountIn: r,
    amountOut: l,
    fromNetwork: d,
    toNetwork: c,
    stage: u,
    relayMs: m,
  }) {
    let x = (0, i.useReducedMotion)(),
      p = "relay" === u,
      h = "received" === u;
    return (0, t.jsxs)("div", {
      className: "flex items-start",
      children: [
        (0, t.jsx)(M, {
          token: e,
          amount: `−${r}`,
          network: d,
          live: "sign" === u || "sent" === u,
        }),
        (0, t.jsxs)("div", {
          className:
            "relative mt-7 h-0.5 flex-1 overflow-hidden rounded-full bg-border",
          children: [
            (0, t.jsx)(n.motion.span, {
              initial: !1,
              animate: { scaleX: _[u] },
              transition: x
                ? { duration: 0 }
                : p
                  ? { duration: m / 1e3, ease: "linear" }
                  : { duration: 0.6, ease: s.EASE_OUT },
              className: (0, o.cn)(
                "absolute inset-0 origin-left rounded-full transition-colors duration-500",
                h ? "bg-foreground" : "bg-foreground/35",
              ),
            }),
            p && !x
              ? [0, 1].map((e) =>
                  (0, t.jsx)(
                    n.motion.span,
                    {
                      "aria-hidden": "true",
                      className: "absolute inset-0",
                      initial: { x: "-30%" },
                      animate: { x: "100%" },
                      transition: {
                        duration: 1.2,
                        ease: s.EASE_IN_OUT,
                        repeat: 1 / 0,
                        delay: 0.6 * e,
                      },
                      children: (0, t.jsx)("span", {
                        className:
                          "absolute top-0 left-0 h-full w-1/4 rounded-full bg-gradient-to-r from-transparent via-foreground to-transparent",
                      }),
                    },
                    e,
                  ),
                )
              : null,
          ],
        }),
        (0, t.jsx)(M, {
          token: a,
          amount: `${h ? "+" : ""}${l}`,
          network: c,
          live: p,
          done: h,
        }),
      ],
    });
  }
  let U = ["sign", "sent", "relay", "received"];
  function L({ state: e }) {
    return (0, t.jsx)("span", {
      className: "grid size-5 shrink-0 place-items-center",
      children: (0, t.jsx)(a.AnimatePresence, {
        mode: "popLayout",
        initial: !1,
        children:
          "done" === e
            ? (0, t.jsx)(
                n.motion.span,
                {
                  initial: { scale: 0.4, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  transition: s.SPRING_SWAP,
                  className:
                    "grid size-5 place-items-center rounded-full bg-foreground text-background",
                  children: (0, t.jsx)(I.Check, {
                    className: "size-3",
                    strokeWidth: 3,
                    "aria-hidden": "true",
                  }),
                },
                "done",
              )
            : "running" === e
              ? (0, t.jsx)(
                  n.motion.span,
                  {
                    exit: { opacity: 0, transition: { duration: 0.1 } },
                    className:
                      "size-4 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground motion-reduce:animate-none",
                  },
                  "running",
                )
              : (0, t.jsx)(
                  "span",
                  { className: "size-2 rounded-full bg-border" },
                  "idle",
                ),
      }),
    });
  }
  function B({
    request: e,
    stage: d,
    hash: c,
    failed: u,
    startedAt: m,
    from: x,
    to: f,
    fromNetwork: g,
    toNetwork: b,
    recipient: v,
    relayMs: j,
    labels: y,
    explorerUrl: N,
    onReset: k,
  }) {
    let w = (0, i.useReducedMotion)(),
      T = "received" === d,
      A = (function (e) {
        let [t, a] = (0, r.useState)(() => Date.now());
        return (
          (0, r.useEffect)(() => {
            if (!e) return;
            let t = setInterval(() => a(Date.now()), 250);
            return () => clearInterval(t);
          }, [e]),
          t
        );
      })(!T && !u),
      S = U.indexOf(d),
      C = `${(0, l.tradeAmount)(e.amountIn, x.precision)} ${x.symbol}`,
      R = `${(0, l.tradeAmount)(e.amountOut, f.precision)} ${f.symbol}`,
      P = Math.max(0, Math.ceil((j - (A - (m.relay ?? A))) / 1e3));
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-5",
      children: [
        (0, t.jsx)("div", {
          className: "rounded-3xl border border-border px-3 pt-5 pb-4",
          children: (0, t.jsx)(z, {
            from: x,
            to: f,
            amountIn: C,
            amountOut: R,
            fromNetwork: g,
            toNetwork: b,
            stage: d,
            relayMs: j,
          }),
        }),
        (0, t.jsx)("ol", {
          className: "flex flex-col gap-3 px-2",
          "aria-live": "polite",
          children: U.map((e, a) => {
            let n,
              i =
                a < S || (T && a === S)
                  ? "done"
                  : a !== S || u
                    ? "idle"
                    : "running",
              r = m[e],
              s = m[U[a + 1]];
            return (0, t.jsxs)(
              "li",
              {
                "aria-current": "running" === i ? "step" : void 0,
                className: "flex items-center gap-3",
                children: [
                  (0, t.jsx)(L, { state: i }),
                  (0, t.jsxs)("div", {
                    className: "min-w-0 flex-1",
                    children: [
                      (0, t.jsx)("p", {
                        className: (0, o.cn)(
                          "text-sm font-medium transition-colors duration-300",
                          "idle" === i
                            ? "text-muted-foreground"
                            : "text-foreground",
                        ),
                        children: y.stages[e],
                      }),
                      (0, t.jsx)("p", {
                        className: "truncate text-xs text-muted-foreground",
                        children: y.stageDetail[e]("received" === e ? b : g),
                      }),
                    ],
                  }),
                  (0, t.jsx)("span", {
                    className:
                      "shrink-0 font-mono text-xs text-muted-foreground tabular-nums",
                    children:
                      "relay" === e && "running" === i
                        ? (0, t.jsxs)(t.Fragment, {
                            children: [
                              (0, t.jsx)(h.DigitSwap, { value: `${P}s` }),
                              " ",
                              y.timeLeft,
                            ],
                          })
                        : r && "received" !== e
                          ? ((n = Math.max(
                              0,
                              Math.round(((s ?? A) - r) / 1e3),
                            )),
                            `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`)
                          : null,
                  }),
                ],
              },
              e,
            );
          }),
        }),
        (0, t.jsx)(a.AnimatePresence, {
          initial: !1,
          children:
            T || u
              ? (0, t.jsxs)(n.motion.div, {
                  initial: w ? { opacity: 0 } : { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.35, ease: s.EASE_OUT },
                  className: "flex flex-col gap-3",
                  children: [
                    (0, t.jsx)("p", {
                      className: (0, o.cn)(
                        "px-2 text-sm",
                        u ? "text-destructive" : "text-foreground",
                      ),
                      children: u ? y.failed : y.received(R, b, v),
                    }),
                    (0, t.jsxs)("div", {
                      className: "grid grid-cols-2 gap-2",
                      children: [
                        c && N
                          ? (0, t.jsxs)(p.ButtonLink, {
                              href: N(c),
                              target: "_blank",
                              rel: "noreferrer",
                              variant: "outline",
                              className: "h-11 gap-1.5",
                              children: [
                                y.viewTx,
                                (0, t.jsx)(D.ExternalLink, {
                                  className: "size-3.5",
                                  "aria-hidden": "true",
                                }),
                              ],
                            })
                          : (0, t.jsx)("span", {}),
                        (0, t.jsxs)(p.Button, {
                          type: "button",
                          onClick: k,
                          className: "h-11 gap-1.5",
                          children: [
                            (0, t.jsx)(O.RotateCcw, {
                              className: "size-3.5",
                              "aria-hidden": "true",
                            }),
                            y.again,
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : null,
        }),
      ],
    });
  }
  var F = e.i(401750);
  let Y = (e) => new Promise((t) => setTimeout(t, e));
  function W({
    tokens: e = l.CRYPTO_TRADE_TOKENS,
    networks: u = l.CRYPTO_TRADE_NETWORKS,
    contacts: m = l.CRYPTO_TRADE_CONTACTS,
    routes: x = c,
    labels: p,
    pickerLabels: h,
    walletAddress: f = "0x7a3d9e1fb2c4a5d6e7f8091a2b3c4d5e6f70b41c",
    defaultFrom: g = "eth-ethereum",
    defaultTo: b = "usdc-base",
    explorerUrl: v = (e) => `https://etherscan.io/tx/${e}`,
    onBridge: j,
    waitForSource: y,
    waitForArrival: N,
    className: k,
  }) {
    let T = { ...d, ...p },
      A = { ...l.CRYPTO_TRADE_LABELS, ...h },
      S = (0, i.useReducedMotion)() ?? !1,
      [C, P] = (0, r.useState)(e),
      [E, I] = (0, r.useState)({ from: g, to: b }),
      [D, O] = (0, r.useState)(""),
      [_, M] = (0, r.useState)(""),
      [z, U] = (0, r.useState)(x[0]?.id ?? ""),
      [L, G] = (0, r.useState)(null),
      V = !j,
      {
        transfer: q,
        start: H,
        reset: K,
      } = (function ({ onBridge: e, waitForSource: t, waitForArrival: a }) {
        let [n, i] = (0, r.useState)(null),
          s = (0, r.useRef)(0);
        (0, r.useEffect)(
          () => () => {
            s.current += 1;
          },
          [],
        );
        let o = (e, t) => {
          e === s.current &&
            i((e) =>
              e
                ? {
                    ...e,
                    ...t,
                    startedAt: t.stage
                      ? { ...e.startedAt, [t.stage]: Date.now() }
                      : e.startedAt,
                  }
                : e,
            );
        };
        return {
          transfer: n,
          start: async (n, r) => {
            s.current += 1;
            let l = s.current;
            i({ request: n, stage: "sign", startedAt: { sign: Date.now() } });
            try {
              let { hash: i } = e
                ? await e(n)
                : await Y(1200).then(() => ({
                    hash: ((e) => {
                      let t = 0x811c9dc5,
                        a = "0x";
                      for (let n = 0; n < 64; n += 1)
                        ((t ^= e.charCodeAt(n % e.length) + n),
                          (a += (
                            15 & (t = Math.imul(t, 0x1000193) >>> 0)
                          ).toString(16)));
                      return a;
                    })(`${n.from}${n.to}${n.amountIn}`),
                  }));
              (o(l, { stage: "sent", hash: i }),
                await (t ? t(i) : Y(1400)),
                o(l, { stage: "relay" }),
                await (a ? a(i) : Y(5e3)),
                o(l, { stage: "received" }),
                l === s.current && r?.());
            } catch {
              o(l, { failed: !0 });
            }
          },
          reset: () => {
            ((s.current += 1), i(null));
          },
        };
      })({ onBridge: j, waitForSource: y, waitForArrival: N }),
      [Z, X] = (0, R.useMeasuredHeight)(),
      J = (e) => C.find((t) => t.id === e) ?? C[0],
      Q = (e) => u.find((t) => t.id === e)?.name ?? e,
      ee = J(E.from),
      et = J(E.to),
      ea = x.find((e) => e.id === z) ?? x[0],
      en = V ? 5e3 : 1e3 * ea.etaSeconds,
      ei = () => I((e) => ({ from: e.to, to: e.from }));
    return (0, t.jsxs)("section", {
      "aria-label": T.title,
      className: (0, o.cn)("w-full bg-background px-4 py-12 sm:py-16", k),
      children: [
        (0, t.jsxs)("div", {
          className: "mx-auto w-full max-w-md text-foreground",
          children: [
            (0, t.jsx)("h2", {
              className: "px-1 text-xl font-medium",
              children: T.title,
            }),
            (0, t.jsx)(n.motion.div, {
              animate: { height: X },
              transition: S ? { duration: 0 } : s.SPRING_PANEL,
              className: "mt-4",
              children: (0, t.jsx)("div", {
                ref: Z,
                children: (0, t.jsx)(a.AnimatePresence, {
                  mode: "popLayout",
                  initial: !1,
                  custom: S,
                  children: (0, t.jsx)(
                    n.motion.div,
                    {
                      custom: S,
                      variants: R.tradePaneVariants,
                      initial: "initial",
                      animate: "animate",
                      exit: "exit",
                      className: "p-px",
                      children: q
                        ? (0, t.jsx)(B, {
                            ...q,
                            from: J(q.request.from),
                            to: J(q.request.to),
                            fromNetwork: Q(J(q.request.from).network),
                            toNetwork: Q(J(q.request.to).network),
                            recipient: w(m, _, T),
                            relayMs: en,
                            labels: T,
                            explorerUrl: v,
                            onReset: K,
                          })
                        : (0, t.jsx)($, {
                            from: ee,
                            to: et,
                            routes: x,
                            route: ea,
                            networks: u,
                            contacts: m,
                            walletAddress: f,
                            amount: D,
                            recipient: _,
                            labels: T,
                            onAmountChange: O,
                            onRecipientChange: M,
                            onRouteChange: U,
                            onPickToken: G,
                            onFlip: ei,
                            onSubmit: (e) =>
                              H(e, () => {
                                if ((O(""), !V)) return;
                                let t = e.recipient === f;
                                P((a) =>
                                  a.map((a) =>
                                    a.id === e.from
                                      ? {
                                          ...a,
                                          balance: a.balance - e.amountIn,
                                        }
                                      : a.id === e.to && t
                                        ? {
                                            ...a,
                                            balance: a.balance + e.amountOut,
                                          }
                                        : a,
                                  ),
                                );
                              }),
                          }),
                    },
                    q ? "transfer" : "form",
                  ),
                }),
              }),
            }),
          ],
        }),
        (0, t.jsx)(F.CryptoTradeTokenPicker, {
          open: null !== L,
          onOpenChange: (e) => {
            e || G(null);
          },
          tokens: C,
          networks: u,
          selected: L ? E[L] : void 0,
          labels: A,
          onSelect: (e) => {
            L &&
              (e === ("from" === L ? E.to : E.from)
                ? ei()
                : I((t) => ({ ...t, [L]: e })),
              G(null));
          },
        }),
      ],
    });
  }
  e.s(
    [
      "CryptoBridgePreview",
      0,
      function () {
        return (0, t.jsx)(W, {});
      },
    ],
    793974,
  );
}
