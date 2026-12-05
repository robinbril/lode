// Module 739610
{
  ("use strict");
  var s = e.i(843476),
    i = e.i(768877),
    t = e.i(689664),
    n = e.i(271645),
    a = e.i(824524),
    l = e.i(872289),
    r = e.i(647163),
    o = e.i(607499),
    d = e.i(35602);
  let c = [
      {
        id: "solo",
        name: "Solo",
        description: "For your own ideas",
        monthly: 16,
        yearly: 12,
        detail: "1 person · 10 active projects · 25 GB storage",
      },
      {
        id: "studio",
        name: "Studio",
        description: "For a small, focused team",
        monthly: 48,
        yearly: 36,
        detail: "5 people · 50 active projects · 100 GB storage",
      },
      {
        id: "collective",
        name: "Collective",
        description: "For bigger collaborations",
        monthly: 96,
        yearly: 72,
        detail: "15 people · Unlimited projects · 500 GB storage",
      },
    ],
    m = [
      "All creative tools, from day one",
      "Unlimited guests and shared links",
      "Version history and automatic backups",
      "Export your work in original quality",
      "Personal support when you need it",
    ],
    u = (e, s) => `/signup?plan=${encodeURIComponent(e.id)}&billing=${s}`;
  e.s([
    "PricingSharedBenefits",
    0,
    function ({
      title: e = "The same great tools. Your kind of space.",
      description:
        x = "Every plan starts with the essentials. Choose the room you need to make something worth sharing.",
      imageSrc: h = o.FOOTER_PANORAMA_ART,
      imageAlt: p = "Painted coastal cliffs overlooking a calm blue inlet",
      benefitsTitle: f = "A good foundation, on every plan.",
      benefits: g = m,
      plans: b = c,
      defaultPlan: y = "studio",
      currency: j = "$",
      checkoutHref: N = u,
      className: v,
    }) {
      let [w, k] = (0, n.useState)(y),
        [A, B] = (0, n.useState)("monthly"),
        P = (0, n.useId)(),
        S = (0, n.useId)(),
        T = b.find((e) => e.id === w) ?? b[0];
      if (!T) return null;
      let C = T[A];
      return (0, s.jsx)("section", {
        className: (0, r.cn)(
          "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
          v,
        ),
        children: (0, s.jsxs)("div", {
          className: "mx-auto max-w-5xl",
          children: [
            (0, s.jsxs)("div", {
              className: "mb-9 max-w-2xl",
              children: [
                (0, s.jsx)("h2", {
                  className: "text-balance text-4xl font-medium tracking-tight",
                  children: e,
                }),
                (0, s.jsx)("p", {
                  className:
                    "mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base",
                  children: x,
                }),
              ],
            }),
            (0, s.jsxs)("div", {
              className: "grid overflow-hidden rounded-3xl lg:grid-cols-2",
              children: [
                (0, s.jsxs)("div", {
                  className: "min-w-0 p-5 sm:p-7",
                  children: [
                    (0, s.jsx)("div", {
                      className: "overflow-hidden rounded-2xl",
                      children: (0, s.jsx)("img", {
                        src: h,
                        alt: p,
                        loading: "lazy",
                        className:
                          "aspect-[2/1] w-full object-cover dark:brightness-75",
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className: "px-1 pb-2 pt-7",
                      children: [
                        (0, s.jsx)("p", {
                          className: "mb-2 text-xs text-muted-foreground",
                          children: "Always included",
                        }),
                        (0, s.jsx)("h3", {
                          className: "text-xl font-medium tracking-tight",
                          children: f,
                        }),
                        (0, s.jsx)("ul", {
                          className: "mt-6 space-y-4",
                          children: g.map((e) =>
                            (0, s.jsxs)(
                              "li",
                              {
                                className:
                                  "flex gap-3 text-sm leading-5 text-muted-foreground",
                                children: [
                                  (0, s.jsx)(t.Check, {
                                    "aria-hidden": !0,
                                    className:
                                      "mt-0.5 size-4 shrink-0 text-foreground",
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
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "min-w-0 p-6 sm:p-8",
                  children: [
                    (0, s.jsxs)("div", {
                      className:
                        "mb-6 flex flex-wrap items-center justify-between gap-4",
                      children: [
                        (0, s.jsx)("h3", {
                          className: "text-xl font-medium",
                          children: "Make it yours.",
                        }),
                        (0, s.jsx)(l.Tabs, {
                          value: A,
                          onValueChange: (e) => B(e),
                          children: (0, s.jsx)(l.TabsList, {
                            "aria-label": "Billing period",
                            children: ["monthly", "yearly"].map((e) =>
                              (0, s.jsx)(
                                l.TabsTrigger,
                                {
                                  value: e,
                                  id: `${S}-${e}`,
                                  tabIndex: A === e ? 0 : -1,
                                  className:
                                    "h-8 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                                  onKeyDown: (s) => {
                                    if (
                                      ![
                                        "ArrowLeft",
                                        "ArrowRight",
                                        "Home",
                                        "End",
                                      ].includes(s.key)
                                    )
                                      return;
                                    s.preventDefault();
                                    let i =
                                      "Home" === s.key
                                        ? "monthly"
                                        : "End" === s.key || "monthly" === e
                                          ? "yearly"
                                          : "monthly";
                                    (B(i),
                                      document
                                        .getElementById(`${S}-${i}`)
                                        ?.focus());
                                  },
                                  children:
                                    "monthly" === e ? "Monthly" : "Yearly",
                                },
                                e,
                              ),
                            ),
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("fieldset", {
                      className: "space-y-3",
                      children: [
                        (0, s.jsx)("legend", {
                          className: "sr-only",
                          children: "Choose your plan",
                        }),
                        b.map((e) =>
                          (0, s.jsxs)(
                            "label",
                            {
                              className: "relative block cursor-pointer",
                              children: [
                                (0, s.jsx)("input", {
                                  type: "radio",
                                  name: P,
                                  value: e.id,
                                  checked: T.id === e.id,
                                  onChange: () => k(e.id),
                                  className: "peer sr-only",
                                }),
                                (0, s.jsxs)("span", {
                                  className: (0, r.cn)(
                                    "flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                                    T.id === e.id
                                      ? "bg-muted"
                                      : "bg-background",
                                  ),
                                  children: [
                                    (0, s.jsx)("span", {
                                      "aria-hidden": "true",
                                      className: (0, r.cn)(
                                        "grid size-5 shrink-0 place-items-center rounded-full border transition-colors",
                                        T.id === e.id
                                          ? "border-foreground"
                                          : "border-border",
                                      ),
                                      children: (0, s.jsx)("span", {
                                        className: (0, r.cn)(
                                          "size-2.5 rounded-full bg-foreground transition-transform motion-reduce:transition-none",
                                          T.id === e.id
                                            ? "scale-100"
                                            : "scale-0",
                                        ),
                                      }),
                                    }),
                                    (0, s.jsxs)("span", {
                                      className: "min-w-0 flex-1",
                                      children: [
                                        (0, s.jsx)("span", {
                                          className:
                                            "block text-sm font-medium",
                                          children: e.name,
                                        }),
                                        (0, s.jsx)("span", {
                                          className:
                                            "mt-1 block text-xs text-muted-foreground",
                                          children: e.description,
                                        }),
                                      ],
                                    }),
                                    (0, s.jsxs)("span", {
                                      className: "shrink-0 text-right",
                                      children: [
                                        (0, s.jsxs)("span", {
                                          className:
                                            "block text-base font-medium tabular-nums",
                                          children: [j, e[A]],
                                        }),
                                        (0, s.jsx)("span", {
                                          className:
                                            "text-xs text-muted-foreground",
                                          children: "/ month",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "mt-6 border-t border-border pt-5",
                      children: [
                        (0, s.jsx)("p", {
                          className:
                            "mb-3 text-xs leading-5 text-muted-foreground",
                          children: T.detail,
                        }),
                        (0, s.jsxs)("div", {
                          className: "flex flex-wrap items-baseline gap-1",
                          children: [
                            (0, s.jsx)(d.AnimatedPrice, {
                              amount: C,
                              currency: j,
                              className: "text-4xl font-medium tracking-tight",
                            }),
                            (0, s.jsx)("span", {
                              className: "text-xs text-muted-foreground",
                              children: "/ month",
                            }),
                          ],
                        }),
                        (0, s.jsx)("p", {
                          className: "mt-1 text-xs text-muted-foreground",
                          children:
                            "yearly" === A
                              ? `${j}${(12 * C).toLocaleString("en-US")} billed yearly`
                              : "Billed monthly",
                        }),
                        (0, s.jsxs)(a.ButtonLink, {
                          href: N(T, A),
                          className: "mt-5 h-9 w-full",
                          children: [
                            "Continue with ",
                            T.name,
                            (0, s.jsx)(i.ArrowRight, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    },
  ]);
}
