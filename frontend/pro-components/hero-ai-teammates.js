// Module 886848
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(635416),
    a = e.i(375775),
    r = e.i(279202),
    i = e.i(226091),
    n = e.i(615227),
    l = e.i(263676),
    o = e.i(532181),
    d = e.i(387652),
    c = e.i(772328),
    m = e.i(271645),
    u = e.i(18643),
    x = e.i(824524),
    h = e.i(24875),
    p = e.i(308568),
    f = e.i(237581),
    g = e.i(641163),
    b = e.i(647163);
  let v = [
    {
      id: "launch",
      name: "Milo",
      role: "Launch planner",
      avatar: "mint",
      detail: "Keeping the launch moving",
      greeting:
        "I’m here to keep the moving pieces together. What would you like me to take off your plate?",
      request:
        "Turn these launch notes into a short brief. Pull out the decisions, open questions, and next steps.",
      acknowledgement:
        "On it. I’ll bring the decisions and loose ends together so the team can move forward.",
      sources: ["Project notes", "Team decisions", "Launch checklist"],
      steps: [
        "Reading 6 project notes",
        "Connecting decisions and open questions",
        "Putting the launch brief together",
      ],
      result:
        "The brief is ready. I separated what’s decided from what still needs a conversation.",
      document: {
        name: "A clearer path to launch",
        summary:
          "A working brief for the team, with the useful parts of six conversations in one place.",
        sections: [
          {
            title: "Decided",
            body: "Start with a small early-access group. Give each AI teammate one clear responsibility and leave reporting for the next iteration.",
          },
          {
            title: "Still open",
            body: "Choose who owns onboarding and confirm the support rotation before inviting the first group.",
          },
          {
            title: "Next steps",
            body: "Maya will share the onboarding draft on Tuesday. Theo will run the final walkthrough. Bring both updates to Friday’s launch review.",
          },
        ],
      },
    },
    {
      id: "research",
      name: "Scout",
      role: "Research teammate",
      avatar: "amber",
      detail: "Finding the useful details",
      greeting:
        "Send me the questions you’re trying to answer. I’ll go through the notes and bring back the useful bits.",
      request:
        "Read the interview notes and give me the three things we should pay attention to next.",
      acknowledgement:
        "I’ll compare the interviews and look for the themes that come up more than once.",
      sources: ["Interview notes", "Research questions", "Customer feedback"],
      steps: [
        "Reading 8 interview notes",
        "Grouping the recurring themes",
        "Writing the research roundup",
      ],
      result:
        "Three themes kept coming up. I added a concrete next step for each one.",
      document: {
        name: "What we heard this week",
        summary:
          "The recurring themes from eight interviews, with a small next step for each.",
        sections: [
          {
            title: "Finding the latest version",
            body: "People lose time checking which document is current. Try one shared home for project decisions before adding more notifications.",
          },
          {
            title: "Handing work over",
            body: "Handoffs often miss the reason behind a decision. Add a short context field to the next handoff pilot.",
          },
          {
            title: "Seeing what changed",
            body: "Teams want a quick account of what moved since yesterday. Test a daily roundup with the smallest useful set of changes.",
          },
        ],
      },
    },
    {
      id: "handoff",
      name: "Pip",
      role: "Project coordinator",
      avatar: "sky",
      detail: "Keeping everyone in the loop",
      greeting:
        "I can help the team stay caught up. Give me the updates, and I’ll make sure the next steps are clear.",
      request:
        "Make a Friday handoff from this week’s updates. Show what shipped, what’s blocked, and who owns the next step.",
      acknowledgement:
        "I’ll check the updates for an owner, a blocker, and a clear next step.",
      sources: ["Weekly updates", "Project tracker", "Team check-ins"],
      steps: [
        "Reviewing this week’s updates",
        "Checking owners and dependencies",
        "Preparing the team handoff",
      ],
      result:
        "The handoff is ready. Every open item has an owner and a next step.",
      document: {
        name: "Friday, all caught up",
        summary:
          "A short handoff so Monday can start with the work instead of another status meeting.",
        sections: [
          {
            title: "Shipped",
            body: "The first AI teammates are available to the pilot group. The revised invite flow and keyboard navigation are included.",
          },
          {
            title: "Blocked",
            body: "The import flow is waiting on a sample export. Alex will follow up with the pilot team on Monday morning.",
          },
          {
            title: "Up next",
            body: "Nina owns the onboarding notes. Sam will collect pilot feedback. Review the first week together on Thursday.",
          },
        ],
      },
    },
  ];
  var j = e.i(365125),
    y = e.i(42143),
    w = e.i(96892),
    N = e.i(689664),
    k = e.i(569644),
    A = e.i(328523),
    C = e.i(21357),
    z = e.i(395925),
    T = e.i(566595),
    S = e.i(88653),
    I = e.i(784046);
  function R({
    teammate: e,
    teammates: a,
    teamName: l,
    runId: u,
    started: h,
    onStart: p,
    onReplay: g,
    onSelect: v,
    onOpenDocument: j,
  }) {
    let k = (0, c.useReducedMotion)(),
      M = (0, m.useRef)(null),
      O = (0, m.useRef)(null),
      P = (0, m.useRef)(!0),
      U = (0, m.useRef)(u),
      $ = (0, m.useId)(),
      B = (0, m.useId)(),
      _ = (0, d.useInView)(M, { amount: 0.45 }),
      [D, H] = (0, m.useState)(""),
      [L, F] = (0, m.useState)({ runId: u, stage: 0, paused: !1 }),
      [q, V] = (0, m.useState)(!0),
      [W, G] = (0, m.useState)(!1),
      { stage: Y, paused: K } = L.runId === u ? L : { stage: 0, paused: !1 },
      Z = k && h ? 3 : Y,
      J = 3 === Z,
      X = h && !K && !J && _ && q && !k,
      Q = J
        ? "Ready for review"
        : h
          ? K
            ? "Paused"
            : "Working on it"
          : "Ready to help",
      ee = a.filter((e) =>
        `${e.name} ${e.role} ${e.detail}`
          .toLowerCase()
          .includes(D.trim().toLowerCase()),
      );
    ((0, m.useEffect)(() => {
      let e = () => V(!document.hidden);
      return (
        e(),
        document.addEventListener("visibilitychange", e),
        () => document.removeEventListener("visibilitychange", e)
      );
    }, []),
      (0, m.useEffect)(() => {
        if (k || !h || K || !_ || !q || 3 === Y) return;
        let e = window.setTimeout(
          () => F({ runId: u, stage: Y + 1, paused: !1 }),
          2 === Y ? 2200 : 1800,
        );
        return () => window.clearTimeout(e);
      }, [_, q, K, k, u, Y, h]),
      (0, m.useEffect)(() => {
        U.current !== u && ((U.current = u), (P.current = !0));
        let e = O.current;
        if (!e) return;
        let t = 0,
          s = () => {
            P.current &&
              (window.cancelAnimationFrame(t),
              (t = window.requestAnimationFrame(() => {
                let e = M.current;
                (e && (e.scrollTop = e.scrollHeight), G(!1));
              })));
          },
          a = new ResizeObserver(s);
        return (
          a.observe(e),
          s(),
          () => {
            (a.disconnect(), window.cancelAnimationFrame(t));
          }
        );
      }, [u]));
    let et = {
      initial: !k && { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 * !k, ease: f.EASE_OUT },
    };
    return (0, t.jsxs)("div", {
      className: "flex min-w-0 flex-col md:flex-row",
      children: [
        (0, t.jsxs)("aside", {
          className:
            "border-border border-b md:flex md:w-56 md:shrink-0 md:flex-col md:border-r md:border-b-0 lg:w-64",
          children: [
            (0, t.jsxs)("div", {
              className:
                "flex h-16 items-center justify-between gap-3 border-border border-b px-5",
              children: [
                (0, t.jsxs)("p", {
                  className:
                    "flex min-w-0 items-center gap-2 text-sm font-medium",
                  children: [
                    (0, t.jsx)(y.TeammateAvatar, {
                      variant: "ink",
                      className: "size-7",
                    }),
                    (0, t.jsx)("span", { className: "truncate", children: l }),
                  ],
                }),
                (0, t.jsx)("span", {
                  className:
                    "rounded-full border border-border px-2 py-1 text-xs text-muted-foreground",
                  children: "Demo",
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "px-4 pt-3 md:pt-5",
              children: [
                (0, t.jsx)(I.Input, {
                  "aria-label": "Find a demo teammate",
                  placeholder: "Find a teammate",
                  leftIcon: (0, t.jsx)(T.Search, { "aria-hidden": !0 }),
                  value: D,
                  onChange: H,
                }),
                (0, t.jsx)("p", {
                  className:
                    "mt-6 mb-3 hidden px-2 text-xs text-muted-foreground md:block",
                  children: "YOUR TEAM",
                }),
              ],
            }),
            (0, t.jsxs)("nav", {
              "aria-label": "Demo teammates",
              className:
                "flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible md:pt-0",
              children: [
                ee.map((s) => {
                  let a = e.id === s.id;
                  return (0, t.jsx)(
                    x.Button,
                    {
                      variant: "plain",
                      "aria-label": `Open ${s.name} conversation`,
                      "aria-pressed": a,
                      onClick: () => v(s.id),
                      className: "shrink-0 text-left",
                      children: (0, t.jsxs)("span", {
                        className: (0, b.cn)(
                          "flex items-center gap-2 rounded-2xl border px-2.5 py-2.5 md:gap-2.5 md:px-3 md:py-3",
                          a ? "border-border" : "border-transparent",
                        ),
                        children: [
                          (0, t.jsx)(y.TeammateAvatar, {
                            variant: s.avatar,
                            className: "size-6 md:size-9",
                          }),
                          (0, t.jsxs)("span", {
                            className: "min-w-0 flex-1",
                            children: [
                              (0, t.jsxs)("span", {
                                className:
                                  "flex items-center justify-between gap-2 text-xs font-medium md:text-sm",
                                children: [
                                  s.name,
                                  a &&
                                    (0, t.jsx)("span", {
                                      "aria-hidden": !0,
                                      className:
                                        "hidden size-1.5 rounded-full bg-foreground md:block",
                                    }),
                                ],
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "mt-1 hidden truncate text-xs text-muted-foreground md:block",
                                children: s.role,
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "mt-1 hidden truncate text-xs text-muted-foreground md:block",
                                children: a ? Q : s.detail,
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    s.id,
                  );
                }),
                0 === ee.length &&
                  (0, t.jsx)("p", {
                    className: "px-2 py-4 text-xs text-muted-foreground",
                    children: "No matching teammates.",
                  }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "mx-5 mt-auto hidden items-center gap-2.5 border-border border-t py-5 md:flex",
              children: [
                (0, t.jsx)("span", {
                  className:
                    "grid size-8 place-items-center rounded-full border border-border text-xs font-medium",
                  children: "JD",
                }),
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-xs font-medium",
                      children: "Jamie Daniels",
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-1 text-xs text-muted-foreground",
                      children: "You and your team",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("section", {
          "aria-labelledby": $,
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsxs)("div", {
              className:
                "flex h-16 items-center justify-between gap-3 border-border border-b px-4 sm:px-6",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex min-w-0 items-center gap-2.5",
                  children: [
                    (0, t.jsx)(y.TeammateAvatar, {
                      variant: e.avatar,
                      className: "size-8",
                    }),
                    (0, t.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, t.jsx)("h2", {
                          id: $,
                          className: "truncate text-sm font-medium",
                          children: e.name,
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-0.5 truncate text-xs text-muted-foreground",
                          children: e.role,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "flex shrink-0 items-center gap-2",
                  children: [
                    (0, t.jsx)(x.Button, {
                      variant: "ghost",
                      size: "icon",
                      "aria-label": J
                        ? "Play conversation again"
                        : !h || K
                          ? "Play conversation"
                          : "Pause conversation",
                      className: "relative after:absolute after:-inset-0.5",
                      onClick: function () {
                        J
                          ? g()
                          : (h || p(),
                            F({ runId: u, stage: Y, paused: !!h && !K }));
                      },
                      children:
                        !h || K || J
                          ? (0, t.jsx)(C.Play, {
                              "aria-hidden": !0,
                              className: "size-3.5",
                            })
                          : (0, t.jsx)(A.Pause, {
                              "aria-hidden": !0,
                              className: "size-3.5",
                            }),
                    }),
                    (0, t.jsx)(x.Button, {
                      variant: "ghost",
                      size: "icon",
                      "aria-label": "Replay conversation",
                      className: "relative after:absolute after:-inset-0.5",
                      onClick: g,
                      children: (0, t.jsx)(z.RotateCcw, {
                        "aria-hidden": !0,
                        className: "size-3.5",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "relative",
              children: [
                (0, t.jsx)("section", {
                  ref: M,
                  "aria-label": `Conversation with ${e.name}`,
                  tabIndex: 0,
                  className:
                    "h-96 overflow-y-auto overscroll-contain px-4 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:h-[31rem] sm:px-6",
                  onScroll: (e) => {
                    let t = e.currentTarget,
                      s = t.scrollHeight - t.scrollTop - t.clientHeight < 64;
                    ((P.current = s), G(!s));
                  },
                  children: (0, t.jsxs)(
                    "div",
                    {
                      ref: O,
                      className: "mx-auto max-w-2xl space-y-5",
                      children: [
                        (0, t.jsxs)("p", {
                          className:
                            "text-center text-xs text-muted-foreground",
                          children: ["Today · A little help from ", e.name],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-start gap-2.5",
                          children: [
                            (0, t.jsx)(y.TeammateAvatar, {
                              variant: e.avatar,
                              className: "mt-1 size-7",
                            }),
                            (0, t.jsx)("div", {
                              className:
                                "max-w-lg rounded-2xl border border-border px-4 py-3",
                              children: (0, t.jsx)("p", {
                                className: "text-sm leading-6",
                                children: e.greeting,
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)(S.AnimatePresence, {
                          initial: !1,
                          children:
                            h &&
                            (0, t.jsxs)(o.motion.div, {
                              ...et,
                              className: "ml-auto max-w-lg",
                              children: [
                                (0, t.jsxs)("p", {
                                  className:
                                    "mb-2 flex items-center justify-end gap-1.5 text-xs text-muted-foreground",
                                  children: [
                                    "You ",
                                    (0, t.jsx)(r.CheckCheck, {
                                      "aria-hidden": !0,
                                      className: "size-3",
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("div", {
                                  className:
                                    "rounded-2xl bg-foreground px-4 py-3 text-background",
                                  children: (0, t.jsx)("p", {
                                    className: "text-sm leading-6",
                                    children: e.request,
                                  }),
                                }),
                                e.sources?.length
                                  ? (0, t.jsx)("div", {
                                      className:
                                        "mt-2 flex flex-wrap justify-end gap-1.5",
                                      children: e.sources.map((e) =>
                                        (0, t.jsxs)(
                                          "span",
                                          {
                                            className:
                                              "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-xs text-muted-foreground",
                                            children: [
                                              (0, t.jsx)(i.FileText, {
                                                "aria-hidden": !0,
                                                className: "size-3",
                                              }),
                                              e,
                                            ],
                                          },
                                          e,
                                        ),
                                      ),
                                    })
                                  : null,
                              ],
                            }),
                        }),
                        h &&
                          (0, t.jsxs)(o.motion.div, {
                            ...et,
                            className: "flex items-start gap-2.5",
                            children: [
                              (0, t.jsx)(y.TeammateAvatar, {
                                variant: e.avatar,
                                animated: X,
                                className: "mt-1 size-7",
                              }),
                              (0, t.jsxs)("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                  (0, t.jsx)("p", {
                                    className: "mb-2 text-xs font-medium",
                                    children: e.name,
                                  }),
                                  (0, t.jsxs)("div", {
                                    className:
                                      "max-w-lg rounded-2xl border border-border px-4 py-3",
                                    children: [
                                      e.acknowledgement &&
                                        (0, t.jsx)("p", {
                                          className: "text-sm leading-6",
                                          children: e.acknowledgement,
                                        }),
                                      (0, t.jsx)("ol", {
                                        "aria-label": `${e.name}’s task progress`,
                                        className: "mt-4 space-y-2.5",
                                        children: e.steps.map((e, s) =>
                                          (0, t.jsxs)(
                                            "li",
                                            {
                                              className: (0, b.cn)(
                                                "flex items-start gap-2 text-xs leading-5",
                                                s === Z
                                                  ? "text-foreground"
                                                  : "text-muted-foreground",
                                              ),
                                              children: [
                                                (0, t.jsx)("span", {
                                                  className:
                                                    "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-border",
                                                  children:
                                                    s < Z
                                                      ? (0, t.jsx)(N.Check, {
                                                          "aria-hidden": !0,
                                                          className: "size-2.5",
                                                        })
                                                      : (0, t.jsx)(
                                                          o.motion.span,
                                                          {
                                                            "aria-hidden": !0,
                                                            className:
                                                              "size-1 rounded-full bg-current",
                                                            animate: {
                                                              opacity:
                                                                X && s === Z
                                                                  ? [
                                                                      0.35, 1,
                                                                      0.35,
                                                                    ]
                                                                  : 1,
                                                            },
                                                            transition: {
                                                              duration:
                                                                1.2 * !!X,
                                                              repeat:
                                                                X && s === Z
                                                                  ? 1 / 0
                                                                  : 0,
                                                              ease: f.EASE_OUT,
                                                            },
                                                          },
                                                        ),
                                                }),
                                                (0, t.jsxs)("span", {
                                                  children: [
                                                    e,
                                                    (0, t.jsx)("span", {
                                                      className: "sr-only",
                                                      children:
                                                        s < Z
                                                          ? ", complete"
                                                          : s !== Z || K
                                                            ? ", pending"
                                                            : ", in progress",
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            },
                                            e,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)(S.AnimatePresence, {
                                    initial: !1,
                                    children:
                                      Z >= 2 &&
                                      (0, t.jsxs)(o.motion.div, {
                                        ...et,
                                        className: "mt-4 max-w-lg",
                                        children: [
                                          J &&
                                            (0, t.jsx)("p", {
                                              className:
                                                "mb-3 text-sm leading-6 text-muted-foreground",
                                              children: e.result,
                                            }),
                                          (0, t.jsx)(E, {
                                            teammate: e,
                                            complete: J,
                                            onOpen: j,
                                          }),
                                        ],
                                      }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                      ],
                    },
                    u,
                  ),
                }),
                W &&
                  (0, t.jsxs)(x.Button, {
                    variant: "outline",
                    className: "absolute right-5 bottom-4 bg-background",
                    onClick: () => {
                      ((P.current = !0),
                        M.current &&
                          (M.current.scrollTop = M.current.scrollHeight),
                        M.current?.focus({ preventScroll: !0 }),
                        G(!1));
                    },
                    children: [
                      "Latest message ",
                      (0, t.jsx)(s.ArrowDown, {
                        "aria-hidden": !0,
                        className: "size-3.5",
                      }),
                    ],
                  }),
              ],
            }),
            (0, t.jsxs)("form", {
              className: "border-border border-t px-4 py-4 sm:px-6",
              onSubmit: (e) => {
                (e.preventDefault(), g());
              },
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "mb-2 flex items-center justify-between gap-3 text-xs text-muted-foreground",
                  children: [
                    (0, t.jsx)("span", { id: B, children: "Sample task" }),
                    (0, t.jsxs)("output", {
                      "aria-live": "polite",
                      className: "flex items-center gap-1.5",
                      children: [
                        J &&
                          (0, t.jsx)(r.CheckCheck, {
                            "aria-hidden": !0,
                            className: "size-3",
                          }),
                        Q,
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, t.jsx)(I.Input, {
                      value: e.request,
                      readOnly: !0,
                      "aria-label": `Sample task for ${e.name}`,
                      "aria-describedby": B,
                      leftIcon: (0, t.jsx)(n.MessageCircle, {
                        "aria-hidden": !0,
                      }),
                      className: "min-w-0 flex-1",
                    }),
                    (0, t.jsx)(x.Button, {
                      type: "submit",
                      size: "icon",
                      "aria-label": `Run ${e.name}’s sample task`,
                      className:
                        "relative shrink-0 after:absolute after:-inset-0.5",
                      children: (0, t.jsx)(w.ArrowUp, {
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
  }
  function E({ teammate: e, complete: s, onOpen: n }) {
    return (0, t.jsxs)("div", {
      className:
        "overflow-hidden rounded-2xl border border-border bg-background",
      children: [
        (0, t.jsxs)("div", {
          className:
            "flex items-center justify-between gap-3 border-border border-b px-4 py-3 text-xs text-muted-foreground",
          children: [
            (0, t.jsxs)("span", {
              className: "flex items-center gap-2",
              children: [
                (0, t.jsx)(k.FolderOpen, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                "Work preview",
              ],
            }),
            (0, t.jsx)("span", {
              children: s ? "Finished brief" : "Putting it together",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "p-4 sm:p-5",
          children: [
            (0, t.jsxs)("div", {
              className:
                "mb-4 flex items-center gap-2 text-xs text-muted-foreground",
              children: [
                (0, t.jsx)(i.FileText, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                "Prepared by ",
                e.name,
              ],
            }),
            (0, t.jsx)("h3", {
              className: "text-xl font-medium",
              children: e.document.name,
            }),
            (0, t.jsx)("p", {
              className:
                "mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground",
              children: e.document.summary,
            }),
            (0, t.jsx)("div", {
              className: "mt-5 space-y-3",
              children: e.document.sections
                .slice(0, 3)
                .map((e, a) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      className: "flex items-start gap-2.5",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border text-xs text-muted-foreground",
                          children: a + 1,
                        }),
                        (0, t.jsxs)("div", {
                          className: "min-w-0",
                          children: [
                            (0, t.jsx)("p", {
                              className: "text-xs font-medium",
                              children: e.title,
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:line-clamp-1",
                              children:
                                s || 0 === a
                                  ? e.body
                                  : 1 === a
                                    ? "Writing this section…"
                                    : "Up next",
                            }),
                          ],
                        }),
                      ],
                    },
                    e.title,
                  ),
                ),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "flex flex-wrap items-center justify-between gap-3 border-border border-t px-4 py-3",
          children: [
            (0, t.jsxs)("span", {
              className:
                "flex items-center gap-1.5 text-xs text-muted-foreground",
              children: [
                (0, t.jsx)(r.CheckCheck, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                s ? "You have the final say" : "Draft in progress",
              ],
            }),
            (0, t.jsxs)(x.Button, {
              variant: "outline",
              disabled: !s,
              onClick: n,
              children: [
                "Review brief ",
                (0, t.jsx)(a.ArrowUpRight, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  let M = ["#f4e8cd", "#b8d9c9", "#ecc394", "#94bdbc"],
    O = ["#152c28", "#376e5c", "#79603d", "#294f62"];
  function P({ teammates: e, selectedId: a, teamName: r, onSelect: i }) {
    let n = (0, c.useReducedMotion)(),
      l = (0, g.useDarkTheme)(),
      u = (0, m.useRef)(null),
      p = (0, d.useInView)(u, { amount: 0.1 }),
      [v, j] = (0, m.useState)(!0),
      w = p && v && !n;
    return (
      (0, m.useEffect)(() => {
        let e = () => j(!document.hidden);
        return (
          e(),
          document.addEventListener("visibilitychange", e),
          () => document.removeEventListener("visibilitychange", e)
        );
      }, []),
      (0, t.jsxs)("div", {
        ref: u,
        className: "relative isolate min-w-0",
        children: [
          (0, t.jsx)("div", {
            "aria-hidden": !0,
            className:
              "pointer-events-none absolute -inset-x-8 -inset-y-4 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] sm:-inset-x-12 sm:-inset-y-8",
            children: (0, t.jsx)(h.ShaderBackground, {
              variant: "mesh-gradient",
              colors: l ? O : M,
              speed: 0.18 * !!w,
              frame: 72,
              distortion: 0.65,
              swirl: 0.8,
              grainMixer: 0.18,
              grainOverlay: 0.06,
              scale: 0.9,
              maxPixelCount: 65e4,
            }),
          }),
          (0, t.jsx)("div", {
            className:
              "absolute inset-x-3 top-5 z-10 flex items-center sm:inset-x-6",
            children: (0, t.jsxs)("p", {
              className:
                "flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 text-xs",
              children: [
                (0, t.jsx)(y.TeammateAvatar, {
                  variant: "ink",
                  className: "size-5",
                }),
                r,
                " · Your AI team",
              ],
            }),
          }),
          (0, t.jsxs)("svg", {
            "aria-hidden": "true",
            viewBox: "0 0 600 420",
            fill: "none",
            className:
              "pointer-events-none absolute inset-0 size-full text-foreground/10",
            children: [
              (0, t.jsx)("ellipse", {
                cx: "300",
                cy: "235",
                rx: "250",
                ry: "107",
                stroke: "currentColor",
                strokeDasharray: "2 7",
                transform: "rotate(-12 300 235)",
              }),
              (0, t.jsx)("ellipse", {
                cx: "300",
                cy: "235",
                rx: "220",
                ry: "76",
                stroke: "currentColor",
                transform: "rotate(12 300 235)",
              }),
            ],
          }),
          (0, t.jsx)("nav", {
            "aria-label": "AI teammates",
            className:
              "relative grid min-h-96 grid-cols-3 items-center gap-1 px-1 pt-20 pb-16 sm:gap-3 sm:px-4 lg:min-h-[28rem]",
            children: e.map((e, r) => {
              let l = a === e.id;
              return (0, t.jsx)(
                o.motion.div,
                {
                  initial: !n && { opacity: 0, y: 18 },
                  whileInView: { opacity: 1, y: n ? 0 : r % 3 == 1 ? -28 : 16 },
                  viewport: { once: !0 },
                  transition: {
                    duration: 0.6 * !n,
                    delay: n ? 0 : 0.08 * r,
                    ease: f.EASE_OUT,
                  },
                  children: (0, t.jsx)(x.Button, {
                    variant: "plain",
                    "aria-label": `Meet ${e.name}, ${e.role}`,
                    "aria-pressed": l,
                    onClick: () => i(e.id),
                    className: "block w-full text-center",
                    children: (0, t.jsxs)(o.motion.span, {
                      className: "flex flex-col items-center",
                      animate: { scale: n ? 1 : l ? 1.04 : 0.94 },
                      transition: { duration: 0.35 * !n, ease: f.EASE_OUT },
                      children: [
                        (0, t.jsx)(y.TeammateAvatar, {
                          variant: e.avatar,
                          animated: w,
                          className: "size-24 sm:size-32 lg:size-36",
                        }),
                        (0, t.jsxs)("span", {
                          className: (0, b.cn)(
                            "mt-2 inline-flex items-center gap-1.5 rounded-full border bg-background/90 px-3 py-1.5 text-sm font-medium",
                            l ? "border-foreground/30" : "border-border",
                          ),
                          children: [
                            e.name,
                            l &&
                              (0, t.jsx)(s.ArrowDown, {
                                "aria-hidden": !0,
                                className: "size-3",
                              }),
                          ],
                        }),
                        (0, t.jsx)("span", {
                          className: "mt-2 text-xs text-muted-foreground",
                          children: e.role,
                        }),
                      ],
                    }),
                  }),
                },
                e.id,
              );
            }),
          }),
          (0, t.jsx)("p", {
            className:
              "absolute inset-x-0 bottom-5 text-center text-xs text-muted-foreground",
            children: "Pick a personality. Put a great mind to work.",
          }),
        ],
      })
    );
  }
  e.s(
    [
      "HeroAiTeammates",
      0,
      function ({
        eyebrow: e = "A few extra minds on your team",
        titleStart: d = "Your new",
        titleEnd: h = "AI teammates",
        description:
          g = "Give each teammate a role, share what needs doing, and let them take it from there. They bring the finished work back to you.",
        teamName: y = "Sidekick",
        primaryLabel: w = "Meet your team",
        onPrimaryAction: N,
        teammates: k = v,
        autoPlay: A = !0,
        className: C,
      }) {
        let z = (0, c.useReducedMotion)(),
          T = (0, m.useRef)(null),
          S = (0, m.useId)(),
          [I, E] = (0, m.useState)(k[0].id),
          [M, O] = (0, m.useState)(0),
          [U, $] = (0, m.useState)(A),
          [B, _] = (0, m.useState)(!1),
          D = k.find((e) => e.id === I) ?? k[0];
        function H() {
          ($(!0), O((e) => e + 1));
        }
        function L(e) {
          (E(e), H());
        }
        let F = (e) => ({
          initial: !z && { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: {
            duration: 0.5 * !z,
            ease: f.EASE_OUT,
            delay: z ? 0 : e,
          },
        });
        return (0, t.jsxs)("section", {
          "aria-labelledby": S,
          className: (0, b.cn)(
            "relative isolate w-full overflow-hidden bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16",
            C,
          ),
          children: [
            (0, t.jsxs)("div", {
              className: "mx-auto max-w-6xl",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "grid items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12",
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "relative z-10 pt-4 text-center lg:py-10 lg:text-left",
                      children: [
                        (0, t.jsxs)(o.motion.p, {
                          ...F(0),
                          className:
                            "inline-flex items-center gap-2 text-xs text-muted-foreground",
                          children: [
                            (0, t.jsx)("span", {
                              className:
                                "grid size-7 place-items-center rounded-full border border-border",
                              children: (0, t.jsx)(n.MessageCircle, {
                                "aria-hidden": !0,
                                className: "size-3.5",
                              }),
                            }),
                            e,
                          ],
                        }),
                        (0, t.jsxs)("h1", {
                          id: S,
                          className: (0, b.cn)(j.HERO_HEADING_CLASS, "mt-6"),
                          children: [
                            (0, t.jsx)(p.TextReveal, {
                              text: d,
                              className: "block",
                              stagger: 0.055,
                              blur: 4,
                              yOffset: 12,
                              whileInView: !0,
                            }),
                            (0, t.jsx)(p.TextReveal, {
                              text: h,
                              className: "mt-2 block",
                              stagger: 0.055,
                              delay: 0.12,
                              blur: 4,
                              yOffset: 12,
                              whileInView: !0,
                            }),
                          ],
                        }),
                        (0, t.jsx)(o.motion.p, {
                          ...F(0.12),
                          className:
                            "mx-auto mt-6 max-w-md text-pretty text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0",
                          children: g,
                        }),
                        (0, t.jsxs)(o.motion.div, {
                          ...F(0.18),
                          className:
                            "mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start",
                          children: [
                            (0, t.jsxs)(x.Button, {
                              className:
                                "relative after:absolute after:-inset-y-0.5 after:inset-x-0",
                              onClick:
                                N ??
                                function () {
                                  (H(),
                                    T.current?.scrollIntoView({
                                      behavior: z ? "instant" : "smooth",
                                      block: "center",
                                    }));
                                },
                              children: [
                                w,
                                (0, t.jsx)(s.ArrowDown, {
                                  "aria-hidden": !0,
                                  className: "size-4",
                                }),
                              ],
                            }),
                            (0, t.jsxs)(x.Button, {
                              variant: "outline",
                              className:
                                "relative after:absolute after:-inset-y-0.5 after:inset-x-0",
                              onClick: () => _(!0),
                              children: [
                                "See their work",
                                (0, t.jsx)(a.ArrowUpRight, {
                                  "aria-hidden": !0,
                                  className: "size-4",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)(o.motion.p, {
                          ...F(0.24),
                          className: "mt-6 text-xs text-muted-foreground",
                          children:
                            "A little more headspace. A lot more possibility.",
                        }),
                      ],
                    }),
                    (0, t.jsx)(P, {
                      teammates: k,
                      selectedId: D.id,
                      teamName: y,
                      onSelect: L,
                    }),
                  ],
                }),
                (0, t.jsx)(o.motion.div, {
                  ...F(0.24),
                  ref: T,
                  className:
                    "relative z-10 mt-8 overflow-hidden rounded-3xl border border-border bg-background lg:mt-4",
                  children: (0, t.jsx)(R, {
                    teammate: D,
                    teammates: k,
                    teamName: y,
                    runId: M,
                    started: U,
                    onStart: () => $(!0),
                    onReplay: H,
                    onSelect: L,
                    onOpenDocument: () => _(!0),
                  }),
                }),
              ],
            }),
            (0, t.jsx)(u.AnimatedModal, {
              open: B,
              onOpenChange: _,
              panelClassName: "max-w-xl",
              children: (0, t.jsxs)("div", {
                className: "p-6 sm:p-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "mb-7 flex items-center justify-between gap-3",
                    children: [
                      (0, t.jsxs)("span", {
                        className:
                          "flex items-center gap-2 text-xs text-muted-foreground",
                        children: [
                          (0, t.jsx)(i.FileText, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                          "Prepared by ",
                          D.name,
                        ],
                      }),
                      (0, t.jsx)(x.Button, {
                        variant: "ghost",
                        size: "icon",
                        "aria-label": "Close brief",
                        className: "relative after:absolute after:-inset-0.5",
                        onClick: () => _(!1),
                        children: (0, t.jsx)(l.X, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsx)(u.AnimatedModalTitle, {
                    className: "text-xl font-medium",
                    children: D.document.name,
                  }),
                  (0, t.jsx)(u.AnimatedModalDescription, {
                    className: "mt-3 text-sm leading-6 text-muted-foreground",
                    children: D.document.summary,
                  }),
                  (0, t.jsx)("div", {
                    className: "mt-7 space-y-6",
                    children: D.document.sections.map((e) =>
                      (0, t.jsxs)(
                        "div",
                        {
                          children: [
                            (0, t.jsx)("h3", {
                              className: "text-sm font-medium",
                              children: e.title,
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-2 text-sm leading-6 text-muted-foreground",
                              children: e.body,
                            }),
                          ],
                        },
                        e.title,
                      ),
                    ),
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-8 flex flex-wrap items-center justify-between gap-3 border-border border-t pt-5",
                    children: [
                      (0, t.jsxs)("span", {
                        className:
                          "flex items-center gap-2 text-xs text-muted-foreground",
                        children: [
                          (0, t.jsx)(r.CheckCheck, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                          "Ready for your review",
                        ],
                      }),
                      (0, t.jsx)(x.Button, {
                        variant: "outline",
                        className:
                          "relative shrink-0 after:absolute after:-inset-y-0.5 after:inset-x-0",
                        onClick: () => _(!1),
                        children: "Back to conversation",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      },
    ],
    886848,
  );
}
