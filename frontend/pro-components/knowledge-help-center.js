// Module 593694
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(856423),
    s = e.i(566595),
    a = e.i(263676),
    r = e.i(532181),
    n = e.i(772328),
    o = e.i(271645),
    l = e.i(18643),
    d = e.i(824524),
    c = e.i(784046),
    m = e.i(872289),
    u = e.i(237581),
    h = e.i(647163),
    p = e.i(689664),
    x = e.i(304729),
    g = e.i(866400),
    f = e.i(203358);
  function b({ article: e, compact: i = !1 }) {
    let s = (0, o.useId)(),
      [a, r] = (0, o.useState)(null),
      n = a?.articleId === e.id;
    return (0, t.jsxs)("div", {
      className: "min-w-0",
      children: [
        (0, t.jsxs)("header", {
          className: "mb-8",
          children: [
            (0, t.jsx)("p", {
              className: "mb-3 text-xs font-medium text-muted-foreground",
              children: e.category,
            }),
            (0, t.jsx)("h3", {
              className: "text-xl font-medium",
              children: e.title,
            }),
            (0, t.jsx)("p", {
              className: "mt-4 text-sm leading-relaxed text-muted-foreground",
              children: e.description,
            }),
            (0, t.jsxs)("p", {
              className:
                "mt-4 flex items-center gap-2 text-xs text-muted-foreground",
              children: [
                (0, t.jsx)(x.Clock3, { size: 14 }),
                e.readingMinutes,
                " min read",
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "grid gap-8 xl:grid-cols-[minmax(0,1fr)_10rem]",
          children: [
            (0, t.jsx)("div", {
              className: "space-y-8",
              children: e.sections.map((e, i) =>
                (0, t.jsxs)(
                  "section",
                  {
                    id: `${s}-section-${i}`,
                    className: "scroll-mt-6",
                    children: [
                      (0, t.jsx)("h4", {
                        className: "text-xl font-medium",
                        children: e.title,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-3 text-sm leading-7 text-muted-foreground",
                        children: e.body,
                      }),
                      e.steps &&
                        (0, t.jsx)("ol", {
                          className: "mt-4 space-y-3",
                          children: e.steps.map((e, i) =>
                            (0, t.jsxs)(
                              "li",
                              {
                                className: "flex gap-3 text-sm leading-6",
                                children: [
                                  (0, t.jsx)("span", {
                                    className:
                                      "flex size-6 shrink-0 items-center justify-center rounded-full border border-border text-xs tabular-nums",
                                    children: i + 1,
                                  }),
                                  (0, t.jsx)("span", { children: e }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
            (0, t.jsxs)("nav", {
              "aria-label": "On this page",
              className:
                "hidden self-start border-l border-border pl-4 xl:block",
              children: [
                (0, t.jsx)("p", {
                  className: "mb-3 text-xs font-medium",
                  children: "On this page",
                }),
                e.sections.map((e, i) =>
                  (0, t.jsx)(
                    "a",
                    {
                      href: `#${s}-section-${i}`,
                      className:
                        "block rounded-lg py-2 text-xs leading-relaxed text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                      children: e.title,
                    },
                    e.title,
                  ),
                ),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5",
          children: [
            (0, t.jsx)("p", {
              "aria-live": "polite",
              className:
                "flex items-center gap-2 text-xs text-muted-foreground",
              children: n
                ? (0, t.jsxs)(t.Fragment, {
                    children: [
                      (0, t.jsx)(p.Check, { size: 14 }),
                      "Thanks, your feedback is noted for this preview.",
                    ],
                  })
                : "Was this article helpful?",
            }),
            (0, t.jsxs)("div", {
              className: "flex gap-2",
              children: [
                (0, t.jsxs)(d.Button, {
                  variant: "outline",
                  className:
                    "text-xs focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                  "aria-pressed": n && a.helpful,
                  onClick: () => r({ articleId: e.id, helpful: !0 }),
                  children: [(0, t.jsx)(f.ThumbsUp, { size: 14 }), "Yes"],
                }),
                (0, t.jsxs)(d.Button, {
                  variant: "outline",
                  className:
                    "text-xs focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                  "aria-pressed": n && !a.helpful,
                  onClick: () => r({ articleId: e.id, helpful: !1 }),
                  children: [
                    (0, t.jsx)(g.ThumbsDown, { size: 14 }),
                    "Not quite",
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var y = e.i(768877),
    v = e.i(226091),
    w = e.i(88653),
    j = e.i(709270),
    k = e.i(957618);
  function N({ articles: e, query: i, onOpen: a, onClear: o }) {
    let l = (0, n.useReducedMotion)();
    return e.length
      ? (0, t.jsx)(r.motion.ul, {
          className:
            "divide-y divide-border overflow-hidden rounded-3xl border border-border",
          layout: !l && "size",
          transition: { duration: 0.25, ease: u.EASE_OUT },
          children: (0, t.jsx)(w.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: e.map((e) =>
              (0, t.jsx)(C, { article: e, onOpen: () => a(e), query: i }, e.id),
            ),
          }),
        })
      : (0, t.jsxs)("div", {
          className:
            "rounded-3xl border border-dashed border-border px-5 py-12 text-center",
          children: [
            (0, t.jsx)("span", {
              className:
                "mx-auto grid size-12 place-items-center rounded-full bg-muted",
              children: (0, t.jsx)(s.Search, {
                "aria-hidden": !0,
                className: "size-5 text-muted-foreground",
              }),
            }),
            (0, t.jsx)("h3", {
              className: "mt-4 font-medium text-xl",
              children: "No articles found",
            }),
            (0, t.jsx)("p", {
              className: "mt-2 text-muted-foreground text-sm",
              children: "Try a broader search or explore another topic.",
            }),
            (0, t.jsx)(d.Button, {
              className: "mt-5",
              onClick: o,
              variant: "outline",
              children: "Clear filters",
            }),
          ],
        });
  }
  let C = (0, o.forwardRef)(function ({ article: e, query: i, onOpen: s }, a) {
      let l = (0, n.useReducedMotion)(),
        c = (0, k.useHoverCapable)(),
        [m, h] = (0, o.useState)(!1);
      return (0, t.jsxs)(r.motion.li, {
        animate: { opacity: 1, y: 0 },
        className:
          "relative flex items-center gap-4 px-4 py-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-inset sm:px-5",
        exit: { opacity: 0, transition: { duration: 0.12 } },
        initial: l ? { opacity: 0 } : { opacity: 0, y: 6 },
        layout: !l && "position",
        onPointerEnter: () => h(!0),
        onPointerLeave: () => h(!1),
        ref: a,
        transition: { duration: 0.25, ease: u.EASE_OUT },
        children: [
          (0, t.jsx)("span", {
            className:
              "grid size-10 shrink-0 place-items-center rounded-full bg-muted",
            children: (0, t.jsx)(v.FileText, {
              "aria-hidden": !0,
              className: "size-4 text-muted-foreground",
            }),
          }),
          (0, t.jsxs)("span", {
            className: "min-w-0 flex-1",
            children: [
              (0, t.jsx)("span", {
                className: "block font-medium text-sm",
                children: (0, t.jsx)(j.HighlightMatch, {
                  query: i,
                  text: e.title,
                }),
              }),
              (0, t.jsx)("span", {
                className:
                  "mt-1 block text-muted-foreground text-xs leading-relaxed",
                children: (0, t.jsx)(j.HighlightMatch, {
                  query: i,
                  text: e.description,
                }),
              }),
            ],
          }),
          (0, t.jsxs)("span", {
            className: "hidden text-muted-foreground text-xs sm:block",
            children: [e.readingMinutes, " min"],
          }),
          (0, t.jsx)(r.motion.span, {
            animate: { x: 3 * !!(c && m && !l) },
            "aria-hidden": !0,
            className:
              "grid size-9 shrink-0 place-items-center rounded-full border border-border",
            transition: u.SPRING_LAYOUT,
            children: (0, t.jsx)(y.ArrowRight, { className: "size-4" }),
          }),
          (0, t.jsx)(d.Button, {
            "aria-label": `Read ${e.title}`,
            className:
              "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
            onClick: s,
            type: "button",
            variant: "plain",
            whileHover: void 0,
            whileTap: void 0,
          }),
        ],
      });
    }),
    z = [
      {
        id: "first-workspace",
        title: "Create your first workspace",
        description: "Go from a blank canvas to a shared home for your team.",
        category: "Getting started",
        readingMinutes: 4,
        sections: [
          {
            title: "Start with one shared space",
            body: "A workspace keeps your projects, documents, and people together. Give it a name your teammates will recognize; you can change it later.",
            steps: [
              "Choose Create workspace from the workspace menu.",
              "Add a name and a short description of what your team is building.",
              "Choose a time zone so scheduled updates arrive at the right time.",
            ],
          },
          {
            title: "Make your first project",
            body: "Start with a single project and give it a clear outcome. Add a welcome document with the context a new teammate needs, then organize supporting material into a few focused folders.",
          },
          {
            title: "Bring your team in",
            body: "Invite a small group first. Give members access to the projects they need and ask them to add a short introduction. A shared starting point makes the first week easier.",
          },
        ],
      },
      {
        id: "import-content",
        title: "Move your existing content",
        description:
          "Bring useful documents along without bringing the clutter.",
        category: "Getting started",
        readingMinutes: 3,
        sections: [
          {
            title: "Prepare your files",
            body: "Review your current documents and keep the material your team still uses. Archive duplicate or outdated versions before importing.",
            steps: [
              "Export documents from your previous tool.",
              "Group related files into clearly named folders.",
              "Check that shared files do not include private information.",
            ],
          },
          {
            title: "Review the import",
            body: "Import one folder first and check headings, images, and links. When the structure looks right, bring in the remaining folders and assign an owner to each collection.",
          },
        ],
      },
      {
        id: "invite-members",
        title: "Invite and manage members",
        description:
          "Give the right people the right access to your workspace.",
        category: "Your team",
        readingMinutes: 3,
        sections: [
          {
            title: "Send an invitation",
            body: "Open Team settings and enter your teammate’s work email. Choose a role before sending the invitation so their access is ready when they join.",
            steps: [
              "Open Settings, then Team.",
              "Enter an email address and select Member or Admin.",
              "Review the address and send the invitation.",
            ],
          },
          {
            title: "Choose the right role",
            body: "Members collaborate on shared work. Admins also manage workspace settings and invitations. Keep admin access limited to people who need it.",
          },
          {
            title: "Review access regularly",
            body: "When someone changes teams or leaves, review their project access. Transfer ownership of important documents before removing their account from the workspace.",
          },
        ],
      },
      {
        id: "organize-projects",
        title: "Keep projects easy to navigate",
        description: "A simple structure that stays useful as your team grows.",
        category: "Your team",
        readingMinutes: 5,
        sections: [
          {
            title: "Organize around outcomes",
            body: "Use one project for each clear outcome. Keep project names short, specific, and familiar to the people doing the work.",
          },
          {
            title: "Create a useful starting point",
            body: "Pin a project overview that explains the goal, current status, and next milestone. Link to the most useful documents so newcomers know where to start.",
            steps: [
              "Write a one-paragraph project brief.",
              "Add an owner and the next milestone.",
              "Link the active documents from the overview.",
            ],
          },
          {
            title: "Close the loop",
            body: "Archive completed work with a short summary of what changed and what the team learned. Keep the archive searchable so useful context remains available.",
          },
        ],
      },
      {
        id: "manage-billing",
        title: "Update your billing details",
        description:
          "Keep invoices, billing contacts, and company details current.",
        category: "Plans & billing",
        readingMinutes: 2,
        sections: [
          {
            title: "Review your billing profile",
            body: "Workspace owners can update the company name, billing contact, address, and tax information from Billing settings. Use a shared finance inbox when possible.",
          },
          {
            title: "Check the next invoice",
            body: "Save your billing changes before the next renewal. Review the invoice preview and contact your workspace owner if the billing period or company information is incorrect.",
          },
        ],
      },
      {
        id: "secure-workspace",
        title: "Build a safer workspace",
        description:
          "Small habits that help protect your team’s shared knowledge.",
        category: "Security",
        readingMinutes: 4,
        sections: [
          {
            title: "Start with individual accounts",
            body: "Give each teammate their own account. Shared logins make it harder to understand who changed a document or who still needs access.",
          },
          {
            title: "Share deliberately",
            body: "Review a document’s audience before sharing it. Keep sensitive material in restricted projects and avoid placing confidential information in public links.",
            steps: [
              "Review member roles and project access.",
              "Remove invitations that are no longer needed.",
              "Check public links before sharing them outside your team.",
            ],
          },
          {
            title: "Keep ownership clear",
            body: "Assign an owner to important projects and review access when team responsibilities change. Clear ownership helps your team respond quickly when something needs attention.",
          },
        ],
      },
    ];
  var M = e.i(870387),
    S = e.i(594371),
    A = e.i(584026),
    T = e.i(882303);
  let R = {
    "Getting started": {
      icon: S.Rocket,
      description: "Set up your workspace and find your feet.",
    },
    "Your team": {
      icon: T.Users,
      description: "Bring people together and keep work organized.",
    },
    "Plans & billing": {
      icon: M.CreditCard,
      description: "Understand your plan and manage billing.",
    },
    Security: {
      icon: A.ShieldCheck,
      description: "Keep your workspace and shared knowledge safe.",
    },
  };
  function B({ topics: e, articles: s, selected: a, onSelect: o }) {
    let l = (0, n.useReducedMotion)();
    return (0, t.jsx)("div", {
      className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
      children: e.map((e, n) => {
        let c = R[e],
          m = c?.icon ?? i.BookOpen,
          p = a === e,
          x = s.filter((t) => t.category === e).length;
        return (0, t.jsxs)(
          r.motion.div,
          {
            animate: { opacity: 1, y: 0 },
            className: (0, h.cn)(
              "relative flex flex-col rounded-3xl border bg-background p-4 transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
              p
                ? "border-foreground/30"
                : "border-border hover:border-foreground/20",
            ),
            initial: !l && { opacity: 0, y: 10 },
            transition: {
              duration: 0.4,
              delay: l ? 0 : 0.1 + 0.05 * n,
              ease: u.EASE_OUT,
            },
            children: [
              (0, t.jsxs)("div", {
                className: "mb-4 flex items-center justify-between gap-3",
                children: [
                  (0, t.jsx)("span", {
                    className: (0, h.cn)(
                      "grid size-9 place-items-center rounded-full transition-colors duration-300",
                      p ? "bg-foreground text-background" : "bg-muted",
                    ),
                    children: (0, t.jsx)(m, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                  }),
                  (0, t.jsxs)("span", {
                    className: "text-muted-foreground text-xs tabular-nums",
                    children: [x, " ", 1 === x ? "article" : "articles"],
                  }),
                ],
              }),
              (0, t.jsx)("h3", {
                className: "font-medium text-xl",
                children: e,
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-2 flex-1 text-muted-foreground text-sm leading-relaxed",
                children:
                  c?.description ??
                  `Browse guides and answers about ${e.toLowerCase()}.`,
              }),
              (0, t.jsx)(d.Button, {
                "aria-label": `Browse ${e}`,
                "aria-pressed": p,
                className:
                  "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                onClick: () => o(e),
                type: "button",
                variant: "plain",
                whileHover: void 0,
                whileTap: void 0,
              }),
            ],
          },
          e,
        );
      }),
    });
  }
  let O = "All topics";
  function H({
    articles: e = z,
    title: p = "How can we help?",
    description:
      x = "Search guides, explore topics, and find answers for your workspace.",
    popularSearches: g = ["Invite members", "Billing", "Import content"],
    className: f,
  }) {
    let y,
      [v, w] = (0, o.useState)(""),
      [j, k] = (0, o.useState)(O),
      [C, M] = (0, o.useState)(null),
      S = (0, n.useReducedMotion)(),
      A = (0, o.useId)(),
      T = [...new Set(e.map((e) => e.category))],
      R = [O, ...T],
      $ = ((y = v.toLowerCase().trim().split(/\s+/).filter(Boolean)),
      e.filter((e) => {
        let t = [
          e.title,
          e.description,
          e.category,
          ...e.sections.flatMap((e) => [e.title, e.body, ...(e.steps ?? [])]),
        ]
          .join(" ")
          .toLowerCase();
        return y.every((e) => t.includes(e));
      })).filter((e) => j === O || e.category === j),
      E = (e) => ({
        initial: !S && { opacity: 0, y: 10, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: { duration: 0.5, delay: S ? 0 : e, ease: u.EASE_OUT },
      });
    return (0, t.jsx)("div", {
      className: (0, h.cn)(
        "w-full bg-background px-5 py-12 text-foreground sm:px-10",
        f,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-5xl",
        children: [
          (0, t.jsxs)("header", {
            className: "mx-auto mb-12 max-w-2xl text-center",
            children: [
              (0, t.jsx)(r.motion.span, {
                className:
                  "mx-auto mb-6 grid size-12 place-items-center rounded-full bg-muted",
                ...E(0),
                children: (0, t.jsx)(i.BookOpen, {
                  "aria-hidden": !0,
                  className: "size-5",
                }),
              }),
              (0, t.jsx)(r.motion.h2, {
                className:
                  "text-balance font-medium text-3xl tracking-tight md:text-4xl",
                ...E(0.05),
                children: p,
              }),
              (0, t.jsx)(r.motion.p, {
                className:
                  "mx-auto mt-5 max-w-lg text-muted-foreground text-sm sm:text-base",
                ...E(0.12),
                children: x,
              }),
              (0, t.jsxs)(r.motion.div, {
                className: "mx-auto mt-8 max-w-lg",
                ...E(0.18),
                children: [
                  (0, t.jsx)(c.Input, {
                    "aria-label": "Search help articles",
                    className: "w-full",
                    id: `${A}-search`,
                    leftIcon: (0, t.jsx)(s.Search, { "aria-hidden": !0 }),
                    onChange: w,
                    placeholder: "Search for an answer…",
                    type: "search",
                    value: v,
                  }),
                  g.length
                    ? (0, t.jsxs)("div", {
                        className:
                          "mt-4 flex flex-wrap items-center justify-center gap-2 text-muted-foreground text-xs",
                        children: [
                          (0, t.jsx)("span", { children: "Popular:" }),
                          g.map((e) =>
                            (0, t.jsx)(
                              d.Button,
                              {
                                "aria-pressed": v === e,
                                onClick: () => w(v === e ? "" : e),
                                size: "sm",
                                variant: v === e ? "secondary" : "ghost",
                                children: e,
                              },
                              e,
                            ),
                          ),
                        ],
                      })
                    : null,
                ],
              }),
            ],
          }),
          (0, t.jsx)(B, {
            articles: e,
            onSelect: (e) => k(j === e ? O : e),
            selected: j,
            topics: T,
          }),
          (0, t.jsxs)("div", {
            className:
              "mt-12 mb-5 flex flex-wrap items-center justify-between gap-4",
            children: [
              (0, t.jsx)("h3", {
                className: "font-medium text-xl",
                children: "Explore articles",
              }),
              (0, t.jsx)(m.Tabs, {
                className: "max-w-full overflow-x-auto p-1",
                onValueChange: k,
                value: j,
                variant: "pill",
                children: (0, t.jsx)(m.TabsList, {
                  "aria-label": "Help topics",
                  className: "min-w-max",
                  children: R.map((e, i) =>
                    (0, t.jsx)(
                      m.TabsTrigger,
                      {
                        "aria-controls": `${A}-results`,
                        className: "text-xs",
                        id: `${A}-topic-${i}`,
                        onKeyDown: (e) => {
                          if (
                            ![
                              "ArrowLeft",
                              "ArrowRight",
                              "Home",
                              "End",
                            ].includes(e.key)
                          )
                            return;
                          e.preventDefault();
                          let t =
                            "Home" === e.key
                              ? 0
                              : "End" === e.key
                                ? R.length - 1
                                : (i +
                                    ("ArrowRight" === e.key ? 1 : -1) +
                                    R.length) %
                                  R.length;
                          (k(R[t]),
                            document
                              .getElementById(`${A}-topic-${t}`)
                              ?.focus());
                        },
                        tabIndex: j === e ? 0 : -1,
                        value: e,
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              }),
            ],
          }),
          (0, t.jsxs)("p", {
            "aria-live": "polite",
            className: "mb-3 text-muted-foreground text-xs",
            children: [
              $.length,
              " ",
              1 === $.length ? "article" : "articles",
              v.trim() ? ` matching “${v.trim()}”` : " to explore",
            ],
          }),
          (0, t.jsx)("div", {
            "aria-labelledby": `${A}-topic-${R.indexOf(j)}`,
            id: `${A}-results`,
            role: "tabpanel",
            children: (0, t.jsx)(N, {
              articles: $,
              onClear: () => {
                (w(""), k(O));
              },
              onOpen: M,
              query: v,
            }),
          }),
          (0, t.jsxs)(l.AnimatedModal, {
            backdropClassName: "backdrop-blur-sm",
            onOpenChange: (e) => {
              e || M(null);
            },
            open: null !== C,
            panelClassName: "max-w-4xl rounded-3xl p-5 sm:p-8",
            children: [
              (0, t.jsx)(l.AnimatedModalTitle, {
                className: "sr-only",
                children: C?.title ?? "Help article",
              }),
              (0, t.jsx)("div", {
                className: "mb-3 flex justify-end",
                children: (0, t.jsx)(d.Button, {
                  "aria-label": "Close article",
                  onClick: () => M(null),
                  size: "icon",
                  variant: "ghost",
                  children: (0, t.jsx)(a.X, {
                    "aria-hidden": !0,
                    className: "size-4",
                  }),
                }),
              }),
              C ? (0, t.jsx)(b, { article: C, compact: !0 }) : null,
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "KnowledgeHelpCenterPreview",
      0,
      function () {
        return (0, t.jsx)(H, {});
      },
    ],
    593694,
  );
}
