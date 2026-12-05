// Module 309407
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(532181),
    i = e.i(772328),
    n = e.i(271645),
    r = e.i(957618),
    s = e.i(647163),
    l = e.i(768877),
    o = e.i(824524),
    d = e.i(237581);
  let c = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } },
    m = {
      hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.6, ease: d.EASE_OUT },
      },
    },
    u = {
      hidden: {},
      show: { transition: { delayChildren: 0.32, staggerChildren: 0.08 } },
    },
    x = { duration: 0 };
  function h(e) {
    return e ? x : d.SPRING_PANEL;
  }
  function p(e) {
    return e ? x : d.SPRING_LAYOUT;
  }
  function g(e) {
    return e
      ? {}
      : {
          initial: "hidden",
          whileInView: "show",
          viewport: { once: !0, margin: "-80px" },
          variants: m,
        };
  }
  function f({
    maxSeats: e,
    primaryHref: i,
    secondaryHref: n,
    onPrimaryClick: r,
    labels: s,
    reduce: d,
  }) {
    let c = g(d);
    return (0, t.jsxs)(a.motion.section, {
      ...c,
      className:
        "mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border p-6 sm:flex-row sm:items-center sm:p-10",
      children: [
        (0, t.jsxs)("div", {
          children: [
            (0, t.jsx)("h2", {
              className: "max-w-lg text-balance font-medium text-xl",
              children: s.closingTitle(e),
            }),
            (0, t.jsx)("p", {
              className:
                "mt-2 max-w-lg text-muted-foreground text-sm leading-6",
              children: s.closingDescription,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-wrap gap-2",
          children: [
            (0, t.jsx)(o.ButtonLink, {
              href: n,
              variant: "outline",
              children: s.closingSecondary,
            }),
            (0, t.jsxs)(o.ButtonLink, {
              href: i,
              onClick: r,
              children: [
                s.closingPrimary,
                (0, t.jsx)(l.ArrowRight, {
                  className: "size-4",
                  "aria-hidden": "true",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var b = e.i(88653),
    y = e.i(872289),
    v = e.i(689664),
    j = e.i(935829);
  function N({ value: e, labels: a }) {
    return !0 === e
      ? (0, t.jsxs)("span", {
          className:
            "inline-grid size-6 place-items-center rounded-full bg-muted",
          children: [
            (0, t.jsx)(v.Check, {
              className: "size-3.5",
              "aria-hidden": "true",
            }),
            (0, t.jsx)("span", { className: "sr-only", children: a.included }),
          ],
        })
      : !1 === e || void 0 === e
        ? (0, t.jsxs)("span", {
            className:
              "inline-grid size-6 place-items-center rounded-full text-muted-foreground",
            children: [
              (0, t.jsx)(j.Minus, {
                className: "size-3.5",
                "aria-hidden": "true",
              }),
              (0, t.jsx)("span", {
                className: "sr-only",
                children: a.notIncluded,
              }),
            ],
          })
        : (0, t.jsx)("span", { className: "text-sm", children: e });
  }
  function w({
    plans: e,
    groups: i,
    plan: n,
    onPlanChange: r,
    labels: s,
    reduce: l,
  }) {
    return (0, t.jsxs)("div", {
      className: "mt-8 md:hidden",
      children: [
        (0, t.jsx)(y.Tabs, {
          value: n,
          onValueChange: r,
          variant: "segment",
          children: (0, t.jsx)(y.TabsList, {
            "aria-label": s.compareMobileAriaLabel,
            className: "w-full",
            children: e.map((e) =>
              (0, t.jsx)(
                y.TabsTrigger,
                { value: e.id, className: "flex-1", children: e.name },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsx)(b.AnimatePresence, {
          mode: "wait",
          initial: !1,
          children: (0, t.jsx)(
            a.motion.div,
            {
              initial: !l && { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              exit: l ? { opacity: 0 } : { opacity: 0, y: -6 },
              transition: h(l),
              className: "mt-4",
              children: i.map((e) =>
                (0, t.jsxs)(
                  "section",
                  {
                    children: [
                      (0, t.jsx)("h3", {
                        className:
                          "mt-6 pb-2 font-mono text-muted-foreground text-xs uppercase tracking-widest",
                        children: e.title,
                      }),
                      (0, t.jsx)("ul", {
                        children: e.rows.map((e) =>
                          (0, t.jsxs)(
                            "li",
                            {
                              className:
                                "flex min-h-12 items-center justify-between gap-4 border-border border-t py-3 text-sm",
                              children: [
                                (0, t.jsx)("span", { children: e.label }),
                                (0, t.jsx)(N, {
                                  value: e.values[n],
                                  labels: s,
                                }),
                              ],
                            },
                            e.label,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            },
            n,
          ),
        }),
      ],
    });
  }
  function S({
    plans: e,
    groups: i,
    highlighted: n,
    currency: r,
    labels: s,
    reduce: l,
  }) {
    let o = e.findIndex((e) => e.id === n) + 2,
      d = {
        gridTemplateColumns: `minmax(0,1.4fr) repeat(${e.length},minmax(0,1fr))`,
      };
    return (0, t.jsxs)("div", {
      className: "relative mt-10 hidden md:block",
      children: [
        (0, t.jsx)("div", {
          "aria-hidden": "true",
          className: "pointer-events-none absolute inset-0 grid",
          style: d,
          children: (0, t.jsx)(a.motion.div, {
            layout: !0,
            transition: p(l),
            style: { gridColumn: o, gridRow: 1 },
            className: "rounded-2xl border border-foreground/25",
          }),
        }),
        (0, t.jsxs)("table", {
          className: "relative grid w-full",
          style: d,
          children: [
            (0, t.jsx)("caption", {
              className: "sr-only",
              children: s.compareCaption,
            }),
            (0, t.jsx)("thead", {
              className: "contents",
              children: (0, t.jsxs)("tr", {
                className: "contents",
                children: [
                  (0, t.jsx)("th", {
                    scope: "col",
                    children: (0, t.jsx)("span", {
                      className: "sr-only",
                      children: s.featureColumn,
                    }),
                  }),
                  e.map((e) =>
                    (0, t.jsxs)(
                      "th",
                      {
                        scope: "col",
                        className: "px-5 pt-5 pb-4 text-left font-normal",
                        children: [
                          (0, t.jsx)("span", {
                            className: "block font-medium text-xl",
                            children: e.name,
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "mt-1 block font-mono text-muted-foreground text-xs tabular-nums",
                            children: s.compareFrom(`${r}${e.annual}`),
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                ],
              }),
            }),
            i.map((a) =>
              (0, t.jsxs)(
                "tbody",
                {
                  className: "contents",
                  children: [
                    (0, t.jsx)("tr", {
                      className: "contents",
                      children: (0, t.jsx)("th", {
                        scope: "colgroup",
                        colSpan: e.length + 1,
                        className:
                          "col-span-full mt-6 px-1 pb-2 text-left font-mono font-normal text-muted-foreground text-xs uppercase tracking-widest",
                        children: a.title,
                      }),
                    }),
                    a.rows.map((a) =>
                      (0, t.jsxs)(
                        "tr",
                        {
                          className: "contents",
                          children: [
                            (0, t.jsx)("th", {
                              scope: "row",
                              className:
                                "border-border border-t px-1 py-4 text-left font-normal text-sm",
                              children: a.label,
                            }),
                            e.map((e) =>
                              (0, t.jsx)(
                                "td",
                                {
                                  className:
                                    "flex items-center border-border border-t px-5 py-4",
                                  children: (0, t.jsx)(N, {
                                    value: a.values[e.id],
                                    labels: s,
                                  }),
                                },
                                e.id,
                              ),
                            ),
                          ],
                        },
                        a.label,
                      ),
                    ),
                  ],
                },
                a.title,
              ),
            ),
          ],
        }),
      ],
    });
  }
  function T({
    plans: e,
    groups: i,
    highlighted: n,
    mobilePlan: r,
    onMobilePlanChange: s,
    currency: l,
    labels: o,
    reduce: d,
  }) {
    let c = g(d);
    return (0, t.jsxs)(a.motion.section, {
      ...c,
      className: "mt-24",
      "aria-labelledby": "pricing-compare-title",
      children: [
        (0, t.jsx)("div", {
          className:
            "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
          children: (0, t.jsxs)("div", {
            children: [
              (0, t.jsx)("h2", {
                id: "pricing-compare-title",
                className: "font-medium text-4xl tracking-tight",
                children: o.compareTitle,
              }),
              (0, t.jsx)("p", {
                className: "mt-3 max-w-lg text-muted-foreground leading-7",
                children: o.compareDescription,
              }),
            ],
          }),
        }),
        (0, t.jsx)(S, {
          plans: e,
          groups: i,
          highlighted: n,
          currency: l,
          labels: o,
          reduce: d,
        }),
        (0, t.jsx)(w, {
          plans: e,
          groups: i,
          plan: r,
          onPlanChange: s,
          labels: o,
          reduce: d,
        }),
      ],
    });
  }
  var C = e.i(35602);
  function k({ show: e, label: i, reduce: n }) {
    return (0, t.jsx)(b.AnimatePresence, {
      initial: !1,
      children: e
        ? (0, t.jsx)(
            a.motion.span,
            {
              initial: { opacity: 0, scale: 0.85, y: 6, filter: "blur(4px)" },
              animate: {
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
                transition: n ? x : { ...d.SPRING_PANEL, delay: 0.14 },
              },
              exit: {
                opacity: 0,
                scale: 0.9,
                y: -6,
                filter: "blur(4px)",
                transition: n ? x : { duration: 0.16, ease: d.EASE_IN },
              },
              className:
                "rounded-full bg-primary px-2.5 py-1 font-medium text-primary-foreground text-xs",
              children: i,
            },
            "recommended",
          )
        : null,
    });
  }
  function P({ seats: e, maxSeats: i, labels: n, reduce: r }) {
    let l = e <= i,
      o = Math.min(e / i, 1);
    return (0, t.jsxs)("div", {
      className: "mt-6",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between text-xs",
          children: [
            (0, t.jsx)("span", {
              className: "text-muted-foreground",
              children: n.teamFit,
            }),
            (0, t.jsx)("span", {
              className: (0, s.cn)(
                "tabular-nums transition-colors duration-200",
                l ? "text-foreground" : "text-muted-foreground",
              ),
              children: l ? n.teamFitCount(e, i) : n.teamFitLimit(i),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
          children: (0, t.jsx)(a.motion.div, {
            initial: !1,
            animate: { scaleX: o },
            transition: p(r),
            className: (0, s.cn)(
              "h-full origin-left rounded-full transition-colors duration-300",
              l ? "bg-foreground" : "bg-foreground/25",
            ),
          }),
        }),
      ],
    });
  }
  function A({
    plan: e,
    billing: i,
    seats: n,
    recommended: r,
    highlighted: l,
    reduce: c,
    canHover: u,
    currency: p,
    formatMoney: g,
    labels: f,
    onPreview: y,
    onSelect: j,
  }) {
    let N = "annual" === i,
      w = N ? e.annual : e.monthly,
      S = `${p}${g(w * n * (N ? 12 : 1))} ${N ? f.billedYearly : f.billedMonthly}`;
    return (0, t.jsxs)(a.motion.li, {
      variants: m,
      onPointerEnter: u ? () => y(!0) : void 0,
      onPointerLeave: u ? () => y(!1) : void 0,
      onFocus: () => y(!0),
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || y(!1);
      },
      className: (0, s.cn)(
        "relative flex flex-col overflow-hidden rounded-3xl border bg-background p-2 transition-colors duration-300",
        r
          ? "border-foreground/50"
          : l
            ? "border-foreground/25"
            : "border-border",
      ),
      children: [
        (0, t.jsx)(a.motion.div, {
          "aria-hidden": "true",
          initial: !1,
          animate: { opacity: +!!r },
          transition: c ? x : { duration: 0.5, ease: d.EASE_OUT },
          className:
            "pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-foreground/5 to-transparent",
        }),
        (0, t.jsxs)("div", {
          className: "relative rounded-2xl border border-border p-5 sm:p-6",
          children: [
            (0, t.jsxs)("div", {
              className: "flex h-7 items-center justify-between gap-3",
              children: [
                (0, t.jsx)("h2", {
                  className: "font-medium text-xl",
                  children: e.name,
                }),
                (0, t.jsx)(k, { show: r, label: f.recommended, reduce: c }),
              ],
            }),
            (0, t.jsx)("p", {
              className:
                "mt-2 min-h-12 text-muted-foreground text-sm leading-6",
              children: e.summary,
            }),
            (0, t.jsxs)("div", {
              className: "mt-6",
              children: [
                (0, t.jsx)(C.AnimatedPrice, {
                  amount: w,
                  currency: p,
                  suffix: f.priceSuffix,
                  className: "text-5xl tracking-tight",
                }),
                (0, t.jsx)("div", {
                  className:
                    "relative mt-2 h-5 overflow-hidden text-muted-foreground text-sm tabular-nums",
                  children: (0, t.jsx)(b.AnimatePresence, {
                    initial: !1,
                    mode: "popLayout",
                    children: (0, t.jsx)(
                      a.motion.p,
                      {
                        initial: !c && { opacity: 0, y: 8 },
                        animate: { opacity: 1, y: 0 },
                        exit: c ? { opacity: 0 } : { opacity: 0, y: -8 },
                        transition: h(c),
                        children: S,
                      },
                      S,
                    ),
                  }),
                }),
              ],
            }),
            (0, t.jsx)(P, {
              seats: n,
              maxSeats: e.maxSeats,
              labels: f,
              reduce: c,
            }),
            (0, t.jsx)(o.ButtonLink, {
              href: e.href ?? "#",
              variant: r ? "primary" : "outline",
              className: "mt-6 w-full",
              onClick: j,
              children: e.cta,
            }),
          ],
        }),
        (0, t.jsx)("ul", {
          className: "relative space-y-3 px-5 pt-5 pb-4 sm:px-6",
          children: e.highlights.map((e) =>
            (0, t.jsxs)(
              "li",
              {
                className: "flex items-start gap-3 text-sm leading-6",
                children: [
                  (0, t.jsx)("span", {
                    className:
                      "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted",
                    children: (0, t.jsx)(v.Check, {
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
      ],
    });
  }
  var M = e.i(882303),
    E = e.i(802312);
  function L({ seats: e, min: a, max: i, onSeatsChange: n, labels: r }) {
    let s = (e) => (1 === e ? r.editor : r.editors);
    return (0, t.jsxs)("div", {
      className:
        "flex items-center gap-4 px-1 sm:border-border sm:border-l sm:pr-2 sm:pl-5 sm:ml-3",
      children: [
        (0, t.jsxs)("span", {
          className:
            "flex shrink-0 items-center gap-2 text-muted-foreground text-sm",
          children: [
            (0, t.jsx)(M.Users, { className: "size-4", "aria-hidden": "true" }),
            (0, t.jsx)("span", {
              className: "hidden sm:inline",
              children: r.team,
            }),
          ],
        }),
        (0, t.jsx)(E.RangeSlider, {
          value: e,
          onValueChange: n,
          min: a,
          max: i,
          step: 1,
          showTicks: !1,
          "aria-label": r.seatsAriaLabel,
          formatValueText: (e) => `${e} ${s(e)}`,
          className: "h-9 min-w-0 flex-1",
        }),
        (0, t.jsxs)("p", {
          className: "w-20 shrink-0 text-right text-sm tabular-nums",
          children: [
            (0, t.jsx)("span", { className: "font-medium", children: e }),
            " ",
            (0, t.jsx)("span", {
              className: "text-muted-foreground",
              children: s(e),
            }),
          ],
        }),
      ],
    });
  }
  function U({
    billing: e,
    onBillingChange: i,
    seats: n,
    minSeats: r,
    maxSeats: s,
    onSeatsChange: l,
    labels: o,
  }) {
    return (0, t.jsxs)(a.motion.div, {
      variants: m,
      className:
        "mt-10 grid w-full gap-5 rounded-3xl border border-border p-3 text-left sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-0 sm:p-2",
      children: [
        (0, t.jsx)(y.Tabs, {
          value: e,
          onValueChange: (e) => i(e),
          variant: "pill",
          children: (0, t.jsxs)(y.TabsList, {
            "aria-label": o.billingAriaLabel,
            className: "w-full sm:w-auto",
            children: [
              (0, t.jsx)(y.TabsTrigger, {
                value: "monthly",
                className: "flex-1 sm:flex-none",
                children: o.monthly,
              }),
              (0, t.jsxs)(y.TabsTrigger, {
                value: "annual",
                className: "flex-1 gap-1.5 sm:flex-none",
                children: [
                  o.annual,
                  o.annualBadge
                    ? (0, t.jsx)("span", {
                        className: "font-mono text-muted-foreground text-xs",
                        children: o.annualBadge,
                      })
                    : null,
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)(L, {
          seats: n,
          min: r,
          max: s,
          onSeatsChange: l,
          labels: o,
        }),
      ],
    });
  }
  var F = e.i(167143);
  function R({ items: e, defaultValue: i, labels: n, reduce: r }) {
    let s = g(r);
    return (0, t.jsxs)(a.motion.section, {
      ...s,
      className:
        "mt-24 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16",
      "aria-labelledby": "pricing-faq-title",
      children: [
        (0, t.jsxs)("div", {
          children: [
            (0, t.jsx)("h2", {
              id: "pricing-faq-title",
              className: "font-medium text-4xl tracking-tight",
              children: n.faqTitle,
            }),
            (0, t.jsx)("p", {
              className: "mt-3 max-w-sm text-muted-foreground leading-7",
              children: n.faqDescription,
            }),
          ],
        }),
        (0, t.jsx)(F.FaqDisclosureList, {
          items: e,
          defaultValue: i,
          compact: !0,
        }),
      ],
    });
  }
  let I = [
      {
        id: "starter",
        name: "Starter",
        summary: "For small groups getting their first projects organized.",
        monthly: 12,
        annual: 10,
        maxSeats: 10,
        cta: "Start free trial",
        highlights: [
          "Unlimited projects",
          "Shared docs and boards",
          "30 days of version history",
          "Email support",
        ],
      },
      {
        id: "team",
        name: "Team",
        summary: "For growing teams that plan, review, and ship together.",
        monthly: 24,
        annual: 20,
        maxSeats: 60,
        cta: "Start free trial",
        highlights: [
          "Everything in Starter",
          "Guest access and approvals",
          "Workflow automations",
          "Priority support",
        ],
      },
      {
        id: "scale",
        name: "Scale",
        summary: "For organizations that need controls across many teams.",
        monthly: 42,
        annual: 35,
        maxSeats: 500,
        cta: "Talk to sales",
        highlights: [
          "Everything in Team",
          "Single sign-on and SCIM",
          "Audit log and data residency",
          "Dedicated success manager",
        ],
      },
    ],
    _ = [
      {
        title: "Workspace",
        rows: [
          {
            label: "Projects",
            values: {
              starter: "Unlimited",
              team: "Unlimited",
              scale: "Unlimited",
            },
          },
          {
            label: "Version history",
            values: { starter: "30 days", team: "1 year", scale: "Unlimited" },
          },
          {
            label: "File storage",
            values: { starter: "50 GB", team: "1 TB", scale: "Custom" },
          },
        ],
      },
      {
        title: "Collaboration",
        rows: [
          {
            label: "Guest access",
            values: { starter: !1, team: !0, scale: !0 },
          },
          {
            label: "Review and approvals",
            values: { starter: !1, team: !0, scale: !0 },
          },
          {
            label: "Workflow automations",
            values: {
              starter: "50 / month",
              team: "5,000 / month",
              scale: "Unlimited",
            },
          },
        ],
      },
      {
        title: "Security and support",
        rows: [
          {
            label: "Single sign-on",
            values: { starter: !1, team: !1, scale: !0 },
          },
          {
            label: "Audit log",
            values: { starter: !1, team: "90 days", scale: "Unlimited" },
          },
          {
            label: "Support",
            values: { starter: "Email", team: "Priority", scale: "Dedicated" },
          },
        ],
      },
    ],
    $ = [
      {
        id: "seats",
        question: "How are seats counted?",
        answer:
          "A seat is anyone who can edit in your workspace. Guests who only view or comment are free on every plan.",
        category: "Billing",
      },
      {
        id: "switch",
        question: "What happens when my team outgrows a plan?",
        answer:
          "We let you know before you reach the limit. Upgrades apply right away, and we prorate the difference for the rest of the billing period.",
        category: "Billing",
      },
      {
        id: "annual",
        question: "How does annual billing work?",
        answer:
          "Annual plans are billed once a year at a lower seat price. You can add seats at any time, and they are prorated to your renewal date.",
        category: "Billing",
      },
      {
        id: "trial",
        question: "Do I need a card to start a trial?",
        answer:
          "No. Trials run for 14 days with every Team feature, and your workspace stays available on Starter if you decide not to upgrade.",
        category: "Getting started",
      },
    ],
    B = {
      eyebrow: "Pricing",
      title: "Pay for the team you have today.",
      description:
        "Every plan is priced per editor. Viewers and commenters are always free, and you can change plans whenever your team does.",
      billingAriaLabel: "Billing period",
      monthly: "Monthly",
      annual: "Annual",
      annualBadge: "−17%",
      team: "Team",
      seatsAriaLabel: "Team size",
      editor: "editor",
      editors: "editors",
      recommended: "Recommended",
      priceSuffix: "/ editor / mo",
      billedYearly: "billed yearly",
      billedMonthly: "billed monthly",
      teamFit: "Team fit",
      teamFitCount: (e, t) => `${e} of ${t} editors`,
      teamFitLimit: (e) => `Up to ${e} editors`,
      compareTitle: "Compare every plan",
      compareDescription:
        "The highlighted column follows your team size, or whichever plan you are looking at.",
      compareCaption: "Plan comparison",
      featureColumn: "Feature",
      compareFrom: (e) => `from ${e} / editor`,
      compareMobileAriaLabel: "Choose a plan to compare",
      included: "Included",
      notIncluded: "Not included",
      faqTitle: "Billing questions",
      faqDescription: "Straight answers on seats, trials, and switching plans.",
      closingTitle: (e) => `Bringing more than ${e} people?`,
      closingDescription:
        "We will put together volume pricing, invoicing, and a rollout plan for your organization.",
      closingSecondary: "Read the security overview",
      closingPrimary: "Talk to sales",
    };
  function z(e) {
    return new Intl.NumberFormat("en-US").format(Math.round(e));
  }
  let D = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
  };
  function q({
    className: e,
    plans: l = I,
    comparison: o = _,
    faqItems: d = $,
    faqDefaultValue: x,
    minSeats: h = 1,
    maxSeats: p = 150,
    defaultSeats: g = 12,
    defaultBilling: b = "annual",
    currency: y = "$",
    formatMoney: v = z,
    labels: j,
    salesHref: N = "#",
    securityHref: w = "#",
    onSelectPlan: S,
    onContactSales: C,
    onBillingChange: k,
    onSeatsChange: P,
  }) {
    let M = { ...B, ...j },
      E = (0, i.useReducedMotion)(),
      L = (0, r.useHoverCapable)(),
      [F, O] = (0, n.useState)(b),
      [G, H] = (0, n.useState)(() => Math.min(Math.max(g, h), p)),
      [V, W] = (0, n.useState)(null),
      [Y, X] = (0, n.useState)(null),
      K = l.find((e) => G <= e.maxSeats)?.id ?? l.at(-1)?.id ?? "",
      Q = V ?? K;
    return (0, t.jsx)("main", {
      className: (0, s.cn)(
        "min-h-screen w-full bg-background px-4 py-14 font-sans text-foreground sm:px-8 sm:py-20",
        e,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto w-full max-w-6xl",
        children: [
          (0, t.jsxs)(a.motion.header, {
            initial: !E && "hidden",
            animate: "show",
            variants: c,
            className:
              "mx-auto flex max-w-2xl flex-col items-center text-center",
            children: [
              (0, t.jsx)(a.motion.p, {
                variants: m,
                className:
                  "font-mono text-muted-foreground text-xs uppercase tracking-widest",
                children: M.eyebrow,
              }),
              (0, t.jsx)(a.motion.h1, {
                variants: m,
                className:
                  "mt-4 text-balance font-medium text-3xl tracking-tight md:text-4xl",
                children: M.title,
              }),
              (0, t.jsx)(a.motion.p, {
                variants: m,
                className:
                  "mt-4 max-w-xl text-pretty text-muted-foreground leading-7",
                children: M.description,
              }),
              (0, t.jsx)(U, {
                billing: F,
                onBillingChange: (e) => {
                  (O(e), k?.(e));
                },
                seats: G,
                minSeats: h,
                maxSeats: p,
                onSeatsChange: (e) => {
                  (H(e), P?.(e));
                },
                labels: M,
              }),
            ],
          }),
          (0, t.jsx)(a.motion.ul, {
            initial: !E && "hidden",
            animate: "show",
            variants: u,
            className: (0, s.cn)("mt-14 grid gap-4", D[l.length] ?? D[3]),
            children: l.map((e) =>
              (0, t.jsx)(
                A,
                {
                  plan: e,
                  billing: F,
                  seats: G,
                  recommended: e.id === K,
                  highlighted: e.id === Q,
                  reduce: E,
                  canHover: L,
                  currency: y,
                  formatMoney: v,
                  labels: M,
                  onPreview: (t) => W(t ? e.id : null),
                  onSelect: S ? () => S(e.id, F, G) : void 0,
                },
                e.id,
              ),
            ),
          }),
          (0, t.jsx)(T, {
            plans: l,
            groups: o,
            highlighted: Q,
            mobilePlan: Y ?? K,
            onMobilePlanChange: X,
            currency: y,
            labels: M,
            reduce: E,
          }),
          (0, t.jsx)(R, {
            items: d,
            defaultValue: void 0 === x ? (d[0]?.id ?? null) : x,
            labels: M,
            reduce: E,
          }),
          (0, t.jsx)(f, {
            maxSeats: p,
            primaryHref: N,
            secondaryHref: w,
            onPrimaryClick: C,
            labels: M,
            reduce: E,
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "PricingPlanExplorerPreview",
      0,
      function () {
        return (0, t.jsx)(q, {});
      },
    ],
    309407,
  );
}
