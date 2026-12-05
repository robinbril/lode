// Module 457513
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(375775),
    n = e.i(77071),
    a = e.i(271645),
    s = e.i(824524),
    r = e.i(24875),
    o = e.i(237581),
    l = e.i(647163);
  let d = [
    {
      id: "model-choice",
      question: "Which AI models can I use?",
      answer:
        "Start with hosted models or connect your preferred provider. Model routing stays configurable, so the underlying workflow does not need to be rebuilt when requirements change.",
      category: "Getting started",
    },
    {
      id: "private-data",
      question: "Can AI work with private company data?",
      answer:
        "Yes. Connect approved sources through retrieval and permission-aware tools, while keeping access scoped to the people and agents that need it.",
      category: "Privacy",
    },
    {
      id: "agent-tools",
      question: "How do agents connect to tools?",
      answer:
        "Agents can call APIs, databases, and internal services through explicit tool definitions. Each connection can use its own credentials, limits, and approval rules.",
      category: "Support",
    },
    {
      id: "first-workflow",
      question: "Can I start with one workflow?",
      answer:
        "Yes. Begin with one narrow, measurable task, review its outputs with the team, and expand only after the workflow proves useful.",
      category: "Getting started",
    },
    {
      id: "observability",
      question: "How can I monitor quality and cost?",
      answer:
        "Use traces, evaluations, latency, token usage, and cost limits to understand every run. Failed steps remain visible instead of disappearing inside a black box.",
      category: "Support",
    },
  ];
  e.s(
    [
      "FaqAiWorkspace",
      0,
      function ({
        eyebrow: e = "AI workspace FAQ",
        title: c = "Build with AI, without the guesswork",
        description:
          u = "Models, private data, agent tools, and what your team controls from day one.",
        supportTitle: m = "Planning an AI workflow?",
        supportDescription:
          p = "Share the use case, current stack, and constraints to identify the best place to start.",
        supportLabel: x = "Review your AI plan",
        supportHref: h = "#contact",
        items: g = d,
        defaultOpenId: f = g[0]?.id ?? null,
        className: b,
      }) {
        let w = (0, a.useId)(),
          [y, v] = (0, a.useState)(f);
        return (0, t.jsx)("section", {
          className: (0, l.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            b,
          ),
          children: (0, t.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, t.jsxs)("header", {
                className: "mx-auto max-w-xl text-center",
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-widest",
                    children: e,
                  }),
                  (0, t.jsx)("h2", {
                    className:
                      "mt-5 text-balance font-medium text-4xl leading-none tracking-tight",
                    children: c,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mx-auto mt-5 max-w-md text-pretty text-muted-foreground text-sm leading-6 sm:text-base",
                    children: u,
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className:
                  "relative mt-12 isolate overflow-hidden rounded-3xl border border-border/60 p-4 sm:p-6 lg:p-8",
                children: [
                  (0, t.jsx)("div", {
                    "aria-hidden": "true",
                    className: "absolute inset-0 -z-20",
                    children: (0, t.jsx)(r.ShaderBackground, {
                      variant: "dithering",
                      colorBack: "#0f766e",
                      colorFront: "#fb923c",
                      shape: "wave",
                      type: "4x4",
                      size: 3,
                      scale: 1.15,
                      speed: 0.12,
                      className: "absolute inset-0 size-full",
                    }),
                  }),
                  (0, t.jsx)("div", {
                    "aria-hidden": "true",
                    className:
                      "absolute inset-0 -z-10 bg-background/15 backdrop-saturate-150 dark:bg-background/30",
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "grid items-start gap-4 lg:grid-cols-[0.78fr_1.22fr] lg:gap-5",
                    children: [
                      (0, t.jsxs)("aside", {
                        className:
                          "rounded-3xl border border-border/60 bg-background/80 p-6 backdrop-blur-2xl backdrop-saturate-150 sm:p-7",
                        children: [
                          (0, t.jsx)("p", {
                            className: "font-medium text-xl",
                            children: m,
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-3 max-w-sm text-pretty text-muted-foreground text-sm leading-6",
                            children: p,
                          }),
                          (0, t.jsxs)(s.ButtonLink, {
                            href: h,
                            className: "mt-6 rounded-full h-9",
                            children: [
                              x,
                              (0, t.jsx)(i.ArrowUpRight, {
                                className: "size-3.5",
                                "aria-hidden": "true",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className: "flex flex-col gap-3",
                        children: g.map((e) => {
                          let i = y === e.id,
                            a = `${w}-${e.id}-trigger`,
                            r = `${w}-${e.id}-content`;
                          return (0, t.jsxs)(
                            "article",
                            {
                              className:
                                "overflow-hidden rounded-3xl border border-border/60 bg-background/80 backdrop-blur-2xl backdrop-saturate-150",
                              children: [
                                (0, t.jsxs)("div", {
                                  className: (0, l.cn)(
                                    "group relative flex min-h-20 w-full items-start gap-4 px-5 py-5 text-left has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-ring sm:px-6",
                                    i ? "rounded-t-3xl" : "rounded-3xl",
                                  ),
                                  children: [
                                    (0, t.jsx)("span", {
                                      className:
                                        "min-w-0 flex-1 font-medium text-xl leading-7",
                                      children: e.question,
                                    }),
                                    (0, t.jsx)("span", {
                                      "aria-hidden": "true",
                                      className:
                                        "grid size-10 shrink-0 place-items-center rounded-full bg-muted text-foreground",
                                      children: (0, t.jsx)(n.Plus, {
                                        style: {
                                          transitionTimingFunction:
                                            o.EASE_OUT_CSS,
                                        },
                                        className: (0, l.cn)(
                                          "size-4 transition-transform duration-200 motion-reduce:transition-none",
                                          i && "rotate-45",
                                        ),
                                      }),
                                    }),
                                    (0, t.jsx)(s.Button, {
                                      variant: "plain",
                                      type: "button",
                                      id: a,
                                      "aria-label": e.question,
                                      "aria-expanded": i,
                                      "aria-controls": r,
                                      onClick: () => v(i ? null : e.id),
                                      whileHover: void 0,
                                      whileTap: void 0,
                                      className:
                                        "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("section", {
                                  id: r,
                                  "aria-labelledby": a,
                                  "aria-hidden": !i,
                                  style: {
                                    transitionTimingFunction: o.EASE_OUT_CSS,
                                  },
                                  className: (0, l.cn)(
                                    "grid overflow-hidden transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                                    i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                                  ),
                                  children: (0, t.jsx)("div", {
                                    className: "min-h-0 overflow-hidden",
                                    children: (0, t.jsx)("p", {
                                      style: {
                                        transitionTimingFunction:
                                          o.EASE_OUT_CSS,
                                      },
                                      className: (0, l.cn)(
                                        "pr-6 pb-6 pl-5 text-pretty text-muted-foreground text-sm leading-6 transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:pr-16 sm:pl-6",
                                        i
                                          ? "translate-y-0 opacity-100"
                                          : "-translate-y-1 opacity-0",
                                      ),
                                      children: e.answer,
                                    }),
                                  }),
                                }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      },
    ],
    183919,
  );
  var c = e.i(532181),
    u = e.i(772328);
  let m = [
    {
      id: "trial",
      question: "Can I try the product before choosing a plan?",
      answer:
        "Yes. Every workspace starts with a 14-day trial, and you can explore the full product without adding a payment method.",
      category: "Getting started",
    },
    {
      id: "invite",
      question: "How do I bring my team in?",
      answer:
        "Invite people by email or share a private join link. You can change roles and access at any time from workspace settings.",
      category: "Getting started",
    },
    {
      id: "import",
      question: "Can I move my existing work over?",
      answer:
        "You can import common file formats or start from a template. Our support team can also help with larger moves.",
      category: "Getting started",
    },
    {
      id: "plans",
      question: "What is included in each plan?",
      answer:
        "Every plan includes the core workspace. Higher plans add more guests, longer history, and organization controls for larger teams.",
      category: "Billing",
    },
    {
      id: "change-plan",
      question: "Can I change my plan later?",
      answer:
        "Anytime. Upgrades take effect immediately, while downgrades begin at the end of your current billing period.",
      category: "Billing",
    },
    {
      id: "annual",
      question: "Do you offer annual billing?",
      answer:
        "Yes. Annual plans include two months at no additional cost and use the same features and support as monthly plans.",
      category: "Billing",
    },
    {
      id: "ownership",
      question: "Who owns the content we add?",
      answer:
        "You do. Your team keeps ownership of everything it creates and can export workspace content whenever needed.",
      category: "Privacy",
    },
    {
      id: "access",
      question: "Can guests see the whole workspace?",
      answer:
        "No. Guests only see the spaces and pages you explicitly share with them, and their access can be removed instantly.",
      category: "Privacy",
    },
    {
      id: "delete",
      question: "What happens when I delete a workspace?",
      answer:
        "The workspace enters a 30-day recovery period before permanent deletion. Owners receive a confirmation before that period ends.",
      category: "Privacy",
    },
    {
      id: "response",
      question: "How quickly will support reply?",
      answer:
        "Most questions receive a reply within one business day. Priority plans include a faster response window for urgent issues.",
      category: "Support",
    },
    {
      id: "cancel",
      question: "What happens if I cancel?",
      answer:
        "Your paid features remain available until the end of the billing period. After that, the workspace moves to the free plan.",
      category: "Support",
    },
    {
      id: "contact",
      question: "Can I speak with a real person?",
      answer:
        "Always. Send us a note from the help menu and a member of the team will reply. No automated support loop.",
      category: "Support",
    },
  ];
  var p = e.i(493197);
  e.s(
    [
      "FaqNumbered",
      0,
      function ({
        eyebrow: e = "Good to know",
        title: i = "A clear answer for every question.",
        description:
          n = "Everything you need to understand the product, your plan, and what happens next.",
        items: r = m.slice(0, 6),
        defaultOpenId: d = r[0]?.id ?? null,
        className: x,
      }) {
        let h = (0, u.useReducedMotion)(),
          g = (0, a.useId)(),
          [f, b] = (0, a.useState)(d);
        return (0, t.jsx)("section", {
          className: (0, l.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            x,
          ),
          children: (0, t.jsxs)(c.motion.div, {
            initial: !h && "hidden",
            animate: "show",
            variants: p.FAQ_LOAD_CONTAINER,
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, t.jsxs)(c.motion.header, {
                variants: p.FAQ_LOAD_ITEM,
                className: "mx-auto max-w-2xl pb-10 text-center sm:pb-12",
                children: [
                  (0, t.jsx)("p", {
                    className:
                      "font-medium text-muted-foreground text-xs uppercase tracking-[0.16em]",
                    children: e,
                  }),
                  (0, t.jsx)("h2", {
                    className:
                      "mt-5 text-balance font-medium text-4xl leading-none tracking-tight",
                    children: i,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mx-auto mt-5 max-w-xl text-pretty text-muted-foreground text-sm leading-6 sm:text-base",
                    children: n,
                  }),
                ],
              }),
              (0, t.jsx)(c.motion.div, {
                initial: !h && "hidden",
                animate: "show",
                variants: (0, p.faqListContainer)(0.12),
                className: "mx-auto max-w-4xl overflow-hidden",
                children: r.map((e, i) => {
                  let n = e.id === f,
                    a = `${g}-${e.id}-trigger`,
                    r = `${g}-${e.id}-content`;
                  return (0, t.jsxs)(
                    c.motion.article,
                    {
                      layout: "position",
                      variants: p.FAQ_LOAD_ITEM,
                      transition: h ? { duration: 0 } : o.SPRING_LAYOUT,
                      className: "border-border border-b last:border-b-0",
                      children: [
                        (0, t.jsxs)(s.Button, {
                          variant: "plain",
                          id: a,
                          type: "button",
                          "aria-expanded": n,
                          "aria-controls": r,
                          onClick: () => b(n ? null : e.id),
                          className:
                            "group grid min-h-24 w-full grid-cols-[2rem_1fr] items-start gap-3 px-4 py-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6 sm:py-8 lg:px-8",
                          children: [
                            (0, t.jsx)("span", {
                              "aria-hidden": "true",
                              className: (0, l.cn)(
                                "shrink-0 pt-1 font-mono font-medium text-sm tabular-nums transition-colors duration-200",
                                n
                                  ? "text-foreground"
                                  : "text-muted-foreground/55 group-hover:text-muted-foreground",
                              ),
                              children: String(i + 1).padStart(2, "0"),
                            }),
                            (0, t.jsx)("span", {
                              className: (0, l.cn)(
                                "max-w-3xl text-balance font-medium text-xl leading-7 tracking-tight transition-colors duration-200",
                                n
                                  ? "text-foreground"
                                  : "text-muted-foreground group-hover:text-foreground",
                              ),
                              children: e.question,
                            }),
                          ],
                        }),
                        (0, t.jsx)("section", {
                          id: r,
                          "aria-labelledby": a,
                          "aria-hidden": !n,
                          style: { transitionTimingFunction: o.EASE_OUT_CSS },
                          className: (0, l.cn)(
                            "grid overflow-hidden transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
                            n ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                          ),
                          children: (0, t.jsx)("div", {
                            className:
                              "grid min-h-0 grid-cols-[2rem_1fr] gap-3 overflow-hidden px-4 sm:px-6 lg:px-8",
                            children: (0, t.jsx)("p", {
                              style: {
                                transitionTimingFunction: o.EASE_OUT_CSS,
                              },
                              className: (0, l.cn)(
                                "col-start-2 max-w-3xl pb-8 text-left text-pretty text-muted-foreground text-sm leading-6 transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:pb-9",
                                n
                                  ? "translate-y-0 opacity-100"
                                  : "-translate-y-1 opacity-0",
                              ),
                              children: e.answer,
                            }),
                          }),
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
              }),
            ],
          }),
        });
      },
    ],
    141625,
  );
  var x = e.i(566595),
    h = e.i(263676),
    g = e.i(88653),
    f = e.i(41367),
    b = e.i(784046),
    w = e.i(872289);
  let y = ["All", "Getting started", "Billing", "Privacy", "Support"];
  e.s(
    [
      "FaqSearch",
      0,
      function ({
        title: e = "How can we help?",
        description: i = "Search the most common questions or browse by topic.",
        items: n = m,
        className: r,
      }) {
        let d = (0, u.useReducedMotion)(),
          [v, N] = (0, a.useState)(""),
          [j, k] = (0, a.useState)("All"),
          A = (0, a.useMemo)(() => {
            let e = v.trim().toLowerCase();
            return n.filter((t) => {
              let i = "All" === j || t.category === j,
                n =
                  0 === e.length ||
                  `${t.question} ${t.answer}`.toLowerCase().includes(e);
              return i && n;
            });
          }, [j, n, v]).map((e) => ({
            id: e.id,
            title: (0, t.jsxs)("span", {
              className:
                "flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
              children: [
                (0, t.jsx)("span", { children: e.question }),
                (0, t.jsx)("span", {
                  className:
                    "shrink-0 font-normal text-muted-foreground text-xs uppercase tracking-[0.1em]",
                  children: e.category,
                }),
              ],
            }),
            description: e.answer,
          }));
        return (0, t.jsx)("section", {
          className: (0, l.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            r,
          ),
          children: (0, t.jsxs)(c.motion.div, {
            initial: !d && "hidden",
            animate: "show",
            variants: p.FAQ_LOAD_CONTAINER,
            className: "mx-auto w-full max-w-4xl",
            children: [
              (0, t.jsxs)(c.motion.div, {
                variants: p.FAQ_LOAD_ITEM,
                className: "text-center",
                children: [
                  (0, t.jsx)("p", {
                    className: "font-medium text-muted-foreground text-sm",
                    children: "Help center",
                  }),
                  (0, t.jsx)("h2", {
                    className:
                      "mt-3 text-balance font-medium text-4xl leading-none tracking-tight",
                    children: e,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mx-auto mt-4 max-w-xl text-pretty text-muted-foreground text-sm leading-6",
                    children: i,
                  }),
                ],
              }),
              (0, t.jsxs)(c.motion.div, {
                variants: p.FAQ_LOAD_ITEM,
                className: "mt-9",
                children: [
                  (0, t.jsx)(b.Input, {
                    rightIcon: v
                      ? (0, t.jsx)(s.Button, {
                          variant: "plain",
                          type: "button",
                          onClick: () => N(""),
                          "aria-label": "Clear search",
                          className:
                            "absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-[color,background-color,box-shadow] duration-200 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/30",
                          children: (0, t.jsx)(h.X, {
                            className: "size-4",
                            "aria-hidden": "true",
                          }),
                        })
                      : null,
                    leftIcon: (0, t.jsx)(x.Search, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                    type: "search",
                    value: v,
                    onChange: (e) => N(e),
                    placeholder: "Search questions",
                    "aria-label": "Search frequently asked questions",
                    className: "w-full",
                    classNames: {
                      input:
                        "pr-14 pl-13 text-foreground placeholder:text-muted-foreground",
                    },
                  }),
                  (0, t.jsx)(w.Tabs, {
                    value: j,
                    onValueChange: (e) => k(e),
                    variant: "pill",
                    className: "mt-4 overflow-x-auto text-center",
                    children: (0, t.jsx)(w.TabsList, {
                      className: "min-w-max",
                      "aria-label": "Filter questions by topic",
                      children: y.map((e) =>
                        (0, t.jsx)(w.TabsTrigger, { value: e, children: e }, e),
                      ),
                    }),
                  }),
                ],
              }),
              (0, t.jsx)(c.motion.div, {
                layout: !0,
                variants: p.FAQ_LOAD_ITEM,
                transition: d ? { duration: 0 } : o.SPRING_LAYOUT,
                className: "mt-8",
                children: (0, t.jsx)(g.AnimatePresence, {
                  mode: "wait",
                  initial: !1,
                  children:
                    A.length > 0
                      ? (0, t.jsx)(
                          c.motion.div,
                          {
                            initial: !d && { opacity: 0, y: 8 },
                            animate: { opacity: 1, y: 0 },
                            exit: d ? { opacity: 0 } : { opacity: 0, y: -6 },
                            transition: d
                              ? { duration: 0 }
                              : { duration: 0.22, ease: o.EASE_OUT },
                            children: (0, t.jsx)(f.BouncyAccordion, {
                              items: A,
                              defaultValue: A[0]?.id,
                              classNames: {
                                trigger: "hover:bg-muted/60",
                                description: "text-sm leading-6",
                              },
                            }),
                          },
                          `${j}-${v.trim().toLowerCase()}`,
                        )
                      : (0, t.jsxs)(
                          c.motion.div,
                          {
                            initial: !d && { opacity: 0, y: 8 },
                            animate: { opacity: 1, y: 0 },
                            className:
                              "border border-border bg-background px-6 py-12 text-center",
                            children: [
                              (0, t.jsx)("p", {
                                className: "font-medium text-xl",
                                children: "No matching questions",
                              }),
                              (0, t.jsx)("p", {
                                className: "mt-2 text-muted-foreground text-sm",
                                children:
                                  "Try a shorter search or choose another topic.",
                              }),
                            ],
                          },
                          "empty",
                        ),
                }),
              }),
            ],
          }),
        });
      },
    ],
    587392,
  );
  var v = e.i(615227),
    N = e.i(167143);
  e.s(
    [
      "FaqSplit",
      0,
      function ({
        eyebrow: e = "Questions, answered",
        title: n = "The details, without the fine print.",
        description:
          a = "Everything you need to know before creating your first workspace.",
        items: r = m.slice(0, 7),
        className: o,
      }) {
        let d = (0, u.useReducedMotion)();
        return (0, t.jsxs)("section", {
          className: (0, l.cn)(
            "w-full bg-background px-4 py-16 text-foreground sm:px-8 sm:py-24",
            o,
          ),
          children: [
            (0, t.jsxs)(c.motion.div, {
              initial: !d && "hidden",
              animate: "show",
              variants: p.FAQ_LOAD_CONTAINER,
              className:
                "mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16",
              children: [
                (0, t.jsxs)(c.motion.div, {
                  variants: p.FAQ_LOAD_ITEM,
                  className: "lg:sticky lg:top-8 lg:self-start",
                  children: [
                    (0, t.jsx)("p", {
                      className: "font-medium text-muted-foreground text-sm",
                      children: e,
                    }),
                    (0, t.jsx)("h2", {
                      className:
                        "mt-4 max-w-md text-balance font-medium text-4xl leading-none tracking-tight",
                      children: n,
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-5 max-w-md text-pretty text-muted-foreground text-sm leading-6",
                      children: a,
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-10 max-w-md rounded-2xl border border-border bg-background p-5 sm:p-6",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background text-muted-foreground",
                              children: (0, t.jsx)(v.MessageCircle, {
                                className: "size-4",
                                "aria-hidden": "true",
                              }),
                            }),
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("p", {
                                  className:
                                    "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                                  children: "Human support",
                                }),
                                (0, t.jsx)("p", {
                                  className: "mt-1 font-medium text-xl",
                                  children: "Still deciding?",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-4 max-w-sm text-pretty text-muted-foreground text-sm leading-6",
                          children:
                            "Tell us what you are comparing and we will help you choose the right setup.",
                        }),
                        (0, t.jsxs)(s.ButtonLink, {
                          href: "#faq-contact",
                          variant: "outline",
                          size: "sm",
                          className: "mt-5 bg-background px-4 rounded-full h-9",
                          children: [
                            "Ask a question",
                            (0, t.jsx)(i.ArrowUpRight, {
                              className: "size-4",
                              "aria-hidden": "true",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)(c.motion.div, {
                  variants: p.FAQ_LOAD_ITEM,
                  children: (0, t.jsx)(N.FaqDisclosureList, {
                    items: r,
                    defaultValue: r[0]?.id,
                    numbered: !0,
                    loadDelay: 0.18,
                  }),
                }),
              ],
            }),
            (0, t.jsx)("span", {
              id: "faq-contact",
              className: "sr-only",
              children: "Contact support",
            }),
          ],
        });
      },
    ],
    513524,
  );
  var j = e.i(935829);
  (e.s(
    [
      "FaqStacked",
      0,
      function ({
        eyebrow: e = "FAQs",
        title: i = "Frequently asked questions",
        description:
          r = "A few clear answers to help you understand how everything works.",
        items: d = m.slice(0, 5),
        defaultOpenIds: x = [d[0]?.id, d[1]?.id].filter((e) => !!e),
        className: h,
      }) {
        let g = (0, u.useReducedMotion)(),
          f = (0, a.useId)(),
          [b, w] = (0, a.useState)(() => new Set(x)),
          y = i.trim().split(/\s+/),
          v = y.pop() ?? i,
          N = y.join(" ");
        return (0, t.jsx)("section", {
          className: (0, l.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            h,
          ),
          children: (0, t.jsxs)(c.motion.div, {
            initial: !g && "hidden",
            animate: "show",
            variants: p.FAQ_LOAD_CONTAINER,
            className:
              "mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20",
            children: [
              (0, t.jsxs)(c.motion.div, {
                variants: p.FAQ_LOAD_ITEM,
                className: "lg:sticky lg:top-8 lg:self-start",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-2.5",
                    children: [
                      (0, t.jsx)("span", {
                        className: "size-2.5 rounded-full bg-primary",
                        "aria-hidden": "true",
                      }),
                      (0, t.jsx)("p", {
                        className: "font-medium text-sm",
                        children: e,
                      }),
                    ],
                  }),
                  (0, t.jsxs)("h2", {
                    className:
                      "mt-8 max-w-md text-balance font-medium text-4xl leading-none tracking-tight",
                    children: [
                      N ? `${N} ` : null,
                      (0, t.jsxs)("span", {
                        className: "relative inline-block",
                        children: [
                          v,
                          (0, t.jsxs)("span", {
                            "aria-hidden": "true",
                            className: "absolute -right-1 -bottom-2 left-0 h-2",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "absolute top-0 right-0 left-2 h-0.5 -rotate-2 bg-primary",
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "absolute right-3 bottom-0 left-0 h-0.5 rotate-1 bg-primary/60",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-8 max-w-sm text-pretty text-muted-foreground text-sm leading-6",
                    children: r,
                  }),
                ],
              }),
              (0, t.jsx)(c.motion.div, {
                initial: !g && "hidden",
                animate: "show",
                variants: (0, p.faqListContainer)(0.16),
                className: "flex flex-col gap-4",
                children: d.map((e) => {
                  let i = b.has(e.id),
                    a = `${f}-${e.id}-trigger`,
                    r = `${f}-${e.id}-content`;
                  return (0, t.jsxs)(
                    c.motion.article,
                    {
                      layout: "position",
                      variants: p.FAQ_LOAD_ITEM,
                      transition: g ? { duration: 0 } : o.SPRING_LAYOUT,
                      className:
                        "overflow-hidden rounded-3xl border border-border bg-background transition-colors duration-200 hover:border-foreground/20",
                      children: [
                        (0, t.jsxs)(s.Button, {
                          variant: "plain",
                          id: a,
                          type: "button",
                          "aria-expanded": i,
                          "aria-controls": r,
                          onClick: () => {
                            var t;
                            return (
                              (t = e.id),
                              void w((e) => {
                                let i = new Set(e);
                                return (i.has(t) ? i.delete(t) : i.add(t), i);
                              })
                            );
                          },
                          className:
                            "group flex min-h-20 w-full items-start gap-5 px-5 py-5 text-left outline-none transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring/30 sm:px-6",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "min-w-0 flex-1 pt-1 font-medium text-xl leading-7",
                              children: e.question,
                            }),
                            (0, t.jsx)("span", {
                              "aria-hidden": "true",
                              className:
                                "grid size-11 shrink-0 place-items-center rounded-full bg-muted text-foreground",
                              children: i
                                ? (0, t.jsx)(j.Minus, { className: "size-4" })
                                : (0, t.jsx)(n.Plus, { className: "size-4" }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("section", {
                          id: r,
                          "aria-labelledby": a,
                          "aria-hidden": !i,
                          style: { transitionTimingFunction: o.EASE_OUT_CSS },
                          className: (0, l.cn)(
                            "grid overflow-hidden transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
                            i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                          ),
                          children: (0, t.jsx)("div", {
                            className: "min-h-0 overflow-hidden",
                            children: (0, t.jsx)("p", {
                              style: {
                                transitionTimingFunction: o.EASE_OUT_CSS,
                              },
                              className: (0, l.cn)(
                                "max-w-2xl px-5 text-pretty text-muted-foreground text-sm leading-6 transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:px-6",
                                i
                                  ? "translate-y-0 opacity-100"
                                  : "-translate-y-1 opacity-0",
                              ),
                              children: (0, t.jsx)("span", {
                                className: "block pb-6",
                                children: e.answer,
                              }),
                            }),
                          }),
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
              }),
            ],
          }),
        });
      },
    ],
    457513,
  ),
    e.s([], 834931));
}
