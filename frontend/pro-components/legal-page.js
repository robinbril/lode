// Module 780223
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(313786),
    i = e.i(872289);
  let a = {
    documentsAriaLabel: "Policies",
    version: "Version",
    updated: "Updated",
    effective: "Effective",
    showChanges: "Show changes since version",
    changes: "changes",
    noChanges: "No changes",
    added: "Added",
    removed: "Removed",
    changed: "Changed",
    inShort: "In short",
    onThisPage: "On this page",
    questions: "Questions about this policy?",
    contact: "Contact us",
  };
  function s(e, t) {
    return `legal-${e}-${t}`;
  }
  function r(e) {
    return "p" === e.type ? e.spans : e.items.flat();
  }
  function o(e) {
    return e.blocks.flatMap(r).filter((e) => "string" != typeof e).length;
  }
  function l({
    documents: e,
    doc: a,
    onDocChange: s,
    showChanges: r,
    onShowChangesChange: c,
    labels: d,
  }) {
    let u = a.sections.reduce((e, t) => e + o(t), 0);
    return (0, t.jsxs)("header", {
      children: [
        (0, t.jsx)(i.Tabs, {
          value: a.id,
          onValueChange: s,
          variant: "pill",
          children: (0, t.jsx)(i.TabsList, {
            "aria-label": d.documentsAriaLabel,
            children: e.map((e) =>
              (0, t.jsx)(
                i.TabsTrigger,
                { value: e.id, className: "text-sm", children: e.tab },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsx)("h1", {
          className:
            "mt-8 text-balance font-medium text-3xl tracking-tight md:text-4xl",
          children: a.title,
        }),
        (0, t.jsx)("p", {
          className:
            "mt-4 max-w-2xl text-pretty text-muted-foreground text-sm sm:text-base",
          children: a.intro,
        }),
        (0, t.jsx)("dl", {
          className: "mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm",
          children: [
            [d.version, String(a.version)],
            [d.updated, a.updated],
            [d.effective, a.effective],
          ].map(([e, n]) =>
            (0, t.jsxs)(
              "div",
              {
                className: "flex gap-1.5",
                children: [
                  (0, t.jsx)("dt", {
                    className: "text-muted-foreground",
                    children: e,
                  }),
                  (0, t.jsx)("dd", { className: "tabular-nums", children: n }),
                ],
              },
              e,
            ),
          ),
        }),
        (0, t.jsxs)("div", {
          className:
            "mt-8 flex items-center justify-between gap-4 rounded-2xl border border-border px-4 py-3",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0 text-sm",
              children: [
                (0, t.jsxs)("p", {
                  className: "truncate",
                  children: [d.showChanges, " ", a.version - 1],
                }),
                (0, t.jsx)("p", {
                  className: "text-muted-foreground text-xs tabular-nums",
                  children: u > 0 ? `${u} ${d.changes}` : d.noChanges,
                }),
              ],
            }),
            (0, t.jsx)(n.Switch, {
              checked: r,
              onCheckedChange: c,
              disabled: 0 === u,
              ariaLabel: `${d.showChanges} ${a.version - 1}`,
            }),
          ],
        }),
      ],
    });
  }
  var c = e.i(96315),
    d = e.i(88653),
    u = e.i(532181),
    m = e.i(772328),
    p = e.i(271645),
    h = e.i(824524);
  e.i(345538);
  var f = e.i(997659),
    x = e.i(356352),
    y = e.i(852141),
    g = e.i(939597),
    v = e.i(237581),
    b = e.i(984534),
    w = e.i(647163);
  let j = {
      id: "privacy",
      tab: "Privacy",
      title: "Privacy policy",
      intro:
        "This policy explains what Fieldnote collects when you use our apps and website, why we collect it, and the choices you have.",
      version: 4,
      updated: "Nov 3, 2026",
      effective: "Dec 1, 2026",
      sections: [
        {
          id: "collect",
          title: "What we collect",
          summary:
            "Your account details, the notes you write, and basic usage data. Nothing from your contacts or location.",
          blocks: [
            {
              type: "p",
              spans: [
                "We collect the information you give us when you create an account, such as your name and email address, and the content you add to your workspace.",
              ],
            },
            {
              type: "list",
              items: [
                ["Account details: name, email address, and profile photo."],
                ["Workspace content: notes, files, and comments you create."],
                [
                  "Usage data: pages viewed, features used, and device type.",
                  {
                    text: " We no longer collect precise device identifiers.",
                    change: "added",
                  },
                ],
                [
                  {
                    text: "Location: approximate city, from your IP address.",
                    change: "removed",
                  },
                ],
              ],
            },
          ],
        },
        {
          id: "use",
          title: "How we use it",
          summary:
            "To run the product, keep it secure, and answer you. We never sell your data or use your notes for ads.",
          blocks: [
            {
              type: "p",
              spans: [
                "We use your information to provide and improve Fieldnote, keep accounts secure, and respond to support requests.",
                {
                  text: " We do not use the content of your notes to train AI models unless you turn on AI features for your workspace.",
                  change: "added",
                },
              ],
            },
            {
              type: "p",
              spans: [
                "We never sell your personal information, and we do not show ads based on what you write.",
              ],
            },
          ],
        },
        {
          id: "share",
          title: "Who we share it with",
          summary:
            "Only the providers that help us run Fieldnote, under contract, and authorities when the law requires it.",
          blocks: [
            {
              type: "p",
              spans: [
                "We share information with service providers that host our servers, send email, and process payments. They may only use it to provide those services to us.",
              ],
            },
            {
              type: "p",
              spans: [
                "We may disclose information if required by law, ",
                { text: "or to protect our rights", change: "removed" },
                {
                  text: "and we will tell you first unless we are legally prevented from doing so",
                  change: "added",
                },
                ".",
              ],
            },
          ],
        },
        {
          id: "retention",
          title: "How long we keep it",
          summary:
            "For as long as your account is open. Deleted content is gone from backups within 30 days.",
          blocks: [
            {
              type: "p",
              spans: [
                "We keep your information while your account is active. When you delete content or close your account, we remove it from our systems and from backups within ",
                { text: "90 days", change: "removed" },
                { text: "30 days", change: "added" },
                ".",
              ],
            },
          ],
        },
        {
          id: "rights",
          title: "Your choices and rights",
          summary:
            "You can export, correct, or delete your data at any time from Settings, or ask us to do it.",
          blocks: [
            {
              type: "list",
              items: [
                [
                  "Export everything in your workspace from Settings, then Data.",
                ],
                ["Correct your profile details at any time."],
                ["Delete your account, which removes your content for good."],
                [
                  {
                    text: "Turn off product analytics from Settings, then Privacy.",
                    change: "added",
                  },
                ],
              ],
            },
          ],
        },
        {
          id: "contact",
          title: "Contact",
          summary: "Write to our privacy team and a person will answer.",
          blocks: [
            {
              type: "p",
              spans: [
                "If you have questions about this policy or want to use your rights, email privacy@fieldnote.example. We answer within 14 days.",
              ],
            },
          ],
        },
      ],
    },
    k = {
      id: "terms",
      tab: "Terms",
      title: "Terms of service",
      intro:
        "These terms are the agreement between you and Fieldnote when you use our apps and website. Please read them with the privacy policy.",
      version: 7,
      updated: "Oct 20, 2026",
      effective: "Nov 1, 2026",
      sections: [
        {
          id: "account",
          title: "Your account",
          summary:
            "Keep your login safe and your details accurate. You are responsible for what happens in your account.",
          blocks: [
            {
              type: "p",
              spans: [
                "You must be at least 16 to create an account. Keep your password private and tell us right away if you think someone else has used it.",
              ],
            },
          ],
        },
        {
          id: "content",
          title: "Your content",
          summary:
            "What you write is yours. We only use it to run Fieldnote for you.",
          blocks: [
            {
              type: "p",
              spans: [
                "You keep ownership of everything you add. You give us permission to store, copy, and display it only so we can provide the service.",
              ],
            },
          ],
        },
        {
          id: "billing",
          title: "Plans and billing",
          summary:
            "Paid plans renew until you cancel. Cancel any time and keep access to the end of the period.",
          blocks: [
            {
              type: "list",
              items: [
                ["Paid plans renew each month or year until you cancel."],
                [
                  "You can cancel from Settings, then Billing.",
                  {
                    text: " Access continues to the end of the billing period.",
                    change: "added",
                  },
                ],
                [
                  {
                    text: "Refunds are not available for partial months.",
                    change: "removed",
                  },
                  {
                    text: "Annual plans can be refunded within 30 days of purchase.",
                    change: "added",
                  },
                ],
              ],
            },
          ],
        },
        {
          id: "ending",
          title: "Ending the agreement",
          summary:
            "You can leave any time. We only close accounts for serious or repeated misuse, and we warn you first.",
          blocks: [
            {
              type: "p",
              spans: [
                "You can stop using Fieldnote and delete your account at any time. We may suspend accounts that break these terms",
                {
                  text: ", after giving notice and a chance to export your content",
                  change: "added",
                },
                ".",
              ],
            },
          ],
        },
      ],
    },
    N = {
      id: "cookies",
      tab: "Cookies",
      title: "Cookie policy",
      intro:
        "We use a small number of cookies to keep you signed in and to understand how the website is used.",
      version: 2,
      updated: "Sep 12, 2026",
      effective: "Sep 12, 2026",
      sections: [
        {
          id: "essential",
          title: "Essential cookies",
          summary: "Needed to sign you in and keep your session secure.",
          blocks: [
            {
              type: "p",
              spans: [
                "These cookies keep you signed in, remember your workspace, and protect forms from abuse. The site does not work without them.",
              ],
            },
          ],
        },
        {
          id: "analytics",
          title: "Analytics cookies",
          summary: "Off until you agree. They count visits, not people.",
          blocks: [
            {
              type: "p",
              spans: [
                "With your consent, we count page views and clicks to see which pages help people most.",
                {
                  text: " Analytics cookies are now off by default.",
                  change: "added",
                },
              ],
            },
          ],
        },
        {
          id: "manage",
          title: "Managing cookies",
          summary: "Change your choice any time from the footer link.",
          blocks: [
            {
              type: "p",
              spans: [
                "Use the Cookie settings link in the footer to change your choice. You can also block cookies in your browser, though you will need to sign in each visit.",
              ],
            },
          ],
        },
      ],
    };
  var S = e.i(856423);
  function C({ spans: e, showChanges: n, labels: i }) {
    let a = (0, m.useReducedMotion)();
    return e.map((e, s) => {
      let r = `${s}-${"string" == typeof e ? e : e.text}`;
      if ("string" == typeof e)
        return (0, t.jsx)(p.Fragment, { children: e }, r);
      if ("added" === e.change) {
        let a = e.text.match(/^\s*/)?.[0] ?? "";
        return (0, t.jsxs)(
          p.Fragment,
          {
            children: [
              a,
              (0, t.jsxs)("ins", {
                className: (0, w.cn)(
                  "box-decoration-clone rounded-sm bg-left bg-no-repeat no-underline transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  n && "text-foreground",
                ),
                style: {
                  backgroundImage:
                    "linear-gradient(rgb(16 185 129 / 0.22), rgb(16 185 129 / 0.22))",
                  backgroundSize: n ? "100% 100%" : "0% 100%",
                },
                children: [
                  n
                    ? (0, t.jsxs)("span", {
                        className: "sr-only",
                        children: [i.added, ": "],
                      })
                    : null,
                  e.text.slice(a.length),
                ],
              }),
            ],
          },
          r,
        );
      }
      return (0, t.jsx)(
        d.AnimatePresence,
        {
          initial: !1,
          children: n
            ? (0, t.jsxs)(u.motion.del, {
                initial: { opacity: 0 },
                animate: {
                  opacity: 1,
                  transition: { duration: 0.25 * !a, ease: v.EASE_OUT },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.15 * !a, ease: v.EASE_IN },
                },
                className:
                  "mr-1 text-rose-700 decoration-rose-500/60 dark:text-rose-300",
                children: [
                  (0, t.jsxs)("span", {
                    className: "sr-only",
                    children: [i.removed, ": "],
                  }),
                  e.text,
                ],
              })
            : null,
        },
        r,
      );
    });
  }
  function A({ blocks: e, showChanges: n, labels: i }) {
    return e.map((e, a) => {
      let s = `${e.type}-${a}`;
      if ("p" === e.type)
        return (0, t.jsx)(
          "p",
          {
            className: "text-pretty",
            children: (0, t.jsx)(C, {
              spans: e.spans,
              showChanges: n,
              labels: i,
            }),
          },
          s,
        );
      let r = e.items.filter(
        (e) => n || e.some((e) => "string" == typeof e || "added" === e.change),
      );
      return (0, t.jsx)(
        "ul",
        {
          className:
            "list-disc space-y-1.5 pl-5 marker:text-muted-foreground/50",
          children: r.map((e) =>
            (0, t.jsx)(
              "li",
              {
                children: (0, t.jsx)(C, {
                  spans: e,
                  showChanges: n,
                  labels: i,
                }),
              },
              e.map((e) => ("string" == typeof e ? e : e.text)).join(""),
            ),
          ),
        },
        s,
      );
    });
  }
  function E({ docId: e, section: n, index: i, showChanges: a, labels: r }) {
    let o = s(e, n.id);
    return (0, t.jsxs)("section", {
      "aria-labelledby": `${o}-title`,
      className: "scroll-mt-24",
      id: o,
      children: [
        (0, t.jsxs)("h2", {
          id: `${o}-title`,
          className: "flex items-baseline gap-3 font-medium text-xl",
          children: [
            (0, t.jsx)("span", {
              className: "font-mono text-muted-foreground text-sm tabular-nums",
              children: String(i + 1).padStart(2, "0"),
            }),
            n.title,
          ],
        }),
        (0, t.jsxs)("div", {
          className: "mt-4 flex gap-3 rounded-2xl border border-border p-4",
          children: [
            (0, t.jsx)("span", {
              className:
                "grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground",
              children: (0, t.jsx)(S.BookOpen, {
                className: "size-3.5",
                "aria-hidden": "true",
              }),
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0 text-sm",
              children: [
                (0, t.jsx)("p", {
                  className: "font-medium",
                  children: r.inShort,
                }),
                (0, t.jsx)("p", {
                  className: "mt-0.5 text-pretty text-muted-foreground",
                  children: n.summary,
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "mt-4 space-y-3 text-muted-foreground text-sm leading-6",
          children: (0, t.jsx)(A, {
            blocks: n.blocks,
            showChanges: a,
            labels: r,
          }),
        }),
      ],
    });
  }
  function I({ doc: e, active: n, showChanges: i, onJump: a, labels: r }) {
    let l = (0, m.useReducedMotion)(),
      c = (0, p.useId)();
    return (0, t.jsxs)("nav", {
      "aria-label": r.onThisPage,
      className: "sticky top-24",
      children: [
        (0, t.jsx)("p", {
          className: "mb-3 text-muted-foreground text-xs",
          children: r.onThisPage,
        }),
        (0, t.jsx)("ul", {
          className: "space-y-0.5 border-border border-l",
          children: e.sections.map((m) => {
            let p = s(e.id, m.id),
              h = n === p,
              f = o(m) > 0;
            return (0, t.jsxs)(
              "li",
              {
                className: "relative",
                children: [
                  h
                    ? (0, t.jsx)(u.motion.span, {
                        layoutId: c,
                        "aria-hidden": "true",
                        className:
                          "absolute inset-y-1 -left-px w-px bg-foreground",
                        transition: l ? { duration: 0 } : v.SPRING_LAYOUT,
                      })
                    : null,
                  (0, t.jsxs)("a", {
                    href: `#${p}`,
                    "aria-current": h ? "location" : void 0,
                    onClick: (e) => {
                      (e.preventDefault(), a(p));
                    },
                    className: (0, w.cn)(
                      "flex items-center gap-2 rounded-md py-1.5 pr-2 pl-3 text-sm transition-colors duration-150",
                      h
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    ),
                    children: [
                      (0, t.jsx)("span", {
                        className: "min-w-0 truncate",
                        children: m.title,
                      }),
                      (0, t.jsx)(d.AnimatePresence, {
                        initial: !1,
                        children:
                          i && f
                            ? (0, t.jsx)(u.motion.span, {
                                initial: { opacity: 0 },
                                animate: {
                                  opacity: 1,
                                  transition: {
                                    duration: 0.2,
                                    ease: v.EASE_OUT,
                                  },
                                },
                                exit: {
                                  opacity: 0,
                                  transition: {
                                    duration: 0.15,
                                    ease: v.EASE_IN,
                                  },
                                },
                                className:
                                  "size-1.5 shrink-0 rounded-full bg-emerald-500",
                                children: (0, t.jsx)("span", {
                                  className: "sr-only",
                                  children: r.changed,
                                }),
                              })
                            : null,
                      }),
                    ],
                  }),
                ],
              },
              m.id,
            );
          }),
        }),
      ],
    });
  }
  let P = [j, k, N];
  function T({
    documents: e = P,
    defaultDocumentId: n,
    onDocumentChange: i,
    contactHref: r = "mailto:privacy@fieldnote.example",
    labels: o,
    className: j,
  }) {
    let k = { ...a, ...o },
      N = (0, m.useReducedMotion)(),
      [S, C] = (0, p.useState)(n ?? e[0]?.id),
      [A, R] = (0, p.useState)(!1),
      L = e.find((e) => e.id === S) ?? e[0],
      M = (0, p.useRef)(null),
      z = L.sections.map((e) => s(L.id, e.id)),
      W = (0, b.useScrollspy)(z, M),
      D = (e) => {
        let t = M.current,
          n = t ? (0, b.findInRoot)(t, e) : null;
        n?.scrollIntoView({ behavior: N ? "auto" : "smooth", block: "start" });
      };
    return (0, t.jsxs)("div", {
      ref: M,
      className: (0, w.cn)(
        "mx-auto w-full max-w-5xl bg-background px-4 py-16 text-foreground sm:px-6",
        j,
      ),
      children: [
        (0, t.jsx)(l, {
          documents: e,
          doc: L,
          onDocChange: (e) => {
            (C(e), i?.(e));
          },
          showChanges: A,
          onShowChangesChange: R,
          labels: k,
        }),
        (0, t.jsx)(d.AnimatePresence, {
          mode: "wait",
          initial: !1,
          children: (0, t.jsxs)(
            u.motion.div,
            {
              initial: N ? { opacity: 0 } : { opacity: 0, y: 12 },
              animate: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.3 * !N, ease: v.EASE_OUT },
              },
              exit: {
                opacity: 0,
                transition: { duration: 0.15 * !N, ease: v.EASE_IN },
              },
              className:
                "mt-12 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16",
              children: [
                (0, t.jsx)("aside", {
                  className: "hidden lg:block",
                  children: (0, t.jsx)(I, {
                    doc: L,
                    active: W,
                    showChanges: A,
                    onJump: D,
                    labels: k,
                  }),
                }),
                (0, t.jsxs)("div", {
                  className: "min-w-0",
                  children: [
                    (0, t.jsxs)(f.AnimatedSelect, {
                      value: W,
                      onValueChange: D,
                      children: [
                        (0, t.jsx)(g.AnimatedSelectTrigger, {
                          "aria-label": k.onThisPage,
                          className: "mb-10 w-full lg:hidden",
                        }),
                        (0, t.jsx)(x.AnimatedSelectContent, {
                          children: L.sections.map((e) =>
                            (0, t.jsx)(
                              y.AnimatedSelectItem,
                              { value: s(L.id, e.id), children: e.title },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "space-y-12",
                      children: L.sections.map((e, n) =>
                        (0, t.jsx)(
                          E,
                          {
                            docId: L.id,
                            section: e,
                            index: n,
                            showChanges: A,
                            labels: k,
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, t.jsxs)("footer", {
                      className:
                        "mt-16 flex flex-wrap items-center justify-between gap-3 border-border border-t pt-6 text-sm",
                      children: [
                        (0, t.jsx)("p", {
                          className: "text-muted-foreground",
                          children: k.questions,
                        }),
                        (0, t.jsxs)(h.ButtonLink, {
                          href: r,
                          variant: "outline",
                          size: "sm",
                          className: "h-8 text-xs",
                          children: [
                            (0, t.jsx)(c.Mail, {
                              className: "size-3.5",
                              "aria-hidden": "true",
                            }),
                            k.contact,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            L.id,
          ),
        }),
      ],
    });
  }
  e.s(
    [
      "LegalPagePreview",
      0,
      function () {
        return (0, t.jsx)(T, {});
      },
    ],
    780223,
  );
}
