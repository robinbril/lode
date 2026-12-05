// Module 834156
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(375775),
    i = e.i(689664),
    s = e.i(131214),
    r = e.i(96639),
    n = e.i(647255),
    l = e.i(281548),
    d = e.i(758925),
    o = e.i(972764),
    c = e.i(420865),
    h = e.i(841220),
    m = e.i(584026),
    p = e.i(532181),
    u = e.i(772328),
    x = e.i(824524),
    y = e.i(237581),
    g = e.i(647163);
  let k = [
      {
        id: "support",
        label: "PEOPLE, NOT TICKETS",
        title: "A team in your corner.",
        description:
          "From the first conversation to your next milestone, work with people who understand your setup and stay close to the details.",
        icon: (0, t.jsx)(l.Headphones, { className: "size-5" }),
        points: [
          "A dedicated implementation partner",
          "A rollout shaped around your team",
          "Practical guidance as your needs change",
          "A clear path for priority support",
        ],
      },
      {
        id: "deployment",
        label: "YOUR ENVIRONMENT, YOUR CALL",
        title: "Fits the way you operate.",
        description:
          "Choose where your work runs and how your systems connect. Keep the tools you trust, with room to change direction later.",
        icon: (0, t.jsx)(h.Server, { className: "size-5" }),
        points: [
          "Cloud, private, or hybrid deployment",
          "Connect your existing tools and services",
          "Flexible identity and access policies",
          "A migration plan that keeps work moving",
        ],
      },
    ],
    b = [
      {
        label: "Single sign-on",
        icon: (0, t.jsx)(d.KeyRound, { className: "size-4" }),
      },
      {
        label: "Role-based access",
        icon: (0, t.jsx)(n.Fingerprint, { className: "size-4" }),
      },
      {
        label: "Audit history",
        icon: (0, t.jsx)(r.FileCheck2, { className: "size-4" }),
      },
      {
        label: "Data residency",
        icon: (0, t.jsx)(c.MapPin, { className: "size-4" }),
      },
      {
        label: "Encryption",
        icon: (0, t.jsx)(o.LockKeyhole, { className: "size-4" }),
      },
      {
        label: "Private networking",
        icon: (0, t.jsx)(s.Cloud, { className: "size-4" }),
      },
    ];
  function v({
    title: e = "Ready for the bigger picture.",
    description:
      s = "The support, flexibility, and control your next chapter needs.",
    cards: r = k,
    securityTitle: n = "Confidence comes built in.",
    securityDescription:
      l = "Make ownership clear, keep activity visible, and put the right boundaries around your work. Controls your team can understand and your administrators can manage.",
    controls: d = b,
    cta: o = {
      label: "Let’s talk through your needs",
      href: "mailto:hello@example.com",
    },
    className: c,
  }) {
    let h = (0, u.useReducedMotion)(),
      f = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
    return (0, t.jsx)("section", {
      className: (0, g.cn)(
        "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
        c,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-6xl",
        children: [
          (0, t.jsxs)("div", {
            className: "mx-auto mb-10 max-w-2xl text-center",
            children: [
              (0, t.jsx)("span", {
                "aria-hidden": !0,
                className:
                  "mx-auto mb-5 grid size-12 place-items-center rounded-full border border-border",
                children: (0, t.jsx)(m.ShieldCheck, { className: "size-5" }),
              }),
              (0, t.jsx)("h2", {
                className: "text-balance text-4xl font-medium tracking-tight",
                children: e,
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base",
                children: s,
              }),
            ],
          }),
          (0, t.jsxs)(p.motion.div, {
            initial: !h && "hidden",
            whileInView: "visible",
            viewport: { once: !0, amount: 0.15 },
            transition: { staggerChildren: 0.12 * !h },
            className: "grid gap-4 md:grid-cols-2",
            children: [
              r.map((e) =>
                (0, t.jsxs)(
                  p.motion.article,
                  {
                    variants: f,
                    transition: { duration: 0.55 * !h, ease: y.EASE_OUT },
                    className:
                      "rounded-3xl border border-border bg-background p-6 sm:p-8",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "mb-6 flex items-center justify-between gap-4",
                        children: [
                          (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className:
                              "grid size-11 shrink-0 place-items-center rounded-full bg-muted",
                            children: e.icon,
                          }),
                          (0, t.jsx)("span", {
                            className:
                              "text-right font-mono text-xs text-muted-foreground",
                            children: e.label,
                          }),
                        ],
                      }),
                      (0, t.jsx)("h3", {
                        className: "text-xl font-medium tracking-tight",
                        children: e.title,
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-3 max-w-lg text-sm leading-7 text-muted-foreground",
                        children: e.description,
                      }),
                      (0, t.jsx)("ul", {
                        className: "mt-6 space-y-4 border-t border-border pt-6",
                        children: e.points.map((e, a) =>
                          (0, t.jsxs)(
                            p.motion.li,
                            {
                              variants: f,
                              transition: {
                                duration: 0.4 * !h,
                                delay: h ? 0 : 0.06 * a,
                                ease: y.EASE_OUT,
                              },
                              className:
                                "flex items-start gap-3 text-sm leading-6",
                              children: [
                                (0, t.jsx)(i.Check, {
                                  "aria-hidden": !0,
                                  className:
                                    "mt-1 size-4 shrink-0 text-muted-foreground",
                                }),
                                e,
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
              (0, t.jsx)(p.motion.div, {
                variants: f,
                transition: { duration: 0.55 * !h, ease: y.EASE_OUT },
                className:
                  "relative overflow-hidden rounded-3xl border border-border bg-background p-6 sm:p-8 md:col-span-2",
                children: (0, t.jsxs)("div", {
                  className:
                    "relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "mb-4 flex items-center gap-2 text-xs text-muted-foreground",
                          children: [
                            (0, t.jsx)(m.ShieldCheck, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                            (0, t.jsx)("span", {
                              children: "SECURITY & GOVERNANCE",
                            }),
                          ],
                        }),
                        (0, t.jsx)("h3", {
                          className: "text-xl font-medium tracking-tight",
                          children: n,
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-3 max-w-lg text-sm leading-7 text-muted-foreground",
                          children: l,
                        }),
                      ],
                    }),
                    (0, t.jsx)("ul", {
                      className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
                      children: d.map((e, a) =>
                        (0, t.jsxs)(
                          p.motion.li,
                          {
                            variants: f,
                            transition: {
                              duration: 0.4 * !h,
                              delay: h ? 0 : 0.05 * a,
                              ease: y.EASE_OUT,
                            },
                            className:
                              "flex min-h-12 items-center gap-3 rounded-2xl border border-border px-4 py-3 text-sm",
                            children: [
                              (0, t.jsx)("span", {
                                "aria-hidden": !0,
                                className: "text-muted-foreground",
                                children: e.icon,
                              }),
                              e.label,
                            ],
                          },
                          e.label,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-8 flex justify-center",
            children: (0, t.jsxs)(x.ButtonLink, {
              href: o.href,
              ...(o.external
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {}),
              children: [
                o.label,
                (0, t.jsx)(a.ArrowUpRight, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
              ],
            }),
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "TrustEnterpriseReadinessPreview",
      0,
      function () {
        return (0, t.jsx)(v, {});
      },
    ],
    834156,
  );
}
