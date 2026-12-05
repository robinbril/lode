// Module 420829
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(768877),
    a = e.i(935829),
    i = e.i(77071),
    r = e.i(263448),
    o = e.i(759659),
    n = e.i(88653),
    c = e.i(532181),
    l = e.i(772328),
    d = e.i(271645),
    m = e.i(824524),
    u = e.i(237581),
    h = e.i(647163),
    p = e.i(952035);
  function g({
    initialItems: e = p.COMMERCE_CART,
    currency: x = "USD",
    shipping: f = 0,
    onCheckout: y,
    onContinueShopping: j,
    className: v,
  }) {
    let [b, N] = (0, d.useState)(() =>
        e
          .filter((e) => e.product.stock > 0 && e.quantity > 0)
          .map((e) => ({
            ...e,
            quantity: Math.min(
              e.product.stock,
              Math.max(1, Math.floor(e.quantity)),
            ),
          })),
      ),
      [w, k] = (0, d.useState)(!1),
      [M, q] = (0, d.useState)(""),
      z = (0, d.useRef)(!1),
      C = (0, l.useReducedMotion)(),
      A = b.reduce((e, t) => e + t.quantity, 0),
      S = b.reduce((e, t) => e + t.product.price * t.quantity, 0),
      R = S + (b.length ? f : 0);
    function E(e, t) {
      (q(""),
        N((s) =>
          s.map((s) =>
            s.id === e
              ? {
                  ...s,
                  quantity: Math.min(
                    s.product.stock,
                    Math.max(1, s.quantity + t),
                  ),
                }
              : s,
          ),
        ));
    }
    async function O() {
      if (!z.current && b.length && y) {
        ((z.current = !0), k(!0), q(""));
        try {
          (await y(b.map((e) => ({ ...e, product: { ...e.product } }))),
            q("Checkout request sent."));
        } catch {
          q("Checkout couldn’t open. Your bag is still here. Try again.");
        } finally {
          ((z.current = !1), k(!1));
        }
      }
    }
    return (0, t.jsx)("section", {
      className: (0, h.cn)(
        "w-full bg-background px-4 py-16 text-foreground sm:px-8 sm:py-20",
        v,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-6xl",
        children: [
          (0, t.jsxs)("div", {
            className: "flex flex-wrap items-end justify-between gap-4",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className: "text-sm text-muted-foreground",
                    children: "A few good choices",
                  }),
                  (0, t.jsx)("h2", {
                    className: "mt-3 tracking-tight text-xl font-medium",
                    children: "Your shopping bag",
                  }),
                ],
              }),
              (0, t.jsxs)("span", {
                className: "text-sm text-muted-foreground",
                children: [A, " ", 1 === A ? "item" : "items"],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className:
              "mt-9 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)(n.AnimatePresence, {
                    initial: !1,
                    children: b.map((e) =>
                      (0, t.jsxs)(
                        c.motion.article,
                        {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          exit: { opacity: 0, x: C ? 0 : -8 },
                          transition: { duration: 0.18 * !C, ease: u.EASE_OUT },
                          className:
                            "flex gap-4 border-b border-border py-6 first:pt-0 sm:gap-6",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "size-24 shrink-0 overflow-hidden rounded-2xl bg-muted sm:size-32",
                              children: (0, t.jsx)("img", {
                                src: e.product.image,
                                alt: e.product.imageAlt,
                                width: 256,
                                height: 256,
                                loading: "lazy",
                                className: "size-full object-cover",
                              }),
                            }),
                            (0, t.jsxs)("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                (0, t.jsxs)("div", {
                                  className:
                                    "flex items-start justify-between gap-3",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      children: [
                                        (0, t.jsx)("h3", {
                                          className: "text-xl font-medium",
                                          children: e.product.name,
                                        }),
                                        (0, t.jsx)("p", {
                                          className:
                                            "mt-1 text-xs text-muted-foreground",
                                          children:
                                            e.option ?? e.product.category,
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)(m.Button, {
                                      variant: "ghost",
                                      size: "icon",
                                      disabled: w,
                                      "aria-label": `Remove ${e.product.name}`,
                                      title: "Remove item",
                                      onClick: () => {
                                        (N((t) =>
                                          t.filter((t) => t.id !== e.id),
                                        ),
                                          q(`${e.product.name} removed.`));
                                      },
                                      className:
                                        "size-9 shrink-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                                      children: (0, t.jsx)(o.Trash2, {
                                        className: "size-4",
                                      }),
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  className:
                                    "mt-4 flex flex-wrap items-center justify-between gap-3",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className:
                                        "inline-flex items-center rounded-full bg-muted/60",
                                      children: [
                                        (0, t.jsx)(m.Button, {
                                          variant: "ghost",
                                          size: "icon",
                                          "aria-label": `Decrease ${e.product.name} quantity`,
                                          disabled: w || e.quantity <= 1,
                                          onClick: () => E(e.id, -1),
                                          className:
                                            "size-9 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                                          children: (0, t.jsx)(a.Minus, {
                                            className: "size-3.5",
                                          }),
                                        }),
                                        (0, t.jsxs)("span", {
                                          className:
                                            "min-w-7 text-center text-sm tabular-nums",
                                          children: [
                                            (0, t.jsx)("span", {
                                              className: "sr-only",
                                              children: "Quantity: ",
                                            }),
                                            e.quantity,
                                          ],
                                        }),
                                        (0, t.jsx)(m.Button, {
                                          variant: "ghost",
                                          size: "icon",
                                          "aria-label": `Increase ${e.product.name} quantity`,
                                          disabled:
                                            w || e.quantity >= e.product.stock,
                                          onClick: () => E(e.id, 1),
                                          className:
                                            "size-9 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                                          children: (0, t.jsx)(i.Plus, {
                                            className: "size-3.5",
                                          }),
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)("span", {
                                      className:
                                        "text-sm font-medium tabular-nums",
                                      children: (0, p.commercePrice)(
                                        e.product.price * e.quantity,
                                        x,
                                      ),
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
                  }),
                  !b.length &&
                    (0, t.jsxs)("div", {
                      className:
                        "flex min-h-72 flex-col items-center justify-center text-center",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "flex size-14 items-center justify-center rounded-full bg-muted",
                          children: (0, t.jsx)(r.ShoppingBag, {
                            className: "size-6",
                          }),
                        }),
                        (0, t.jsx)("h3", {
                          className: "mt-5 text-xl font-medium",
                          children: "Room for something good.",
                        }),
                        (0, t.jsx)("p", {
                          className: "mt-2 text-sm text-muted-foreground",
                          children:
                            "Your bag is empty. Find a new everyday favorite.",
                        }),
                      ],
                    }),
                  j &&
                    (0, t.jsxs)(m.Button, {
                      variant: "ghost",
                      onClick: j,
                      disabled: w,
                      className:
                        "mt-5 px-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                      children: [
                        "Continue shopping",
                        (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                      ],
                    }),
                ],
              }),
              (0, t.jsxs)("aside", {
                "aria-label": "Order summary",
                className: "rounded-3xl bg-muted/40 p-6 sm:p-7",
                children: [
                  (0, t.jsx)("h3", {
                    className: "text-xl font-medium",
                    children: "Order summary",
                  }),
                  (0, t.jsxs)("dl", {
                    className: "mt-6 space-y-4 text-sm",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex justify-between gap-4",
                        children: [
                          (0, t.jsx)("dt", {
                            className: "text-muted-foreground",
                            children: "Subtotal",
                          }),
                          (0, t.jsx)("dd", {
                            className: "tabular-nums",
                            children: (0, p.commercePrice)(S, x),
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex justify-between gap-4",
                        children: [
                          (0, t.jsx)("dt", {
                            className: "text-muted-foreground",
                            children: "Estimated shipping",
                          }),
                          (0, t.jsx)("dd", {
                            children: b.length
                              ? 0 === f
                                ? "Free"
                                : (0, p.commercePrice)(f, x)
                              : "—",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "flex justify-between gap-4 border-t border-border pt-4 font-medium",
                        children: [
                          (0, t.jsx)("dt", { children: "Estimated total" }),
                          (0, t.jsx)("dd", {
                            className: "tabular-nums",
                            children: (0, p.commercePrice)(R, x),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-3 text-xs leading-5 text-muted-foreground",
                    children:
                      "Taxes and final shipping calculated at checkout.",
                  }),
                  (0, t.jsxs)(m.Button, {
                    onClick: () => void O(),
                    disabled: w || !b.length || !y,
                    className:
                      "mt-6 w-full focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                    children: [
                      w ? "Opening checkout…" : "Continue to checkout",
                      (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                    ],
                  }),
                  !y &&
                    (0, t.jsx)("p", {
                      className: "mt-3 text-xs leading-5 text-muted-foreground",
                      children: "Checkout is not connected in this preview.",
                    }),
                  (0, t.jsx)("output", {
                    className:
                      "mt-3 block min-h-5 text-xs leading-5 text-muted-foreground",
                    children: M,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "EcommerceShoppingCartPreview",
      0,
      function () {
        return (0, t.jsx)(g, {});
      },
    ],
    420829,
  );
}
