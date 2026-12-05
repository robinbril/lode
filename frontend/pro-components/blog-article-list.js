// Module 237881
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(88653),
    r = e.i(532181),
    s = e.i(772328),
    a = e.i(271645),
    o = e.i(872289),
    l = e.i(237581),
    n = e.i(647163),
    d = e.i(954684);
  function c({
    title: e = "The latest, in a little more detail.",
    description:
      h = "Ideas, updates, and stories from our corner of the internet.",
    articles: x = d.defaultStories,
    className: p,
  }) {
    let [m, u] = (0, a.useState)("All"),
      g = (0, s.useReducedMotion)(),
      f = (0, a.useId)(),
      y = ["All", ...new Set(x.map((e) => e.category))],
      j = y.includes(m) ? m : "All",
      v = "All" === j ? x : x.filter((e) => e.category === j);
    return (0, t.jsx)("section", {
      className: (0, n.cn)(
        "w-full bg-background px-6 py-12 text-foreground sm:px-10 sm:py-16",
        p,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-5xl",
        children: [
          (0, t.jsxs)("header", {
            className: "mb-8 max-w-2xl",
            children: [
              (0, t.jsx)("h2", {
                className: "text-balance text-4xl font-medium tracking-tight",
                children: e,
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-4 text-sm leading-6 text-muted-foreground sm:text-base",
                children: h,
              }),
            ],
          }),
          (0, t.jsx)(o.Tabs, {
            value: j,
            onValueChange: u,
            variant: "pill",
            children: (0, t.jsx)(o.TabsList, {
              "aria-label": "Article categories",
              className: "mb-7 flex-wrap",
              children: y.map((e, i) =>
                (0, t.jsx)(
                  o.TabsTrigger,
                  {
                    value: e,
                    id: `${f}-tab-${i}`,
                    "aria-controls": `${f}-panel`,
                    children: e,
                  },
                  e,
                ),
              ),
            }),
          }),
          (0, t.jsxs)("div", {
            id: `${f}-panel`,
            role: "tabpanel",
            "aria-labelledby": `${f}-tab-${y.indexOf(j)}`,
            className:
              "rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: [
              (0, t.jsxs)("span", {
                className: "sr-only",
                "aria-live": "polite",
                children: [v.length, " articles"],
              }),
              (0, t.jsx)(i.AnimatePresence, {
                mode: "wait",
                initial: !1,
                children: (0, t.jsx)(
                  r.motion.div,
                  {
                    initial: !g && { opacity: 0, y: 8 },
                    animate: { opacity: 1, y: 0 },
                    exit: g ? { opacity: 1 } : { opacity: 0, y: -6 },
                    transition: { duration: 0.18, ease: l.EASE_OUT },
                    className: "divide-y divide-border border-y border-border",
                    children: v.map((e) =>
                      (0, t.jsx)(
                        "article",
                        {
                          children: (0, t.jsxs)("a", {
                            href: e.href,
                            ...(e.external
                              ? { target: "_blank", rel: "noreferrer noopener" }
                              : {}),
                            className:
                              "group grid grid-cols-[5rem_1fr] items-center gap-4 rounded-lg py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[9rem_1fr] sm:gap-7",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "aspect-square overflow-hidden rounded-2xl sm:aspect-[4/3]",
                                children: e.cover,
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsxs)("div", {
                                    className:
                                      "mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground",
                                    children: [
                                      (0, t.jsx)("span", {
                                        children: e.category,
                                      }),
                                      (0, t.jsx)("span", {
                                        "aria-hidden": !0,
                                        children: "·",
                                      }),
                                      (0, t.jsx)("time", {
                                        dateTime: e.date,
                                        children: e.dateLabel,
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("h3", {
                                    className:
                                      "text-xl font-medium leading-snug tracking-tight group-hover:underline group-hover:decoration-border group-hover:underline-offset-4",
                                    children: e.title,
                                  }),
                                  (0, t.jsx)("p", {
                                    className:
                                      "mt-2 hidden max-w-2xl text-sm leading-6 text-muted-foreground sm:block",
                                    children: e.excerpt,
                                  }),
                                  (0, t.jsxs)("p", {
                                    className:
                                      "mt-3 text-xs text-muted-foreground",
                                    children: [
                                      e.readingTime,
                                      (0, t.jsxs)("span", {
                                        className: "hidden sm:inline",
                                        children: [" ", "· ", e.author],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        e.id,
                      ),
                    ),
                  },
                  j,
                ),
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "BlogArticleListPreview",
      0,
      function () {
        return (0, t.jsx)(c, {});
      },
    ],
    237881,
  );
}
