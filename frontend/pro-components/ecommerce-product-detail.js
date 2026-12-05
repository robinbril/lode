// Module 139512
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(689664),
    r = e.i(263448),
    i = e.i(367363),
    n = e.i(271645),
    s = e.i(824524);
  e.i(345538);
  var o = e.i(997659),
    l = e.i(356352),
    c = e.i(852141),
    d = e.i(939597),
    u = e.i(647163),
    m = e.i(952035),
    p = e.i(24071),
    h = e.i(867927),
    f = e.i(772328);
  function g({ product: e }) {
    let a = e.images?.length ? e.images : [{ src: e.image, alt: e.imageAlt }],
      [r, i] = (0, n.useState)(0),
      o = (0, n.useRef)(null),
      l = (0, n.useRef)(0),
      c = (0, f.useReducedMotion)(),
      d = Math.min(r, a.length - 1);
    function m(e) {
      let t = o.current;
      t &&
        t.scrollTo({
          left: Math.max(0, Math.min(e, a.length - 1)) * t.clientWidth,
          behavior: c ? "instant" : "smooth",
        });
    }
    return (
      (0, n.useEffect)(() => {
        let e = o.current;
        if (!e) return;
        let t = new ResizeObserver(() => {
          let t = Math.min(l.current, a.length - 1);
          (e.scrollTo({ left: t * e.clientWidth, behavior: "instant" }),
            (l.current = t),
            i(t));
        });
        return (t.observe(e), () => t.disconnect());
      }, [a.length]),
      (0, t.jsxs)("div", {
        className: "min-w-0",
        children: [
          (0, t.jsxs)("div", {
            className: "relative overflow-hidden rounded-3xl bg-muted",
            children: [
              (0, t.jsx)("div", {
                ref: o,
                role: "group",
                "aria-roledescription": "carousel",
                "aria-label": `${e.name} images`,
                tabIndex: 0,
                onScroll: (e) => {
                  let t = e.currentTarget;
                  if (!t.clientWidth) return;
                  let r = Math.max(
                    0,
                    Math.min(
                      a.length - 1,
                      Math.round(t.scrollLeft / t.clientWidth),
                    ),
                  );
                  ((l.current = r), i(r));
                },
                onKeyDown: (e) => {
                  "ArrowRight" === e.key
                    ? (e.preventDefault(), m(d + 1))
                    : "ArrowLeft" === e.key
                      ? (e.preventDefault(), m(d - 1))
                      : "Home" === e.key
                        ? (e.preventDefault(), m(0))
                        : "End" === e.key &&
                          (e.preventDefault(), m(a.length - 1));
                },
                className:
                  "scrollbar-hide flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                children: a.map((e, r) =>
                  (0, t.jsx)(
                    "div",
                    {
                      role: "group",
                      "aria-roledescription": "slide",
                      "aria-label": `${r + 1} of ${a.length}`,
                      "aria-hidden": r !== d,
                      className:
                        "aspect-square w-full shrink-0 snap-center snap-always",
                      children: (0, t.jsx)("img", {
                        src: e.src,
                        alt: e.alt,
                        width: 1e3,
                        height: 1e3,
                        loading: 0 === r ? "eager" : "lazy",
                        draggable: !1,
                        className: "size-full object-cover",
                      }),
                    },
                    e.src,
                  ),
                ),
              }),
              e.label &&
                (0, t.jsx)("span", {
                  className:
                    "pointer-events-none absolute left-5 top-5 rounded-full bg-background/95 px-3 py-1.5 text-xs font-medium",
                  children: e.label,
                }),
              a.length > 1 &&
                (0, t.jsxs)("div", {
                  className:
                    "absolute bottom-4 right-4 flex items-center gap-2",
                  children: [
                    (0, t.jsx)(s.Button, {
                      size: "icon",
                      variant: "secondary",
                      onClick: () => m(d - 1),
                      disabled: 0 === d,
                      "aria-label": "Previous product image",
                      className:
                        "size-9 border-0 bg-background focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                      children: (0, t.jsx)(p.ChevronLeft, {
                        className: "size-4",
                      }),
                    }),
                    (0, t.jsx)(s.Button, {
                      size: "icon",
                      variant: "secondary",
                      onClick: () => m(d + 1),
                      disabled: d === a.length - 1,
                      "aria-label": "Next product image",
                      className:
                        "size-9 border-0 bg-background focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                      children: (0, t.jsx)(h.ChevronRight, {
                        className: "size-4",
                      }),
                    }),
                  ],
                }),
            ],
          }),
          a.length > 1 &&
            (0, t.jsxs)("div", {
              className: "mt-4 flex items-center justify-between gap-4",
              children: [
                (0, t.jsx)("div", {
                  className: "flex min-w-0 gap-2 overflow-x-auto p-1",
                  children: a.map((e, a) =>
                    (0, t.jsx)(
                      s.Button,
                      {
                        variant: "ghost",
                        onClick: () => m(a),
                        "aria-label": `Show product image ${a + 1}: ${e.alt}`,
                        "aria-pressed": d === a,
                        className: (0, u.cn)(
                          "size-9 shrink-0 overflow-hidden p-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                          d === a
                            ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                            : "opacity-60 hover:opacity-100",
                        ),
                        children: (0, t.jsx)("img", {
                          src: e.src,
                          alt: "",
                          width: 56,
                          height: 56,
                          loading: "lazy",
                          className: "size-full object-cover",
                        }),
                      },
                      e.src,
                    ),
                  ),
                }),
                (0, t.jsxs)("output", {
                  className:
                    "shrink-0 text-xs tabular-nums text-muted-foreground",
                  children: [
                    (0, t.jsx)("span", {
                      className: "sr-only",
                      children: "Image ",
                    }),
                    d + 1,
                    " / ",
                    a.length,
                  ],
                }),
              ],
            }),
        ],
      })
    );
  }
  let x = [
    {
      id: "standard",
      name: "Standard",
      description: "Headphones and charging cable",
      extraPrice: 0,
    },
    {
      id: "travel",
      name: "Travel set",
      description: "Add a protective case and cable pouch",
      extraPrice: 2500,
    },
  ];
  function v({
    product: e = m.COMMERCE_PRODUCTS[0],
    bundles: p = x,
    currency: h = "USD",
    highlights: f = [
      "Comfortable over-ear fit",
      "Wireless listening, wired when you need it",
      "A simple design made for daily use",
    ],
    shippingNote: b = "Shipping calculated at checkout",
    onAddToCart: y,
    className: w,
  }) {
    let [j, k] = (0, n.useState)(p[0]?.id ?? ""),
      [N, S] = (0, n.useState)(!1),
      [C, A] = (0, n.useState)(""),
      E = (0, n.useRef)(!1),
      M = p.find((e) => e.id === j) ?? p[0],
      R = e.price + (M?.extraPrice ?? 0);
    async function z() {
      if (!E.current && !(e.stock <= 0)) {
        ((E.current = !0), S(!0), A(""));
        try {
          (await y?.({ product: e, bundle: M, quantity: 1, unitPrice: R }),
            A(
              `${e.name}${M ? ` \xb7 ${M.name}` : ""} added to ${y ? "your" : "the demo"} bag.`,
            ));
        } catch {
          A("Couldn’t add this item. Please try again.");
        } finally {
          ((E.current = !1), S(!1));
        }
      }
    }
    return (0, t.jsx)("section", {
      className: (0, u.cn)(
        "w-full bg-background px-4 py-16 text-foreground sm:px-8 sm:py-20",
        w,
      ),
      children: (0, t.jsxs)("div", {
        className:
          "mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16",
        children: [
          (0, t.jsx)(g, { product: e }, e.id),
          (0, t.jsxs)("div", {
            className: "max-w-lg",
            children: [
              (0, t.jsxs)("p", {
                className: "text-sm text-muted-foreground",
                children: [e.category, " / The everyday collection"],
              }),
              (0, t.jsx)("h2", {
                className: "mt-4 tracking-tight text-xl font-medium",
                children: e.name,
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-4 text-sm leading-7 text-muted-foreground sm:text-base",
                children: e.description,
              }),
              (0, t.jsx)("p", {
                className: "mt-5 text-xl font-medium tabular-nums",
                children: (0, m.commercePrice)(R, h),
              }),
              (0, t.jsx)("ul", {
                className: "mt-7 space-y-3",
                children: f.map((e) =>
                  (0, t.jsxs)(
                    "li",
                    {
                      className: "flex items-start gap-3 text-sm",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "flex size-5 shrink-0 items-center justify-center rounded-full bg-muted",
                          children: (0, t.jsx)(a.Check, {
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
              p.length > 0 &&
                (0, t.jsxs)("div", {
                  className: "mt-8",
                  children: [
                    (0, t.jsx)("p", {
                      className: "mb-2 text-sm font-medium",
                      children: "Choose your set",
                    }),
                    (0, t.jsxs)(o.AnimatedSelect, {
                      value: M?.id,
                      onValueChange: k,
                      disabled: N,
                      children: [
                        (0, t.jsx)(d.AnimatedSelectTrigger, {
                          "aria-label": "Product bundle",
                          className: "w-full",
                        }),
                        (0, t.jsx)(l.AnimatedSelectContent, {
                          children: p.map((e) =>
                            (0, t.jsx)(
                              c.AnimatedSelectItem,
                              {
                                value: e.id,
                                description: e.description,
                                children: e.name,
                              },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-2 min-h-5 text-xs text-muted-foreground",
                      children: M?.description,
                    }),
                  ],
                }),
              (0, t.jsxs)(s.Button, {
                onClick: () => void z(),
                disabled: N || e.stock <= 0,
                className:
                  "mt-6 w-full focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                children: [
                  (0, t.jsx)(r.ShoppingBag, { className: "size-4" }),
                  e.stock <= 0 ? "Sold out" : N ? "Adding…" : "Add to bag",
                ],
              }),
              (0, t.jsxs)("p", {
                className:
                  "mt-4 flex items-center gap-2 text-xs text-muted-foreground",
                children: [
                  (0, t.jsx)(i.Truck, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
                  b,
                ],
              }),
              (0, t.jsx)("output", {
                className: "mt-4 block min-h-10 text-sm text-muted-foreground",
                children: C,
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "EcommerceProductDetailPreview",
      0,
      function () {
        return (0, t.jsx)(v, {});
      },
    ],
    139512,
  );
}
