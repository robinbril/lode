// Module 534401
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(689664),
    n = e.i(926894),
    i = e.i(632781),
    a = e.i(88653),
    r = e.i(532181),
    o = e.i(772328),
    l = e.i(271645),
    d = e.i(18643),
    c = e.i(824524),
    u = e.i(784046),
    m = e.i(237581),
    p = e.i(647163);
  function x({ server: e, className: s }) {
    return (0, t.jsx)("span", {
      "aria-hidden": "true",
      className: (0, p.cn)(
        "grid size-8 shrink-0 place-items-center rounded-full border border-border bg-background",
        s,
      ),
      children: (0, t.jsx)("span", {
        style: { backgroundImage: `url("${e.logoUrl}")` },
        className: (0, p.cn)(
          "size-[48%] bg-center bg-contain bg-no-repeat",
          "color" !== e.logoMode && "brightness-0 dark:invert",
        ),
      }),
    });
  }
  function h({ discover: e, onAdd: f, onCancel: g, labels: b }) {
    let j = (0, o.useReducedMotion)(),
      [y, v] = (0, l.useState)("https://mcp.sentry.dev/sse"),
      N = e(y),
      {
        phase: w,
        step: k,
        found: S,
        start: _,
      } = (function ({
        toolCount: e,
        stepMs: t = 650,
        toolMs: s = 140,
        instant: n,
      }) {
        let [i, a] = (0, l.useState)("idle"),
          [r, o] = (0, l.useState)(0),
          [d, c] = (0, l.useState)(0),
          u = (0, l.useRef)([]),
          m = (0, l.useCallback)(() => {
            for (let e of u.current) window.clearTimeout(e);
            u.current = [];
          }, []);
        return (
          (0, l.useEffect)(() => m, [m]),
          {
            phase: i,
            step: r,
            found: d,
            start: (0, l.useCallback)(() => {
              if ((m(), n)) {
                (o(3), c(e), a("ready"));
                return;
              }
              (a("connecting"), o(0), c(0));
              let i = (e, t) => u.current.push(window.setTimeout(t, e));
              (i(t, () => o(1)), i(2 * t, () => o(2)));
              for (let n = 1; n <= e; n++) i(2 * t + s * n, () => c(n));
              let r = 2 * t + s * e + 200;
              (i(r, () => o(3)), i(r, () => a("ready")));
            }, [m, n, t, e, s]),
            reset: (0, l.useCallback)(() => {
              (m(), a("idle"), o(0), c(0));
            }, [m]),
          }
        );
      })({ toolCount: N.tools.length, instant: !!j }),
      C = [b.stepReach, b.stepAuth, b.stepTools],
      T = "idle" !== w;
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)("header", {
          className: "border-border border-b px-5 py-4",
          children: [
            (0, t.jsx)(d.AnimatedModalTitle, {
              className: "font-medium text-xl",
              children: b.addTitle,
            }),
            (0, t.jsx)(d.AnimatedModalDescription, {
              className: "mt-1 text-pretty text-muted-foreground text-sm",
              children: b.addDescription,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "space-y-4 px-5 py-4",
          children: [
            (0, t.jsx)(u.Input, {
              label: b.urlLabel,
              value: y,
              onChange: v,
              placeholder: b.urlPlaceholder,
              disabled: T,
              leftIcon: (0, t.jsx)(n.Link2, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
            (0, t.jsxs)("div", {
              className: (0, p.cn)(
                "rounded-2xl border border-border p-4 transition-opacity duration-200",
                T ? "opacity-100" : "opacity-50",
              ),
              children: [
                (0, t.jsx)("ol", {
                  className: "space-y-2",
                  "aria-live": "polite",
                  children: C.map((e, n) => {
                    let o = T && k > n,
                      l = "connecting" === w && k === n;
                    return (0, t.jsxs)(
                      "li",
                      {
                        className: "flex items-center gap-2.5 text-sm",
                        children: [
                          (0, t.jsx)("span", {
                            className: (0, p.cn)(
                              "relative grid size-5 place-items-center rounded-full transition-colors duration-200",
                              o
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-muted text-muted-foreground",
                            ),
                            children: (0, t.jsx)(a.AnimatePresence, {
                              initial: !1,
                              mode: "popLayout",
                              children: o
                                ? (0, t.jsx)(
                                    r.motion.span,
                                    {
                                      initial: j
                                        ? { opacity: 0 }
                                        : { opacity: 0, y: 4 },
                                      animate: { opacity: 1, y: 0 },
                                      transition: {
                                        duration: 0.22 * !j,
                                        ease: m.EASE_OUT,
                                      },
                                      children: (0, t.jsx)(s.Check, {
                                        className: "size-3",
                                        strokeWidth: 3,
                                        "aria-hidden": "true",
                                      }),
                                    },
                                    "done",
                                  )
                                : l
                                  ? (0, t.jsx)(
                                      r.motion.span,
                                      {
                                        exit: {
                                          opacity: 0,
                                          transition: {
                                            duration: 0.1,
                                            ease: m.EASE_IN,
                                          },
                                        },
                                        children: (0, t.jsx)(i.Loader2, {
                                          className:
                                            "size-3 animate-spin motion-reduce:animate-none",
                                          "aria-hidden": "true",
                                        }),
                                      },
                                      "active",
                                    )
                                  : (0, t.jsx)(
                                      r.motion.span,
                                      {
                                        className:
                                          "size-1 rounded-full bg-muted-foreground/50",
                                        exit: {
                                          opacity: 0,
                                          transition: {
                                            duration: 0.1,
                                            ease: m.EASE_IN,
                                          },
                                        },
                                      },
                                      "idle",
                                    ),
                            }),
                          }),
                          (0, t.jsx)("span", {
                            className: (0, p.cn)(
                              "transition-colors duration-200",
                              o || l
                                ? "text-foreground"
                                : "text-muted-foreground",
                            ),
                            children: e,
                          }),
                        ],
                      },
                      e,
                    );
                  }),
                }),
                (0, t.jsxs)("div", {
                  className:
                    "mt-4 flex items-center gap-2.5 border-border border-t pt-3",
                  children: [
                    (0, t.jsx)(x, {
                      server: N,
                      className: (0, p.cn)(
                        "size-6 transition-opacity duration-300",
                        S > 0 ? "opacity-100" : "opacity-0",
                      ),
                    }),
                    (0, t.jsxs)("p", {
                      className: "text-muted-foreground text-xs tabular-nums",
                      children: [S, " ", b.found],
                    }),
                  ],
                }),
                (0, t.jsx)("ul", {
                  className: "mt-2 flex flex-wrap gap-1.5",
                  children: N.tools.map((e, s) =>
                    (0, t.jsx)(
                      r.motion.li,
                      {
                        initial: !1,
                        animate:
                          s < S
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 4 * !j },
                        transition: { duration: 0.22 * !j, ease: m.EASE_OUT },
                        "aria-hidden": s >= S,
                        className:
                          "rounded-full border border-border px-2 py-0.5 font-mono text-xs",
                        children: e.name,
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("footer", {
          className: "flex justify-end gap-2 border-border border-t px-5 py-3",
          children: [
            (0, t.jsx)(c.Button, {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: g,
              className: "h-8 text-xs",
              children: b.cancel,
            }),
            (0, t.jsx)(c.StatefulButton, {
              size: "sm",
              state: "connecting" === w ? "loading" : "idle",
              loadingText: b.connecting,
              disabled: !y.trim(),
              onClick: () => {
                "idle" === w ? _() : "ready" === w && f({ ...N, endpoint: y });
              },
              className: "h-8 px-4 text-xs",
              children: "ready" === w ? b.addTools : b.connect,
            }),
          ],
        }),
      ],
    });
  }
  var f = e.i(77071),
    g = e.i(71715);
  let b = {
      title: "Connectors",
      servers: "servers",
      tools: "tools",
      addServer: "Add server",
      remote: "Remote",
      local: "Local",
      connected: "Connected",
      auth: "Sign in needed",
      error: "Can't reach server",
      reconnect: "Reconnect",
      reconnecting: "Connecting",
      enableServer: "Turn on",
      manageTools: "Manage tools",
      allow: "Allow",
      ask: "Ask",
      off: "Off",
      writes: "Writes data",
      enabled: "enabled",
      askFirst: "ask first",
      close: "Close",
      addTitle: "Add an MCP server",
      addDescription:
        "Paste the server URL. We'll connect, sign in if needed, and list its tools.",
      nameLabel: "Name",
      urlLabel: "Server URL",
      urlPlaceholder: "https://mcp.example.com/sse",
      connect: "Connect",
      connecting: "Connecting",
      stepReach: "Reaching server",
      stepAuth: "Signing in",
      stepTools: "Listing tools",
      found: "tools found",
      addTools: "Add server",
      added: "Added",
      cancel: "Cancel",
    },
    j = (e) =>
      `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${e}.svg`,
    y = [
      {
        id: "github",
        name: "GitHub",
        endpoint: "https://api.githubcopilot.com/mcp",
        transport: "remote",
        logoUrl: j("github"),
        status: "connected",
        enabled: !0,
        tools: [
          {
            id: "search_code",
            name: "search_code",
            description: "Search code across your repositories.",
            permission: "allow",
          },
          {
            id: "get_pull_request",
            name: "get_pull_request",
            description: "Read a pull request with its diff and comments.",
            permission: "allow",
          },
          {
            id: "create_issue",
            name: "create_issue",
            description: "Open a new issue in a repository.",
            permission: "ask",
            writes: !0,
          },
          {
            id: "merge_pull_request",
            name: "merge_pull_request",
            description: "Merge a pull request into its base branch.",
            permission: "off",
            writes: !0,
          },
        ],
      },
      {
        id: "linear",
        name: "Linear",
        endpoint: "https://mcp.linear.app/sse",
        transport: "remote",
        logoUrl: j("linear"),
        status: "connected",
        enabled: !0,
        tools: [
          {
            id: "list_issues",
            name: "list_issues",
            description: "List issues by team, project, or assignee.",
            permission: "allow",
          },
          {
            id: "update_issue",
            name: "update_issue",
            description: "Change an issue's status, owner, or priority.",
            permission: "ask",
            writes: !0,
          },
          {
            id: "create_comment",
            name: "create_comment",
            description: "Comment on an issue.",
            permission: "ask",
            writes: !0,
          },
        ],
      },
      {
        id: "postgres",
        name: "Postgres",
        endpoint: "npx mcp-postgres --readonly",
        transport: "local",
        logoUrl: j("postgresql"),
        status: "connected",
        enabled: !1,
        tools: [
          {
            id: "query",
            name: "query",
            description: "Run a read-only SQL query.",
            permission: "allow",
          },
          {
            id: "list_tables",
            name: "list_tables",
            description: "List tables and their columns.",
            permission: "allow",
          },
        ],
      },
      {
        id: "slack",
        name: "Slack",
        endpoint: "https://mcp.slack.com/sse",
        transport: "remote",
        logoUrl: j("slack"),
        status: "auth",
        enabled: !0,
        tools: [
          {
            id: "search_messages",
            name: "search_messages",
            description: "Search messages in channels you can see.",
            permission: "allow",
          },
          {
            id: "post_message",
            name: "post_message",
            description: "Post a message to a channel.",
            permission: "ask",
            writes: !0,
          },
        ],
      },
    ],
    v = {
      id: "sentry",
      name: "Sentry",
      transport: "remote",
      logoUrl: j("sentry"),
      status: "connected",
      enabled: !0,
      tools: [
        {
          id: "list_issues",
          name: "list_issues",
          description: "List recent errors by project.",
          permission: "allow",
        },
        {
          id: "get_event",
          name: "get_event",
          description: "Read an error event with its stack trace.",
          permission: "allow",
        },
        {
          id: "search_events",
          name: "search_events",
          description: "Search events by tag or message.",
          permission: "allow",
        },
        {
          id: "resolve_issue",
          name: "resolve_issue",
          description: "Mark an issue as resolved.",
          permission: "ask",
          writes: !0,
        },
        {
          id: "assign_issue",
          name: "assign_issue",
          description: "Assign an issue to a teammate.",
          permission: "ask",
          writes: !0,
        },
      ],
    };
  function N(e) {
    return e.enabled && "connected" === e.status
      ? e.tools.filter((e) => "off" !== e.permission)
      : [];
  }
  var w = e.i(325597),
    k = e.i(263676),
    S = e.i(872289);
  let _ = {
    connected: "bg-emerald-500",
    auth: "bg-amber-500",
    error: "bg-rose-500",
  };
  function C({ status: e, detail: s, labels: n, className: i }) {
    let l = (0, o.useReducedMotion)();
    return (0, t.jsxs)("span", {
      className: (0, p.cn)(
        "flex min-w-0 items-center gap-1 text-muted-foreground text-xs",
        i,
      ),
      children: [
        (0, t.jsx)("span", {
          "aria-hidden": "true",
          className: (0, p.cn)(
            "size-1.5 shrink-0 rounded-full transition-colors duration-300",
            _[e],
          ),
        }),
        (0, t.jsx)("span", {
          className: "relative inline-flex shrink-0 overflow-hidden",
          children: (0, t.jsx)(a.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: (0, t.jsx)(
              r.motion.span,
              {
                initial: l ? { opacity: 0 } : { opacity: 0, y: 8 },
                animate: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.22 * !l, ease: m.EASE_OUT },
                },
                exit: l
                  ? { opacity: 0, transition: { duration: 0 } }
                  : {
                      opacity: 0,
                      y: -8,
                      transition: { duration: 0.15, ease: m.EASE_IN },
                    },
                className: "whitespace-nowrap",
                children: n[e],
              },
              e,
            ),
          }),
        }),
        s
          ? (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("span", { "aria-hidden": "true", children: "·" }),
                (0, t.jsx)("span", {
                  className: "min-w-0 truncate",
                  children: s,
                }),
              ],
            })
          : null,
      ],
    });
  }
  let T = ["allow", "ask", "off"];
  function M({ server: e, onPermissionChange: s, onClose: n, labels: i }) {
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsxs)("header", {
          className: "flex items-start gap-3 border-border border-b px-5 py-4",
          children: [
            (0, t.jsx)(x, { server: e, className: "mt-0.5 size-9" }),
            (0, t.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                (0, t.jsx)(d.AnimatedModalTitle, {
                  className: "font-medium text-xl",
                  children: e.name,
                }),
                (0, t.jsx)(d.AnimatedModalDescription, {
                  className: "truncate font-mono text-muted-foreground text-xs",
                  children: e.endpoint,
                }),
                (0, t.jsx)(C, {
                  status: e.status,
                  labels: i,
                  className: "mt-1",
                }),
              ],
            }),
            (0, t.jsx)(c.Button, {
              type: "button",
              variant: "ghost",
              size: "icon",
              "aria-label": i.close,
              title: i.close,
              onClick: n,
              "data-autofocus": !0,
              children: (0, t.jsx)(k.X, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
        (0, t.jsx)("ul", {
          className: "max-h-[60dvh] divide-y divide-border overflow-y-auto",
          children: e.tools.map((e) =>
            (0, t.jsxs)(
              "li",
              {
                className:
                  "flex flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:gap-4",
                children: [
                  (0, t.jsxs)("div", {
                    className: (0, p.cn)(
                      "min-w-0 flex-1 transition-opacity duration-200",
                      "off" === e.permission && "opacity-50",
                    ),
                    children: [
                      (0, t.jsxs)("p", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, t.jsx)("span", {
                            className: "truncate font-mono text-sm",
                            children: e.name,
                          }),
                          e.writes
                            ? (0, t.jsxs)("span", {
                                className:
                                  "flex shrink-0 items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-1.5 text-amber-700 text-xs dark:text-amber-300",
                                children: [
                                  (0, t.jsx)(w.PenLine, {
                                    className: "size-3",
                                    "aria-hidden": "true",
                                  }),
                                  i.writes,
                                ],
                              })
                            : null,
                        ],
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-0.5 text-pretty text-muted-foreground text-xs",
                        children: e.description,
                      }),
                    ],
                  }),
                  (0, t.jsx)(S.Tabs, {
                    value: e.permission,
                    onValueChange: (t) => s(e.id, t),
                    variant: "pill",
                    className: "shrink-0",
                    children: (0, t.jsx)(S.TabsList, {
                      "aria-label": `${e.name} permission`,
                      children: T.map((e) =>
                        (0, t.jsx)(
                          S.TabsTrigger,
                          {
                            value: e,
                            className: "px-2.5 text-xs",
                            children: i[e],
                          },
                          e,
                        ),
                      ),
                    }),
                  }),
                ],
              },
              e.id,
            ),
          ),
        }),
      ],
    });
  }
  var A = e.i(825398),
    E = e.i(313786);
  let R = (0, l.forwardRef)(function (
    {
      server: e,
      reconnecting: s,
      onOpen: n,
      onToggle: i,
      onReconnect: a,
      labels: l,
    },
    d,
  ) {
    let u = (0, o.useReducedMotion)(),
      h = N(e).length,
      f = "connected" === e.status,
      g = `${"remote" === e.transport ? l.remote : l.local} \xb7 ${f && e.enabled ? `${h}/${e.tools.length}` : e.tools.length} ${l.tools}`;
    return (0, t.jsxs)(r.motion.li, {
      ref: d,
      layout: !u && "position",
      initial: { opacity: 0, y: u ? 0 : -6 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, transition: { duration: 0.15, ease: m.EASE_IN } },
      transition: { duration: 0.22 * !u, ease: m.EASE_OUT },
      className:
        "relative flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-muted/50",
      children: [
        (0, t.jsx)(x, {
          server: e,
          className: (0, p.cn)(
            "transition-opacity duration-200",
            !e.enabled && "opacity-50",
          ),
        }),
        (0, t.jsxs)("div", {
          className: (0, p.cn)(
            "min-w-0 flex-1 transition-opacity duration-200",
            !e.enabled && "opacity-60",
          ),
          children: [
            (0, t.jsx)(c.Button, {
              type: "button",
              variant: "plain",
              onClick: n,
              "aria-haspopup": "dialog",
              "aria-label": `${e.name}, ${l.manageTools}`,
              whileHover: void 0,
              whileTap: void 0,
              className:
                "block h-auto max-w-full truncate rounded-md p-0 text-left font-medium text-sm after:absolute after:inset-0 after:content-['']",
              children: e.name,
            }),
            (0, t.jsx)(C, { status: e.status, detail: g, labels: l }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "relative z-10 shrink-0",
          children: f
            ? (0, t.jsx)(E.Switch, {
                checked: e.enabled,
                onCheckedChange: i,
                ariaLabel: `${l.enableServer} ${e.name}`,
              })
            : (0, t.jsx)(c.StatefulButton, {
                size: "sm",
                variant: "outline",
                state: s ? "loading" : "idle",
                loadingText: l.reconnecting,
                onClick: a,
                icon: (0, t.jsx)(A.RotateCw, {
                  className: "size-3.5",
                  "aria-hidden": "true",
                }),
                className: "h-8 px-3 text-xs",
                children: l.reconnect,
              }),
        }),
      ],
    });
  });
  function z({
    servers: e = y,
    labels: s,
    discover: n = () => v,
    onReconnect: i = () => new Promise((e) => window.setTimeout(e, 1200)),
    onServersChange: r,
    className: o,
  }) {
    let u = { ...b, ...s },
      [m, x] = (0, l.useState)(() => [...e]),
      [j, w] = (0, l.useState)(null),
      [k, S] = (0, l.useState)(!1),
      [_, C] = (0, l.useState)(!1),
      [T, A] = (0, l.useState)(0),
      [E, L] = (0, l.useState)(new Set()),
      P = (e) => {
        (x(e), r?.(e));
      },
      $ = (e, t) => P(m.map((s) => (s.id === e ? t(s) : s))),
      O = async (e) => {
        L((t) => new Set(t).add(e));
        try {
          (await i(e),
            x((t) => {
              let s = t.map((t) =>
                t.id === e ? { ...t, status: "connected" } : t,
              );
              return (r?.(s), s);
            }));
        } finally {
          L((t) => {
            let s = new Set(t);
            return (s.delete(e), s);
          });
        }
      },
      U = m.flatMap(N),
      I = U.filter((e) => "ask" === e.permission).length,
      q = m.reduce((e, t) => e + t.tools.length, 0),
      B = m.find((e) => e.id === j) ?? null;
    return (0, t.jsxs)("div", {
      className: (0, p.cn)(
        "mx-auto w-full max-w-md overflow-clip rounded-2xl border border-border bg-background text-foreground",
        o,
      ),
      children: [
        (0, t.jsxs)("header", {
          className:
            "flex items-center justify-between gap-3 border-border border-b px-4 py-3",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)("h3", {
                  className: "truncate font-medium text-sm",
                  children: u.title,
                }),
                (0, t.jsxs)("p", {
                  className:
                    "truncate text-muted-foreground text-xs tabular-nums",
                  children: [m.length, " ", u.servers, " · ", q, " ", u.tools],
                }),
              ],
            }),
            (0, t.jsxs)(c.Button, {
              size: "sm",
              variant: "outline",
              onClick: () => C(!0),
              className: "h-8 shrink-0 px-3 text-xs",
              children: [
                (0, t.jsx)(f.Plus, {
                  className: "size-3.5",
                  "aria-hidden": "true",
                }),
                u.addServer,
              ],
            }),
          ],
        }),
        (0, t.jsx)("ul", {
          className: "relative divide-y divide-border",
          children: (0, t.jsx)(a.AnimatePresence, {
            initial: !1,
            children: m.map((e) =>
              (0, t.jsx)(
                R,
                {
                  server: e,
                  reconnecting: E.has(e.id),
                  onOpen: () => {
                    (w(e.id), S(!0));
                  },
                  onToggle: (t) => $(e.id, (e) => ({ ...e, enabled: t })),
                  onReconnect: () => O(e.id),
                  labels: u,
                },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsxs)("footer", {
          className:
            "flex items-center gap-1 border-border border-t px-4 py-2.5 font-mono text-muted-foreground text-xs tabular-nums",
          children: [
            (0, t.jsx)(g.NumberTicker, { value: U.length, animateOnMount: !1 }),
            (0, t.jsxs)("span", { children: [u.tools, " ", u.enabled, " ·"] }),
            (0, t.jsx)(g.NumberTicker, { value: I, animateOnMount: !1 }),
            (0, t.jsx)("span", { children: u.askFirst }),
          ],
        }),
        (0, t.jsx)(d.AnimatedModal, {
          open: k,
          onOpenChange: S,
          onExitComplete: () => w(null),
          children: B
            ? (0, t.jsx)(M, {
                server: B,
                onPermissionChange: (e, t) =>
                  $(B.id, (s) => ({
                    ...s,
                    tools: s.tools.map((s) =>
                      s.id === e ? { ...s, permission: t } : s,
                    ),
                  })),
                onClose: () => S(!1),
                labels: u,
              })
            : null,
        }),
        (0, t.jsx)(d.AnimatedModal, {
          open: _,
          onOpenChange: C,
          onExitComplete: () => A((e) => e + 1),
          children: (0, t.jsx)(
            h,
            {
              discover: n,
              onAdd: (e) => {
                (P([e, ...m.filter((t) => t.id !== e.id)]), C(!1));
              },
              onCancel: () => C(!1),
              labels: u,
            },
            T,
          ),
        }),
      ],
    });
  }
  e.s(
    [
      "McpConnectorsPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsx)(z, {}),
        });
      },
    ],
    534401,
  );
}
