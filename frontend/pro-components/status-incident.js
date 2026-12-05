// Module 186075
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(375775),
    i = e.i(304729),
    a = e.i(420865),
    n = e.i(615331),
    r = e.i(883902),
    l = e.i(532181),
    d = e.i(772328),
    o = e.i(271645),
    c = e.i(557529),
    m = e.i(824524),
    u = e.i(784046),
    x = e.i(237581),
    p = e.i(647163);
  let g = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    h = {
      investigating: { label: "Investigating", badge: "danger" },
      identified: { label: "Identified", badge: "warning" },
      monitoring: { label: "Monitoring", badge: "info" },
    },
    f = [
      {
        time: "10:42 UTC",
        state: "monitoring",
        title: "Queue times are returning to normal",
        description:
          "Additional capacity is online and response latency continues to improve. We are monitoring recovery before resolving the incident.",
      },
      {
        time: "10:18 UTC",
        state: "identified",
        title: "Capacity issue identified",
        description:
          "A traffic spike exhausted available inference capacity in two regions. Requests are being redistributed across healthy regions.",
      },
      {
        time: "09:57 UTC",
        state: "investigating",
        title: "Elevated response times detected",
        description:
          "Some agent runs are taking longer than expected. Successful responses are unaffected and no customer data is at risk.",
      },
    ],
    b = [
      {
        name: "Agent runtime",
        detail: "Elevated queue time",
        status: "degraded",
      },
      {
        name: "Inference API",
        detail: "Intermittent latency",
        status: "degraded",
      },
      {
        name: "Dashboard",
        detail: "Operating normally",
        status: "operational",
      },
      {
        name: "Authentication",
        detail: "Operating normally",
        status: "operational",
      },
    ];
  e.s(
    [
      "StatusIncident",
      0,
      function ({
        title: e = "Agent responses are delayed",
        description:
          y = "We’re investigating elevated queue times affecting a subset of agent runs. Requests remain safe and continue to process.",
        startedAt: j = "Started 45 minutes ago",
        lastUpdated: v = "Updated 3 minutes ago",
        nextUpdate: N = "Within 20 minutes",
        supportHref: w = "mailto:support@example.com",
        regions: k = ["US East", "Europe West"],
        updates: A = f,
        services: S = b,
        onSubscribe: T,
        className: E,
      }) {
        let z = (0, d.useReducedMotion)(),
          C = (0, o.useId)(),
          [M, U] = (0, o.useState)(""),
          [I, $] = (0, o.useState)(),
          [O, R] = (0, o.useState)("idle"),
          _ = (e = 0, t = 14) => ({
            initial: !z && {
              opacity: 0,
              transform: `translateY(${t}px)`,
              filter: "blur(5px)",
            },
            whileInView: {
              opacity: 1,
              transform: "translateY(0px)",
              filter: "blur(0px)",
            },
            viewport: { once: !0, margin: "-48px" },
            transition: z
              ? { duration: 0 }
              : { duration: 0.5, delay: e, ease: x.EASE_OUT },
          }),
          P = async (e) => {
            e.preventDefault();
            let t = M.trim();
            if (!g.test(t)) {
              ($("Enter a valid email address."), R("error"));
              return;
            }
            ($(void 0), R("loading"));
            try {
              (T ? await T(t) : await new Promise((e) => setTimeout(e, 650)),
                R("success"));
            } catch {
              ($("Couldn’t subscribe right now. Try again."), R("error"));
            }
          };
        return (0, t.jsx)("section", {
          className: (0, p.cn)(
            "min-h-screen w-full bg-background text-foreground",
            E,
          ),
          children: (0, t.jsxs)("main", {
            className: "mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16",
            children: [
              (0, t.jsxs)(l.motion.header, {
                ..._(),
                className: "max-w-3xl",
                children: [
                  (0, t.jsx)(c.AnimatedBadge, {
                    status: "warning",
                    size: "md",
                    pulse: !0,
                    children: "Partial service disruption",
                  }),
                  (0, t.jsx)("h1", {
                    className:
                      "mt-6 text-balance tracking-tight text-3xl md:text-4xl font-medium",
                    children: e,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-4 max-w-2xl text-pretty text-muted-foreground leading-7 sm:text-lg",
                    children: y,
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground text-sm",
                    children: [
                      (0, t.jsxs)("span", {
                        className: "inline-flex items-center gap-2",
                        children: [
                          (0, t.jsx)(i.Clock3, { className: "size-4" }),
                          j,
                        ],
                      }),
                      (0, t.jsx)("span", { children: v }),
                      (0, t.jsxs)("a", {
                        href: w,
                        className:
                          "inline-flex min-h-10 items-center gap-1.5 rounded-full text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        children: [
                          "Contact support",
                          (0, t.jsx)(s.ArrowUpRight, { className: "size-3.5" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className:
                  "mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(260px,0.75fr)]",
                children: [
                  (0, t.jsxs)(l.motion.section, {
                    ..._(0.08),
                    "aria-labelledby": "live-updates-heading",
                    className:
                      "overflow-hidden rounded-3xl border border-border",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "flex items-center justify-between gap-4 border-border border-b px-5 py-5 sm:px-7",
                        children: [
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]",
                                children: "Incident timeline",
                              }),
                              (0, t.jsx)("h2", {
                                id: "live-updates-heading",
                                className: "mt-1 text-xl font-medium",
                                children: "Live updates",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("span", {
                            className:
                              "inline-flex items-center gap-2 text-muted-foreground text-xs",
                            children: [
                              (0, t.jsx)(n.Radio, { className: "size-3.5" }),
                              "Live",
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className: "divide-y divide-border",
                        children: A.map((e, s) => {
                          let i = h[e.state];
                          return (0, t.jsxs)(
                            l.motion.article,
                            {
                              ..._(0.1 + 0.05 * s, 10),
                              className:
                                "grid gap-3 px-5 py-6 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-5 sm:px-7",
                              children: [
                                (0, t.jsx)("time", {
                                  className:
                                    "font-mono text-muted-foreground text-xs tabular-nums",
                                  children: e.time,
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className:
                                        "flex flex-wrap items-center gap-3",
                                      children: [
                                        (0, t.jsx)("h3", {
                                          className: "font-medium text-xl",
                                          children: e.title,
                                        }),
                                        (0, t.jsx)(c.AnimatedBadge, {
                                          status: i.badge,
                                          size: "sm",
                                          pulse: "monitoring" === e.state,
                                          children: i.label,
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-2 max-w-2xl text-pretty text-muted-foreground text-sm leading-6",
                                      children: e.description,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            `${e.time}-${e.title}`,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)(l.motion.aside, {
                    ..._(0.12),
                    "aria-labelledby": "impact-heading",
                    className: "rounded-3xl border border-border p-5 sm:p-7",
                    children: [
                      (0, t.jsx)("div", {
                        className:
                          "flex size-10 items-center justify-center rounded-full border border-border",
                        children: (0, t.jsx)(r.ShieldAlert, {
                          className: "size-4.5",
                        }),
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-6 font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]",
                        children: "Current incident",
                      }),
                      (0, t.jsx)("h2", {
                        id: "impact-heading",
                        className: "mt-1 text-xl font-medium",
                        children: "Customer impact",
                      }),
                      (0, t.jsxs)("dl", {
                        className:
                          "mt-6 divide-y divide-border border-border border-y",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "py-4",
                            children: [
                              (0, t.jsx)("dt", {
                                className: "text-muted-foreground text-xs",
                                children: "Severity",
                              }),
                              (0, t.jsx)("dd", {
                                className: "mt-1 font-medium text-sm",
                                children: "Degraded performance",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "py-4",
                            children: [
                              (0, t.jsx)("dt", {
                                className: "text-muted-foreground text-xs",
                                children: "Affected regions",
                              }),
                              (0, t.jsx)("dd", {
                                className: "mt-2 flex flex-wrap gap-2",
                                children: k.map((e) =>
                                  (0, t.jsxs)(
                                    "span",
                                    {
                                      className:
                                        "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs",
                                      children: [
                                        (0, t.jsx)(a.MapPin, {
                                          className: "size-3",
                                        }),
                                        e,
                                      ],
                                    },
                                    e,
                                  ),
                                ),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "py-4",
                            children: [
                              (0, t.jsx)("dt", {
                                className: "text-muted-foreground text-xs",
                                children: "Next update",
                              }),
                              (0, t.jsx)("dd", {
                                className: "mt-1 font-medium text-sm",
                                children: N,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)(l.motion.section, {
                ..._(0.16),
                "aria-labelledby": "service-health-heading",
                className: "mt-12",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-end justify-between gap-4",
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]",
                            children: "Right now",
                          }),
                          (0, t.jsx)("h2", {
                            id: "service-health-heading",
                            className: "mt-1 text-xl font-medium",
                            children: "Service health",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("span", {
                        className:
                          "hidden text-muted-foreground text-xs sm:block",
                        children: [
                          S.filter((e) => "degraded" === e.status).length,
                          " ",
                          "affected",
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
                    children: S.map((e, s) => {
                      let i = "degraded" === e.status;
                      return (0, t.jsxs)(
                        l.motion.article,
                        {
                          ..._(0.18 + 0.04 * s, 8),
                          className: "rounded-2xl border border-border p-4",
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "flex items-start justify-between gap-3",
                              children: [
                                (0, t.jsx)("h3", {
                                  className: "font-medium text-xl",
                                  children: e.name,
                                }),
                                (0, t.jsx)("span", {
                                  "aria-hidden": "true",
                                  className: (0, p.cn)(
                                    "mt-1 size-2 shrink-0 rounded-full",
                                    i ? "bg-warning" : "bg-success",
                                  ),
                                }),
                              ],
                            }),
                            (0, t.jsx)("p", {
                              className: "mt-2 text-muted-foreground text-xs",
                              children: e.detail,
                            }),
                            (0, t.jsx)(c.AnimatedBadge, {
                              status: i ? "warning" : "success",
                              size: "sm",
                              pulse: !1,
                              className: "mt-4",
                              children: i ? "Degraded" : "Operational",
                            }),
                          ],
                        },
                        e.name,
                      );
                    }),
                  }),
                ],
              }),
              (0, t.jsx)(l.motion.section, {
                ..._(0.2),
                "aria-labelledby": "incident-subscribe-heading",
                className:
                  "mt-12 rounded-3xl border border-border px-5 py-6 sm:px-7",
                children: (0, t.jsxs)("div", {
                  className:
                    "grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(320px,1.2fr)] md:items-center md:gap-10",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("h2", {
                          id: "incident-subscribe-heading",
                          className: "text-xl font-medium",
                          children: "Follow this incident",
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-2 text-muted-foreground text-sm leading-6",
                          children:
                            "Get one email when a new update is published.",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("form", {
                      onSubmit: P,
                      noValidate: !0,
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex flex-col gap-2 sm:flex-row",
                          children: [
                            (0, t.jsx)("label", {
                              htmlFor: C,
                              className: "sr-only",
                              children: "Email address",
                            }),
                            (0, t.jsx)(u.Input, {
                              id: C,
                              type: "email",
                              value: M,
                              onChange: (e) => {
                                (U(e), $(void 0), "idle" !== O && R("idle"));
                              },
                              placeholder: "you@company.com",
                              autoComplete: "email",
                              error: !!I,
                              "aria-describedby": `${C}-message`,
                              className: "w-full min-w-0 flex-1",
                              classNames: {
                                input:
                                  "px-4 text-base placeholder:text-muted-foreground sm:text-sm",
                              },
                            }),
                            (0, t.jsx)(m.StatefulButton, {
                              type: "submit",
                              state: O,
                              size: "md",
                              loadingText: "Following",
                              successText: "Following",
                              errorText: "Try again",
                              className: "shrink-0 rounded-full h-9",
                              children: "Follow updates",
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          id: `${C}-message`,
                          "aria-live": "polite",
                          className: (0, p.cn)(
                            "mt-2 min-h-5 text-xs",
                            I ? "text-destructive" : "text-muted-foreground",
                          ),
                          children:
                            I ??
                            ("success" === O
                              ? "You’ll receive the next incident update."
                              : "No newsletters. Unsubscribe anytime."),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      },
    ],
    782964,
  );
  let y = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    j = {
      operational: {
        label: "Operational",
        badge: "success",
        bar: "bg-success/70",
      },
      degraded: { label: "Degraded", badge: "warning", bar: "bg-warning/75" },
      maintenance: { label: "Maintenance", badge: "info", bar: "bg-accent/70" },
      outage: { label: "Outage", badge: "danger", bar: "bg-destructive/75" },
    };
  function v(e = {}) {
    return Array.from({ length: 42 }, (t, s) => e[s] ?? "operational");
  }
  let N = [
      {
        name: "Core API",
        description: "Requests, authentication, and webhooks",
        uptime: "99.99%",
        status: "operational",
        history: v({ 8: "degraded" }),
      },
      {
        name: "Dashboard",
        description: "Web application and account management",
        uptime: "100%",
        status: "operational",
        history: v(),
      },
      {
        name: "Background jobs",
        description: "Queues, scheduled work, and exports",
        uptime: "99.97%",
        status: "operational",
        history: v({ 26: "maintenance" }),
      },
      {
        name: "Edge network",
        description: "Global routing and asset delivery",
        uptime: "99.98%",
        status: "operational",
        history: v({ 17: "degraded", 18: "degraded" }),
      },
    ],
    w = [
      {
        date: "Sep 03",
        title: "Elevated API response times",
        description:
          "A routing issue increased latency for a subset of requests in US East. Traffic was shifted and performance returned to normal.",
        duration: "Resolved in 24 minutes",
        status: "resolved",
      },
      {
        date: "Aug 27",
        title: "Scheduled database maintenance",
        description:
          "Routine maintenance completed without customer-facing downtime.",
        duration: "Completed in 18 minutes",
        status: "resolved",
      },
    ];
  function k({ service: e }) {
    let s = e.history.length;
    return (0, t.jsx)("div", {
      role: "img",
      "aria-label": `${e.name}: ${e.uptime} uptime over the last ${s} days`,
      className: "flex h-7 min-w-0 items-stretch gap-0.5",
      children: e.history.map((i, a) =>
        (0, t.jsx)(
          "span",
          {
            title: `${s - a} days ago: ${j[i].label}`,
            "aria-hidden": "true",
            className: (0, p.cn)("min-w-0 flex-1 rounded-full", j[i].bar),
          },
          `${e.name}-${a}`,
        ),
      ),
    });
  }
  (e.s(
    [
      "StatusOverview",
      0,
      function ({
        supportHref: e = "mailto:support@example.com",
        overallStatus: a = "operational",
        title: n = "All systems operational",
        description:
          r = "Every service is running normally. We continuously monitor performance across our global network.",
        lastUpdated: g = "Updated 2 minutes ago",
        services: h = N,
        incidents: f = w,
        onSubscribe: b,
        className: v,
      }) {
        let A = (0, d.useReducedMotion)(),
          S = (0, o.useId)(),
          [T, E] = (0, o.useState)(""),
          [z, C] = (0, o.useState)(),
          [M, U] = (0, o.useState)("idle"),
          I = j[a],
          $ = (0, o.useMemo)(() => {
            let e = h
                .map((e) => Number.parseFloat(e.uptime))
                .filter(Number.isFinite),
              t = e.reduce((e, t) => e + t, 0);
            return e.length > 0 ? `${(t / e.length).toFixed(2)}%` : "—";
          }, [h]),
          O = h.reduce((e, t) => Math.max(e, t.history.length), 0) || 42,
          R = f.filter((e) => "resolved" === e.status).length,
          _ = f.length - R,
          P = (e = 0, t = 16) => ({
            initial: !A && {
              opacity: 0,
              transform: `translateY(${t}px)`,
              filter: "blur(6px)",
            },
            whileInView: {
              opacity: 1,
              transform: "translateY(0px)",
              filter: "blur(0px)",
            },
            viewport: { once: !0, margin: "-48px" },
            transition: A
              ? { duration: 0 }
              : { duration: 0.55, ease: x.EASE_OUT, delay: e },
          }),
          B = async (e) => {
            e.preventDefault();
            let t = T.trim();
            if (!y.test(t)) {
              (C("Enter a valid email address."), U("error"));
              return;
            }
            (C(void 0), U("loading"));
            try {
              (b ? await b(t) : await new Promise((e) => setTimeout(e, 650)),
                U("success"));
            } catch {
              (C("Couldn’t subscribe right now. Try again."), U("error"));
            }
          };
        return (0, t.jsx)("section", {
          className: (0, p.cn)(
            "min-h-screen w-full bg-background text-foreground",
            v,
          ),
          children: (0, t.jsxs)("main", {
            className: "mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16",
            children: [
              (0, t.jsxs)(l.motion.header, {
                ...P(),
                className: "max-w-3xl",
                children: [
                  (0, t.jsx)(c.AnimatedBadge, {
                    status: I.badge,
                    size: "md",
                    pulse: !1,
                    children: I.label,
                  }),
                  (0, t.jsx)("h1", {
                    className:
                      "mt-6 text-balance tracking-tight text-3xl md:text-4xl font-medium",
                    children: n,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-4 max-w-2xl text-pretty text-muted-foreground leading-7 sm:text-lg",
                    children: r,
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground text-sm",
                    children: [
                      (0, t.jsxs)("span", {
                        className: "inline-flex items-center gap-2",
                        children: [
                          (0, t.jsx)(i.Clock3, { className: "size-4" }),
                          g,
                        ],
                      }),
                      (0, t.jsxs)("a", {
                        href: e,
                        className:
                          "inline-flex min-h-10 items-center gap-1.5 rounded-full text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        children: [
                          "Contact support",
                          (0, t.jsx)(s.ArrowUpRight, { className: "size-3.5" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)(l.motion.section, {
                ...P(0.08),
                "aria-labelledby": "uptime-heading",
                className:
                  "mt-12 overflow-hidden rounded-3xl border border-border",
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "flex flex-col justify-between gap-4 border-border border-b px-5 py-5 sm:flex-row sm:items-end sm:px-7",
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsxs)("p", {
                            className:
                              "font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]",
                            children: ["Last ", O, " days"],
                          }),
                          (0, t.jsx)("h2", {
                            id: "uptime-heading",
                            className: "mt-1 text-xl font-medium",
                            children: "Service uptime",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "sm:text-right",
                        children: [
                          (0, t.jsx)("p", {
                            className: "font-semibold text-2xl tabular-nums",
                            children: $,
                          }),
                          (0, t.jsx)("p", {
                            className: "text-muted-foreground text-xs",
                            children: "Average uptime",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "divide-y divide-border",
                    children: h.map((e) => {
                      let s = j[e.status];
                      return (0, t.jsx)(
                        "article",
                        {
                          className: "px-5 py-5 sm:px-7",
                          children: (0, t.jsxs)("div", {
                            className:
                              "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(180px,0.7fr)_minmax(260px,1.4fr)_auto] lg:items-center lg:gap-7",
                            children: [
                              (0, t.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, t.jsx)("h3", {
                                    className: "text-xl font-medium",
                                    children: e.name,
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-1 truncate text-muted-foreground text-xs",
                                    children: e.description,
                                  }),
                                ],
                              }),
                              (0, t.jsx)(k, { service: e }),
                              (0, t.jsxs)("div", {
                                className:
                                  "flex items-center justify-between gap-4 lg:min-w-36 lg:justify-end",
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "font-mono text-muted-foreground text-xs tabular-nums",
                                    children: e.uptime,
                                  }),
                                  (0, t.jsx)(c.AnimatedBadge, {
                                    status: s.badge,
                                    size: "sm",
                                    pulse: !1,
                                    children: s.label,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        e.name,
                      );
                    }),
                  }),
                ],
              }),
              (0, t.jsxs)(l.motion.section, {
                ...P(0.12),
                id: "incident-history",
                "aria-labelledby": "incident-heading",
                className: "mt-14 scroll-mt-24",
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "flex items-end justify-between gap-4 border-border border-b pb-4",
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]",
                            children: "Past 14 days",
                          }),
                          (0, t.jsx)("h2", {
                            id: "incident-heading",
                            className: "mt-1 text-xl font-medium",
                            children: "Incident history",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("span", {
                        className:
                          "hidden text-muted-foreground text-xs sm:block",
                        children: [R, " resolved · ", _, " active"],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "divide-y divide-border",
                    children:
                      f.length > 0
                        ? f.map((e) =>
                            (0, t.jsxs)(
                              "article",
                              {
                                className:
                                  "grid gap-3 py-6 sm:grid-cols-[80px_minmax(0,1fr)_auto] sm:gap-5",
                                children: [
                                  (0, t.jsx)("time", {
                                    className:
                                      "font-mono text-muted-foreground text-xs tabular-nums",
                                    children: e.date,
                                  }),
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h3", {
                                        className: "text-xl font-medium",
                                        children: e.title,
                                      }),
                                      (0, t.jsx)("p", {
                                        className:
                                          "mt-2 max-w-2xl text-muted-foreground text-sm leading-6",
                                        children: e.description,
                                      }),
                                      (0, t.jsx)("p", {
                                        className:
                                          "mt-3 text-muted-foreground text-xs",
                                        children: e.duration,
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)(c.AnimatedBadge, {
                                    status:
                                      "resolved" === e.status
                                        ? "success"
                                        : "info",
                                    size: "sm",
                                    pulse: !1,
                                    className: "w-fit self-start",
                                    children:
                                      "resolved" === e.status
                                        ? "Resolved"
                                        : "Monitoring",
                                  }),
                                ],
                              },
                              `${e.date}-${e.title}`,
                            ),
                          )
                        : (0, t.jsx)("p", {
                            className: "py-8 text-muted-foreground text-sm",
                            children:
                              "No incidents reported during this period.",
                          }),
                  }),
                ],
              }),
              (0, t.jsx)(l.motion.section, {
                ...P(0.16),
                id: "subscribe",
                "aria-labelledby": "subscribe-heading",
                className:
                  "mt-14 scroll-mt-24 rounded-3xl border border-border px-5 py-7 sm:px-8 sm:py-8",
                children: (0, t.jsxs)("div", {
                  className:
                    "grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(320px,1.2fr)] md:items-center md:gap-10",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("h2", {
                          id: "subscribe-heading",
                          className: "text-xl font-medium",
                          children: "Get status updates",
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-2 text-muted-foreground text-sm leading-6",
                          children:
                            "Receive one concise email when an incident opens or resolves.",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("form", {
                      onSubmit: B,
                      noValidate: !0,
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex flex-col gap-2 sm:flex-row",
                          children: [
                            (0, t.jsx)("label", {
                              htmlFor: S,
                              className: "sr-only",
                              children: "Email address",
                            }),
                            (0, t.jsx)(u.Input, {
                              id: S,
                              type: "email",
                              value: T,
                              onChange: (e) => {
                                (E(e), C(void 0), "idle" !== M && U("idle"));
                              },
                              placeholder: "you@company.com",
                              autoComplete: "email",
                              error: !!z,
                              "aria-describedby": `${S}-message`,
                              className: "w-full min-w-0 flex-1",
                              classNames: {
                                input:
                                  "px-4 text-sm placeholder:text-muted-foreground",
                              },
                            }),
                            (0, t.jsx)(m.StatefulButton, {
                              type: "submit",
                              state: M,
                              size: "md",
                              loadingText: "Subscribing",
                              successText: "Subscribed",
                              errorText: "Try again",
                              className: "shrink-0 rounded-full h-9",
                              children: "Subscribe",
                            }),
                          ],
                        }),
                        (0, t.jsx)("p", {
                          id: `${S}-message`,
                          "aria-live": "polite",
                          className: (0, p.cn)(
                            "mt-2 min-h-5 text-xs",
                            z ? "text-destructive" : "text-muted-foreground",
                          ),
                          children:
                            z ??
                            ("success" === M
                              ? "You’ll receive the next service update."
                              : "No newsletters. Unsubscribe anytime."),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      },
    ],
    186075,
  ),
    e.s([], 873691));
}
