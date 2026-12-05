// Module 626270
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(689664),
    i = e.i(77071),
    r = e.i(566595),
    n = e.i(263448),
    s = e.i(532181),
    o = e.i(772328),
    l = e.i(271645),
    c = e.i(824524),
    d = e.i(872289);
  e.i(345538);
  var u = e.i(997659),
    m = e.i(356352),
    p = e.i(852141),
    h = e.i(939597),
    f = e.i(237581),
    x = e.i(957618),
    g = e.i(647163),
    v = e.i(952035);
  function b({
    title: e = "Good things. Every day.",
    description:
      y = "Considered objects for your desk, your downtime, and everything in between.",
    products: w = v.COMMERCE_PRODUCTS,
    currency: j = "USD",
    onAddToCart: k,
    className: S,
  }) {
    let [N, A] = (0, l.useState)("All objects"),
      [C, E] = (0, l.useState)("featured"),
      [I, M] = (0, l.useState)({}),
      [P, R] = (0, l.useState)(null),
      [D, O] = (0, l.useState)(""),
      T = (0, l.useRef)(!1),
      z = (0, l.useId)(),
      L = (0, o.useReducedMotion)(),
      $ = (0, x.useHoverCapable)(),
      V = ["All objects", ...new Set(w.map((e) => e.category))],
      q = V.includes(N) ? N : "All objects",
      U = w
        .filter((e) => "All objects" === q || e.category === q)
        .slice()
        .sort((e, t) =>
          "price-low" === C
            ? e.price - t.price
            : "price-high" === C
              ? t.price - e.price
              : 0,
        ),
      B = Object.values(I).reduce((e, t) => e + t, 0);
    async function _(e) {
      if (!T.current && !((I[e.id] ?? 0) >= e.stock)) {
        ((T.current = !0), R(e.id), O(""));
        try {
          (await k?.(e),
            M((t) => ({ ...t, [e.id]: (t[e.id] ?? 0) + 1 })),
            O(`${e.name} added to ${k ? "your" : "the demo"} bag.`));
        } catch {
          O("Couldn’t add this item. Please try again.");
        } finally {
          ((T.current = !1), R(null));
        }
      }
    }
    return (0, t.jsx)("section", {
      className: (0, g.cn)(
        "w-full bg-background px-4 py-16 text-foreground sm:px-8 sm:py-20",
        S,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-6xl",
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-start justify-between gap-6",
            children: [
              (0, t.jsxs)("div", {
                className: "max-w-xl",
                children: [
                  (0, t.jsx)("p", {
                    className: "text-sm text-muted-foreground",
                    children: "The everyday collection",
                  }),
                  (0, t.jsx)("h2", {
                    className:
                      "mt-3 text-balance tracking-tight text-xl font-medium",
                    children: e,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "mt-4 text-sm leading-6 text-muted-foreground sm:text-base",
                    children: y,
                  }),
                ],
              }),
              (0, t.jsxs)("span", {
                className:
                  "flex shrink-0 items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm",
                children: [
                  (0, t.jsx)(n.ShoppingBag, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
                  (0, t.jsx)("span", {
                    className: "sr-only",
                    children: "Items added: ",
                  }),
                  B,
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "mt-9 flex flex-wrap items-center justify-between gap-4",
            children: [
              (0, t.jsx)(d.Tabs, {
                value: q,
                onValueChange: A,
                variant: "pill",
                className: "min-w-0 max-w-full",
                children: (0, t.jsx)(d.TabsList, {
                  "aria-label": "Product categories",
                  className: "max-w-full overflow-x-auto bg-muted",
                  children: V.map((e, a) =>
                    (0, t.jsx)(
                      d.TabsTrigger,
                      {
                        value: e,
                        id: `${z}-tab-${a}`,
                        "aria-controls": `${z}-products`,
                        tabIndex: q === e ? 0 : -1,
                        className:
                          "h-9 rounded-full text-sm focus-visible:ring-2 focus-visible:ring-ring",
                        onKeyDown: (e) => {
                          let t = a;
                          if ("ArrowRight" === e.key) t = (a + 1) % V.length;
                          else if ("ArrowLeft" === e.key)
                            t = (a - 1 + V.length) % V.length;
                          else if ("Home" === e.key) t = 0;
                          else {
                            if ("End" !== e.key) return;
                            t = V.length - 1;
                          }
                          (e.preventDefault(),
                            A(V[t]),
                            document.getElementById(`${z}-tab-${t}`)?.focus());
                        },
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              }),
              (0, t.jsxs)(u.AnimatedSelect, {
                value: C,
                onValueChange: E,
                children: [
                  (0, t.jsx)(h.AnimatedSelectTrigger, {
                    "aria-label": "Sort products",
                    className: "w-auto min-w-40",
                  }),
                  (0, t.jsxs)(m.AnimatedSelectContent, {
                    align: "end",
                    minWidth: 256,
                    children: [
                      (0, t.jsx)(p.AnimatedSelectItem, {
                        value: "featured",
                        children: "Featured",
                      }),
                      (0, t.jsx)(p.AnimatedSelectItem, {
                        value: "price-low",
                        children: "Price: low to high",
                      }),
                      (0, t.jsx)(p.AnimatedSelectItem, {
                        value: "price-high",
                        children: "Price: high to low",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            role: "tabpanel",
            id: `${z}-products`,
            "aria-labelledby": `${z}-tab-${V.indexOf(q)}`,
            className:
              "mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4",
            children: [
              U.map((e) => {
                let r = I[e.id] ?? 0;
                return (0, t.jsxs)(
                  s.motion.article,
                  {
                    initial: !L && { opacity: 0, y: 8 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.3 * !L, ease: f.EASE_OUT },
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted",
                        children: [
                          (0, t.jsx)(s.motion.img, {
                            src: e.image,
                            alt: e.imageAlt,
                            loading: "lazy",
                            width: 600,
                            height: 750,
                            whileHover: $ && !L ? { scale: 1.04 } : void 0,
                            transition: { duration: 0.45, ease: f.EASE_OUT },
                            className: "size-full object-cover",
                          }),
                          e.label &&
                            (0, t.jsx)("span", {
                              className:
                                "absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1.5 text-xs font-medium",
                              children: e.label,
                            }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 flex items-start justify-between gap-2",
                        children: (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("p", {
                              className: "text-xs text-muted-foreground",
                              children: e.category,
                            }),
                            (0, t.jsx)("h3", {
                              className: "mt-1 text-xl font-medium",
                              children: e.name,
                            }),
                          ],
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "mt-3 flex items-center justify-between gap-3",
                        children: [
                          (0, t.jsx)("span", {
                            className: "text-sm font-medium tabular-nums",
                            children: (0, v.commercePrice)(e.price, j),
                          }),
                          (0, t.jsx)(c.Button, {
                            variant: "outline",
                            disabled: null !== P || r >= e.stock,
                            onClick: () => void _(e),
                            className:
                              "px-3 text-xs focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                            children:
                              P === e.id
                                ? "Adding…"
                                : 0 === e.stock
                                  ? "Sold out"
                                  : r >= e.stock
                                    ? "Limit reached"
                                    : r
                                      ? (0, t.jsxs)(t.Fragment, {
                                          children: [
                                            (0, t.jsx)(a.Check, {
                                              className: "size-3.5",
                                            }),
                                            "Add another",
                                          ],
                                        })
                                      : (0, t.jsxs)(t.Fragment, {
                                          children: [
                                            (0, t.jsx)(i.Plus, {
                                              className: "size-3.5",
                                            }),
                                            "Add to bag",
                                          ],
                                        }),
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                );
              }),
              !U.length &&
                (0, t.jsxs)("div", {
                  className: "col-span-full py-16 text-center",
                  children: [
                    (0, t.jsx)(r.Search, {
                      className: "mx-auto size-6 text-muted-foreground",
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-3 text-sm text-muted-foreground",
                      children: "No products in this collection yet.",
                    }),
                  ],
                }),
            ],
          }),
          (0, t.jsx)("output", {
            className: "mt-5 block min-h-5 text-sm text-muted-foreground",
            children: D,
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "EcommerceProductGridPreview",
      0,
      function () {
        return (0, t.jsx)(b, {});
      },
    ],
    626270,
  );
}
