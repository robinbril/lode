// Module 364431
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(456420);
  let i = {
    name: "arrow-up-from-line",
    size: 24,
    node: [
      ["path", { d: "m18 9-6-6-6 6", key: "kcunyi" }],
      ["path", { d: "M12 3v14", key: "7cf3v8" }],
      ["path", { d: "M5 21h14", key: "11awu3" }],
    ],
  };
  i.node;
  let s = (0, r.default)(i);
  var a = e.i(82217),
    n = e.i(532181),
    o = e.i(772328),
    l = e.i(824524),
    d = e.i(71715),
    c = e.i(237581),
    u = e.i(957618),
    m = e.i(647163);
  let x = [
    {
      label: "Bitcoin",
      icon: (0, t.jsx)("img", {
        src: "https://cdn.simpleicons.org/bitcoin/F7931A",
        alt: "",
        "aria-hidden": !0,
      }),
      surfaceClassName: "bg-[oklch(0.96_0.04_75)]",
    },
    {
      label: "Ethereum",
      icon: (0, t.jsx)("img", {
        src: "https://cdn.simpleicons.org/ethereum/627EEA",
        alt: "",
        "aria-hidden": !0,
      }),
      surfaceClassName: "bg-[oklch(0.95_0.035_265)]",
    },
    {
      label: "Solana",
      icon: (0, t.jsx)("img", {
        src: "https://cdn.simpleicons.org/solana/14F195",
        alt: "",
        "aria-hidden": !0,
      }),
      surfaceClassName: "bg-[oklch(0.95_0.04_155)]",
    },
    {
      label: "Tether",
      icon: (0, t.jsx)("img", {
        src: "https://cdn.simpleicons.org/tether/26A17B",
        alt: "",
        "aria-hidden": !0,
      }),
      surfaceClassName: "bg-[oklch(0.95_0.04_165)]",
    },
  ];
  e.s(
    [
      "BalanceCard",
      0,
      function ({
        label: e = "Total balance",
        value: r = 12e3,
        currency: i = "USD",
        locale: h = "en-US",
        change: p = "+ $45.32 today",
        assets: f = x,
        primaryActionLabel: g = "Move",
        secondaryActionLabel: b = "Send",
        onPrimaryAction: v,
        onSecondaryAction: N,
        className: j,
      }) {
        let y = (0, o.useReducedMotion)(),
          w = (0, u.useHoverCapable)();
        return (0, t.jsxs)(n.motion.article, {
          className: (0, m.cn)(
            "w-full max-w-[20.5rem] overflow-hidden rounded-3xl bg-background p-1.5 text-foreground",
            j,
          ),
          children: [
            (0, t.jsxs)("div", {
              className:
                "relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-3xl border border-border bg-background px-6 py-7 text-center text-foreground",
              children: [
                (0, t.jsx)("ul", {
                  className: "flex -space-x-2",
                  "aria-label": "Included accounts",
                  children: f
                    .slice(0, 4)
                    .map((e) =>
                      (0, t.jsxs)(
                        n.motion.li,
                        {
                          title: e.label,
                          whileHover: y || !w ? void 0 : { y: -5, zIndex: 10 },
                          transition: c.SPRING_PANEL,
                          className: (0, m.cn)(
                            "grid size-10 place-items-center rounded-full border-2 border-background [&_img]:size-[1.125rem] [&_img]:object-contain [&_svg]:size-[1.125rem]",
                            e.surfaceClassName ?? "bg-background",
                          ),
                          children: [
                            (0, t.jsx)("span", {
                              className: "sr-only",
                              children: e.label,
                            }),
                            e.icon,
                          ],
                        },
                        e.label,
                      ),
                    ),
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-4 font-medium text-xs uppercase tracking-[0.18em] opacity-70",
                  children: e,
                }),
                (0, t.jsx)(d.NumberTicker, {
                  value: r,
                  format: (e) =>
                    new Intl.NumberFormat(h, {
                      style: "currency",
                      currency: i,
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(e),
                  duration: 0.8,
                  stagger: 0.035,
                  blur: !0,
                  className:
                    "mt-1 whitespace-nowrap font-semibold text-4xl leading-none tracking-[-0.05em]",
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-3 font-medium text-success text-xs tabular-nums",
                  children: p,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "grid grid-cols-[1fr_auto_1fr] items-center px-1.5 py-2.5",
              children: [
                (0, t.jsxs)(l.Button, {
                  variant: "ghost",
                  size: "lg",
                  onClick: v,
                  className:
                    "px-3 text-sm text-foreground hover:bg-background/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                  children: [
                    (0, t.jsx)(a.Repeat2, {
                      "aria-hidden": !0,
                      className: "size-[1.125rem]",
                    }),
                    g,
                  ],
                }),
                (0, t.jsx)("span", {
                  "aria-hidden": !0,
                  className: "h-8 w-px bg-border",
                }),
                (0, t.jsxs)(l.Button, {
                  variant: "ghost",
                  size: "lg",
                  onClick: N,
                  className:
                    "px-3 text-sm text-foreground hover:bg-background/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                  children: [
                    (0, t.jsx)(s, {
                      "aria-hidden": !0,
                      className: "size-[1.125rem]",
                    }),
                    b,
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ],
    840200,
  );
  var h = e.i(689664),
    p = e.i(867927),
    f = e.i(304729),
    g = e.i(927735),
    b = e.i(988771),
    v = e.i(271645);
  let N = [
      { name: "Maya Chen" },
      { name: "Theo Martin" },
      { name: "June Park" },
    ],
    j = [
      { icon: f.Clock3, label: "Updated 2h ago" },
      { icon: b.UsersRound, label: "Product team" },
    ];
  function y({ active: e }) {
    let r = (0, o.useReducedMotion)();
    return (0, t.jsxs)(n.motion.div, {
      "aria-hidden": !0,
      animate: e && !r ? { x: -4, scale: 1.025 } : { x: 0, scale: 1 },
      transition: c.SPRING_PANEL,
      className:
        "absolute -inset-3 overflow-hidden bg-[linear-gradient(125deg,#ffd4bd_0%,#ffe8bd_48%,#bfe5d8_100%)]",
      children: [
        (0, t.jsx)("div", {
          className:
            "absolute inset-0 opacity-55 [background-image:radial-gradient(circle_at_center,white_1.25px,transparent_1.25px)] [background-size:18px_18px]",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute -top-20 -left-10 size-52 rounded-full border-[22px] border-[#e9785d]/55",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute -top-14 left-[38%] h-44 w-24 rotate-[32deg] rounded-full border-[18px] border-[#2182a1]/55",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute -top-16 -right-5 size-44 rounded-full border-[24px] border-[#e2a12f]/60",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute top-10 right-[15%] h-2 w-24 -rotate-12 rounded-full bg-white/55",
        }),
      ],
    });
  }
  function w({ person: e }) {
    let r = e.name
      .split(" ")
      .map((e) => e[0])
      .join("")
      .slice(0, 2);
    return (0, t.jsx)("span", {
      className:
        "grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-background bg-background font-medium text-foreground text-xs ring-1 ring-border",
      title: e.name,
      children: e.avatarUrl
        ? (0, t.jsx)("img", {
            src: e.avatarUrl,
            alt: e.name,
            className: "size-full object-cover",
          })
        : r,
    });
  }
  function k({ active: e }) {
    let r = (0, o.useReducedMotion)();
    return (0, t.jsxs)(n.motion.div, {
      "aria-hidden": !0,
      animate: e && !r ? { scale: 1.035 } : { scale: 1 },
      transition: c.SPRING_PANEL,
      className:
        "absolute -inset-2 overflow-hidden bg-[linear-gradient(128deg,#e9b071_0%,#d96b4e_42%,#347d78_100%)]",
      children: [
        (0, t.jsx)("div", {
          className:
            "absolute -top-12 left-[8%] h-48 w-20 rotate-[24deg] rounded-full bg-white/25 blur-xl",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute top-4 left-[38%] h-40 w-16 -rotate-[18deg] rounded-full bg-white/20 blur-lg",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute -right-12 -bottom-10 size-52 rounded-full border-[30px] border-white/15",
        }),
      ],
    });
  }
  (e.s(
    [
      "CompactCard",
      0,
      function ({
        status: e = "In progress",
        title: r = "Design refresh",
        description:
          i = "A tighter visual system for the next product release.",
        details: s = j,
        footerLabel: a = "3 new comments",
        people: d = N,
        peopleCount: x = 5,
        actionLabel: f = "Open",
        href: b = "/",
        texture: k,
        className: z,
      }) {
        let C = (0, o.useReducedMotion)(),
          S = (0, u.useHoverCapable)(),
          [M, _] = (0, v.useState)(!1),
          E = d.slice(0, 3),
          R = Math.max(0, x - E.length),
          T = /^https?:\/\//.test(b),
          P = (e) => {
            S && _(e);
          };
        return (0, t.jsxs)(n.motion.article, {
          initial: !C && { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-40px" },
          transition: C ? { duration: 0 } : { duration: 0.5, ease: c.EASE_OUT },
          onHoverStart: () => P(!0),
          onHoverEnd: () => P(!1),
          onFocusCapture: () => _(!0),
          onBlurCapture: (e) => {
            e.currentTarget.contains(e.relatedTarget) || _(!1);
          },
          className: (0, m.cn)(
            "relative isolate w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-background",
            z,
          ),
          children: [
            (0, t.jsx)("div", {
              "aria-hidden": !0,
              className: "absolute inset-px overflow-hidden rounded-sm",
              children: k ?? (0, t.jsx)(y, { active: M }),
            }),
            (0, t.jsxs)("div", {
              className:
                "relative mt-10 rounded-t-3xl border-border border-t bg-background px-4 pt-4 pb-3.5",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex items-start justify-between gap-5",
                  children: [
                    (0, t.jsxs)("span", {
                      className:
                        "inline-flex min-h-9 items-center gap-2 rounded-xl border border-border bg-background px-3 font-medium text-foreground text-xs",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "grid size-4 place-items-center rounded-full bg-primary text-primary-foreground",
                          children: (0, t.jsx)(h.Check, {
                            "aria-hidden": !0,
                            className: "size-2.5",
                            strokeWidth: 2.5,
                          }),
                        }),
                        e,
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex -space-x-2",
                      role: "img",
                      "aria-label": `${x} people`,
                      children: [
                        E.map((e, r) =>
                          (0, t.jsx)(
                            n.motion.span,
                            {
                              initial: !C && { opacity: 0, x: 8, scale: 0.82 },
                              whileInView: { opacity: 1, x: 0, scale: 1 },
                              viewport: { once: !0 },
                              transition: C
                                ? { duration: 0 }
                                : {
                                    ...c.SPRING_BOUNCE,
                                    delay: 0.08 + 0.045 * r,
                                  },
                              children: (0, t.jsx)(w, { person: e }),
                            },
                            e.name,
                          ),
                        ),
                        R > 0
                          ? (0, t.jsxs)("span", {
                              className:
                                "grid size-9 shrink-0 place-items-center rounded-full border-2 border-background bg-background font-semibold text-foreground text-xs tabular-nums ring-1 ring-border",
                              children: ["+", R],
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, t.jsx)("h2", {
                  className:
                    "mt-4 text-foreground leading-tight tracking-tight text-xl font-medium",
                  children: r,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-1 text-pretty text-muted-foreground text-sm leading-6",
                  children: i,
                }),
                (0, t.jsx)("div", {
                  className: "mt-4 flex flex-wrap gap-2",
                  children: s.slice(0, 2).map((e) => {
                    let r = e.icon;
                    return (0, t.jsxs)(
                      "span",
                      {
                        className:
                          "inline-flex min-h-9 items-center gap-2 rounded-xl border border-border bg-transparent px-3 text-foreground text-xs",
                        children: [
                          (0, t.jsx)(r, {
                            "aria-hidden": !0,
                            className: "size-4 text-muted-foreground",
                          }),
                          e.label,
                        ],
                      },
                      e.label,
                    );
                  }),
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-5 flex items-center justify-between gap-4 border-border border-t pt-4",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex min-w-0 items-center gap-2.5",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "grid size-8 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground",
                          children: (0, t.jsx)(g.MessageSquareText, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "truncate font-medium text-foreground text-sm",
                          children: a,
                        }),
                      ],
                    }),
                    (0, t.jsxs)(l.ButtonLink, {
                      href: b,
                      target: T ? "_blank" : void 0,
                      rel: T ? "noreferrer noopener" : void 0,
                      size: "md",
                      className:
                        "shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full h-9",
                      children: [
                        f,
                        (0, t.jsx)(n.motion.span, {
                          animate: M && !C ? { x: 2 } : { x: 0 },
                          transition: c.SPRING_PANEL,
                          children: (0, t.jsx)(p.ChevronRight, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ],
    531169,
  ),
    e.s(
      [
        "FolderCard",
        0,
        function ({
          media: e,
          mediaLabel: r = "Workspace collection",
          title: i = "Daily memo",
          subtitle: s = "Notes & journaling",
          primaryValue: a = "05",
          primaryLabel: l = "Docs",
          secondaryValue: d = "1,270 notes",
          className: x,
        }) {
          let h = (0, o.useReducedMotion)(),
            p = (0, u.useHoverCapable)(),
            [f, g] = (0, v.useState)(!1);
          return (0, t.jsxs)(n.motion.article, {
            initial: !h && { opacity: 0, y: 14 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0, margin: "-40px" },
            transition: h
              ? { duration: 0 }
              : { duration: 0.5, ease: c.EASE_OUT },
            onHoverStart: () => {
              p && g(!0);
            },
            onHoverEnd: () => g(!1),
            className: (0, m.cn)(
              "relative aspect-[1.06/1] w-full max-w-md isolate overflow-hidden rounded-3xl border border-border bg-background",
              x,
            ),
            children: [
              (0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "absolute inset-px overflow-hidden rounded-sm",
                children: e ?? (0, t.jsx)(k, { active: f }),
              }),
              (0, t.jsx)("div", {
                className:
                  "absolute top-[9%] right-[6%] z-10 max-w-[42%] rounded-full border border-border bg-background/85 px-3 py-2 text-right font-medium text-foreground text-xs leading-4 backdrop-blur-sm",
                children: r,
              }),
              (0, t.jsx)(n.motion.div, {
                "aria-hidden": !0,
                animate: f && !h ? { y: -2 } : { y: 0 },
                transition: c.SPRING_PANEL,
                className:
                  "pointer-events-none absolute inset-x-0 top-0 bottom-[-2px] z-10",
                children: (0, t.jsx)("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 100 100",
                  preserveAspectRatio: "none",
                  className: "size-full",
                  children: (0, t.jsx)("path", {
                    d: "M 0 100 V 35 C 0 30.5 2.8 28 7 28 H 38 C 41.5 28 43.5 29.2 46 31.8 L 52.5 38.2 C 54.6 40.2 57 41 61 41 H 94 C 98 41 100 43.4 100 47.5 V 100 Z",
                    className: "fill-background",
                  }),
                }),
              }),
              (0, t.jsxs)(n.motion.div, {
                animate: f && !h ? { y: -2 } : { y: 0 },
                transition: c.SPRING_PANEL,
                className: "pointer-events-none absolute inset-0 z-20",
                children: [
                  (0, t.jsxs)("div", {
                    className: "absolute top-[32.5%] left-[5%] max-w-[48%]",
                    children: [
                      (0, t.jsx)("h2", {
                        className:
                          "truncate text-foreground leading-tight tracking-tight text-xl font-medium",
                        children: i,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-0.5 truncate text-muted-foreground text-sm",
                        children: s,
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "absolute right-[6%] bottom-[6%] left-[5%] flex items-end justify-between gap-6",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex min-w-0 items-baseline gap-2",
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "font-medium text-4xl text-foreground leading-none tracking-[-0.05em] tabular-nums sm:text-5xl",
                            children: a,
                          }),
                          (0, t.jsx)("span", {
                            className: "text-foreground text-sm sm:text-base",
                            children: l,
                          }),
                        ],
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "truncate text-right font-medium text-foreground text-sm tabular-nums sm:text-base",
                        children: d,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          });
        },
      ],
      515518,
    ));
  let z = {
    name: "award",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
          key: "1yiouv",
        },
      ],
      ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
    ],
  };
  z.node;
  let C = (0, r.default)(z);
  var S = e.i(508734),
    M = e.i(282625),
    _ = e.i(926894),
    E = e.i(681890),
    R = e.i(763566),
    T = e.i(263676),
    P = e.i(9982);
  let A = [
    {
      title: "Share your invite",
      description: "Send your personal link to someone you want to bring in.",
      icon: _.Link2,
    },
    {
      title: "They join",
      description: "Your friend creates an account through your invitation.",
      icon: E.UserRoundPlus,
    },
    {
      title: "You both earn",
      description: "The reward unlocks for both of you after they get started.",
      icon: M.Gift,
    },
  ];
  function I({ active: e }) {
    let r = (0, o.useReducedMotion)();
    return (0, t.jsxs)("div", {
      "aria-hidden": !0,
      className: "absolute inset-0 overflow-hidden",
      children: [
        (0, t.jsx)("div", {
          className:
            "absolute inset-0 bg-[linear-gradient(135deg,#bdeaf0_0%,#72c8df_42%,#568fd2_100%)]",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute -right-6 bottom-[-2.5rem] size-56 rounded-full border-[36px] border-white/20",
        }),
        (0, t.jsx)("div", {
          className:
            "absolute right-5 bottom-2 size-28 rounded-full bg-white/20 blur-sm",
        }),
        (0, t.jsx)(n.motion.div, {
          animate:
            e && !r
              ? { rotate: 4, scale: 1.06, y: -3 }
              : { rotate: 0, scale: 1, y: 0 },
          transition: c.SPRING_PANEL,
          className:
            "absolute right-14 bottom-10 grid size-16 place-items-center text-foreground sm:right-12 sm:bottom-8 sm:size-20",
          children: (0, t.jsx)(C, {
            className: "size-10 sm:size-12",
            strokeWidth: 1.6,
          }),
        }),
      ],
    });
  }
  (e.s(
    [
      "InviteCard",
      0,
      function ({
        rewardLabel: e = "Earn 150 credits",
        title: r = "Invite & earn rewards",
        description: i = "Share your link and earn a reward when friends join.",
        steps: s = A,
        inviteLink: a = "https://app.example.com/ref/alex1234",
        copyLabel: d = "Copy link",
        onCopy: x,
        onDismiss: p,
        className: f,
      }) {
        let g = (0, o.useReducedMotion)(),
          b = (0, u.useHoverCapable)(),
          [N, j] = (0, v.useState)(!1),
          [y, w] = (0, v.useState)(!1),
          k = (0, v.useRef)(null),
          z = y ? "copied" : "copy";
        (0, v.useEffect)(
          () => () => {
            k.current && clearTimeout(k.current);
          },
          [],
        );
        let C = async () => {
          (w(!0),
            k.current && clearTimeout(k.current),
            (k.current = setTimeout(() => w(!1), 1600)));
          try {
            x ? await x(a) : await navigator.clipboard.writeText(a);
          } catch {
            w(!1);
          }
        };
        return (0, t.jsxs)(n.motion.article, {
          initial: !g && { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-40px" },
          transition: g ? { duration: 0 } : { duration: 0.5, ease: c.EASE_OUT },
          onHoverStart: () => {
            b && j(!0);
          },
          onHoverEnd: () => j(!1),
          className: (0, m.cn)(
            "w-full max-w-md rounded-3xl border border-border bg-background p-3",
            f,
          ),
          children: [
            (0, t.jsxs)("div", {
              className:
                "relative min-h-60 overflow-hidden rounded-2xl border border-border p-6 sm:p-7",
              children: [
                (0, t.jsx)(I, { active: N }),
                (0, t.jsxs)("div", {
                  className:
                    "relative flex min-h-[12.5rem] flex-col items-start",
                  children: [
                    (0, t.jsxs)("span", {
                      className:
                        "inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-background/85 px-3 font-medium text-foreground text-xs backdrop-blur-sm",
                      children: [
                        (0, t.jsx)(R.WalletCards, {
                          "aria-hidden": !0,
                          className: "size-3.5",
                        }),
                        e,
                      ],
                    }),
                    p
                      ? (0, t.jsx)("button", {
                          type: "button",
                          onClick: p,
                          "aria-label": "Dismiss invite card",
                          className:
                            "absolute -top-1 -right-1 grid size-10 place-items-center rounded-full border border-border bg-background/20 text-foreground backdrop-blur-sm transition-colors hover:bg-background/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          children: (0, t.jsx)(T.X, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                        })
                      : null,
                    (0, t.jsxs)("div", {
                      className: "mt-auto max-w-[15rem] sm:max-w-[18rem]",
                      children: [
                        (0, t.jsx)("h2", {
                          className:
                            "text-balance text-foreground leading-tight tracking-tight text-xl font-medium",
                          children: r,
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-1.5 text-pretty text-foreground/75 text-sm leading-5",
                          children: i,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "px-3 pt-7 pb-3 sm:px-4",
              children: [
                (0, t.jsx)("p", {
                  className:
                    "font-mono font-medium text-xs text-muted-foreground uppercase tracking-[0.14em]",
                  children: "How it works",
                }),
                (0, t.jsx)("ol", {
                  className: "mt-5 space-y-5",
                  children: s.slice(0, 3).map((e, r) => {
                    let i = e.icon;
                    return (0, t.jsxs)(
                      n.motion.li,
                      {
                        initial: !g && {
                          opacity: 0,
                          x: -8,
                          filter: "blur(4px)",
                        },
                        whileInView: { opacity: 1, x: 0, filter: "blur(0px)" },
                        viewport: { once: !0 },
                        transition: g
                          ? { duration: 0 }
                          : { ...c.SPRING_BOUNCE, delay: 0.08 + 0.06 * r },
                        className: "grid grid-cols-[2rem_1fr] gap-3",
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "grid size-8 place-items-center rounded-full border border-border text-muted-foreground",
                            children: (0, t.jsx)(i, {
                              "aria-hidden": !0,
                              className: "size-3.5",
                            }),
                          }),
                          (0, t.jsxs)("div", {
                            className: "min-w-0 pt-0.5",
                            children: [
                              (0, t.jsx)("h3", {
                                className:
                                  "text-foreground leading-5 text-sm font-medium",
                                children: e.title,
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-0.5 text-pretty text-muted-foreground text-xs leading-5",
                                children: e.description,
                              }),
                            ],
                          }),
                        ],
                      },
                      e.title,
                    );
                  }),
                }),
                (0, t.jsxs)("div", {
                  className: "mt-8 border-border border-t pt-6",
                  children: [
                    (0, t.jsx)("p", {
                      className:
                        "font-mono font-medium text-xs text-muted-foreground uppercase tracking-[0.14em]",
                      children: "Invite link",
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-3 flex min-h-12 items-center gap-3 rounded-full border border-border bg-transparent p-1.5 pl-3.5",
                      children: [
                        (0, t.jsx)(_.Link2, {
                          "aria-hidden": !0,
                          className: "size-4 shrink-0 text-muted-foreground",
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "min-w-0 flex-1 truncate text-muted-foreground text-xs",
                          children: a,
                        }),
                        (0, t.jsxs)(l.Button, {
                          size: "sm",
                          onClick: C,
                          "aria-label": y
                            ? "Invite link copied"
                            : "Copy invite link",
                          className:
                            "min-w-[6.5rem] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full h-9",
                          children: [
                            (0, t.jsx)(P.ActionSwapIcon, {
                              value: z,
                              animation: "cascade",
                              className: "size-3.5",
                              children: y
                                ? (0, t.jsx)(h.Check, {
                                    "aria-hidden": !0,
                                    className: "size-3.5",
                                  })
                                : (0, t.jsx)(S.Copy, {
                                    "aria-hidden": !0,
                                    className: "size-3.5",
                                  }),
                            }),
                            (0, t.jsx)(P.ActionSwapText, {
                              value: z,
                              animation: "cascade",
                              children: y ? "Copied" : d,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ],
    615042,
  ),
    e.s(
      [
        "ProfileCard",
        0,
        function ({
          role: e = "Design engineer",
          time: r = "9:41 PM",
          name: i = "Alex Rivera",
          company: s = "Northstar Studio",
          availability: a = "Available for work",
          avatarUrl:
            d = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=85&w=320",
          avatarAlt: x = "Profile portrait",
          email: p = "hello@example.com",
          hireLabel: f = "Hire me",
          copyLabel: g = "Copy email",
          hireHref: b = `mailto:${p}`,
          onCopyEmail: N,
          className: j,
        }) {
          let y = (0, o.useReducedMotion)(),
            w = (0, u.useHoverCapable)(),
            [k, z] = (0, v.useState)(!1),
            [C, M] = (0, v.useState)(!1),
            _ = (0, v.useRef)(null),
            E = /^https?:\/\//.test(b),
            R = C ? "copied" : "copy";
          (0, v.useEffect)(
            () => () => {
              _.current && clearTimeout(_.current);
            },
            [],
          );
          let T = async () => {
              (M(!0),
                _.current && clearTimeout(_.current),
                (_.current = setTimeout(() => M(!1), 1600)));
              try {
                N ? await N(p) : await navigator.clipboard.writeText(p);
              } catch {
                M(!1);
              }
            },
            A = (e) => {
              w && z(e);
            };
          return (0, t.jsxs)(n.motion.article, {
            initial: !y && { opacity: 0, y: 14 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0, margin: "-40px" },
            transition: y
              ? { duration: 0 }
              : { duration: 0.45, ease: c.EASE_OUT },
            onHoverStart: () => A(!0),
            onHoverEnd: () => A(!1),
            onFocusCapture: () => z(!0),
            onBlurCapture: (e) => {
              e.currentTarget.contains(e.relatedTarget) || z(!1);
            },
            className: (0, m.cn)("w-full max-w-sm", j),
            children: [
              (0, t.jsxs)("div", {
                className:
                  "relative z-10 rounded-3xl border border-border bg-background p-5 sm:p-6",
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "flex items-center justify-between gap-4 text-muted-foreground text-xs",
                    children: [
                      (0, t.jsx)("span", {
                        className: "font-medium",
                        children: e,
                      }),
                      (0, t.jsx)("time", {
                        className: "tabular-nums",
                        children: r,
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-6 grid grid-cols-[4.75rem_1fr] items-center gap-4",
                    children: [
                      (0, t.jsx)(n.motion.div, {
                        animate:
                          k && !y
                            ? { scale: 1.035, rotate: -1 }
                            : { scale: 1, rotate: 0 },
                        transition: c.SPRING_PANEL,
                        className:
                          "size-[4.75rem] overflow-hidden rounded-full border border-border bg-background",
                        children: (0, t.jsx)("img", {
                          src: d,
                          alt: x,
                          className: "size-full object-cover",
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, t.jsx)("h2", {
                            className:
                              "text-balance text-foreground leading-tight tracking-tight text-xl font-medium",
                            children: i,
                          }),
                          (0, t.jsxs)("p", {
                            className:
                              "mt-1 truncate text-sm text-muted-foreground leading-tight",
                            children: ["@ ", s],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-6 grid grid-cols-2 gap-2.5",
                    children: [
                      (0, t.jsx)(l.ButtonLink, {
                        href: b,
                        target: E ? "_blank" : void 0,
                        rel: E ? "noreferrer noopener" : void 0,
                        size: "lg",
                        className:
                          "w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full h-9",
                        children: f,
                      }),
                      (0, t.jsxs)(l.Button, {
                        variant: "outline",
                        size: "lg",
                        onClick: T,
                        "aria-label": C ? "Email copied" : `Copy ${p}`,
                        className:
                          "w-full px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                        children: [
                          (0, t.jsx)(P.ActionSwapIcon, {
                            value: R,
                            animation: "cascade",
                            className: "size-4",
                            children: C
                              ? (0, t.jsx)(h.Check, {
                                  "aria-hidden": !0,
                                  className: "size-4",
                                })
                              : (0, t.jsx)(S.Copy, {
                                  "aria-hidden": !0,
                                  className: "size-4",
                                }),
                          }),
                          (0, t.jsx)(P.ActionSwapText, {
                            value: R,
                            animation: "cascade",
                            children: C ? "Copied" : g,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className:
                  "relative z-0 mx-4 -mt-6 flex min-h-16 items-end justify-center rounded-b-3xl border border-accent/20 bg-accent/10 px-5 pt-8 pb-3 text-foreground",
                children: (0, t.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, t.jsx)(n.motion.span, {
                      "aria-hidden": !0,
                      animate: k && !y ? { scale: 1.15 } : { scale: 1 },
                      transition: c.SPRING_PANEL,
                      className: "size-2.5 shrink-0 rounded-full bg-success",
                    }),
                    (0, t.jsx)("span", {
                      className: "truncate font-medium text-xs",
                      children: a,
                    }),
                  ],
                }),
              }),
            ],
          });
        },
      ],
      806855,
    ));
  var H = e.i(420865);
  (e.s(
    [
      "StoryCard",
      0,
      function ({
        tag: e = "Field notes",
        month: r = "SEP",
        day: i = "04",
        title: s = "Discovering quiet",
        description:
          a = "Beyond the city, green ridgelines stretch into the horizon under a veil of morning mist.",
        imageUrl:
          l = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&fm=webp&q=85&w=1200",
        imageAlt: d = "Green mountain ridges beneath a cloudy sky",
        location: x = "Blue Ridge",
        region: h = "Virginia, USA",
        href: p,
        className: f,
      }) {
        let g = (0, o.useReducedMotion)(),
          b = (0, u.useHoverCapable)(),
          [N, j] = (0, v.useState)(!1),
          y = !!p && /^https?:\/\//.test(p);
        return (0, t.jsxs)(n.motion.article, {
          initial: !g && { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: "-40px" },
          transition: g ? { duration: 0 } : { duration: 0.5, ease: c.EASE_OUT },
          onHoverStart: () => {
            b && j(!0);
          },
          onHoverEnd: () => j(!1),
          className: (0, m.cn)(
            "relative w-full max-w-md rounded-3xl border border-border bg-background p-4 sm:rounded-3xl sm:p-6",
            f,
          ),
          children: [
            p
              ? (0, t.jsx)("a", {
                  href: p,
                  target: y ? "_blank" : void 0,
                  rel: y ? "noreferrer noopener" : void 0,
                  "aria-label": `Open ${s}`,
                  className:
                    "absolute inset-0 z-30 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  children: (0, t.jsxs)("span", {
                    className: "sr-only",
                    children: ["Open ", s],
                  }),
                })
              : null,
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-4 px-1 sm:px-2",
              children: [
                (0, t.jsx)("span", {
                  className:
                    "inline-flex h-8 items-center rounded-lg bg-primary px-3 font-medium text-xs text-primary-foreground",
                  children: e,
                }),
                (0, t.jsxs)("div", {
                  className:
                    "flex h-8 overflow-hidden rounded-lg border border-border bg-primary font-medium text-xs",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "grid min-w-11 place-items-center px-2.5 text-primary-foreground",
                      children: r,
                    }),
                    (0, t.jsx)("span", {
                      className:
                        "grid min-w-10 place-items-center rounded-lg bg-background px-2.5 text-foreground",
                      children: i,
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "px-1 pt-5 pb-5 sm:px-2 sm:pt-6 sm:pb-6",
              children: [
                (0, t.jsx)("h2", {
                  className:
                    "text-balance text-foreground leading-tight tracking-tight text-xl font-medium",
                  children: s,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-2 max-w-[42ch] text-pretty text-muted-foreground text-sm leading-6",
                  children: a,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "relative aspect-[4/3] overflow-hidden rounded-3xl border border-border sm:rounded-3xl",
              children: [
                (0, t.jsx)(n.motion.div, {
                  animate: N && !g ? { scale: 1.035 } : { scale: 1 },
                  transition: c.SPRING_PANEL,
                  className: "absolute -inset-1",
                  children: (0, t.jsx)("img", {
                    src: l,
                    alt: d,
                    className: "size-full object-cover",
                  }),
                }),
                (0, t.jsx)("div", {
                  "aria-hidden": !0,
                  className:
                    "absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background/50 to-transparent",
                }),
                (0, t.jsxs)("div", {
                  className:
                    "absolute bottom-4 left-4 flex max-w-[75%] items-start gap-2 rounded-2xl border border-border bg-background/80 px-3 py-2.5 text-foreground backdrop-blur-md sm:bottom-5 sm:left-5",
                  children: [
                    (0, t.jsx)(H.MapPin, {
                      "aria-hidden": !0,
                      className: "mt-0.5 size-4 shrink-0",
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("p", {
                          className: "truncate font-medium text-sm",
                          children: x,
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-0.5 truncate text-muted-foreground text-xs",
                          children: h,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ],
    364431,
  ),
    e.s([], 372497));
}
