// Module 579616
{
  ("use strict");
  var i = e.i(843476),
    r = e.i(375775),
    t = e.i(716327),
    n = e.i(586838),
    l = e.i(593583),
    s = e.i(21357),
    a = e.i(263676),
    o = e.i(88653),
    d = e.i(532181),
    u = e.i(772328),
    c = e.i(271645),
    m = e.i(824524),
    f = e.i(237581),
    h = e.i(957618),
    p = e.i(647163);
  let g = [
      {
        id: "product",
        label: "Product",
        groups: [
          {
            title: "Create together",
            links: [
              { label: "Shared workspaces", href: "#workspaces" },
              { label: "Project planning", href: "#planning" },
              { label: "Document library", href: "#documents" },
              { label: "Team collaboration", href: "#teams" },
            ],
          },
          {
            title: "Keep things moving",
            links: [
              { label: "Automations", href: "#automations" },
              { label: "Approvals", href: "#approvals" },
              { label: "Reports & insights", href: "#reports" },
              { label: "Integrations", href: "#integrations" },
            ],
          },
          {
            title: "Built for your team",
            links: [
              { label: "Design teams", href: "#design" },
              { label: "Operations", href: "#operations" },
              { label: "Growing companies", href: "#companies" },
              { label: "Enterprise", href: "#enterprise" },
            ],
          },
        ],
        featured: {
          label: "Meet your new workspace",
          description: "Take a closer look at a calmer way to work.",
          href: "#tour",
        },
      },
      {
        id: "resources",
        label: "Resources",
        groups: [
          {
            title: "Explore & learn",
            links: [
              { label: "Customer stories", href: "#stories" },
              { label: "Guides & playbooks", href: "#guides" },
              { label: "What’s new", href: "#updates" },
              { label: "From the journal", href: "#journal" },
              { label: "Community", href: "#community" },
            ],
          },
          {
            title: "Make it your own",
            links: [
              { label: "Template library", href: "#templates" },
              { label: "Connected tools", href: "#tools" },
              { label: "Import your work", href: "#import" },
              { label: "Partner directory", href: "#partners" },
            ],
          },
          {
            title: "For builders",
            links: [
              { label: "Documentation", href: "#docs" },
              { label: "API reference", href: "#api" },
              { label: "Webhooks", href: "#webhooks" },
              { label: "System status", href: "#status" },
            ],
          },
        ],
        featured: {
          label: "A good place to start",
          description: "Short walkthroughs. Useful ideas. Your own pace.",
          href: "#tutorials",
        },
      },
      { id: "pricing", label: "Pricing", href: "#pricing" },
      { id: "download", label: "Download", href: "#download" },
    ],
    x = (e) =>
      e.external ? { target: "_blank", rel: "noreferrer noopener" } : {};
  e.s([
    "NavbarMegaMenu",
    0,
    function ({
      brand: e = "Forma",
      brandHref: b = "/",
      items: v = g,
      cta: j = { label: "Book a demo", href: "#demo" },
      signIn: w = { label: "Log in", href: "#login" },
      signUp: y,
      layout: k = "full-width",
      className: N,
    }) {
      let [E, C] = (0, c.useState)(null),
        [T, A] = (0, c.useState)(!1),
        z = (0, c.useRef)(null),
        S = (0, c.useRef)(new Map()),
        P = (0, c.useRef)(null),
        L = (0, c.useRef)(null),
        M = (0, c.useId)(),
        R = (0, u.useReducedMotion)(),
        O = (0, h.useHoverCapable)(),
        B = v.find((e) => e.id === E && e.groups),
        [U, _] = (0, c.useState)(() => v.find((e) => e.groups)),
        $ = B ?? U,
        D = !!B && !T,
        F = (0, c.useRef)(null),
        Y = (0, c.useRef)(null),
        [I, K] = (0, c.useState)(0),
        [G, W] = (0, c.useState)({ top: 12, height: 52 });
      (0, c.useLayoutEffect)(() => {
        let e = Y.current;
        if (!e || "pill-groups" !== k) return;
        let i = () => {
          (K(e.offsetWidth), W({ top: e.offsetTop, height: e.offsetHeight }));
        };
        i();
        let r = new ResizeObserver(i);
        return (
          r.observe(e),
          z.current && r.observe(z.current),
          () => r.disconnect()
        );
      }, [k]);
      let [q, H] = (0, c.useState)(0);
      ((0, c.useEffect)(() => {
        B && _(B);
      }, [B]),
        (0, c.useLayoutEffect)(() => {
          if (!$) return;
          let e = F.current;
          if (!e) return;
          let i = () => H(e.getBoundingClientRect().height);
          i();
          let r = new ResizeObserver(i);
          return (r.observe(e), () => r.disconnect());
        }, [$]));
      let X = (e) => ({
          initial: !R &&
            "full-width" !== k && { opacity: 0, transform: "translateY(8px)" },
          animate: {
            opacity: "full-width" === k || D ? 1 : 0,
            transform:
              "full-width" === k || D || R
                ? "translateY(0px)"
                : "translateY(8px)",
          },
          transition: {
            duration: R ? 0 : D ? 0.2 : 0.1,
            delay:
              R || !D ? 0 : "pill-groups" === k ? Math.min(0.3 * e, 0.055) : e,
            ease: f.EASE_OUT,
          },
        }),
        J = () => {
          L.current && clearTimeout(L.current);
        },
        Q = () => {
          (J(), C(null), A(!1));
        },
        V = (e) => {
          (J(), C(e));
        };
      return (
        (0, c.useEffect)(
          () => () => {
            L.current && clearTimeout(L.current);
          },
          [],
        ),
        (0, c.useEffect)(() => {
          if (!E && !T) return;
          let e = (e) => {
              e.target instanceof Node &&
                !z.current?.contains(e.target) &&
                (C(null), A(!1));
            },
            i = (e) => {
              "Escape" === e.key &&
                (T
                  ? P.current?.focus()
                  : E
                    ? S.current.get(E)?.focus()
                    : P.current?.focus(),
                C(null),
                A(!1));
            },
            r = window.matchMedia(
              "pill-groups" === k
                ? "(min-width: 1024px)"
                : "(min-width: 768px)",
            ),
            t = () => {
              (C(null), A(!1));
            };
          return (
            document.addEventListener("pointerdown", e),
            document.addEventListener("focusin", e),
            document.addEventListener("keydown", i),
            r.addEventListener("change", t),
            () => {
              (document.removeEventListener("pointerdown", e),
                document.removeEventListener("focusin", e),
                document.removeEventListener("keydown", i),
                r.removeEventListener("change", t));
            }
          );
        }, [E, T, k]),
        (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(o.AnimatePresence, {
              children:
                "full-width" === k &&
                D &&
                (0, i.jsx)(
                  d.motion.div,
                  {
                    "aria-hidden": "true",
                    onClick: Q,
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.2 * !R, ease: f.EASE_OUT },
                    className:
                      "fixed inset-0 z-30 hidden cursor-default bg-foreground/15 backdrop-blur-sm md:block",
                  },
                  "navigation-backdrop",
                ),
            }),
            (0, i.jsxs)("header", {
              ref: z,
              onPointerEnter: J,
              onPointerLeave: (e) => {
                !T &&
                  O &&
                  "mouse" === e.pointerType &&
                  (J(),
                  (L.current = setTimeout(
                    () => C(null),
                    "pill-groups" === k ? 80 : 140,
                  )));
              },
              className: (0, p.cn)(
                "relative z-40 w-full bg-background text-foreground",
                "full-width" === k && "border-b border-border",
                N,
              ),
              children: [
                "pill-groups" === k &&
                  (0, i.jsx)(d.motion.div, {
                    "aria-hidden": !0,
                    initial: !1,
                    animate: { height: G.height + (D ? q : 0) },
                    transition: { duration: 0.25 * !R, ease: f.EASE_OUT },
                    style: { top: G.top, width: I },
                    className:
                      "pointer-events-none absolute left-1/2 hidden -translate-x-1/2 rounded-3xl border border-border bg-background lg:block",
                  }),
                (0, i.jsxs)("nav", {
                  "aria-label": "Primary navigation",
                  className: (0, p.cn)(
                    "mx-auto flex min-h-16 flex-wrap items-center gap-x-7 px-5 sm:px-8",
                    "pill-groups" === k
                      ? "max-w-screen-2xl py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4"
                      : "max-w-7xl",
                  ),
                  children: [
                    (0, i.jsxs)("a", {
                      href: b,
                      className:
                        "flex items-center gap-2 rounded-full py-3 text-xl font-medium tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      children: [
                        (0, i.jsx)(n.Layers3, {
                          "aria-hidden": !0,
                          className: "size-6",
                        }),
                        e,
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "ml-auto md:order-3",
                      children: [
                        (0, i.jsxs)("div", {
                          className: (0, p.cn)(
                            "hidden items-center whitespace-nowrap",
                            "pill-groups" === k ? "lg:flex" : "md:flex",
                            "pill-groups" === k
                              ? "gap-1 rounded-full bg-muted/60 p-1.5"
                              : "gap-4",
                          ),
                          children: [
                            (0, i.jsx)("a", {
                              href: w.href,
                              ...x(w),
                              className:
                                "rounded-full px-2 py-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                              children: w.label,
                            }),
                            y &&
                              (0, i.jsx)("a", {
                                href: y.href,
                                ...x(y),
                                className:
                                  "rounded-full px-3 py-2 text-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring",
                                children: y.label,
                              }),
                            (0, i.jsx)(m.ButtonLink, {
                              href: j.href,
                              ...x(j),
                              children: j.label,
                            }),
                          ],
                        }),
                        (0, i.jsx)(m.Button, {
                          ref: P,
                          variant: "ghost",
                          className: (0, p.cn)(
                            "size-10 p-0",
                            "pill-groups" === k ? "lg:hidden" : "md:hidden",
                          ),
                          "aria-label": T
                            ? "Close navigation"
                            : "Open navigation",
                          "aria-expanded": T,
                          "aria-controls": `${M}-mobile`,
                          onClick: () => {
                            (A(!T), C(null));
                          },
                          children: T
                            ? (0, i.jsx)(a.X, { className: "size-5" })
                            : (0, i.jsx)(l.Menu, { className: "size-5" }),
                        }),
                      ],
                    }),
                    (0, i.jsx)("div", {
                      ref: Y,
                      id: `${M}-links`,
                      className: (0, p.cn)(
                        "relative order-2 hidden items-center gap-1 whitespace-nowrap",
                        "pill-groups" === k ? "lg:flex" : "md:flex",
                        "pill-groups" === k && "rounded-full p-1.5",
                      ),
                      children: v.map((e) =>
                        e.groups
                          ? (0, i.jsxs)(
                              m.Button,
                              {
                                variant: "plain",
                                ref: (i) => {
                                  i
                                    ? S.current.set(e.id, i)
                                    : S.current.delete(e.id);
                                },
                                type: "button",
                                "aria-expanded": E === e.id,
                                "aria-controls": `${M}-panel`,
                                onPointerEnter: (i) => {
                                  O && "mouse" === i.pointerType && V(e.id);
                                },
                                onClick: () => V(E === e.id ? null : e.id),
                                onKeyDown: (i) => {
                                  "ArrowDown" === i.key &&
                                    (i.preventDefault(),
                                    V(e.id),
                                    requestAnimationFrame(() =>
                                      document
                                        .getElementById(`${M}-panel`)
                                        ?.querySelector("a")
                                        ?.focus(),
                                    ));
                                },
                                className: (0, p.cn)(
                                  "flex min-h-10 items-center justify-between gap-1.5 rounded-full px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                                  E === e.id
                                    ? "text-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                                ),
                                children: [
                                  e.label,
                                  (0, i.jsx)(d.motion.span, {
                                    "aria-hidden": !0,
                                    animate: { rotate: 180 * (E === e.id) },
                                    transition: { duration: 0.2 * !R },
                                    children: (0, i.jsx)(t.ChevronDown, {
                                      className: "size-3.5",
                                    }),
                                  }),
                                ],
                              },
                              e.id,
                            )
                          : (0, i.jsx)(
                              "a",
                              {
                                href: e.href,
                                onPointerEnter: (e) => {
                                  O && "mouse" === e.pointerType && V(null);
                                },
                                onClick: Q,
                                className:
                                  "flex min-h-10 items-center rounded-full px-3 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                                children: e.label,
                              },
                              e.id,
                            ),
                      ),
                    }),
                  ],
                }),
                T &&
                  (0, i.jsxs)(d.motion.div, {
                    id: `${M}-mobile`,
                    initial: !R && { opacity: 0, y: -6 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.2 * !R, ease: f.EASE_OUT },
                    className: (0, p.cn)(
                      "absolute inset-x-0 top-full z-50 max-h-[70dvh] overflow-y-auto overscroll-contain rounded-b-2xl border-b border-border bg-background",
                      "pill-groups" === k ? "lg:hidden" : "md:hidden",
                    ),
                    children: [
                      (0, i.jsx)("div", {
                        className: "divide-y divide-border px-5",
                        children: v.map((e) =>
                          (0, i.jsx)(
                            "div",
                            {
                              children: e.groups
                                ? (0, i.jsxs)(i.Fragment, {
                                    children: [
                                      (0, i.jsxs)(m.Button, {
                                        variant: "plain",
                                        type: "button",
                                        "aria-expanded": E === e.id,
                                        "aria-controls": `${M}-mobile-${e.id}`,
                                        onClick: () =>
                                          V(E === e.id ? null : e.id),
                                        className:
                                          "flex min-h-14 w-full items-center justify-between text-base font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                        children: [
                                          e.label,
                                          (0, i.jsx)(d.motion.span, {
                                            "aria-hidden": !0,
                                            animate: {
                                              rotate: 180 * (E === e.id),
                                            },
                                            transition: { duration: 0.2 * !R },
                                            children: (0, i.jsx)(
                                              t.ChevronDown,
                                              { className: "size-4" },
                                            ),
                                          }),
                                        ],
                                      }),
                                      E === e.id &&
                                        (0, i.jsxs)(d.motion.div, {
                                          id: `${M}-mobile-${e.id}`,
                                          initial: !R && { opacity: 0, y: -4 },
                                          animate: { opacity: 1, y: 0 },
                                          transition: {
                                            duration: 0.18 * !R,
                                            ease: f.EASE_OUT,
                                          },
                                          className: "pb-5",
                                          children: [
                                            (0, i.jsx)("div", {
                                              className:
                                                "grid grid-cols-2 gap-x-4 gap-y-5",
                                              children: e.groups.map((e) =>
                                                (0, i.jsxs)(
                                                  "div",
                                                  {
                                                    children: [
                                                      (0, i.jsx)("h2", {
                                                        className:
                                                          "mb-2 text-xs font-medium text-muted-foreground",
                                                        children: e.title,
                                                      }),
                                                      (0, i.jsx)("ul", {
                                                        children: e.links.map(
                                                          (e) =>
                                                            (0, i.jsx)(
                                                              "li",
                                                              {
                                                                children: (0,
                                                                i.jsx)("a", {
                                                                  href: e.href,
                                                                  ...x(e),
                                                                  onClick: Q,
                                                                  className:
                                                                    "-ml-2 flex min-h-10 items-center rounded-lg px-2 py-2 text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                                                  children:
                                                                    e.label,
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
                                            e.featured &&
                                              (0, i.jsxs)("a", {
                                                href: e.featured.href,
                                                ...x(e.featured),
                                                onClick: Q,
                                                className:
                                                  "mt-5 flex items-center gap-3 rounded-2xl border border-border p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                                children: [
                                                  (0, i.jsx)("span", {
                                                    "aria-hidden": !0,
                                                    className:
                                                      "grid size-10 shrink-0 place-items-center rounded-full bg-muted",
                                                    children: (0, i.jsx)(
                                                      s.Play,
                                                      { className: "size-4" },
                                                    ),
                                                  }),
                                                  (0, i.jsxs)("span", {
                                                    children: [
                                                      (0, i.jsx)("span", {
                                                        className:
                                                          "block text-sm font-medium",
                                                        children:
                                                          e.featured.label,
                                                      }),
                                                      (0, i.jsx)("span", {
                                                        className:
                                                          "mt-1 block text-xs leading-5 text-muted-foreground",
                                                        children:
                                                          e.featured
                                                            .description,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                    ],
                                  })
                                : (0, i.jsx)("a", {
                                    href: e.href,
                                    onClick: Q,
                                    className:
                                      "flex min-h-14 items-center rounded-lg text-base font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    children: e.label,
                                  }),
                            },
                            e.id,
                          ),
                        ),
                      }),
                      y &&
                        (0, i.jsx)("a", {
                          href: y.href,
                          ...x(y),
                          onClick: Q,
                          className:
                            "mx-5 flex min-h-12 items-center rounded-full text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          children: y.label,
                        }),
                      (0, i.jsxs)("div", {
                        className:
                          "sticky bottom-0 grid grid-cols-2 gap-3 border-t border-border bg-background p-4",
                        children: [
                          (0, i.jsx)(m.ButtonLink, {
                            href: w.href,
                            ...x(w),
                            variant: "outline",
                            onClick: Q,
                            children: w.label,
                          }),
                          (0, i.jsx)(m.ButtonLink, {
                            href: j.href,
                            ...x(j),
                            onClick: Q,
                            children: j.label,
                          }),
                        ],
                      }),
                    ],
                  }),
                $ &&
                  (0, i.jsx)(d.motion.div, {
                    id: `${M}-panel`,
                    initial: !1,
                    animate: {
                      height: "full-width" === k || D ? q : 0,
                      clipPath:
                        "full-width" !== k || D
                          ? "inset(0 0 0% 0)"
                          : "inset(0 0 100% 0)",
                    },
                    transition: R
                      ? { duration: 0 }
                      : {
                          height: { duration: 0.25, ease: f.EASE_OUT },
                          clipPath: {
                            duration: D ? 0.25 : 0.18,
                            ease: f.EASE_OUT,
                          },
                        },
                    "aria-hidden": !D,
                    inert: !D,
                    style: {
                      pointerEvents: D ? "auto" : "none",
                      width: "pill-groups" === k ? I : void 0,
                      top: "pill-groups" === k ? G.top + G.height : void 0,
                    },
                    className: (0, p.cn)(
                      "absolute top-full hidden overflow-hidden",
                      "pill-groups" === k
                        ? "left-1/2 -translate-x-1/2 rounded-b-3xl lg:block"
                        : "inset-x-0 bg-background md:block",
                    ),
                    children: (0, i.jsx)("div", {
                      ref: F,
                      className: (0, p.cn)(
                        "max-h-[75vh] overflow-y-auto border-border",
                        "pill-groups" === k ? "rounded-b-3xl" : "border-b",
                      ),
                      children: (0, i.jsxs)(
                        d.motion.div,
                        {
                          initial: !1,
                          animate: {
                            opacity: +!!D,
                            transform:
                              "full-width" !== k || D || R
                                ? "translateY(0px)"
                                : "translateY(-4px)",
                          },
                          transition: {
                            duration: R ? 0 : D ? 0.2 : 0.1,
                            delay: R || !D ? 0 : 0.035,
                            ease: f.EASE_OUT,
                          },
                          className: (0, p.cn)(
                            "mx-auto max-w-7xl",
                            "pill-groups" === k
                              ? "p-6"
                              : "px-5 py-7 sm:px-8 md:py-9",
                          ),
                          children: [
                            (0, i.jsxs)("div", {
                              className: (0, p.cn)(
                                "grid",
                                "pill-groups" === k
                                  ? "grid-cols-2 gap-x-4 gap-y-6"
                                  : "gap-8 sm:grid-cols-2 md:grid-cols-4",
                              ),
                              children: [
                                $.groups?.map((e, r) =>
                                  (0, i.jsxs)(
                                    "div",
                                    {
                                      children: [
                                        (0, i.jsx)(d.motion.h2, {
                                          ...X(0.06 + 0.025 * r),
                                          className:
                                            "mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground",
                                          children: e.title,
                                        }),
                                        (0, i.jsx)("ul", {
                                          className: "space-y-1",
                                          children: e.links.map((e, t) =>
                                            (0, i.jsx)(
                                              d.motion.li,
                                              {
                                                ...X(
                                                  0.09 + 0.025 * r + 0.018 * t,
                                                ),
                                                children: (0, i.jsx)("a", {
                                                  href: e.href,
                                                  ...x(e),
                                                  onClick: Q,
                                                  className:
                                                    "-ml-2 block rounded-lg px-2 py-2 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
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
                                $.featured &&
                                  (0, i.jsxs)(d.motion.a, {
                                    ...X(0.12),
                                    href: $.featured.href,
                                    ...x($.featured),
                                    onClick: Q,
                                    className:
                                      "group rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    children: [
                                      (0, i.jsxs)("div", {
                                        "aria-hidden": !0,
                                        className:
                                          "relative mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl",
                                        children: [
                                          (0, i.jsx)("div", {
                                            className: "absolute inset-0",
                                            style: {
                                              background:
                                                "linear-gradient(135deg,#dcebed,#f4e5d2)",
                                            },
                                          }),
                                          (0, i.jsx)("div", {
                                            className:
                                              "absolute h-28 w-36 -rotate-12 rounded-2xl border border-white/70 bg-white/20",
                                          }),
                                          (0, i.jsx)("div", {
                                            className:
                                              "absolute h-28 w-36 rotate-6 rounded-2xl border border-white/70 bg-white/40",
                                          }),
                                          (0, i.jsx)("span", {
                                            className:
                                              "relative grid size-12 place-items-center rounded-full border border-border bg-background text-foreground",
                                            children: (0, i.jsx)(s.Play, {
                                              className: "ml-0.5 size-4",
                                            }),
                                          }),
                                        ],
                                      }),
                                      (0, i.jsx)("p", {
                                        className: "text-sm font-medium",
                                        children: $.featured.label,
                                      }),
                                      (0, i.jsx)("p", {
                                        className:
                                          "mt-1 text-xs leading-5 text-muted-foreground",
                                        children: $.featured.description,
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            (0, i.jsxs)(d.motion.div, {
                              ...X(0.14),
                              className:
                                "mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5",
                              children: [
                                (0, i.jsx)("p", {
                                  className: "text-sm text-muted-foreground",
                                  children:
                                    "A little guidance goes a long way.",
                                }),
                                (0, i.jsxs)("a", {
                                  href: j.href,
                                  ...x(j),
                                  onClick: Q,
                                  className:
                                    "flex items-center gap-2 rounded-full py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  children: [
                                    j.label,
                                    (0, i.jsx)(r.ArrowUpRight, {
                                      "aria-hidden": !0,
                                      className: "size-4",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        "pill-groups" === k ? $.id : "full-width-content",
                      ),
                    }),
                  }),
              ],
            }),
          ],
        })
      );
    },
  ]);
}
