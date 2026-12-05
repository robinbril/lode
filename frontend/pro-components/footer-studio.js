// Module 569761
{
  ("use strict");
  var i = e.i(843476),
    s = e.i(375775),
    l = e.i(456420);
  let t = {
    name: "asterisk",
    size: 24,
    node: [
      ["path", { d: "M12 5v14", key: "s699le" }],
      ["path", { d: "m18.065 8.496-12.125 7", key: "1h26g9" }],
      ["path", { d: "m5.94 8.504 12.125 7", key: "k77sdm" }],
    ],
  };
  t.node;
  let r = (0, l.default)(t);
  var a = e.i(96315),
    n = e.i(420865),
    o = e.i(532181),
    c = e.i(772328),
    d = e.i(237581),
    u = e.i(647163),
    x = e.i(959390),
    h = e.i(607499);
  let f = [
      { label: "Selected work", href: "#work" },
      { label: "The studio", href: "#about" },
      { label: "Our process", href: "#process" },
    ],
    m = [
      {
        label: "Instagram",
        href: "https://instagram.com",
        external: !0,
        icon: (0, i.jsxs)("svg", {
          "aria-hidden": "true",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          className: "size-4",
          children: [
            (0, i.jsx)("rect", {
              x: "3",
              y: "3",
              width: "18",
              height: "18",
              rx: "5",
            }),
            (0, i.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
            (0, i.jsx)("circle", {
              cx: "17.5",
              cy: "6.5",
              r: "0.75",
              fill: "currentColor",
              stroke: "none",
            }),
          ],
        }),
      },
      {
        label: "GitHub",
        href: "https://github.com",
        external: !0,
        icon: (0, i.jsx)(x.GithubIcon, { className: "size-4" }),
      },
    ],
    p = [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ];
  function g(e) {
    return e.external ? { target: "_blank", rel: "noreferrer noopener" } : {};
  }
  function v({ link: e, small: s = !1 }) {
    return (0, i.jsx)("a", {
      href: e.href,
      ...g(e),
      className: (0, u.cn)(
        "inline-flex min-h-10 items-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        s ? "text-xs" : "text-sm",
      ),
      children: e.label,
    });
  }
  e.s(
    [
      "FooterStudio",
      0,
      function ({
        brand: e = "Still Studio",
        brandHref: l = "/",
        logo: t = (0, i.jsx)(r, { className: "size-7", strokeWidth: 1.5 }),
        email: x = "hello@still.example",
        introduction: b = "Good things start with a conversation.",
        availability: j = "Open for new collaborations",
        location: w = "By the coast. Working everywhere.",
        locationNote: y = "A small studio with a wider outlook.",
        imageSrc: N = h.FOOTER_PANORAMA_ART,
        imageAlt: k = "A painted view of coastal cliffs and a quiet blue inlet",
        links: z = f,
        socialLinks: A = m,
        legalLinks: M = p,
        copyright: S,
        className: C,
      }) {
        let T = (0, c.useReducedMotion)();
        return (0, i.jsx)("footer", {
          className: (0, u.cn)(
            "w-full bg-background px-6 py-8 text-foreground sm:px-10 sm:py-12",
            C,
          ),
          children: (0, i.jsxs)("div", {
            className: "mx-auto max-w-6xl",
            children: [
              (0, i.jsxs)("div", {
                className: "flex flex-wrap items-center justify-between gap-4",
                children: [
                  (0, i.jsxs)("a", {
                    href: l,
                    className:
                      "inline-flex min-h-10 items-center gap-2 rounded-full text-xl font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                    children: [
                      (0, i.jsx)("span", { "aria-hidden": !0, children: t }),
                      e,
                    ],
                  }),
                  (0, i.jsxs)("p", {
                    className:
                      "inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground",
                    children: [
                      (0, i.jsx)("span", {
                        "aria-hidden": !0,
                        className: "size-1.5 rounded-full bg-foreground",
                      }),
                      j,
                    ],
                  }),
                ],
              }),
              (0, i.jsxs)("div", {
                className:
                  "grid gap-10 py-10 md:grid-cols-[1.6fr_1fr] md:items-end md:gap-16 sm:py-12",
                children: [
                  (0, i.jsxs)(o.motion.div, {
                    initial: !T && { opacity: 0, y: 12 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: !0 },
                    transition: { duration: 0.5, ease: d.EASE_OUT },
                    className: "min-w-0",
                    children: [
                      (0, i.jsx)("p", {
                        className: "mb-4 text-sm text-muted-foreground",
                        children: b,
                      }),
                      (0, i.jsxs)("a", {
                        href: `mailto:${x}`,
                        className:
                          "inline-flex max-w-full items-center gap-3 rounded-lg text-3xl font-medium tracking-tight underline decoration-border underline-offset-8 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring sm:text-4xl",
                        children: [
                          (0, i.jsx)("span", {
                            className: "min-w-0 break-all",
                            children: x,
                          }),
                          (0, i.jsx)(s.ArrowUpRight, {
                            "aria-hidden": !0,
                            className: "size-7 shrink-0",
                            strokeWidth: 1.5,
                          }),
                        ],
                      }),
                      (0, i.jsx)("nav", {
                        "aria-label": "Studio",
                        className: "mt-8 flex flex-wrap gap-x-6 gap-y-1",
                        children: z.map((e) =>
                          (0, i.jsx)(v, { link: e }, e.label),
                        ),
                      }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className: "max-w-sm md:justify-self-end",
                    children: [
                      (0, i.jsx)("div", {
                        className: "overflow-hidden rounded-2xl",
                        children: (0, i.jsx)(o.motion.div, {
                          initial: !T && { opacity: 0, scale: 1.04 },
                          whileInView: { opacity: 1, scale: 1 },
                          viewport: { once: !0 },
                          transition: { duration: 0.7, ease: d.EASE_OUT },
                          children: (0, i.jsx)("img", {
                            src: N,
                            alt: k,
                            loading: "lazy",
                            className:
                              "aspect-[2/1] w-full object-cover dark:brightness-75",
                          }),
                        }),
                      }),
                      (0, i.jsxs)("p", {
                        className: "mt-3 flex items-center gap-2 text-xs",
                        children: [
                          (0, i.jsx)(n.MapPin, {
                            "aria-hidden": !0,
                            className:
                              "size-3.5 shrink-0 text-muted-foreground",
                          }),
                          w,
                        ],
                      }),
                      (0, i.jsx)("p", {
                        className:
                          "mt-1 text-xs leading-5 text-muted-foreground",
                        children: y,
                      }),
                    ],
                  }),
                ],
              }),
              (0, i.jsxs)("div", {
                className:
                  "flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border pt-5",
                children: [
                  (0, i.jsxs)("div", {
                    className:
                      "flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground",
                    children: [
                      (0, i.jsx)("p", { children: S ?? `\xa9 2026 ${e}` }),
                      (0, i.jsx)("nav", {
                        "aria-label": "Legal",
                        className: "flex gap-5",
                        children: M.map((e) =>
                          (0, i.jsx)(v, { link: e, small: !0 }, e.label),
                        ),
                      }),
                    ],
                  }),
                  (0, i.jsx)("nav", {
                    "aria-label": "Social links",
                    className: "flex gap-2",
                    children: [
                      ...A,
                      {
                        label: "Email",
                        href: `mailto:${x}`,
                        icon: (0, i.jsx)(a.Mail, { className: "size-4" }),
                      },
                    ].map((e) =>
                      (0, i.jsx)(
                        "a",
                        {
                          href: e.href,
                          ...g(e),
                          "aria-label": e.label,
                          title: e.label,
                          className:
                            "grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          children: (0, i.jsx)("span", {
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
        });
      },
    ],
    569761,
  );
}
