// Module 764975
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(375775),
    i = e.i(128276),
    s = e.i(532181),
    l = e.i(772328),
    n = e.i(271645),
    a = e.i(237581),
    o = e.i(647163);
  let c = [
      {
        title: "Explore",
        links: [
          { label: "Selected work", href: "#work" },
          { label: "Our approach", href: "#about" },
          { label: "Notes", href: "#journal" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Email us", href: "mailto:hello@example.com" },
          { label: "Instagram", href: "https://instagram.com", external: !0 },
          { label: "LinkedIn", href: "https://linkedin.com", external: !0 },
        ],
      },
    ],
    d = [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ];
  function m({ link: e, small: i = !1 }) {
    return (0, t.jsxs)("a", {
      href: e.href,
      ...(e.external ? { target: "_blank", rel: "noreferrer noopener" } : {}),
      className: (0, o.cn)(
        "inline-flex min-h-10 items-center gap-1.5 rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        i ? "text-xs" : "text-sm",
      ),
      children: [
        e.label,
        e.external
          ? (0, t.jsx)(r.ArrowUpRight, {
              "aria-hidden": !0,
              className: "size-3.5",
            })
          : null,
      ],
    });
  }
  e.s([
    "FooterLocalTime",
    0,
    function ({
      brand: e = "Dayform",
      brandHref: r = "/",
      logo: u = (0, t.jsx)(i.Compass, {
        className: "size-6",
        strokeWidth: 1.5,
      }),
      description:
        x = "Independent minds, shared direction. We build thoughtful digital experiences for everyday life.",
      city: h = "Copenhagen",
      timeZone: f = "Europe/Copenhagen",
      columns: p = c,
      legalLinks: g = d,
      copyright: j,
      className: b,
    }) {
      let v = (0, l.useReducedMotion)(),
        [y, k] = (0, n.useState)(null);
      (0, n.useEffect)(() => {
        let e = () => k(new Date());
        e();
        let t = setInterval(e, 1e3);
        return () => clearInterval(t);
      }, []);
      let N = y
          ? new Intl.DateTimeFormat("en-GB", {
              timeZone: f,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hourCycle: "h23",
            }).formatToParts(y)
          : [],
        w = N.find((e) => "hour" === e.type)?.value ?? "00",
        C = N.find((e) => "minute" === e.type)?.value ?? "00",
        T = N.find((e) => "second" === e.type)?.value ?? "00",
        I = y
          ? new Intl.DateTimeFormat("en-GB", {
              timeZone: f,
              weekday: "short",
              day: "numeric",
              month: "short",
            }).format(y)
          : "Local time";
      return (0, t.jsx)("footer", {
        className: (0, o.cn)(
          "w-full bg-background px-6 py-8 text-foreground sm:px-10 sm:py-12",
          b,
        ),
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-6xl",
          children: [
            (0, t.jsxs)(s.motion.div, {
              initial: !v && { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0 },
              transition: { duration: 0.45, ease: a.EASE_OUT },
              className: "grid gap-10 pb-10 md:grid-cols-2 md:gap-20",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("a", {
                      href: r,
                      className:
                        "inline-flex min-h-10 items-center gap-3 rounded-full text-xl font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                      children: [
                        (0, t.jsx)("span", { "aria-hidden": !0, children: u }),
                        e,
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-4 max-w-sm text-sm leading-6 text-muted-foreground",
                      children: x,
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "grid grid-cols-2 gap-8",
                  children: p.map((e) =>
                    (0, t.jsxs)(
                      "nav",
                      {
                        "aria-label": e.title,
                        children: [
                          (0, t.jsx)("h2", {
                            className:
                              "mb-3 text-xs font-medium text-muted-foreground",
                            children: e.title,
                          }),
                          (0, t.jsx)("ul", {
                            children: e.links.map((e) =>
                              (0, t.jsx)(
                                "li",
                                { children: (0, t.jsx)(m, { link: e }) },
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
            (0, t.jsxs)("div", {
              className:
                "flex flex-col gap-6 border-y border-border py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex items-center gap-4",
                  children: [
                    (0, t.jsxs)("svg", {
                      "aria-hidden": "true",
                      viewBox: "0 0 64 64",
                      className: "size-14 shrink-0 text-foreground",
                      children: [
                        (0, t.jsx)("circle", {
                          cx: "32",
                          cy: "32",
                          r: "29",
                          fill: "none",
                          stroke: "currentColor",
                          strokeOpacity: "0.15",
                        }),
                        [0, 90, 180, 270].map((e) =>
                          (0, t.jsx)(
                            "path",
                            {
                              d: "M32 7v4",
                              stroke: "currentColor",
                              strokeOpacity: "0.4",
                              transform: `rotate(${e} 32 32)`,
                            },
                            e,
                          ),
                        ),
                        (0, t.jsx)("path", {
                          d: "M32 32V18",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          transform: `rotate(${(Number(w) % 12) * 30 + 0.5 * Number(C)} 32 32)`,
                        }),
                        (0, t.jsx)("path", {
                          d: "M32 32V12",
                          stroke: "currentColor",
                          strokeWidth: "1.5",
                          strokeLinecap: "round",
                          transform: `rotate(${6 * Number(C)} 32 32)`,
                        }),
                        (0, t.jsx)("circle", {
                          cx: "32",
                          cy: "32",
                          r: "2",
                          fill: "currentColor",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("p", {
                          className: "text-sm font-medium",
                          children: h,
                        }),
                        (0, t.jsx)("p", {
                          className: "mt-1 text-xs text-muted-foreground",
                          children: I,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("p", {
                      className:
                        "mb-2 text-xs text-muted-foreground sm:text-right",
                      children: "A moment in our corner of the world",
                    }),
                    (0, t.jsxs)("time", {
                      dateTime: y?.toISOString(),
                      className:
                        "flex items-baseline font-mono text-5xl font-normal tracking-tight tabular-nums sm:text-6xl",
                      children: [
                        y ? w : "--",
                        (0, t.jsx)("span", {
                          className: "px-1 text-muted-foreground",
                          children: ":",
                        }),
                        y ? C : "--",
                        (0, t.jsx)("span", {
                          className: "ml-3 text-2xl text-muted-foreground",
                          children: y ? T : "--",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5 text-xs text-muted-foreground",
              children: [
                (0, t.jsx)("p", {
                  children: j ?? `\xa9 2026 ${e}. Made with intention.`,
                }),
                (0, t.jsx)("nav", {
                  "aria-label": "Legal",
                  className: "flex gap-5",
                  children: g.map((e) =>
                    (0, t.jsx)(m, { link: e, small: !0 }, e.label),
                  ),
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
