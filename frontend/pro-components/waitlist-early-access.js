// Module 424536
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(532181),
    s = e.i(772328),
    r = e.i(271645),
    i = e.i(824524),
    n = e.i(784046),
    l = e.i(71715),
    o = e.i(237581),
    d = e.i(647163);
  let c = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    u = [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=80&w=96",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=80&w=96",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&q=80&w=96",
    ];
  function m({ children: e }) {
    return (0, t.jsxs)("span", {
      className:
        "relative mx-2 inline-block -rotate-2 border border-foreground px-2 italic",
      children: [
        e,
        (0, t.jsx)("span", {
          className:
            "absolute -left-1.5 -top-1.5 size-2 rounded-full border border-background bg-foreground",
        }),
        (0, t.jsx)("span", {
          className:
            "absolute -right-1.5 -top-1.5 size-2 rounded-full border border-background bg-foreground",
        }),
        (0, t.jsx)("span", {
          className:
            "absolute -bottom-1.5 -left-1.5 size-2 rounded-full border border-background bg-foreground",
        }),
        (0, t.jsx)("span", {
          className:
            "absolute -bottom-1.5 -right-1.5 size-2 rounded-full border border-background bg-foreground",
        }),
      ],
    });
  }
  function x({ avatarUrls: e }) {
    return (0, t.jsx)("div", {
      className: "flex -space-x-2",
      "aria-hidden": !0,
      children: e
        .slice(0, 3)
        .map((e) =>
          (0, t.jsx)(
            "img",
            { src: e, alt: "", className: "size-9 rounded-full object-cover" },
            e,
          ),
        ),
    });
  }
  function p({ totalSeconds: e }) {
    let a,
      s = [
        { label: "Days", value: Math.floor((a = Math.max(0, e)) / 86400) },
        { label: "Hours", value: Math.floor((a % 86400) / 3600) },
        { label: "Minutes", value: Math.floor((a % 3600) / 60) },
        { label: "Seconds", value: a % 60 },
      ];
    return (0, t.jsxs)("div", {
      className:
        "relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-5 px-5 sm:grid-cols-4 sm:gap-x-10 sm:px-8",
      children: [
        (0, t.jsx)("span", {
          className: "sr-only",
          children: s.map((e) => `${e.value} ${e.label}`).join(", "),
        }),
        s.map((e, a) =>
          (0, t.jsxs)(
            "div",
            {
              className: "relative text-center",
              "aria-hidden": !0,
              children: [
                (0, t.jsx)("p", {
                  className:
                    "relative z-10 mb-7 font-medium text-xs uppercase tracking-widest opacity-65",
                  children: e.label,
                }),
                (0, t.jsxs)("span", {
                  className:
                    "relative inline-flex origin-bottom scale-105 sm:scale-110 md:scale-125",
                  children: [
                    (0, t.jsx)(l.NumberTicker, {
                      value: e.value,
                      pad: 2,
                      startOnView: !1,
                      animateOnMount: !1,
                      duration: 0.5,
                      className:
                        "font-medium text-7xl leading-none tracking-tight [mask-image:linear-gradient(to_bottom,black_0%,black_50%,transparent_100%)] sm:text-8xl md:text-9xl",
                    }),
                    (0, t.jsx)(l.NumberTicker, {
                      value: e.value,
                      pad: 2,
                      startOnView: !1,
                      animateOnMount: !1,
                      duration: 0.5,
                      className:
                        "absolute inset-0 mix-blend-screen font-medium text-7xl text-primary/30 leading-none tracking-tight blur-sm [mask-image:linear-gradient(to_bottom,transparent_35%,black_100%)] sm:text-8xl md:text-9xl",
                    }),
                  ],
                }),
                a < s.length - 1
                  ? (0, t.jsx)("span", {
                      className:
                        "absolute -right-5 bottom-4 z-20 hidden text-5xl opacity-45 sm:block md:text-6xl",
                      children: ":",
                    })
                  : null,
              ],
            },
            e.label,
          ),
        ),
      ],
    });
  }
  e.s(
    [
      "WaitlistBlueprint",
      0,
      function ({
        brand: e = "Forward",
        titleBefore: f = "Make the",
        highlightedWord: h = "future",
        titleAfter: b = "feel ready now",
        memberCount: g = 1288,
        countdownSeconds: j = 823702,
        avatarUrls: v = u,
        onJoin: N,
        className: w,
      }) {
        let y = (0, s.useReducedMotion)(),
          k = (0, r.useId)(),
          [E, z] = (0, r.useState)(""),
          [M, T] = (0, r.useState)(),
          [S, A] = (0, r.useState)("idle"),
          [I, $] = (0, r.useState)(j);
        (0, r.useEffect)(() => {
          let e = window.setInterval(() => $((e) => Math.max(0, e - 1)), 1e3);
          return () => window.clearInterval(e);
        }, []);
        let _ = async (e) => {
            e.preventDefault();
            let t = E.trim();
            if (!c.test(t)) {
              (T("Enter a valid email address."), A("error"));
              return;
            }
            (T(void 0), A("loading"));
            try {
              (N ? await N(t) : await new Promise((e) => setTimeout(e, 700)),
                A("success"));
            } catch {
              (T("Couldn’t join right now. Try again."), A("error"));
            }
          },
          O = (e, t = 16) => ({
            initial: !y && {
              opacity: 0,
              transform: `translateY(${t}px)`,
              filter: "blur(5px)",
            },
            animate: {
              opacity: 1,
              transform: "translateY(0px)",
              filter: "blur(0px)",
            },
            transition: y
              ? { duration: 0 }
              : { duration: 0.6, ease: o.EASE_OUT, delay: e },
          });
        return (0, t.jsx)("section", {
          className: (0, d.cn)("w-full bg-background p-2 sm:p-4", w),
          children: (0, t.jsxs)("div", {
            className:
              "relative isolate min-h-[840px] overflow-hidden rounded-3xl border border-border bg-background text-foreground",
            children: [
              (0, t.jsxs)("nav", {
                className:
                  "relative z-20 mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-10",
                children: [
                  (0, t.jsx)("a", {
                    href: "/",
                    className:
                      "flex min-h-10 items-center rounded-full font-medium tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    children: e,
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-1",
                    children: [
                      (0, t.jsx)("a", {
                        href: "#about",
                        className:
                          "flex min-h-10 items-center rounded-full px-3 text-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground",
                        children: "About",
                      }),
                      (0, t.jsx)("a", {
                        href: "#faqs",
                        className:
                          "flex min-h-10 items-center rounded-full px-3 text-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground",
                        children: "FAQs",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("main", {
                className:
                  "relative z-10 mx-auto flex min-h-[510px] w-full max-w-4xl flex-col items-center justify-center px-5 pb-28 text-center sm:px-8 sm:pb-24",
                children: [
                  (0, t.jsx)(a.motion.div, {
                    ...O(0),
                    className: "mb-7",
                    children: (0, t.jsx)(x, { avatarUrls: v }),
                  }),
                  (0, t.jsxs)(a.motion.h1, {
                    ...O(0.07, 24),
                    className:
                      "max-w-4xl text-balance tracking-tight text-3xl md:text-4xl font-medium",
                    children: [
                      f,
                      " ",
                      (0, t.jsx)(m, { children: h }),
                      (0, t.jsx)("span", {
                        className: "mt-2 block",
                        children: b,
                      }),
                    ],
                  }),
                  (0, t.jsxs)(a.motion.form, {
                    ...O(0.15),
                    onSubmit: _,
                    noValidate: !0,
                    className: "mt-10 w-full max-w-xl",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, t.jsx)("label", {
                            htmlFor: `${k}-blueprint-email`,
                            className: "sr-only",
                            children: "Email address",
                          }),
                          (0, t.jsx)(n.Input, {
                            id: `${k}-blueprint-email`,
                            type: "email",
                            value: E,
                            onChange: (e) => {
                              (z(e), T(void 0), "idle" !== S && A("idle"));
                            },
                            placeholder: "Enter your email address",
                            error: !!M,
                            "aria-describedby": M
                              ? `${k}-blueprint-error`
                              : void 0,
                            className: "w-full min-w-0 flex-1",
                            classNames: {
                              input:
                                "text-sm placeholder:text-muted-foreground sm:text-base",
                            },
                          }),
                          (0, t.jsx)(i.StatefulButton, {
                            type: "submit",
                            state: S,
                            size: "lg",
                            loadingText: "Joining",
                            successText: "You’re in",
                            errorText: "Try again",
                            className:
                              "shrink-0 bg-primary px-5 text-primary-foreground hover:bg-primary/90 rounded-full h-9",
                            children: "Join waitlist",
                          }),
                        ],
                      }),
                      (0, t.jsx)("p", {
                        id: `${k}-blueprint-error`,
                        "aria-live": "polite",
                        className:
                          "mt-2 flex min-h-5 items-center justify-center gap-1 text-xs leading-none opacity-75",
                        children:
                          M ??
                          (0, t.jsxs)(t.Fragment, {
                            children: [
                              (0, t.jsx)(l.NumberTicker, {
                                value: g,
                                locale: !0,
                                duration: 0.75,
                                className: "font-normal leading-none",
                              }),
                              (0, t.jsx)("span", {
                                children: "people already joined",
                              }),
                            ],
                          }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)(a.motion.div, {
                ...O(0.24, 36),
                className: "absolute inset-x-0 bottom-[-2.5rem] z-10",
                children: (0, t.jsx)(p, { totalSeconds: I }),
              }),
            ],
          }),
        });
      },
    ],
    629191,
  );
  var f = e.i(96892),
    h = e.i(271567),
    b = e.i(926894),
    g = e.i(866627),
    j = e.i(88653);
  let v = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    N = [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=80&w=96",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=80&w=96",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&q=80&w=96",
    ];
  function w() {
    return (0, t.jsx)("div", {
      className: "flex -space-x-2",
      "aria-hidden": !0,
      children: N.map((e) =>
        (0, t.jsx)(
          "img",
          {
            src: e,
            alt: "",
            className:
              "size-9 rounded-full border-2 border-background object-cover",
          },
          e,
        ),
      ),
    });
  }
  function y({ totalSeconds: e }) {
    let a,
      s,
      r =
        ((s = Math.floor((a = Math.max(0, e)) / 86400)),
        [
          { label: "Days", value: s },
          { label: "Hours", value: Math.floor((a % 86400) / 3600) },
          { label: "Minutes", value: Math.floor((a % 3600) / 60) },
          { label: "Seconds", value: a % 60 },
        ]);
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsx)("span", {
          className: "sr-only",
          children: r.map((e) => `${e.value} ${e.label}`).join(", "),
        }),
        (0, t.jsx)("div", {
          "aria-hidden": !0,
          className: "flex items-center justify-center gap-2 sm:gap-3",
          children: r.map((e, a) =>
            (0, t.jsxs)(
              "div",
              {
                className: "contents",
                children: [
                  a > 0
                    ? (0, t.jsx)("span", {
                        className: "font-medium text-muted-foreground",
                        children: ":",
                      })
                    : null,
                  (0, t.jsxs)("div", {
                    className:
                      "flex size-16 flex-col items-center justify-center border border-border bg-background sm:size-20 rounded-full",
                    children: [
                      (0, t.jsx)(l.NumberTicker, {
                        value: e.value,
                        pad: "Days" === e.label ? 3 : 2,
                        duration: 0.45,
                        startOnView: !1,
                        animateOnMount: !1,
                        className: "font-medium text-lg tabular-nums",
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "mt-1 font-medium text-xs text-muted-foreground uppercase tracking-wider",
                        children: e.label,
                      }),
                    ],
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
  function k() {
    let e = (0, s.useReducedMotion)(),
      [i, n] = (0, r.useState)(e ? "answered" : "composing");
    return (
      (0, r.useEffect)(() => {
        if (e) return void n("answered");
        let t = [],
          a = () => {
            (n("composing"),
              t.push(
                window.setTimeout(() => n("sent"), 900),
                window.setTimeout(() => n("typing"), 1700),
                window.setTimeout(() => n("answered"), 3e3),
              ));
          };
        a();
        let s = window.setInterval(a, 6800);
        return () => {
          (window.clearInterval(s),
            t.forEach((e) => {
              window.clearTimeout(e);
            }));
        };
      }, [e]),
      (0, t.jsx)(a.motion.div, {
        initial: !e && { opacity: 0, transform: "translateY(64px)" },
        animate: { opacity: 1, transform: "translateY(0px)" },
        transition: e
          ? { duration: 0 }
          : { duration: 0.8, ease: o.EASE_OUT, delay: 0.18 },
        className:
          "relative mx-auto mt-14 h-[500px] w-full max-w-md overflow-hidden sm:mt-16 sm:h-[540px]",
        children: (0, t.jsxs)("figure", {
          className:
            "absolute left-1/2 top-5 h-[40rem] w-80 -translate-x-1/2 rounded-3xl border-[8px] border-foreground/15 bg-background/70 text-foreground backdrop-blur-xl",
          children: [
            (0, t.jsx)("figcaption", {
              className: "sr-only",
              children: "Relay AI chat on iPhone",
            }),
            (0, t.jsx)("span", {
              className:
                "absolute -left-3 top-28 h-10 w-1.5 rounded-full bg-foreground/20",
            }),
            (0, t.jsx)("span", {
              className:
                "absolute -left-3 top-40 h-16 w-1.5 rounded-full bg-foreground/20",
            }),
            (0, t.jsx)("span", {
              className:
                "absolute -left-3 top-60 h-16 w-1.5 rounded-full bg-foreground/20",
            }),
            (0, t.jsx)("span", {
              className:
                "absolute -right-3 top-40 h-24 w-1.5 rounded-full bg-foreground/20",
            }),
            (0, t.jsxs)("div", {
              className:
                "relative h-full overflow-hidden rounded-3xl border border-border bg-background px-4 pt-5",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "absolute left-1/2 top-3 z-10 h-7 w-24 -translate-x-1/2 rounded-full bg-foreground",
                }),
                (0, t.jsxs)("div", {
                  className:
                    "flex items-center justify-between px-1 pt-1 text-xs",
                  children: [
                    (0, t.jsx)("span", {
                      className: "font-medium tabular-nums",
                      children: "9:41",
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-1.5",
                      "aria-hidden": !0,
                      children: [
                        (0, t.jsx)("span", {
                          className: "flex items-end gap-px",
                          children: [3, 5, 7, 9].map((e) =>
                            (0, t.jsx)(
                              "span",
                              {
                                className: "w-0.5 rounded-full bg-current",
                                style: { height: e },
                              },
                              e,
                            ),
                          ),
                        }),
                        (0, t.jsx)(g.Wifi, { className: "size-3.5" }),
                        (0, t.jsx)("span", {
                          className:
                            "h-2.5 w-5 rounded-full border border-current",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-8 flex items-center justify-center gap-2 border-border border-b pb-4",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "grid size-8 place-items-center rounded-full bg-muted",
                      children: (0, t.jsx)(h.Bot, {
                        "aria-hidden": !0,
                        className: "size-4",
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("p", {
                          className: "font-medium text-sm",
                          children: "Relay AI",
                        }),
                        (0, t.jsx)("p", {
                          className: "text-muted-foreground text-xs",
                          children: "Online",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "mt-5 space-y-3 text-sm",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-end gap-2",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "grid size-7 shrink-0 place-items-center rounded-full bg-muted",
                          children: (0, t.jsx)(h.Bot, {
                            "aria-hidden": !0,
                            className: "size-3.5",
                          }),
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "max-w-[78%] rounded-2xl rounded-bl-md border border-border bg-background px-3 py-2.5",
                          children: "What should we work on?",
                        }),
                      ],
                    }),
                    (0, t.jsxs)(j.AnimatePresence, {
                      initial: !1,
                      mode: "popLayout",
                      children: [
                        "composing" !== i
                          ? (0, t.jsx)(
                              a.motion.div,
                              {
                                initial: !e && {
                                  opacity: 0,
                                  transform: "translateY(28px) scale(0.94)",
                                },
                                animate: {
                                  opacity: 1,
                                  transform: "translateY(0px) scale(1)",
                                },
                                transition: e
                                  ? { duration: 0 }
                                  : o.SPRING_PANEL,
                                className:
                                  "ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-primary px-3 py-2.5 text-primary-foreground",
                                children: "Draft a launch plan for Friday.",
                              },
                              "user-message",
                            )
                          : null,
                        "typing" === i
                          ? (0, t.jsx)(
                              a.motion.div,
                              {
                                initial: !e && {
                                  opacity: 0,
                                  transform: "translateY(6px)",
                                },
                                animate: {
                                  opacity: 1,
                                  transform: "translateY(0px)",
                                },
                                exit: {
                                  opacity: 0,
                                  transform: "translateY(-4px)",
                                },
                                transition: e
                                  ? { duration: 0 }
                                  : { duration: 0.25, ease: o.EASE_OUT },
                                className: "flex items-center gap-1.5 pl-9",
                                "aria-label": "Relay AI is typing",
                                children: [0, 1, 2].map((s) =>
                                  (0, t.jsx)(
                                    a.motion.span,
                                    {
                                      className:
                                        "size-1.5 rounded-full bg-muted-foreground",
                                      animate: e
                                        ? void 0
                                        : {
                                            opacity: [0.35, 1, 0.35],
                                            y: [0, -2, 0],
                                          },
                                      transition: {
                                        duration: 0.7,
                                        repeat: 1 / 0,
                                        delay: 0.12 * s,
                                        ease: o.EASE_OUT,
                                      },
                                    },
                                    s,
                                  ),
                                ),
                              },
                              "typing",
                            )
                          : null,
                        "answered" === i
                          ? (0, t.jsxs)(
                              a.motion.div,
                              {
                                initial: !e && {
                                  opacity: 0,
                                  transform: "translateY(8px)",
                                  filter: "blur(3px)",
                                },
                                animate: {
                                  opacity: 1,
                                  transform: "translateY(0px)",
                                  filter: "blur(0px)",
                                },
                                transition: e
                                  ? { duration: 0 }
                                  : { duration: 0.4, ease: o.EASE_OUT },
                                className: "flex items-end gap-2",
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "grid size-7 shrink-0 place-items-center rounded-full bg-muted",
                                    children: (0, t.jsx)(h.Bot, {
                                      "aria-hidden": !0,
                                      className: "size-3.5",
                                    }),
                                  }),
                                  (0, t.jsx)("div", {
                                    className:
                                      "max-w-[82%] rounded-2xl rounded-bl-md border border-border bg-background px-3 py-2.5 leading-5",
                                    children:
                                      "Done. I organized the brief into launch, review, and release steps.",
                                  }),
                                ],
                              },
                              "agent-answer",
                            )
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "absolute inset-x-4 bottom-4 flex min-h-12 items-center gap-2 rounded-full border border-border bg-background p-1.5 pl-4",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "min-w-0 flex-1 truncate text-xs text-muted-foreground",
                      children:
                        "composing" === i
                          ? "Draft a launch plan for Friday."
                          : "Message Relay AI…",
                    }),
                    (0, t.jsx)("span", {
                      className:
                        "grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground",
                      children: (0, t.jsx)(f.ArrowUp, {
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
      })
    );
  }
  (e.s(
    [
      "WaitlistEarlyAccess",
      0,
      function ({
        brand: e = "Relay",
        title: l = "Get early access",
        description:
          c = "We’re getting close. Join the waitlist and be first to try a calmer way to plan, focus, and ship.",
        socialProof: u = "Join 1,000+ others on the waitlist",
        countdownSeconds: m = 0x107f164,
        onJoin: x,
        className: p,
      }) {
        let f = (0, s.useReducedMotion)(),
          h = (0, r.useId)(),
          [g, j] = (0, r.useState)(""),
          [N, E] = (0, r.useState)(),
          [z, M] = (0, r.useState)("idle"),
          [T, S] = (0, r.useState)(m);
        (0, r.useEffect)(() => {
          let e = window.setInterval(() => S((e) => Math.max(0, e - 1)), 1e3);
          return () => window.clearInterval(e);
        }, []);
        let A = async (e) => {
          e.preventDefault();
          let t = g.trim();
          if (!v.test(t)) {
            (E("Enter a valid email address."), M("error"));
            return;
          }
          (E(void 0), M("loading"));
          try {
            (x ? await x(t) : await new Promise((e) => setTimeout(e, 700)),
              M("success"));
          } catch {
            (E("Couldn’t join right now. Please try again."), M("error"));
          }
        };
        return (0, t.jsxs)("section", {
          className: (0, d.cn)(
            "relative isolate min-h-[860px] w-full overflow-hidden bg-background px-4 pt-14 text-foreground sm:pt-16",
            p,
          ),
          children: [
            (0, t.jsx)("div", {
              "aria-hidden": !0,
              className:
                "absolute inset-x-0 bottom-0 h-[58%] bg-[radial-gradient(ellipse_at_bottom,var(--accent)_0%,transparent_66%)] opacity-20",
            }),
            (0, t.jsxs)(a.motion.div, {
              initial: !f && {
                opacity: 0,
                transform: "translateY(14px)",
                filter: "blur(6px)",
              },
              animate: {
                opacity: 1,
                transform: "translateY(0px)",
                filter: "blur(0px)",
              },
              transition: f
                ? { duration: 0 }
                : { duration: 0.55, ease: o.EASE_OUT },
              className:
                "relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center",
              children: [
                (0, t.jsx)("a", {
                  href: "/",
                  "aria-label": `${e} home`,
                  className:
                    "grid size-12 place-items-center rounded-full bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  children: (0, t.jsx)(b.Link2, {
                    "aria-hidden": !0,
                    className: "size-6",
                  }),
                }),
                (0, t.jsx)("h1", {
                  className:
                    "mt-6 text-balance tracking-tight text-3xl md:text-4xl font-medium",
                  children: l,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-3 max-w-md text-pretty text-muted-foreground text-sm leading-6 sm:text-base",
                  children: c,
                }),
                (0, t.jsxs)("form", {
                  onSubmit: A,
                  noValidate: !0,
                  className: "mt-6 w-full max-w-xl",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, t.jsx)("label", {
                          htmlFor: `${h}-email`,
                          className: "sr-only",
                          children: "Email address",
                        }),
                        (0, t.jsx)(n.Input, {
                          id: `${h}-email`,
                          type: "email",
                          value: g,
                          onChange: (e) => {
                            (j(e), E(void 0), "idle" !== z && M("idle"));
                          },
                          placeholder: "Your email address",
                          error: !!N,
                          "aria-describedby": N ? h : void 0,
                          className: "w-full min-w-0 flex-1",
                          classNames: {
                            input:
                              "text-base placeholder:text-muted-foreground sm:text-sm",
                          },
                        }),
                        (0, t.jsx)(i.StatefulButton, {
                          type: "submit",
                          state: z,
                          size: "lg",
                          loadingText: "Joining",
                          successText: "You’re in",
                          errorText: "Try again",
                          className: "shrink-0 px-5 text-sm rounded-full h-9",
                          children: "Join waitlist",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      id: h,
                      "aria-live": "polite",
                      className: (0, d.cn)(
                        "mt-2 min-h-5 text-xs",
                        N ? "text-destructive" : "text-muted-foreground",
                      ),
                      children:
                        N ?? "No spam. We’ll only email when access is ready.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "mt-4 flex items-center gap-3",
                  children: [
                    (0, t.jsx)(w, {}),
                    (0, t.jsx)("span", {
                      className: "text-muted-foreground text-xs sm:text-sm",
                      children: u,
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "mt-6",
                  children: (0, t.jsx)(y, { totalSeconds: T }),
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "relative z-10 mx-auto max-w-xl",
              children: (0, t.jsx)(k, {}),
            }),
            (0, t.jsx)("span", {
              className: "sr-only",
              "aria-live": "polite",
              children: "success" === z ? "You joined the waitlist." : null,
            }),
          ],
        });
      },
    ],
    424536,
  ),
    e.s([], 490399));
}
