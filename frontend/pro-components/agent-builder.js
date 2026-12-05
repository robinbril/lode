// Module 709074
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(271567),
    a = e.i(88653),
    i = e.i(532181),
    s = e.i(772328),
    r = e.i(271645),
    o = e.i(824524),
    l = e.i(237581),
    d = e.i(647163),
    c = e.i(856423),
    u = e.i(142757),
    m = e.i(927735),
    p = e.i(444327),
    h = e.i(566595),
    x = e.i(557657);
  let f = {
      name: "Customer support",
      description: "Clear answers. Thoughtful follow-ups.",
      instructions:
        "You are a helpful customer support assistant. Answer using the connected knowledge sources. Keep responses clear and concise. If you cannot verify an answer, say so and suggest contacting the support team. Ask for approval before taking actions that change customer data.",
      model: "balanced",
      sourceIds: ["help-center", "product-guide"],
      toolIds: ["search"],
      requireApproval: !0,
    },
    g = [
      {
        id: "balanced",
        label: "Balanced",
        description: "For everyday questions and multi-step tasks",
      },
      {
        id: "fast",
        label: "Fast",
        description: "For quick answers and simple tasks",
      },
      {
        id: "reasoning",
        label: "Reasoning",
        description: "For complex questions and careful analysis",
      },
    ],
    v = [
      {
        id: "help-center",
        name: "Help center",
        description: "Setup guides and common questions",
        icon: u.LifeBuoy,
      },
      {
        id: "product-guide",
        name: "Product handbook",
        description: "Features, plans, and workspace basics",
        icon: c.BookOpen,
      },
      {
        id: "tone-guide",
        name: "Voice & tone",
        description: "How we communicate with customers",
        icon: m.MessageSquareText,
      },
    ],
    b = [
      {
        id: "search",
        name: "Search knowledge",
        description: "Find relevant passages in connected sources",
        icon: h.Search,
      },
      {
        id: "lookup",
        name: "Look up an order",
        description: "Read order details from your connected system",
        icon: p.PackageSearch,
      },
      {
        id: "ticket",
        name: "Create support ticket",
        description: "Escalate an issue for a human to review",
        icon: x.Ticket,
      },
    ],
    y = ["What can you help me with?", "How do I invite a teammate?"];
  var j = e.i(226091),
    w = e.i(584026),
    k = e.i(112092),
    N = e.i(747925),
    S = e.i(784046),
    C = e.i(313786),
    A = e.i(872289);
  e.i(345538);
  var E = e.i(997659),
    M = e.i(356352),
    z = e.i(852141),
    I = e.i(939597),
    T = e.i(456420);
  let R = {
    name: "puzzle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
          key: "w46dr5",
        },
      ],
    ],
  };
  R.node;
  let L = (0, T.default)(R);
  function q({
    resources: e,
    selected: n,
    disabled: a,
    emptyLabel: r,
    onToggle: o,
  }) {
    let c = (0, s.useReducedMotion)();
    return e.length
      ? (0, t.jsx)("ul", {
          className: "divide-y divide-border rounded-2xl border border-border",
          children: e.map((e, s) => {
            let r = n.includes(e.id),
              u = e.icon ?? L;
            return (0, t.jsxs)(
              i.motion.li,
              {
                animate: { opacity: 1, y: 0 },
                className: "flex items-center gap-4 px-4 py-3.5",
                initial: !c && { opacity: 0, y: 6 },
                transition: {
                  duration: 0.3,
                  delay: c ? 0 : 0.04 * s,
                  ease: l.EASE_OUT,
                },
                children: [
                  (0, t.jsx)("span", {
                    className: (0, d.cn)(
                      "grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300",
                      r
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground",
                    ),
                    children: (0, t.jsx)(u, {
                      "aria-hidden": !0,
                      className: "size-4",
                      strokeWidth: 1.8,
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "min-w-0 flex-1",
                    children: [
                      (0, t.jsx)("p", {
                        className: "font-medium text-sm",
                        children: e.name,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-0.5 text-muted-foreground text-xs leading-relaxed",
                        children: e.description,
                      }),
                    ],
                  }),
                  (0, t.jsx)(C.Switch, {
                    ariaLabel: `Enable ${e.name}`,
                    checked: r,
                    disabled: a,
                    onCheckedChange: (t) => o(e.id, t),
                  }),
                ],
              },
              e.id,
            );
          }),
        })
      : (0, t.jsx)("p", {
          className:
            "rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground",
          children: r,
        });
  }
  let P = [
    { id: "instructions", label: "Instructions", icon: j.FileText },
    { id: "knowledge", label: "Knowledge", icon: c.BookOpen },
    { id: "tools", label: "Tools", icon: N.Wrench },
  ];
  function $({
    value: e,
    onChange: n,
    models: a,
    sources: i,
    tools: s,
    disabled: o,
  }) {
    let [l, d] = (0, r.useState)("instructions"),
      c = (0, r.useId)();
    return (0, t.jsxs)("div", {
      className: "min-w-0",
      children: [
        (0, t.jsxs)("div", {
          className:
            "mb-6 flex items-center gap-2 text-xs font-medium text-muted-foreground",
          children: [
            (0, t.jsx)(k.SlidersHorizontal, { size: 15 }),
            "Configuration",
          ],
        }),
        (0, t.jsxs)("fieldset", {
          disabled: o,
          className: "min-w-0 space-y-5",
          children: [
            (0, t.jsx)(S.Input, {
              label: "Agent name",
              value: e.name,
              maxLength: 80,
              onChange: (t) => n({ ...e, name: t }),
              className: "w-full",
            }),
            (0, t.jsx)(S.Input, {
              label: "Short description",
              value: e.description,
              maxLength: 160,
              onChange: (t) => n({ ...e, description: t }),
              className: "w-full",
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsx)("p", {
                  id: `${c}-model`,
                  className: "text-sm font-medium",
                  children: "Model",
                }),
                (0, t.jsxs)(E.AnimatedSelect, {
                  value: e.model,
                  disabled: o,
                  onValueChange: (t) => n({ ...e, model: t }),
                  children: [
                    (0, t.jsx)(I.AnimatedSelectTrigger, {
                      "aria-labelledby": `${c}-model`,
                      className: "mt-2 w-full",
                    }),
                    (0, t.jsx)(M.AnimatedSelectContent, {
                      children: a.map((e) =>
                        (0, t.jsx)(
                          z.AnimatedSelectItem,
                          {
                            value: e.id,
                            description: e.description,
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
            (0, t.jsx)(A.Tabs, {
              value: l,
              onValueChange: d,
              variant: "underline",
              children: (0, t.jsx)(A.TabsList, {
                "aria-label": "Agent configuration",
                className: "w-full gap-4",
                children: P.map(({ id: e, label: n, icon: a }, i) =>
                  (0, t.jsxs)(
                    A.TabsTrigger,
                    {
                      value: e,
                      id: `${c}-${e}`,
                      "aria-controls": `${c}-panel-${e}`,
                      tabIndex: l === e ? 0 : -1,
                      className:
                        "gap-2 px-1 text-xs focus-visible:outline-2 focus-visible:outline-ring",
                      onKeyDown: (e) => {
                        if (
                          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                            e.key,
                          )
                        )
                          return;
                        e.preventDefault();
                        let t =
                          P[
                            "Home" === e.key
                              ? 0
                              : "End" === e.key
                                ? P.length - 1
                                : (i +
                                    ("ArrowRight" === e.key ? 1 : -1) +
                                    P.length) %
                                  P.length
                          ];
                        (d(t.id),
                          document.getElementById(`${c}-${t.id}`)?.focus());
                      },
                      children: [(0, t.jsx)(a, { size: 14 }), n],
                    },
                    e,
                  ),
                ),
              }),
            }),
            (0, t.jsxs)("div", {
              className: "min-h-72",
              children: [
                (0, t.jsxs)("div", {
                  role: "tabpanel",
                  id: `${c}-panel-instructions`,
                  "aria-labelledby": `${c}-instructions`,
                  hidden: "instructions" !== l,
                  children: [
                    (0, t.jsxs)("label", {
                      className: "block text-sm font-medium",
                      children: [
                        "How should your agent behave?",
                        (0, t.jsx)("textarea", {
                          value: e.instructions,
                          onChange: (t) =>
                            n({ ...e, instructions: t.target.value }),
                          rows: 8,
                          maxLength: 12e3,
                          className:
                            "mt-3 w-full resize-y rounded-2xl border border-border bg-background px-4 py-3 text-sm font-normal leading-6 outline-none transition-colors focus:border-muted-foreground/40",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("p", {
                      className:
                        "mt-2 flex justify-between gap-3 text-xs text-muted-foreground",
                      children: [
                        (0, t.jsx)("span", {
                          children:
                            "Define its role, boundaries, and response style.",
                        }),
                        (0, t.jsxs)("span", {
                          className: "tabular-nums",
                          children: [
                            e.instructions.length.toLocaleString("en-US"),
                            "/12,000",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                ["knowledge", "tools"].map((a) => {
                  let r = "knowledge" === a,
                    d = r ? e.sourceIds : e.toolIds;
                  return (0, t.jsxs)(
                    "div",
                    {
                      role: "tabpanel",
                      id: `${c}-panel-${a}`,
                      "aria-labelledby": `${c}-${a}`,
                      hidden: l !== a,
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "mb-3 flex items-center justify-between text-xs text-muted-foreground",
                          children: [
                            (0, t.jsx)("span", {
                              children: r
                                ? "Choose what your agent knows"
                                : "Choose what your agent can do",
                            }),
                            (0, t.jsx)(D, { count: d.length }),
                          ],
                        }),
                        (0, t.jsx)(q, {
                          resources: r ? i : s,
                          selected: d,
                          disabled: o,
                          emptyLabel: `No ${r ? "sources" : "tools"} available.`,
                          onToggle: (t, a) => {
                            var i;
                            return (
                              (i = r ? "sourceIds" : "toolIds"),
                              void n({
                                ...e,
                                [i]: a
                                  ? [...e[i], t]
                                  : e[i].filter((e) => e !== t),
                              })
                            );
                          },
                        }),
                        !r &&
                          (0, t.jsxs)("div", {
                            className:
                              "mt-3 flex items-center gap-4 rounded-2xl border border-border px-4 py-3.5",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "grid size-9 shrink-0 place-items-center rounded-full bg-muted",
                                children: (0, t.jsx)(w.ShieldCheck, {
                                  "aria-hidden": !0,
                                  className: "size-4",
                                  strokeWidth: 1.8,
                                }),
                              }),
                              (0, t.jsxs)("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                  (0, t.jsx)("p", {
                                    className: "font-medium text-sm",
                                    children: "Ask before taking action",
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-0.5 text-muted-foreground text-xs leading-relaxed",
                                    children:
                                      "Require approval for actions that change data.",
                                  }),
                                ],
                              }),
                              (0, t.jsx)(C.Switch, {
                                ariaLabel: "Require approval for actions",
                                checked: e.requireApproval,
                                disabled: o,
                                onCheckedChange: (t) =>
                                  n({ ...e, requireApproval: t }),
                              }),
                            ],
                          }),
                      ],
                    },
                    a,
                  );
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function D({ count: e }) {
    let n = (0, s.useReducedMotion)();
    return (0, t.jsxs)("span", {
      className: "inline-flex items-center gap-1 tabular-nums",
      children: [
        (0, t.jsx)("span", {
          className: "relative inline-flex overflow-hidden",
          children: (0, t.jsx)(a.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: (0, t.jsx)(
              i.motion.span,
              {
                initial: { y: n ? 0 : "100%", opacity: 0 },
                animate: { y: 0, opacity: 1 },
                exit: { y: n ? 0 : "-100%", opacity: 0 },
                transition: { duration: 0.22, ease: l.EASE_OUT },
                children: e,
              },
              e,
            ),
          }),
        }),
        " ",
        "selected",
      ],
    });
  }
  var O = e.i(395925),
    V = e.i(96892),
    B = e.i(929272);
  function U({
    value: e,
    onChange: n,
    onSend: r,
    onStop: d,
    pending: c,
    disabled: u,
    sourceCount: m,
    toolCount: p,
  }) {
    let h = (0, s.useReducedMotion)();
    return (0, t.jsxs)("div", {
      className:
        "rounded-2xl border border-border p-3 transition-colors focus-within:border-muted-foreground/40",
      children: [
        (0, t.jsx)("textarea", {
          "aria-label": "Test message",
          className:
            "block max-h-40 min-h-12 w-full resize-none bg-transparent px-1 py-1 text-foreground text-sm leading-6 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60",
          disabled: c || u,
          onChange: (e) => n(e.target.value),
          onKeyDown: (e) => {
            "Enter" !== e.key ||
              e.shiftKey ||
              e.nativeEvent.isComposing ||
              (e.preventDefault(), r());
          },
          placeholder: "Ask a test question…",
          rows: 2,
          value: e,
        }),
        (0, t.jsxs)("div", {
          className: "mt-2 flex items-center justify-between gap-3",
          children: [
            (0, t.jsxs)("p", {
              className: "text-muted-foreground text-xs",
              children: [
                m,
                " ",
                1 === m ? "source" : "sources",
                " · ",
                p,
                " ",
                1 === p ? "tool" : "tools",
              ],
            }),
            (0, t.jsx)(a.AnimatePresence, {
              initial: !1,
              mode: "popLayout",
              children: (0, t.jsx)(
                i.motion.span,
                {
                  animate: { opacity: 1, scale: 1 },
                  className: "inline-flex",
                  exit: { opacity: 0, scale: h ? 1 : 0.6 },
                  initial: { opacity: 0, scale: h ? 1 : 0.6 },
                  transition: h ? { duration: 0 } : l.SPRING_SWAP,
                  children: c
                    ? (0, t.jsx)(o.Button, {
                        "aria-label": "Stop test",
                        onClick: d,
                        size: "icon",
                        variant: "outline",
                        children: (0, t.jsx)(B.Square, {
                          "aria-hidden": !0,
                          className: "size-3",
                        }),
                      })
                    : (0, t.jsx)(o.Button, {
                        "aria-label": "Send test message",
                        disabled: !e.trim() || u,
                        onClick: r,
                        size: "icon",
                        type: "button",
                        children: (0, t.jsx)(V.ArrowUp, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      }),
                },
                c ? "stop" : "send",
              ),
            }),
          ],
        }),
      ],
    });
  }
  function H({
    message: e,
    agentName: n,
    reveal: a = !1,
    onRevealProgress: o,
  }) {
    let c = (0, s.useReducedMotion)() ?? !1,
      u = "user" === e.role,
      m = (function (e, t, n) {
        let [a, i] = (0, r.useState)(() => (t ? 0 : 1 / 0)),
          s = e.split(/(\s+)/),
          o = (0, r.useRef)(n);
        return (
          (o.current = n),
          (0, r.useEffect)(() => {
            if (!t) return;
            let e = window.setInterval(() => {
              (i((t) => (t >= s.length ? (window.clearInterval(e), t) : t + 2)),
                o.current?.());
            }, 44);
            return () => window.clearInterval(e);
          }, [t, s.length]),
          t ? s.slice(0, a).join("") : e
        );
      })(e.content, a && !c, o);
    return (0, t.jsxs)(i.motion.div, {
      animate: { opacity: 1, y: 0, scale: 1 },
      className: (0, d.cn)(
        u
          ? "ml-auto w-fit max-w-[85%] origin-bottom-right rounded-2xl rounded-br-md bg-muted px-4 py-2.5"
          : "mr-6",
      ),
      initial: c ? { opacity: 0 } : { opacity: 0, y: 8, scale: u ? 0.96 : 1 },
      transition: { duration: c ? 0.15 : 0.28, ease: l.EASE_OUT },
      children: [
        u
          ? (0, t.jsx)("span", { className: "sr-only", children: "You: " })
          : (0, t.jsx)("p", {
              className: "mb-1.5 font-medium text-muted-foreground text-xs",
              children: n,
            }),
        (0, t.jsxs)("p", {
          className: "whitespace-pre-wrap break-words text-sm leading-6",
          children: [
            m,
            a && m.length < e.content.length
              ? (0, t.jsx)("span", {
                  "aria-hidden": !0,
                  className:
                    "ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse rounded-full bg-foreground/60",
                })
              : null,
          ],
        }),
      ],
    });
  }
  function _({ agentName: e }) {
    let n = (0, s.useReducedMotion)() ?? !1;
    return (0, t.jsxs)(i.motion.div, {
      animate: { opacity: 1, y: 0 },
      className: "mr-6",
      exit: { opacity: 0, transition: { duration: 0 } },
      initial: { opacity: 0, y: 6 * !n },
      transition: { duration: 0.2, ease: l.EASE_OUT },
      children: [
        (0, t.jsx)("p", {
          className: "mb-1.5 font-medium text-muted-foreground text-xs",
          children: e,
        }),
        (0, t.jsxs)("span", {
          className: "sr-only",
          children: [e, " is answering"],
        }),
        (0, t.jsx)("span", {
          "aria-hidden": !0,
          className:
            "inline-flex h-8 items-center gap-1 rounded-full bg-muted px-3",
          children: [0, 1, 2].map((e) =>
            (0, t.jsx)(
              i.motion.span,
              {
                animate: n ? { opacity: 0.6 } : { y: [0, -3, 0] },
                className: "size-1.5 rounded-full bg-muted-foreground",
                transition: n
                  ? { duration: 0 }
                  : {
                      duration: 0.9,
                      repeat: 1 / 0,
                      delay: 0.15 * e,
                      ease: "easeInOut",
                    },
              },
              e,
            ),
          ),
        }),
      ],
    });
  }
  function K({
    configuration: e,
    onTest: d,
    demo: c = !1,
    starterPrompts: u = y,
  }) {
    let [m, p] = (0, r.useState)([]),
      [h, x] = (0, r.useState)(""),
      [f, g] = (0, r.useState)(!1),
      [v, b] = (0, r.useState)(""),
      [j, w] = (0, r.useState)(-1),
      k = (0, r.useRef)(null),
      N = (0, r.useRef)(null),
      S = (0, s.useReducedMotion)(),
      C = e.name.trim() || "Agent";
    (0, r.useEffect)(() => () => k.current?.abort(), []);
    let A = (0, r.useCallback)(() => {
      N.current?.scrollTo({ top: N.current.scrollHeight });
    }, []);
    async function E(t = h, n = !1) {
      if (!t.trim() || k.current || !d) return;
      let a = n ? m : [...m, { role: "user", content: t.trim() }],
        i = new AbortController();
      ((k.current = i), p(a), x(""), g(!0), b(""));
      try {
        let t = await d({
          configuration: {
            ...e,
            sourceIds: [...e.sourceIds],
            toolIds: [...e.toolIds],
          },
          messages: a,
          signal: i.signal,
        });
        if (!i.signal.aborted) {
          if (!t.trim()) throw Error("Empty response");
          (p([...a, { role: "assistant", content: t }]), w(a.length));
        }
      } catch {
        i.signal.aborted || b("The test couldn’t finish. Try again.");
      } finally {
        k.current === i && ((k.current = null), g(!1));
      }
    }
    function M() {
      (k.current?.abort(), (k.current = null), g(!1));
    }
    return (
      (0, r.useEffect)(() => {
        (m.length || f) && A();
      }, [m, f, A]),
      (0, t.jsxs)("section", {
        "aria-label": "Agent test chat",
        className:
          "flex min-h-128 flex-col rounded-3xl border border-border bg-background p-4 sm:p-5 lg:h-full",
        children: [
          (0, t.jsxs)("header", {
            className: "flex items-center justify-between gap-3 px-1 pb-4",
            children: [
              (0, t.jsxs)("div", {
                className: "flex min-w-0 items-center gap-3",
                children: [
                  (0, t.jsxs)("span", {
                    className:
                      "relative grid size-9 shrink-0 place-items-center rounded-full bg-muted",
                    children: [
                      (0, t.jsx)(n.Bot, {
                        "aria-hidden": !0,
                        className: "size-4.5",
                      }),
                      f && !S
                        ? (0, t.jsx)(i.motion.span, {
                            animate: {
                              opacity: [0.4, 0, 0.4],
                              scale: [1, 1.5, 1],
                            },
                            "aria-hidden": !0,
                            className:
                              "absolute inset-0 rounded-full border border-foreground/30",
                            transition: { duration: 1.4, repeat: 1 / 0 },
                          })
                        : null,
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, t.jsxs)("h3", {
                        className: "truncate font-medium text-xl",
                        children: ["Test ", C],
                      }),
                      (0, t.jsx)("p", {
                        className: "mt-0.5 text-muted-foreground text-xs",
                        children: c
                          ? "Demo responses"
                          : d
                            ? "Uses your current configuration"
                            : "Test connection not configured",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)(o.Button, {
                "aria-label": "Reset test conversation",
                disabled: !m.length && !f,
                onClick: () => {
                  (M(), p([]), w(-1), b(""));
                },
                size: "icon",
                title: "Reset conversation",
                variant: "ghost",
                children: (0, t.jsx)(O.RotateCcw, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            "aria-live": "polite",
            "aria-relevant": "additions text",
            className:
              "min-h-0 max-h-96 flex-1 space-y-5 overflow-y-auto px-1 py-5 lg:max-h-128",
            ref: N,
            role: "log",
            children: [
              !m.length &&
                (0, t.jsxs)("div", {
                  className:
                    "flex min-h-72 flex-col items-center justify-center text-center",
                  children: [
                    (0, t.jsx)(i.motion.span, {
                      animate: { opacity: 1, scale: 1 },
                      className:
                        "mb-5 grid size-14 place-items-center rounded-full bg-muted",
                      initial: !S && { opacity: 0, scale: 0.8 },
                      transition: { duration: 0.4, ease: l.EASE_OUT },
                      children: (0, t.jsx)(n.Bot, {
                        "aria-hidden": !0,
                        className: "size-6",
                      }),
                    }),
                    (0, t.jsxs)("h3", {
                      className: "font-medium text-xl",
                      children: ["Meet ", C],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed",
                      children:
                        "Try a real question. Refine your instructions, then test again.",
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-6 flex flex-wrap justify-center gap-2",
                      children: u.map((e, n) =>
                        (0, t.jsx)(
                          i.motion.span,
                          {
                            animate: { opacity: 1, y: 0 },
                            initial: !S && { opacity: 0, y: 6 },
                            transition: {
                              duration: 0.3,
                              delay: 0.15 + 0.06 * n,
                              ease: l.EASE_OUT,
                            },
                            children: (0, t.jsx)(o.Button, {
                              disabled: !d,
                              onClick: () => void E(e),
                              variant: "secondary",
                              children: e,
                            }),
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              m.map((e, n) =>
                (0, t.jsx)(
                  H,
                  {
                    agentName: C,
                    message: e,
                    onRevealProgress: A,
                    reveal: n === j,
                  },
                  `${n}-${e.role}`,
                ),
              ),
              (0, t.jsx)(a.AnimatePresence, {
                children: f ? (0, t.jsx)(_, { agentName: C }, "typing") : null,
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "pt-4",
            children: [
              v
                ? (0, t.jsxs)("div", {
                    className: "mb-3 flex items-center justify-between gap-3",
                    children: [
                      (0, t.jsx)("p", {
                        className: "text-destructive text-xs",
                        role: "alert",
                        children: v,
                      }),
                      (0, t.jsx)(o.Button, {
                        onClick: () => {
                          let e = m.at(-1);
                          e?.role === "user" && E(e.content, !0);
                        },
                        variant: "ghost",
                        children: "Retry",
                      }),
                    ],
                  })
                : null,
              (0, t.jsx)(U, {
                disabled: !d,
                onChange: x,
                onSend: () => void E(),
                onStop: M,
                pending: f,
                sourceCount: e.sourceIds.length,
                toolCount: e.toolIds.length,
                value: h,
              }),
            ],
          }),
        ],
      })
    );
  }
  function W({
    initialConfiguration: e = f,
    models: c = g,
    sources: u = v,
    tools: m = b,
    onSave: p,
    onTest: h,
    demo: x = !1,
    className: y,
  }) {
    let [j, w] = (0, r.useState)(e),
      [k, N] = (0, r.useState)(e),
      [S, C] = (0, r.useState)("idle"),
      [A, E] = (0, r.useState)(""),
      M = (0, r.useRef)(!1),
      z = (0, r.useRef)(void 0),
      I = (0, s.useReducedMotion)(),
      T = JSON.stringify(j) !== JSON.stringify(k),
      R = "loading" === S;
    function L(e) {
      (C(e),
        window.clearTimeout(z.current),
        (z.current = window.setTimeout(() => C("idle"), 1800)));
    }
    async function q() {
      if (!M.current) {
        if (!j.name.trim() || !j.instructions.trim())
          return void E("Add an agent name and instructions before saving.");
        if (!c.some((e) => e.id === j.model))
          return void E("Choose an available model.");
        ((M.current = !0), C("loading"), E(""));
        try {
          (await p?.(j), N(j), L("success"));
        } catch {
          (E("Couldn’t save your agent. Please try again."), L("error"));
        } finally {
          M.current = !1;
        }
      }
    }
    return (
      (0, r.useEffect)(() => () => window.clearTimeout(z.current), []),
      (0, t.jsx)("div", {
        className: (0, d.cn)(
          "w-full bg-background px-5 py-8 text-foreground sm:px-8",
          y,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, t.jsxs)("header", {
              className:
                "mb-8 flex flex-wrap items-center justify-between gap-5",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-3",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "grid size-11 shrink-0 place-items-center rounded-full bg-muted",
                      children: (0, t.jsx)(n.Bot, {
                        "aria-hidden": !0,
                        className: "size-5",
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, t.jsx)("h2", {
                              className: "truncate font-medium text-xl",
                              children: j.name.trim() || "Untitled agent",
                            }),
                            (0, t.jsx)(a.AnimatePresence, {
                              initial: !1,
                              children: T
                                ? (0, t.jsx)(i.motion.span, {
                                    animate: { opacity: 1, scale: 1 },
                                    className:
                                      "shrink-0 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-medium text-amber-700 text-xs dark:text-amber-300",
                                    exit: { opacity: 0, scale: I ? 1 : 0.85 },
                                    initial: {
                                      opacity: 0,
                                      scale: I ? 1 : 0.85,
                                    },
                                    transition: {
                                      duration: 0.2,
                                      ease: l.EASE_OUT,
                                    },
                                    children: "Unsaved",
                                  })
                                : null,
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-1 truncate text-muted-foreground text-sm",
                          children:
                            j.description.trim() ||
                            "Shape how your assistant thinks, responds, and helps.",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, t.jsx)(o.Button, {
                      disabled: !T || R,
                      onClick: () => {
                        (w(k), E(""));
                      },
                      variant: "ghost",
                      children: "Reset changes",
                    }),
                    (0, t.jsx)(o.StatefulButton, {
                      disabled: (!T && "idle" === S) || R,
                      errorText: "Try again",
                      loadingText: "Saving",
                      onClick: () => void q(),
                      state: S,
                      successText: p ? "Saved" : "Saved for preview",
                      children: "Save agent",
                    }),
                  ],
                }),
              ],
            }),
            A
              ? (0, t.jsx)("p", {
                  className: "mb-6 text-destructive text-sm",
                  role: "alert",
                  children: A,
                })
              : null,
            (0, t.jsxs)("div", {
              className: "grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14",
              children: [
                (0, t.jsx)($, {
                  disabled: R,
                  models: c,
                  onChange: (e) => {
                    (w(e), E(""));
                  },
                  sources: u,
                  tools: m,
                  value: j,
                }),
                (0, t.jsx)(K, { configuration: j, demo: x, onTest: h }),
              ],
            }),
          ],
        }),
      })
    );
  }
  async function F({ configuration: e, messages: t, signal: n }) {
    await new Promise((e, t) => {
      let a = window.setTimeout(e, 900);
      n.addEventListener("abort", () => {
        (window.clearTimeout(a), t(Error("Cancelled")));
      });
    });
    let a = t.at(-1)?.content.toLowerCase() ?? "";
    return e.sourceIds.length
      ? a.includes("invite")
        ? "Demo response: open Settings → Team, enter your teammate’s email, and choose their role. Review the details before sending the invitation.\n\nThis sample answer is prewritten; no model or external tool was called."
        : `Demo response: I’m ${e.name}. I can help answer questions using ${e.sourceIds.length} selected knowledge sources. ${e.requireApproval ? "I’ll ask before taking actions that change data." : "Action approval is currently disabled in this configuration."}

This is a prewritten preview response. Connect your own test handler for live answers.`
      : "Demo response: no knowledge sources are selected. Enable a source in the Knowledge tab to give this agent some context.";
  }
  e.s(
    [
      "AgentBuilderPreview",
      0,
      function () {
        return (0, t.jsx)(W, { demo: !0, onTest: F });
      },
    ],
    709074,
  );
}
