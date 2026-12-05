// Module 521233
{
  ("use strict");
  var l = e.i(843476),
    i = e.i(375775),
    r = e.i(241732),
    t = e.i(532181),
    a = e.i(772328),
    s = e.i(237581),
    n = e.i(647163),
    o = e.i(959390);
  let c = [
      {
        title: "Workspace",
        links: [
          { label: "Projects", href: "#projects" },
          { label: "Team spaces", href: "#teams" },
          { label: "Integrations", href: "#integrations" },
          { label: "Plans & pricing", href: "#pricing" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Our story", href: "#about" },
          { label: "Customer stories", href: "#customers" },
          { label: "What’s new", href: "#changelog" },
          { label: "Journal", href: "#journal" },
          { label: "Careers", href: "#careers" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Getting started", href: "#docs" },
          { label: "Help center", href: "#help" },
          { label: "Community", href: "#community" },
          { label: "Contact us", href: "mailto:hello@example.com" },
        ],
      },
    ],
    d = [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Accessibility", href: "#accessibility" },
    ],
    u = [
      {
        label: "GitHub",
        href: "https://github.com",
        external: !0,
        icon: (0, l.jsx)(o.GithubIcon, { className: "size-4" }),
      },
    ];
  function x(e) {
    return e.external ? { target: "_blank", rel: "noreferrer noopener" } : {};
  }
  function f({ link: e, small: r = !1 }) {
    return (0, l.jsxs)("a", {
      href: e.href,
      ...x(e),
      className: (0, n.cn)(
        "inline-flex min-h-10 items-center gap-1 rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        r ? "text-xs" : "text-sm",
      ),
      children: [
        e.label,
        e.external
          ? (0, l.jsx)(i.ArrowUpRight, {
              "aria-hidden": !0,
              className: "size-3.5",
            })
          : null,
      ],
    });
  }
  e.s([
    "FooterFrame",
    0,
    function ({
      brand: e = "Waymark",
      brandHref: i = "/",
      logo: o = (0, l.jsx)(r.Orbit, { className: "size-7", strokeWidth: 1.5 }),
      description:
        h = "A calmer place to plan your work and keep good ideas moving.",
      columns: m = c,
      legalLinks: p = d,
      socialLinks: g = u,
      copyright: b,
      credit: v = "Made for a little more focus.",
      className: j,
    }) {
      let y = (0, a.useReducedMotion)();
      return (0, l.jsxs)("footer", {
        className: (0, n.cn)(
          "relative isolate w-full overflow-hidden p-3 text-foreground sm:p-5 lg:p-8",
          j,
        ),
        children: [
          (0, l.jsx)("div", {
            "aria-hidden": !0,
            className:
              "pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,#b7d3ec_0%,#e6edf7_45%,#b3e8d9_100%)] dark:opacity-40",
          }),
          (0, l.jsx)("div", {
            "aria-hidden": !0,
            className:
              "pointer-events-none absolute -left-1/4 -top-full -z-10 h-[180%] w-[150%] rotate-12 rounded-full bg-background/25",
          }),
          (0, l.jsxs)(t.motion.div, {
            initial: !y && { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0, amount: 0.1 },
            transition: { duration: 0.55, ease: s.EASE_OUT },
            className:
              "mx-auto max-w-7xl rounded-3xl bg-background px-6 pt-8 sm:px-10 sm:pt-10 lg:px-12 lg:pt-12",
            children: [
              (0, l.jsxs)("div", {
                className:
                  "grid gap-10 pb-10 lg:grid-cols-[1.2fr_2.8fr] lg:gap-16 lg:pb-12",
                children: [
                  (0, l.jsxs)("div", {
                    children: [
                      (0, l.jsxs)("a", {
                        href: i,
                        className:
                          "inline-flex min-h-10 items-center gap-3 rounded-full text-xl font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                        children: [
                          (0, l.jsx)("span", {
                            "aria-hidden": !0,
                            className: "text-primary",
                            children: o,
                          }),
                          e,
                        ],
                      }),
                      (0, l.jsx)("p", {
                        className:
                          "mt-4 max-w-xs text-sm leading-6 text-muted-foreground",
                        children: h,
                      }),
                    ],
                  }),
                  (0, l.jsx)("div", {
                    className:
                      "grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-10",
                    children: m.map((e) =>
                      (0, l.jsxs)(
                        "nav",
                        {
                          "aria-label": e.title,
                          children: [
                            (0, l.jsx)("h2", {
                              className:
                                "mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground",
                              children: e.title,
                            }),
                            (0, l.jsx)("ul", {
                              children: e.links.map((e) =>
                                (0, l.jsx)(
                                  "li",
                                  { children: (0, l.jsx)(f, { link: e }) },
                                  e.label,
                                ),
                              ),
                            }),
                          ],
                        },
                        e.title,
                      ),
                    ),
                  }),
                ],
              }),
              (0, l.jsxs)("div", {
                className:
                  "flex flex-col gap-4 border-t border-border py-5 lg:flex-row lg:items-center lg:justify-between",
                children: [
                  (0, l.jsxs)("div", {
                    className:
                      "flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground",
                    children: [
                      (0, l.jsx)("p", { children: b ?? `\xa9 2026 ${e}` }),
                      (0, l.jsx)("nav", {
                        "aria-label": "Legal",
                        className: "flex flex-wrap gap-x-5",
                        children: p.map((e) =>
                          (0, l.jsx)(f, { link: e, small: !0 }, e.label),
                        ),
                      }),
                    ],
                  }),
                  (0, l.jsxs)("div", {
                    className: "flex items-center justify-between gap-4",
                    children: [
                      (0, l.jsx)("span", {
                        className: "text-xs text-muted-foreground",
                        children: v,
                      }),
                      (0, l.jsx)("nav", {
                        "aria-label": "Social links",
                        className: "flex gap-2",
                        children: g.map((e) =>
                          (0, l.jsx)(
                            "a",
                            {
                              href: e.href,
                              ...x(e),
                              "aria-label": e.label,
                              title: e.label,
                              className:
                                "grid size-10 place-items-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                              children: (0, l.jsx)("span", {
                                "aria-hidden": !0,
                                children: e.icon,
                              }),
                            },
                            e.label,
                          ),
                        ),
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
  ]);
}
