// Module 453956
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(772328),
    i = e.i(271645),
    n = e.i(647163);
  let s = [
      {
        id: "collect",
        label: "Collect",
        title: "Every request lands in one inbox",
        description:
          "Feedback from support, sales, and your own team arrives in a single list, already tagged and attributed.",
      },
      {
        id: "sort",
        label: "Sort",
        title: "Plan the work in three lanes",
        description:
          "Move requests into Now, Next, and Later so everyone can see what is being built and what is waiting.",
      },
      {
        id: "review",
        label: "Review",
        title: "Approve with the context in view",
        description:
          "Open any item to see its checklist, reviewers, and remaining work before it moves forward.",
      },
      {
        id: "ship",
        label: "Ship",
        title: "Bundle finished work into a release",
        description:
          "Completed items roll into release notes your customers can read, while later work stays queued.",
      },
    ],
    a = [
      { id: "search", title: "Faster search", tag: "Core", owner: "AL" },
      { id: "export", title: "Export to CSV", tag: "Data", owner: "MK" },
      {
        id: "dark",
        title: "Dark mode for reports",
        tag: "Design",
        owner: "JR",
      },
      { id: "alerts", title: "Slack alerts", tag: "Integrations", owner: "SO" },
      { id: "bulk", title: "Bulk edit tasks", tag: "Core", owner: "TN" },
      { id: "usage", title: "Usage dashboard", tag: "Data", owner: "EV" },
    ],
    l = [
      { title: "Now", ids: ["search", "export"] },
      { title: "Next", ids: ["dark", "alerts"] },
      { title: "Later", ids: ["bulk", "usage"] },
    ],
    o = [
      "Index rebuilt for large workspaces",
      "Results ranked by recent activity",
      "Keyboard shortcuts documented",
    ],
    c = ["AL", "MK", "JR"],
    d = ["search", "export", "dark", "alerts"],
    u = {
      eyebrow: "Product tour",
      title: "From scattered requests to a shipped release.",
      description:
        "Follow one week of work through the board, from the first request to the notes your customers read.",
      stepsLabel: "Tour steps",
      stepCounter: "step",
      inbox: "Inbox",
      inboxNew: "new",
      inReview: "In review",
      queue: "Queue",
      approvals: "2 of 3 approvals",
      readyToShip: "Ready to ship",
      release: "Release",
      releaseName: "Version 2.4",
      releaseStatus: "Published",
      improvements: "improvements",
      releaseAudience: "sent to 1,284 readers",
      upNext: "Up next",
    };
  var m = e.i(237581);
  let f = { row: 14, card: 16, focus: 20, mini: 12, chip: 999 },
    p = { duration: 0 };
  function x(e) {
    return e ? p : m.SPRING_PANEL;
  }
  let h = { duration: 0.3, ease: m.EASE_OUT },
    g = { duration: 0.25, delay: 0.08, ease: m.EASE_OUT };
  var v = e.i(532181),
    w = e.i(895420),
    y = e.i(824524);
  function b({
    index: e,
    count: r,
    title: i,
    description: s,
    active: a,
    progress: l,
    onSelect: o,
  }) {
    let c = (0, w.useTransform)(l, (t) => Math.min(1, Math.max(0, t * r - e)));
    return (0, t.jsx)("li", {
      className:
        "rounded-2xl has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground",
      children: (0, t.jsxs)(y.Button, {
        variant: "plain",
        type: "button",
        "aria-current": a ? "step" : void 0,
        onClick: o,
        className:
          "block w-full py-4 text-left focus-visible:ring-0 focus-visible:ring-offset-0",
        children: [
          (0, t.jsxs)("span", {
            className: "flex items-baseline gap-4",
            children: [
              (0, t.jsx)("span", {
                className:
                  "w-6 shrink-0 font-mono text-muted-foreground text-xs tabular-nums",
                children: String(e + 1).padStart(2, "0"),
              }),
              (0, t.jsx)("span", {
                className: (0, n.cn)(
                  "font-medium text-xl transition-colors duration-300",
                  a ? "text-foreground" : "text-muted-foreground",
                ),
                children: i,
              }),
            ],
          }),
          (0, t.jsx)("span", {
            style: { transitionTimingFunction: m.EASE_OUT_CSS },
            className: (0, n.cn)(
              "grid pl-10 transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
              a ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            ),
            children: (0, t.jsx)("span", {
              className: "min-h-0 overflow-hidden",
              children: (0, t.jsx)("span", {
                className: "block pt-2 text-muted-foreground text-sm leading-6",
                children: s,
              }),
            }),
          }),
          (0, t.jsx)("span", {
            className:
              "mt-4 ml-10 block h-px overflow-hidden rounded-full bg-border",
            children: (0, t.jsx)(v.motion.span, {
              style: { scaleX: c },
              className: "block h-full origin-left bg-foreground",
            }),
          }),
        ],
      }),
    });
  }
  var j = e.i(88653),
    N = e.i(872289);
  function k({ steps: e, active: r, ariaLabel: i, reduce: n, onSelect: s }) {
    return (0, t.jsxs)("div", {
      className: "mt-8 lg:hidden",
      children: [
        (0, t.jsx)(N.Tabs, {
          value: r.id,
          onValueChange: (t) => s(e.findIndex((e) => e.id === t)),
          variant: "pill",
          children: (0, t.jsx)(N.TabsList, {
            "aria-label": i,
            className: "w-full *:flex-1",
            children: e.map((e) =>
              (0, t.jsx)(
                N.TabsTrigger,
                { value: e.id, className: "w-full px-2", children: e.label },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsx)(j.AnimatePresence, {
          mode: "wait",
          initial: !1,
          children: (0, t.jsxs)(
            v.motion.div,
            {
              initial: !n && { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: n ? { opacity: 0 } : { opacity: 0, y: -4 },
              transition: x(n),
              className: "mt-5",
              "aria-live": "polite",
              children: [
                (0, t.jsx)("h3", {
                  className: "font-medium text-xl",
                  children: r.title,
                }),
                (0, t.jsx)("p", {
                  className: "mt-2 text-muted-foreground text-sm leading-6",
                  children: r.description,
                }),
              ],
            },
            r.id,
          ),
        }),
      ],
    });
  }
  var S = e.i(624006);
  function E({ children: e }) {
    return (0, t.jsx)(v.motion.p, {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: h,
      className:
        "mb-3 font-mono text-muted-foreground text-xs uppercase tracking-widest",
      children: e,
    });
  }
  var L = e.i(689664);
  function T({ initials: e, className: r }) {
    return (0, t.jsx)("span", {
      className: (0, n.cn)(
        "grid size-7 shrink-0 place-items-center rounded-full bg-muted font-medium text-xs",
        r,
      ),
      children: e,
    });
  }
  function M({ item: e, variant: r, transition: i, reduce: s, focus: a }) {
    return (0, t.jsx)(v.motion.div, {
      layoutId: `product-tour-${e.id}`,
      transition: i,
      style: { borderRadius: f[r] },
      className: (0, n.cn)(
        "overflow-hidden border border-border bg-background",
        "chip" === r && "border-foreground/20",
      ),
      children: (0, t.jsxs)(
        v.motion.div,
        {
          layout: "position",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: g,
          children: [
            "row" === r
              ? (0, t.jsxs)("div", {
                  className: "flex items-center gap-3 px-3 py-2.5",
                  children: [
                    (0, t.jsx)(T, { initials: e.owner }),
                    (0, t.jsx)("span", {
                      className: "min-w-0 flex-1 truncate text-sm",
                      children: e.title,
                    }),
                    (0, t.jsx)("span", {
                      className: "text-muted-foreground text-xs",
                      children: e.tag,
                    }),
                  ],
                })
              : null,
            "card" === r
              ? (0, t.jsxs)("div", {
                  className: "p-3",
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-muted-foreground text-xs",
                      children: e.tag,
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-1 font-medium text-sm leading-5",
                      children: e.title,
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-3 flex justify-end",
                      children: (0, t.jsx)(T, { initials: e.owner }),
                    }),
                  ],
                })
              : null,
            "focus" === r && a
              ? (0, t.jsxs)("div", {
                  className: "p-5",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center justify-between gap-3",
                      children: [
                        (0, t.jsx)("p", {
                          className: "text-muted-foreground text-xs",
                          children: e.tag,
                        }),
                        (0, t.jsx)("div", {
                          className: "flex -space-x-1",
                          children: a.reviewers.map((e) =>
                            (0, t.jsx)(
                              T,
                              {
                                initials: e,
                                className: "ring-2 ring-background",
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-2 font-medium text-xl",
                      children: e.title,
                    }),
                    (0, t.jsx)("ul", {
                      className: "mt-5 space-y-3",
                      children: a.checklist.map((e, r) =>
                        (0, t.jsxs)(
                          v.motion.li,
                          {
                            initial: !s && { opacity: 0, x: -6 },
                            animate: { opacity: 1, x: 0 },
                            transition: s
                              ? p
                              : { ...m.SPRING_PANEL, delay: 0.25 + 0.08 * r },
                            className: "flex items-center gap-3 text-sm",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "grid size-5 shrink-0 place-items-center rounded-full bg-muted",
                                children: (0, t.jsx)(L.Check, {
                                  className: "size-3",
                                  "aria-hidden": "true",
                                }),
                              }),
                              e,
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-6 flex items-center justify-between gap-3 border-border border-t pt-4 text-sm",
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-muted-foreground",
                          children: a.approvals,
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "rounded-full bg-primary px-3 py-1.5 font-medium text-primary-foreground text-xs",
                          children: a.readyToShip,
                        }),
                      ],
                    }),
                  ],
                })
              : null,
            "mini" === r
              ? (0, t.jsx)("p", {
                  className: "truncate px-3 py-2 text-muted-foreground text-xs",
                  children: e.title,
                })
              : null,
            "chip" === r
              ? (0, t.jsxs)("p", {
                  className:
                    "flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-xs",
                  children: [
                    (0, t.jsx)(L.Check, {
                      className: "size-3",
                      "aria-hidden": "true",
                    }),
                    e.title,
                  ],
                })
              : null,
          ],
        },
        r,
      ),
    });
  }
  function P({ model: e, transition: r }) {
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)(E, {
          children: [
            e.labels.inbox,
            " · ",
            e.items.length,
            " ",
            e.labels.inboxNew,
          ],
        }),
        (0, t.jsx)("div", {
          className: "flex flex-col gap-2",
          children: e.items.map((e) =>
            (0, t.jsx)(M, { item: e, variant: "row", transition: r }, e.id),
          ),
        }),
      ],
    });
  }
  function R({ model: e, transition: r, reduce: i }) {
    let { focus: n, queue: s, labels: a } = e;
    return (0, t.jsxs)("div", {
      className: "grid h-full gap-3 sm:grid-cols-[minmax(0,1fr)_11rem]",
      children: [
        (0, t.jsxs)("div", {
          className: "min-w-0",
          children: [
            (0, t.jsx)(E, { children: a.inReview }),
            n
              ? (0, t.jsx)(M, {
                  item: n,
                  variant: "focus",
                  transition: r,
                  reduce: i,
                  focus: {
                    checklist: e.checklist,
                    reviewers: e.reviewers,
                    approvals: a.approvals,
                    readyToShip: a.readyToShip,
                  },
                })
              : null,
          ],
        }),
        (0, t.jsxs)("div", {
          className: "hidden min-w-0 sm:block",
          children: [
            (0, t.jsx)(E, { children: a.queue }),
            (0, t.jsx)("div", {
              className: "flex flex-col gap-1.5",
              children: s.map((e) =>
                (0, t.jsx)(
                  M,
                  { item: e, variant: "mini", transition: r },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      ],
    });
  }
  function C({ model: e, transition: r }) {
    let { shipped: i, later: n, labels: s } = e;
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsx)(E, { children: s.release }),
        (0, t.jsxs)(v.motion.div, {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: r,
          className: "rounded-2xl border border-border p-5",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-3",
              children: [
                (0, t.jsx)("p", {
                  className: "font-medium text-xl",
                  children: s.releaseName,
                }),
                (0, t.jsx)("span", {
                  className:
                    "rounded-full border border-border px-2.5 py-1 text-xs",
                  children: s.releaseStatus,
                }),
              ],
            }),
            (0, t.jsxs)("p", {
              className: "mt-1 text-muted-foreground text-sm",
              children: [
                i.length,
                " ",
                s.improvements,
                " · ",
                s.releaseAudience,
              ],
            }),
            (0, t.jsx)("div", {
              className: "mt-5 flex flex-wrap gap-2",
              children: i.map((e) =>
                (0, t.jsx)(
                  M,
                  { item: e, variant: "chip", transition: r },
                  e.id,
                ),
              ),
            }),
          ],
        }),
        (0, t.jsx)("p", {
          className:
            "mt-6 mb-2 font-mono text-muted-foreground text-xs uppercase tracking-widest",
          children: s.upNext,
        }),
        (0, t.jsx)("div", {
          className: "grid grid-cols-2 gap-2",
          children: n.map((e) =>
            (0, t.jsx)(M, { item: e, variant: "mini", transition: r }, e.id),
          ),
        }),
      ],
    });
  }
  function A({ model: e, transition: r }) {
    return (0, t.jsx)("div", {
      className: "grid h-full grid-cols-3 gap-3",
      children: e.lanes.map((e) =>
        (0, t.jsxs)(
          "div",
          {
            className: "min-w-0",
            children: [
              (0, t.jsxs)(E, { children: [e.title, " · ", e.items.length] }),
              (0, t.jsx)("div", {
                className: "flex flex-col gap-2",
                children: e.items.map((e) =>
                  (0, t.jsx)(
                    M,
                    { item: e, variant: "card", transition: r },
                    e.id,
                  ),
                ),
              }),
            ],
          },
          e.title,
        ),
      ),
    });
  }
  function W({ current: e, index: r, count: i, model: n, reduce: s }) {
    let a = s ? p : m.SPRING_LAYOUT;
    return (0, t.jsxs)("div", {
      role: "img",
      "aria-label": `${e.label}: ${e.description}`,
      className: "relative rounded-3xl border border-border bg-background p-2",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between px-3 py-2",
          children: [
            (0, t.jsxs)("div", {
              className: "flex gap-1.5",
              "aria-hidden": "true",
              children: [
                (0, t.jsx)("span", {
                  className: "size-2.5 rounded-full bg-muted",
                }),
                (0, t.jsx)("span", {
                  className: "size-2.5 rounded-full bg-muted",
                }),
                (0, t.jsx)("span", {
                  className: "size-2.5 rounded-full bg-muted",
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "relative h-5 w-40 overflow-hidden text-right",
              children: (0, t.jsx)(j.AnimatePresence, {
                initial: !1,
                mode: "popLayout",
                children: (0, t.jsxs)(
                  v.motion.span,
                  {
                    initial: !s && { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: s ? { opacity: 0 } : { opacity: 0, y: -10 },
                    transition: x(s),
                    className:
                      "absolute inset-0 whitespace-nowrap font-mono text-muted-foreground text-xs",
                    children: [
                      e.label.toLowerCase(),
                      " · ",
                      n.labels.stepCounter,
                      " ",
                      r + 1,
                      "/",
                      i,
                    ],
                  },
                  e.id,
                ),
              }),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className:
            "relative h-[26rem] overflow-hidden rounded-2xl border border-border p-4 sm:p-5",
          children: (0, t.jsxs)(S.LayoutGroup, {
            id: "product-tour",
            children: [
              "collect" === e.id
                ? (0, t.jsx)(P, { model: n, transition: a })
                : null,
              "sort" === e.id
                ? (0, t.jsx)(A, { model: n, transition: a })
                : null,
              "review" === e.id
                ? (0, t.jsx)(R, { model: n, transition: a, reduce: s })
                : null,
              "ship" === e.id
                ? (0, t.jsx)(C, { model: n, transition: a })
                : null,
            ],
          }),
        }),
      ],
    });
  }
  var O = e.i(433768),
    B = e.i(310542);
  function H(e, t) {
    return Math.min(t - 1, Math.floor(e * t));
  }
  function V(e, t) {
    return e.flatMap((e) => {
      let r = t.get(e);
      return r ? [r] : [];
    });
  }
  function I({
    className: e,
    steps: m = s,
    items: f = a,
    lanes: p = l,
    focusId: x = "search",
    checklist: h = o,
    reviewers: g = c,
    shippedIds: v = d,
    labels: w,
    trackHeight: y,
    onStepChange: j,
  }) {
    let N = (0, r.useReducedMotion)(),
      S = (function (e) {
        let [t, r] = (0, i.useState)(!1);
        return (
          (0, i.useEffect)(() => {
            let t = window.matchMedia(e),
              i = () => r(t.matches);
            return (
              i(),
              t.addEventListener("change", i),
              () => t.removeEventListener("change", i)
            );
          }, [e]),
          t
        );
      })("(min-width: 1024px)"),
      E = (0, i.useId)(),
      L = m.length,
      T = y ?? `${80 * Math.max(L, 1)}vh`,
      {
        trackRef: M,
        step: P,
        scrollYProgress: R,
        goTo: C,
      } = (function ({ count: e, pinned: t, reduce: r }) {
        let n = (0, i.useRef)(null),
          [s, a] = (0, i.useState)(0),
          { scrollYProgress: l } = (0, B.useScroll)({
            target: n,
            offset: ["start start", "end end"],
          });
        return (
          (0, O.useMotionValueEvent)(l, "change", (r) => {
            t && a(H(r, e));
          }),
          (0, i.useEffect)(() => {
            t && a(H(l.get(), e));
          }, [t, l, e]),
          {
            trackRef: n,
            step: Math.max(0, Math.min(s, e - 1)),
            scrollYProgress: l,
            goTo: (i) => {
              let s = n.current;
              if (!t || !s) return void a(i);
              let l = s.getBoundingClientRect().top + window.scrollY,
                o = s.offsetHeight - window.innerHeight;
              window.scrollTo({
                top: l + ((i + 0.2) / e) * o,
                behavior: r ? "auto" : "smooth",
              });
            },
          }
        );
      })({ count: L, pinned: S, reduce: N }),
      A = (0, i.useMemo)(() => ({ ...u, ...w }), [w]),
      z = (0, i.useMemo)(() => {
        let e = new Map(f.map((e) => [e.id, e])),
          t = V(v, e),
          r = new Set(t.map((e) => e.id));
        return {
          items: f,
          lanes: p.map((t) => ({ title: t.title, items: V(t.ids, e) })),
          focus: e.get(x),
          queue: f.filter((e) => e.id !== x),
          shipped: t,
          later: f.filter((e) => !r.has(e.id)),
          checklist: h,
          reviewers: g,
          labels: A,
        };
      }, [f, p, x, v, h, g, A]),
      U = m[P],
      F = (0, i.useRef)(j);
    F.current = j;
    let $ = (0, i.useRef)(!1);
    return ((0, i.useEffect)(() => {
      if (!$.current) {
        $.current = !0;
        return;
      }
      U && F.current?.(U, P);
    }, [U, P]),
    U)
      ? (0, t.jsx)("section", {
          className: (0, n.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-20 lg:py-0",
            e,
          ),
          "aria-labelledby": E,
          children: (0, t.jsx)("div", {
            ref: M,
            style: { "--product-tour-track": T },
            className: "mx-auto w-full max-w-6xl lg:h-(--product-tour-track)",
            children: (0, t.jsx)("div", {
              className:
                "lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center",
              children: (0, t.jsxs)("div", {
                className:
                  "grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("p", {
                        className:
                          "font-mono text-muted-foreground text-xs uppercase tracking-widest",
                        children: A.eyebrow,
                      }),
                      (0, t.jsx)("h2", {
                        id: E,
                        className:
                          "mt-4 text-balance font-medium text-4xl tracking-tight",
                        children: A.title,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-4 max-w-md text-pretty text-muted-foreground leading-7",
                        children: A.description,
                      }),
                      (0, t.jsx)("ol", {
                        className: "mt-10 hidden lg:block",
                        children: m.map((e, r) =>
                          (0, t.jsx)(
                            b,
                            {
                              index: r,
                              count: L,
                              title: e.title,
                              description: e.description,
                              active: r === P,
                              progress: R,
                              onSelect: () => C(r),
                            },
                            e.id,
                          ),
                        ),
                      }),
                      (0, t.jsx)(k, {
                        steps: m,
                        active: U,
                        ariaLabel: A.stepsLabel,
                        reduce: N,
                        onSelect: C,
                      }),
                    ],
                  }),
                  (0, t.jsx)(W, {
                    current: U,
                    index: P,
                    count: L,
                    model: z,
                    reduce: N,
                  }),
                ],
              }),
            }),
          }),
        })
      : null;
  }
  e.s(
    [
      "ProductTourScrollPreview",
      0,
      function () {
        return (0, t.jsx)(I, {});
      },
    ],
    453956,
  );
}
