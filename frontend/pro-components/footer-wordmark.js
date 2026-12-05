// Module 782105
{
  ("use strict");
  var r = e.i(843476),
    t = e.i(375775),
    l = e.i(456420);
  let a = {
    name: "flower-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",
          key: "3pnvol",
        },
      ],
      ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
      ["path", { d: "M12 10v12", key: "6ubwww" }],
      [
        "path",
        { d: "M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z", key: "9hd38g" },
      ],
      [
        "path",
        { d: "M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z", key: "ufn41s" },
      ],
    ],
  };
  a.node;
  let i = (0, l.default)(a);
  var s = e.i(532181),
    n = e.i(772328),
    o = e.i(824524),
    d = e.i(237581),
    c = e.i(647163);
  let h = [
    {
      title: "Company",
      links: [
        { label: "Our story", href: "#about" },
        { label: "Careers", href: "#careers" },
        { label: "Journal", href: "#journal" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Instagram", href: "https://instagram.com", external: !0 },
        { label: "X", href: "https://x.com", external: !0 },
        { label: "LinkedIn", href: "https://linkedin.com", external: !0 },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy policy", href: "#privacy" },
        { label: "Terms of service", href: "#terms" },
      ],
    },
  ];
  e.s(
    [
      "FooterWordmark",
      0,
      function ({
        brand: e = "Bloom",
        headline: l = "Less busywork.",
        secondaryLine: a = "More room to grow.",
        action: m = { label: "Explore Bloom", href: "/" },
        columns: x = h,
        logo: u = (0, r.jsx)(i, { className: "size-8", strokeWidth: 1.5 }),
        copyright: f = "© 2026 Bloom. All rights reserved.",
        location: g = "Made with care, from everywhere.",
        className: p,
      }) {
        let b = (0, n.useReducedMotion)();
        return (0, r.jsxs)("footer", {
          className: (0, c.cn)(
            "isolate w-full overflow-hidden bg-primary/10 text-foreground",
            p,
          ),
          children: [
            (0, r.jsx)("div", {
              className:
                "relative z-10 rounded-b-3xl border-b border-border bg-background",
              children: (0, r.jsxs)("div", {
                className:
                  "mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 pt-12 pb-8 sm:px-10 sm:pt-16 lg:grid-cols-2 lg:gap-y-28",
                children: [
                  (0, r.jsxs)("div", {
                    children: [
                      (0, r.jsxs)("h2", {
                        className:
                          "max-w-md text-balance text-3xl font-normal leading-tight tracking-tight",
                        children: [
                          l,
                          (0, r.jsx)("span", {
                            className: "block text-muted-foreground",
                            children: a,
                          }),
                        ],
                      }),
                      m
                        ? (0, r.jsxs)(o.ButtonLink, {
                            href: m.href,
                            ...(m.external
                              ? { target: "_blank", rel: "noreferrer noopener" }
                              : {}),
                            className: "mt-6 h-9 gap-2 px-4",
                            children: [
                              m.label,
                              (0, r.jsx)(t.ArrowUpRight, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  (0, r.jsx)("div", {
                    className:
                      "grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3",
                    children: x.map((e) =>
                      (0, r.jsxs)(
                        "nav",
                        {
                          "aria-label": e.title,
                          children: [
                            (0, r.jsx)("h3", {
                              className: "mb-3 text-sm text-muted-foreground",
                              children: e.title,
                            }),
                            (0, r.jsx)("ul", {
                              children: e.links.map((e) =>
                                (0, r.jsx)(
                                  "li",
                                  {
                                    children: (0, r.jsx)("a", {
                                      href: e.href,
                                      ...(e.external
                                        ? {
                                            target: "_blank",
                                            rel: "noreferrer noopener",
                                          }
                                        : {}),
                                      className:
                                        "inline-flex min-h-10 items-center rounded-full text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                                      children: e.label,
                                    }),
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
                  }),
                  (0, r.jsxs)("div", {
                    className: "lg:col-start-2",
                    children: [
                      (0, r.jsxs)("div", {
                        className: "mb-4 flex items-center gap-2.5",
                        children: [
                          (0, r.jsx)("span", {
                            "aria-hidden": !0,
                            children: u,
                          }),
                          (0, r.jsx)("span", {
                            className: "text-sm font-medium",
                            children: e,
                          }),
                        ],
                      }),
                      (0, r.jsx)("p", {
                        className: "text-xs leading-5 text-muted-foreground",
                        children: f,
                      }),
                      (0, r.jsx)("p", {
                        className: "text-xs leading-5 text-muted-foreground",
                        children: g,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, r.jsx)("div", {
              "aria-hidden": !0,
              className: "w-full overflow-hidden pt-5 sm:pt-8",
              children: (0, r.jsx)(s.motion.div, {
                initial: !b && { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, amount: 0.15 },
                transition: { duration: 0.8, ease: d.EASE_OUT },
                children: (0, r.jsx)("svg", {
                  "aria-hidden": "true",
                  viewBox: `0 38 ${Math.max(160, 78 * e.length)} 98`,
                  className:
                    "block h-auto w-full overflow-visible text-background dark:text-foreground/80",
                  children: (0, r.jsx)("text", {
                    x: "0",
                    y: "136",
                    textLength: Math.max(160, 78 * e.length),
                    lengthAdjust: "spacingAndGlyphs",
                    fill: "currentColor",
                    className: "font-sans text-9xl font-medium",
                    children: e,
                  }),
                }),
              }),
            }),
          ],
        });
      },
    ],
    782105,
  );
}
