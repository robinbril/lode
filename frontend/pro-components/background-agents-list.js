// Module 220115
{
  ("use strict");
  var t = e.i(843476);
  let s = {
      title: "Background agents",
      statuses: {
        queued: "Queued",
        running: "Running",
        "needs-input": "Needs you",
        done: "Done",
        failed: "Failed",
      },
      summary: {
        running: (e) => `${e} running`,
        "needs-input": (e) => `${e} need${1 === e ? "s" : ""} you`,
        done: (e) => `${e} done`,
        failed: (e) => `${e} failed`,
      },
      steps: "Steps",
      answered: "You said",
      retry: "Retry",
      viewDiff: "View diff",
      openPr: (e) => `Open PR #${e}`,
      stop: "Stop",
      composerPlaceholder: "Start a task in the background",
      composerLabel: "New background task",
      start: "Start",
      files: (e) => `${e} ${1 === e ? "file" : "files"}`,
    },
    a = {
      queued: "text-muted-foreground",
      running: "text-sky-600 dark:text-sky-400",
      "needs-input": "text-amber-600 dark:text-amber-400",
      done: "text-emerald-600 dark:text-emerald-400",
      failed: "text-rose-600 dark:text-rose-400",
    },
    n = [
      "Read the codebase",
      "Plan the change",
      "Edit files",
      "Run the checks",
      "Open a pull request",
    ],
    r = (e) => ({ stepElapsed: 0, elapsed: 0, ...e }),
    i = [
      r({
        id: "flaky-test",
        title: "Fix the flaky checkout test",
        repo: "shop/web",
        branch: "fix/checkout-flake",
        status: "running",
        steps: [
          "Reproduce the failure",
          "Trace the race in cart.test.ts",
          "Await the price fetch",
          "Run the suite 20 times",
          "Open a pull request",
        ],
        step: 1,
        stepElapsed: 600,
        elapsed: 48e3,
        diff: { added: 14, removed: 6, files: 2 },
        pr: 418,
      }),
      r({
        id: "dark-mode",
        title: "Add dark mode to settings",
        repo: "shop/web",
        branch: "feat/settings-theme",
        status: "needs-input",
        steps: [
          "Find the theme tokens",
          "Add a theme switch",
          "Persist the choice",
          "Open a pull request",
        ],
        step: 2,
        elapsed: 95e3,
        askAt: 2,
        question: {
          prompt: "Should a new account follow the system theme?",
          options: ["Follow the system", "Start in light"],
        },
        diff: { added: 86, removed: 12, files: 5 },
        pr: 419,
      }),
      r({
        id: "passkeys",
        title: "Move sign-in to passkeys",
        repo: "shop/api",
        branch: "feat/passkeys",
        status: "running",
        steps: [
          "Add the WebAuthn routes",
          "Store credentials",
          "Type-check the session",
          "Open a pull request",
        ],
        step: 1,
        stepElapsed: 900,
        elapsed: 132e3,
        failAt: 2,
        error: "Type check failed in auth/session.ts",
        diff: { added: 214, removed: 41, files: 9 },
        pr: 420,
      }),
      r({
        id: "next-bump",
        title: "Bump Next.js to 16.3",
        repo: "shop/web",
        branch: "chore/next-16-3",
        status: "done",
        steps: [
          "Update the packages",
          "Apply the codemods",
          "Run the build",
          "Open a pull request",
        ],
        step: 4,
        elapsed: 204e3,
        diff: { added: 42, removed: 18, files: 6 },
        pr: 412,
      }),
      r({
        id: "release-notes",
        title: "Write release notes for 2.4",
        repo: "shop/docs",
        branch: "docs/release-2-4",
        status: "queued",
        steps: [
          "Collect merged pull requests",
          "Group them by area",
          "Draft the notes",
          "Open a pull request",
        ],
        step: 0,
        diff: { added: 58, removed: 0, files: 1 },
        pr: 421,
      }),
    ];
  var l = e.i(271567),
    d = e.i(88653),
    o = e.i(532181),
    u = e.i(772328),
    c = e.i(271645),
    p = e.i(647163),
    f = e.i(689664),
    m = e.i(634398),
    h = e.i(395925),
    x = e.i(929272),
    g = e.i(263676),
    b = e.i(824524);
  let y = "h-8 px-3 text-xs";
  function k({
    run: e,
    labels: s,
    onAnswer: a,
    onRetry: n,
    onStop: r,
    onAction: i,
  }) {
    return (0, t.jsxs)("div", {
      className: "space-y-3 px-3 pt-0.5 pb-3 pl-11",
      children: [
        (0, t.jsx)("ol", {
          "aria-label": s.steps,
          className: "space-y-1.5",
          children: e.steps.map((s, a) =>
            (0, t.jsx)(
              j,
              {
                text: s,
                state:
                  a < e.step || "done" === e.status
                    ? "done"
                    : a === e.step
                      ? e.status
                      : "pending",
              },
              s,
            ),
          ),
        }),
        e.answer && "needs-input" !== e.status
          ? (0, t.jsxs)("p", {
              className: "text-muted-foreground text-xs",
              children: [
                s.answered,
                ":",
                " ",
                (0, t.jsx)("span", {
                  className: "text-foreground",
                  children: e.answer,
                }),
              ],
            })
          : null,
        "needs-input" === e.status && e.question
          ? (0, t.jsx)("div", {
              className: "space-y-2",
              children: (0, t.jsx)("div", {
                className: "flex flex-wrap gap-1.5",
                children: e.question.options.map((e, s) =>
                  (0, t.jsx)(
                    b.Button,
                    {
                      size: "sm",
                      variant: 0 === s ? "primary" : "secondary",
                      onClick: () => a(e),
                      className: y,
                      children: e,
                    },
                    e,
                  ),
                ),
              }),
            })
          : null,
        "failed" === e.status
          ? (0, t.jsxs)(b.Button, {
              size: "sm",
              onClick: n,
              className: y,
              children: [
                (0, t.jsx)(h.RotateCcw, {
                  className: "size-3",
                  "aria-hidden": "true",
                }),
                s.retry,
              ],
            })
          : null,
        "running" === e.status || "queued" === e.status
          ? (0, t.jsxs)(b.Button, {
              size: "sm",
              variant: "secondary",
              onClick: r,
              className: y,
              children: [
                (0, t.jsx)(x.Square, {
                  className: "size-3",
                  "aria-hidden": "true",
                }),
                s.stop,
              ],
            })
          : null,
        "done" === e.status
          ? (0, t.jsxs)("div", {
              className: "flex flex-wrap items-center gap-1.5",
              children: [
                e.pr
                  ? (0, t.jsxs)(b.Button, {
                      size: "sm",
                      onClick: () => i?.("pr"),
                      className: y,
                      children: [
                        (0, t.jsx)(m.GitPullRequest, {
                          className: "size-3",
                          "aria-hidden": "true",
                        }),
                        s.openPr(e.pr),
                      ],
                    })
                  : null,
                (0, t.jsx)(b.Button, {
                  size: "sm",
                  variant: "secondary",
                  onClick: () => i?.("diff"),
                  className: y,
                  children: s.viewDiff,
                }),
                e.diff
                  ? (0, t.jsx)("span", {
                      className: "ml-auto text-muted-foreground text-xs",
                      children: s.files(e.diff.files),
                    })
                  : null,
              ],
            })
          : null,
      ],
    });
  }
  function j({ text: e, state: s }) {
    return (0, t.jsxs)("li", {
      className: "flex items-center gap-2 text-xs",
      children: [
        (0, t.jsxs)("span", {
          className: (0, p.cn)(
            "grid size-3.5 shrink-0 place-items-center rounded-full",
            "done" === s && "bg-foreground text-background",
            "failed" === s && "bg-rose-500 text-white",
            "pending" === s && "border border-border",
            "queued" === s && "border border-border",
            "running" === s && "border-2 border-sky-500",
            "needs-input" === s && "bg-amber-500",
          ),
          children: [
            "done" === s
              ? (0, t.jsx)(f.Check, {
                  className: "size-2",
                  strokeWidth: 4,
                  "aria-hidden": "true",
                })
              : null,
            "failed" === s
              ? (0, t.jsx)(g.X, {
                  className: "size-2",
                  strokeWidth: 4,
                  "aria-hidden": "true",
                })
              : null,
          ],
        }),
        (0, t.jsx)("span", {
          className: (0, p.cn)(
            "truncate",
            "pending" === s || "queued" === s
              ? "text-muted-foreground"
              : "text-foreground",
          ),
          children: e,
        }),
      ],
    });
  }
  var v = e.i(716327);
  let N = (e, t, s) => e.map((e) => (e.id === t ? s(e) : e));
  function w(e, t) {
    switch (t.type) {
      case "tick":
        return (function (e, t) {
          let s = t - e.filter((e) => "running" === e.status).length;
          if (s <= 0) return e;
          let a = [...e.keys()].reverse(),
            n = [...e];
          for (let e of a) {
            if (s <= 0) break;
            "queued" === n[e].status &&
              ((n[e] = { ...n[e], status: "running" }), (s -= 1));
          }
          return n;
        })(
          e.map((e) =>
            (function (e, t) {
              if ("running" !== e.status) return e;
              let s = { ...e, elapsed: e.elapsed + t };
              if (s.stepElapsed + t < 2600)
                return { ...s, stepElapsed: s.stepElapsed + t };
              let a = e.step + 1;
              return e.failAt === a
                ? { ...s, step: a, stepElapsed: 0, status: "failed" }
                : e.askAt !== a || e.answer
                  ? a >= e.steps.length
                    ? {
                        ...s,
                        step: e.steps.length,
                        stepElapsed: 0,
                        status: "done",
                      }
                    : { ...s, step: a, stepElapsed: 0 }
                  : { ...s, step: a, stepElapsed: 0, status: "needs-input" };
            })(e, t.ms),
          ),
          t.maxParallel,
        );
      case "answer":
        return N(e, t.id, (e) =>
          "needs-input" === e.status
            ? { ...e, status: "running", answer: t.answer }
            : e,
        );
      case "retry":
        return N(e, t.id, (e) =>
          "failed" === e.status
            ? { ...e, status: "running", stepElapsed: 0, failAt: void 0 }
            : e,
        );
      case "stop":
        return N(e, t.id, (e) =>
          "running" === e.status || "queued" === e.status
            ? { ...e, status: "failed", error: "Stopped by you" }
            : e,
        );
      case "start":
        return [
          {
            id: t.id,
            title: t.title,
            repo: t.repo,
            branch: `agent/${t.id}`,
            status: "queued",
            steps: n,
            step: 0,
            stepElapsed: 0,
            elapsed: 0,
            diff: { added: 24, removed: 3, files: 2 },
          },
          ...e,
        ];
    }
  }
  var q = e.i(237581);
  let A = { duration: 0 },
    z = { duration: 0.28, ease: q.EASE_OUT },
    E = (e) => !e && { opacity: 0, height: 0, filter: "blur(3px)" },
    R = { opacity: 1, height: "auto", filter: "blur(0px)" },
    S = (e) =>
      e
        ? { opacity: 0, height: 0, transition: A }
        : {
            opacity: 0,
            height: 0,
            filter: "blur(3px)",
            transition: { duration: 0.18, ease: q.EASE_IN },
          },
    P = (e) => (e ? A : z),
    C = { opacity: 1, scale: 1, filter: "blur(0px)" },
    I = (e) => (e ? A : q.SPRING_SWAP),
    $ = { y: "0%", opacity: 1, filter: "blur(0px)" },
    B = 2 * Math.PI * 8;
  function M({ status: e, progress: s }) {
    let a = (0, u.useReducedMotion)();
    return (0, t.jsx)("span", {
      className: "relative grid size-5 shrink-0 place-items-center",
      children: (0, t.jsx)(d.AnimatePresence, {
        initial: !1,
        mode: "popLayout",
        children: (0, t.jsxs)(
          o.motion.span,
          {
            initial: !a && { opacity: 0, scale: 0.5, filter: "blur(3px)" },
            animate: C,
            exit: a
              ? { opacity: 0, transition: A }
              : {
                  opacity: 0,
                  scale: 0.5,
                  transition: { duration: 0.12, ease: q.EASE_IN },
                },
            transition: I(a),
            className: (0, p.cn)(
              "grid size-5 place-items-center rounded-full",
              "done" === e && "bg-emerald-500 text-white",
              "failed" === e && "bg-rose-500 text-white",
            ),
            children: [
              "queued" === e
                ? (0, t.jsx)("span", {
                    className:
                      "size-4 rounded-full border border-muted-foreground/50 border-dashed",
                  })
                : null,
              "running" === e
                ? (0, t.jsxs)("svg", {
                    viewBox: "0 0 20 20",
                    className: "size-5 -rotate-90",
                    "aria-hidden": "true",
                    children: [
                      (0, t.jsx)("circle", {
                        cx: "10",
                        cy: "10",
                        r: 8,
                        fill: "none",
                        className: "stroke-border",
                        strokeWidth: "2",
                      }),
                      (0, t.jsx)(o.motion.circle, {
                        cx: "10",
                        cy: "10",
                        r: 8,
                        fill: "none",
                        className: "stroke-sky-500",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeDasharray: B,
                        initial: !1,
                        animate: { strokeDashoffset: B * (1 - s) },
                        transition: a ? A : { duration: 0.12, ease: "linear" },
                      }),
                    ],
                  })
                : null,
              "needs-input" === e
                ? (0, t.jsxs)("span", {
                    className: "relative flex size-2.5",
                    children: [
                      a
                        ? null
                        : (0, t.jsx)("span", {
                            className:
                              "absolute inset-0 animate-ping rounded-full bg-amber-500 opacity-60",
                          }),
                      (0, t.jsx)("span", {
                        className:
                          "relative size-2.5 rounded-full bg-amber-500",
                      }),
                    ],
                  })
                : null,
              "done" === e
                ? (0, t.jsx)(f.Check, {
                    className: "size-3",
                    strokeWidth: 3,
                    "aria-hidden": "true",
                  })
                : null,
              "failed" === e
                ? (0, t.jsx)(g.X, {
                    className: "size-3",
                    strokeWidth: 3,
                    "aria-hidden": "true",
                  })
                : null,
            ],
          },
          e,
        ),
      }),
    });
  }
  function O({ run: e, open: s, detailsId: n, labels: r, onToggle: i }) {
    let l,
      c = (0, u.useReducedMotion)(),
      f =
        "running" === e.status
          ? e.steps[e.step]
          : "needs-input" === e.status
            ? e.question?.prompt
            : "failed" === e.status
              ? e.error
              : `${e.repo} \xb7 ${e.branch}`;
    return (0, t.jsxs)(b.Button, {
      type: "button",
      variant: "plain",
      onClick: i,
      "aria-expanded": s,
      "aria-controls": n,
      className:
        "flex w-full items-center gap-3 px-3 py-2.5 text-left focus-visible:ring-inset focus-visible:ring-offset-0",
      children: [
        (0, t.jsx)(M, {
          status: e.status,
          progress: Math.min(
            (e.step + e.stepElapsed / 2600) / e.steps.length,
            1,
          ),
        }),
        (0, t.jsxs)("span", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsx)("span", {
              className: "block truncate font-medium text-sm",
              children: e.title,
            }),
            (0, t.jsx)("span", {
              className: "relative block h-4 overflow-hidden text-xs leading-4",
              children: (0, t.jsx)(d.AnimatePresence, {
                initial: !1,
                children: (0, t.jsx)(
                  o.motion.span,
                  {
                    initial: !c && {
                      y: "100%",
                      opacity: 0,
                      filter: "blur(2px)",
                    },
                    animate: $,
                    exit: c
                      ? { opacity: 0, transition: A }
                      : { y: "-100%", opacity: 0, filter: "blur(2px)" },
                    transition: c ? A : { duration: 0.3, ease: q.EASE_OUT },
                    className: (0, p.cn)(
                      "absolute inset-x-0 top-0 truncate",
                      "needs-input" === e.status || "failed" === e.status
                        ? a[e.status]
                        : "text-muted-foreground",
                      ("done" === e.status || "queued" === e.status) &&
                        "font-mono",
                    ),
                    children: f,
                  },
                  `${e.status}-${e.step}`,
                ),
              }),
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className: "shrink-0 text-right font-mono text-xs tabular-nums",
          children:
            "running" === e.status
              ? (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children:
                    ((l = Math.floor(e.elapsed / 1e3)),
                    `${Math.floor(l / 60)}:${String(l % 60).padStart(2, "0")}`),
                })
              : "done" === e.status && e.diff
                ? (0, t.jsxs)("span", {
                    children: [
                      (0, t.jsxs)("span", {
                        className: "text-emerald-600 dark:text-emerald-400",
                        children: ["+", e.diff.added],
                      }),
                      " ",
                      (0, t.jsxs)("span", {
                        className: "text-rose-600 dark:text-rose-400",
                        children: ["−", e.diff.removed],
                      }),
                    ],
                  })
                : (0, t.jsx)("span", {
                    className: (0, p.cn)("font-sans", a[e.status]),
                    children: r.statuses[e.status],
                  }),
        }),
        (0, t.jsx)(o.motion.span, {
          animate: { rotate: 180 * !!s },
          transition: I(c),
          className: "shrink-0 text-muted-foreground",
          children: (0, t.jsx)(v.ChevronDown, {
            className: "size-3.5",
            "aria-hidden": "true",
          }),
        }),
      ],
    });
  }
  function T({
    run: e,
    open: s,
    labels: a,
    onToggle: n,
    onAnswer: r,
    onRetry: i,
    onStop: l,
    onAction: p,
  }) {
    let f = (0, u.useReducedMotion)(),
      m = (0, c.useId)();
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)(O, {
          run: e,
          open: s,
          detailsId: m,
          labels: a,
          onToggle: n,
        }),
        (0, t.jsx)(d.AnimatePresence, {
          initial: !1,
          children: s
            ? (0, t.jsx)(
                o.motion.div,
                {
                  id: m,
                  initial: E(f),
                  animate: R,
                  exit: S(f),
                  transition: P(f),
                  className: "overflow-clip",
                  children: (0, t.jsx)(k, {
                    run: e,
                    labels: a,
                    onAnswer: r,
                    onRetry: i,
                    onStop: l,
                    onAction: p,
                  }),
                },
                "details",
              )
            : null,
        }),
      ],
    });
  }
  var W = e.i(96892),
    D = e.i(784046);
  function U({ labels: e, onStart: s }) {
    let [a, n] = (0, c.useState)(""),
      r = a.trim();
    return (0, t.jsx)("form", {
      onSubmit: (e) => {
        (e.preventDefault(), r && (s(r), n("")));
      },
      children: (0, t.jsx)(D.Input, {
        value: a,
        onChange: n,
        "aria-label": e.composerLabel,
        placeholder: e.composerPlaceholder,
        classNames: {
          input: "text-sm",
          rightIcon: "right-1 [&_button]:size-8",
        },
        rightIcon: (0, t.jsx)(b.Button, {
          type: "submit",
          size: "sm",
          disabled: !r,
          "aria-label": e.start,
          className:
            "p-0 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100",
          children: (0, t.jsx)(W.ArrowUp, {
            className: "size-3.5",
            "aria-hidden": "true",
          }),
        }),
      }),
    });
  }
  var _ = e.i(387652);
  let F = ["running", "needs-input", "failed", "done"];
  function L({
    defaultRuns: e = i,
    defaultOpenId: a = "dark-mode",
    repo: n = "shop/web",
    labels: r,
    maxParallel: f = 3,
    simulate: m = !0,
    speed: h = 1,
    onRunsChange: x,
    onAction: g,
    className: b,
  }) {
    let y = { ...s, ...r },
      k = (0, c.useId)(),
      j = (0, u.useReducedMotion)(),
      v = (0, c.useRef)(null),
      [N, q] = (0, c.useState)(a),
      {
        runs: A,
        answer: z,
        retry: C,
        stop: I,
        start: $,
      } = (function ({
        defaultRuns: e,
        speed: t,
        maxParallel: s,
        simulate: a,
        targetRef: n,
        onRunsChange: r,
      }) {
        let [i, l] = (0, c.useReducer)(w, e),
          d = (0, _.useInView)(n, { amount: 0.3 }),
          o = a && d,
          u = i.some((e) => "running" === e.status || "queued" === e.status),
          p = (0, c.useRef)(r);
        p.current = r;
        let f = (0, c.useRef)(!0),
          m = (0, c.useRef)(0);
        ((0, c.useEffect)(() => {
          if (!o || !u) return;
          let e = window.setInterval(
            () => l({ type: "tick", ms: 100 * t, maxParallel: s }),
            100,
          );
          return () => window.clearInterval(e);
        }, [o, u, t, s]),
          (0, c.useEffect)(() => {
            if (f.current) {
              f.current = !1;
              return;
            }
            p.current?.(i);
          }, [i]));
        let h = (0, c.useCallback)(
            (e, t) => l({ type: "answer", id: e, answer: t }),
            [],
          ),
          x = (0, c.useCallback)((e) => l({ type: "retry", id: e }), []);
        return {
          runs: i,
          answer: h,
          retry: x,
          stop: (0, c.useCallback)((e) => l({ type: "stop", id: e }), []),
          start: (0, c.useCallback)((e, t) => {
            m.current += 1;
            let s = `task-${m.current}`;
            return (l({ type: "start", id: s, title: e, repo: t }), s);
          }, []),
        };
      })({
        defaultRuns: e,
        speed: h,
        maxParallel: f,
        simulate: m,
        targetRef: v,
        onRunsChange: x,
      }),
      B = F.map((e) => {
        let t = A.filter((t) => t.status === e).length;
        return t ? y.summary[e]?.(t) : null;
      })
        .filter(Boolean)
        .join(" · ");
    return (0, t.jsx)("div", {
      className: (0, p.cn)("w-full px-4 py-10 font-sans", b),
      children: (0, t.jsxs)("section", {
        ref: v,
        "aria-labelledby": k,
        className:
          "mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-1.5 text-foreground",
        children: [
          (0, t.jsxs)("header", {
            className: "flex items-center gap-2.5 px-3 pt-2 pb-3",
            children: [
              (0, t.jsx)("span", {
                className:
                  "flex size-7 shrink-0 items-center justify-center rounded-full bg-muted",
                children: (0, t.jsx)(l.Bot, {
                  className: "size-3.5 text-muted-foreground",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsxs)("div", {
                className: "min-w-0 flex-1",
                children: [
                  (0, t.jsx)("h2", {
                    id: k,
                    className: "truncate font-medium text-sm",
                    children: y.title,
                  }),
                  (0, t.jsx)("p", {
                    "aria-live": "polite",
                    className: "truncate text-muted-foreground text-xs",
                    children: B,
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("ul", {
            className:
              "divide-y divide-border overflow-clip rounded-2xl border border-border bg-background",
            children: (0, t.jsx)(d.AnimatePresence, {
              initial: !1,
              children: A.map((e) =>
                (0, t.jsx)(
                  o.motion.li,
                  {
                    initial: E(j),
                    animate: R,
                    exit: S(j),
                    transition: P(j),
                    className: "overflow-clip",
                    children: (0, t.jsx)(T, {
                      run: e,
                      open: N === e.id,
                      labels: y,
                      onToggle: () => q((t) => (t === e.id ? null : e.id)),
                      onAnswer: (t) => z(e.id, t),
                      onRetry: () => C(e.id),
                      onStop: () => I(e.id),
                      onAction: (t) => g?.(e, t),
                    }),
                  },
                  e.id,
                ),
              ),
            }),
          }),
          (0, t.jsx)("div", {
            className: "px-0.5 pt-1.5",
            children: (0, t.jsx)(U, { labels: y, onStart: (e) => $(e, n) }),
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "BackgroundAgentsListPreview",
      0,
      function () {
        return (0, t.jsx)(L, {});
      },
    ],
    220115,
  );
}
