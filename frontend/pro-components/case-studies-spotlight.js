// Module 480713
{
  ("use strict");
  let t = {
      eyebrow: "Customer stories",
      title: "Teams that changed how they work, in their own numbers.",
      description:
        "Real results from small studios and growing shops. Pick a story to see what changed, how long it took, and what they would do again.",
      filterAll: "All stories",
      filterAriaLabel: "Filter stories by industry",
      storiesAriaLabel: "Customer stories",
      readStory: "Read the story",
      closeStory: "Close story",
      challenge: "The challenge",
      approach: "What they changed",
      results: "Results",
      before: "Before",
      after: "After",
      empty: "No stories in this industry yet.",
    },
    a = [
      {
        id: "commerce",
        label: "Commerce",
        pillClassName:
          "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300",
        dotClassName: "bg-orange-500",
      },
      {
        id: "retail",
        label: "Retail",
        pillClassName:
          "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
        dotClassName: "bg-teal-500",
      },
      {
        id: "hospitality",
        label: "Hospitality",
        pillClassName:
          "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
        dotClassName: "bg-amber-500",
      },
      {
        id: "workplace",
        label: "Workplace",
        pillClassName:
          "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
        dotClassName: "bg-sky-500",
      },
    ],
    r = (e, t = e.value) =>
      `${e.prefix ?? ""}${t.toLocaleString(void 0, { minimumFractionDigits: e.decimals ?? 0, maximumFractionDigits: e.decimals ?? 0 })}${e.suffix ?? ""}`,
    s = (e, t, a) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&fm=webp&q=82&w=${t}${a ? `&h=${a}` : ""}`,
    i = [
      {
        id: "kiln-and-co",
        customer: "Kiln & Co.",
        industry: "commerce",
        location: "Lisbon",
        cover: s("1781389005078-d9e413d89c94", 1400),
        coverAlt: "An artisan shaping clay by hand at a worktable",
        headline:
          "A two-person ceramics studio now ships every order in a day.",
        summary:
          "Kiln & Co. moved made-to-order pieces, wholesale requests, and shipping onto one board, and stopped losing orders between inboxes.",
        quote: {
          text: "We used to spend Mondays untangling orders. Now Monday is for the wheel again.",
          name: "Ines Moreau",
          role: "Founder, Kiln & Co.",
          avatar: s("1438761681033-6461ffad8d80", 160, 160),
        },
        metrics: [
          {
            value: 24,
            before: 96,
            suffix: "h",
            label: "from order to dispatch",
          },
          {
            value: 3.1,
            before: 1.4,
            decimals: 1,
            suffix: "×",
            label: "wholesale orders",
          },
          { value: 18, before: 6, suffix: "h", label: "saved every week" },
        ],
        challenge:
          "Custom orders arrived by email, DM, and market stall notes. Nothing showed which pieces were glazed, fired, or waiting to ship.",
        approach:
          "They modelled each order as a card that moves from wheel to kiln to packing, with buyer updates sent at every step.",
        results: [
          "Every order dispatched within one working day",
          "Wholesale buyers check status without emailing",
          "First hire made from the hours they got back",
        ],
      },
      {
        id: "margin-books",
        customer: "Margin Books",
        industry: "retail",
        location: "Edinburgh",
        cover: s("1755613495591-5b86c76a9df6", 1400),
        coverAlt: "A warmly lit independent bookstore",
        headline:
          "An independent bookstore doubled preorders without a new hire.",
        summary:
          "Margin Books connected their shelf inventory to an online preorder list, so regulars reserve new releases before the boxes arrive.",
        quote: {
          text: "Our regulars treat the preorder page like a reading list. It quietly became our best shelf.",
          name: "Theo Brandt",
          role: "Owner, Margin Books",
          avatar: s("1507003211169-0a1dd7228f2d", 160, 160),
        },
        metrics: [
          {
            value: 2.2,
            before: 1,
            decimals: 1,
            suffix: "×",
            label: "preorders per release",
          },
          {
            value: 9400,
            before: 3800,
            prefix: "£",
            label: "monthly online sales",
          },
          { value: 31, before: 12, suffix: "%", label: "repeat buyers" },
        ],
        challenge:
          "Preorders lived in a paper ledger behind the till, so online visitors never saw what was coming or what was already reserved.",
        approach:
          "Inventory and preorders now sync in both directions, and each release gets a page that fills as copies are claimed.",
        results: [
          "Preorders open the day a title is announced",
          "Stock counts match the shelf every evening",
          "Author events sell out a week earlier",
        ],
      },
      {
        id: "stem-and-field",
        customer: "Stem & Field",
        industry: "commerce",
        location: "Portland",
        cover: s("1753982861969-295e79c4bf78", 1400),
        coverAlt: "A florist arranging bouquets at a market stall",
        headline:
          "A market florist turned weekend stalls into weekly subscriptions.",
        summary:
          "Stem & Field launched bouquet subscriptions with delivery windows they can actually keep, planned around what the farm is cutting.",
        quote: {
          text: "Subscriptions gave us a floor. We plan the cut on Tuesday and know exactly where every stem goes.",
          name: "Amara Osei",
          role: "Co-owner, Stem & Field",
          avatar: s("1531123897727-8f129e1688ce", 160, 160),
        },
        metrics: [
          { value: 640, before: 0, label: "active subscribers" },
          { value: 27, before: 41, suffix: "%", label: "stems wasted" },
          { value: 96, before: 78, suffix: "%", label: "on-time deliveries" },
        ],
        challenge:
          "Sales swung with the weather and market footfall, and unsold stems went to compost every Sunday evening.",
        approach:
          "They sell weekly subscriptions with fixed delivery windows, and the cut list is generated from active orders each Tuesday.",
        results: [
          "Predictable revenue through the winter months",
          "Cut lists built from real demand",
          "Routes grouped by neighbourhood and window",
        ],
      },
      {
        id: "long-table",
        customer: "Long Table Studio",
        industry: "workplace",
        location: "Copenhagen",
        cover: s("1497366811353-6870744d04b2", 1400),
        coverAlt: "A long shared table in a quiet studio",
        headline: "A design studio cut client review rounds in half.",
        summary:
          "Long Table Studio moved feedback out of email threads and into shared review rooms, with every decision tied to the frame it changed.",
        quote: {
          text: "Clients stopped asking which version is final. There is only ever one, and it says who approved it.",
          name: "Leo Martin",
          role: "Design director, Long Table",
          avatar: s("1500648767791-00dcc994a43e", 160, 160),
        },
        metrics: [
          { value: 2, before: 4, label: "review rounds per project" },
          { value: 11, before: 19, label: "days from brief to sign-off" },
          { value: 94, before: 71, suffix: "%", label: "client satisfaction" },
        ],
        challenge:
          "Feedback arrived as screenshots in long email chains, and the team regularly built on comments that had already been reversed.",
        approach:
          "Each project now has one review room where comments pin to frames, resolve with a decision, and roll into a change log.",
        results: [
          "One source of truth for every decision",
          "Sign-off recorded with name and date",
          "Two more projects a quarter with the same team",
        ],
      },
      {
        id: "north-window",
        customer: "North Window Café",
        industry: "hospitality",
        location: "Melbourne",
        cover: s("1528598754407-20e385ee7b31", 1400),
        coverAlt: "A quiet cafe interior lit by tall windows",
        headline:
          "A neighbourhood café cut the morning queue to under four minutes.",
        summary:
          "North Window added order-ahead with pickup slots that pace the bar, so the morning rush spreads out instead of stacking up.",
        quote: {
          text: "The queue used to reach the door at eight. Now people walk in, grab their cup, and say hi on the way out.",
          name: "Maya Chen",
          role: "Manager, North Window",
          avatar: s("1494790108377-be9c29b29330", 160, 160),
        },
        metrics: [
          {
            value: 3.6,
            before: 11,
            decimals: 1,
            suffix: " min",
            label: "average morning wait",
          },
          { value: 38, before: 0, suffix: "%", label: "orders placed ahead" },
          {
            value: 24,
            before: 0,
            suffix: "%",
            label: "higher weekday revenue",
          },
        ],
        challenge:
          "Every order landed between 7:45 and 8:30, the bar fell behind, and regulars started walking past to the chain next door.",
        approach:
          "Order-ahead offers pickup slots that fill to what the bar can make, and walk-in tickets slot in between them automatically.",
        results: [
          "Peak wait under four minutes",
          "Bar output paced instead of buried",
          "Regulars back, with bigger orders",
        ],
      },
    ];
  var l = e.i(843476),
    n = e.i(88653),
    o = e.i(532181),
    d = e.i(772328),
    c = e.i(271645),
    u = e.i(18643),
    m = e.i(957618),
    h = e.i(647163),
    x = e.i(872289);
  function f({
    titleId: e,
    stories: t,
    industries: a,
    filter: r,
    onFilterChange: s,
    labels: i,
  }) {
    let n = [
      { value: "all", label: i.filterAll, count: t.length },
      ...a
        .map((e) => ({
          value: e.id,
          label: e.label,
          count: t.filter((t) => t.industry === e.id).length,
        }))
        .filter((e) => e.count > 0),
    ];
    return (0, l.jsxs)("div", {
      className:
        "flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between",
      children: [
        (0, l.jsxs)("div", {
          className: "max-w-xl",
          children: [
            (0, l.jsx)("p", {
              className:
                "font-mono text-muted-foreground text-xs uppercase tracking-widest",
              children: i.eyebrow,
            }),
            (0, l.jsx)("h2", {
              id: e,
              className:
                "mt-4 text-balance font-medium text-4xl tracking-tight",
              children: i.title,
            }),
            (0, l.jsx)("p", {
              className: "mt-4 text-pretty text-muted-foreground leading-7",
              children: i.description,
            }),
          ],
        }),
        (0, l.jsx)(x.Tabs, {
          value: r,
          onValueChange: s,
          variant: "pill",
          className:
            "max-w-full self-start overflow-x-auto xl:shrink-0 xl:self-auto",
          children: (0, l.jsx)(x.TabsList, {
            "aria-label": i.filterAriaLabel,
            className: "min-w-max",
            children: n.map((e) =>
              (0, l.jsxs)(
                x.TabsTrigger,
                {
                  value: e.value,
                  className: "gap-2",
                  children: [
                    e.label,
                    (0, l.jsx)("span", {
                      className:
                        "hidden font-mono text-xs tabular-nums opacity-60 sm:inline",
                      children: e.count,
                    }),
                  ],
                },
                e.value,
              ),
            ),
          }),
        }),
      ],
    });
  }
  var p = e.i(237581);
  let g = { duration: 0 },
    b = (e) => (e ? g : p.SPRING_LAYOUT),
    v = (e) => !e && { opacity: 0, y: 12, filter: "blur(6px)" },
    y = { opacity: 1, y: 0, filter: "blur(0px)" },
    w = (e) =>
      e
        ? { opacity: 0, transition: g }
        : {
            opacity: 0,
            y: -6,
            filter: "blur(4px)",
            transition: { duration: 0.15, ease: p.EASE_IN },
          },
    j = (e, t = 0) =>
      e ? g : { duration: 0.5, ease: p.EASE_OUT, delay: 0.07 * t },
    N = (e) => !e && { opacity: 0, scale: 1.06, filter: "blur(8px)" },
    k = { opacity: 1, scale: 1, filter: "blur(0px)" },
    A = (e) => (e ? g : { duration: 0.9, ease: p.EASE_OUT }),
    C = (e) => !e && { opacity: 0, y: 16, filter: "blur(6px)" },
    S = (e) =>
      e
        ? { opacity: 0, transition: g }
        : {
            opacity: 0,
            scale: 0.97,
            filter: "blur(4px)",
            transition: { duration: 0.15, ease: p.EASE_IN },
          },
    T = {
      backdropClassName: "bg-foreground/15 backdrop-blur-sm",
      viewportClassName: "overscroll-contain inset-3 sm:inset-6",
      panelClassName:
        "max-h-[calc(100dvh-1.5rem)] max-w-2xl overscroll-contain rounded-3xl sm:max-h-[calc(100dvh-3rem)]",
    };
  var M = e.i(375775),
    E = e.i(824524),
    I = e.i(71715);
  function R({ industry: e, fallback: t, className: a }) {
    return (0, l.jsx)("span", {
      className: (0, h.cn)(
        "inline-flex h-6 items-center rounded-full border px-2.5 font-medium text-xs",
        e?.pillClassName ?? "border-border text-muted-foreground",
        a,
      ),
      children: e?.label ?? t,
    });
  }
  function q({ metric: e, className: t, valueClassName: a }) {
    return (0, l.jsxs)("div", {
      className: (0, h.cn)("min-w-0", t),
      children: [
        (0, l.jsx)(I.NumberTicker, {
          value: e.value,
          decimals: e.decimals,
          prefix: e.prefix,
          suffix: e.suffix,
          locale: !0,
          blur: !0,
          className: (0, h.cn)(
            "font-medium text-3xl tabular-nums tracking-tight",
            a,
          ),
        }),
        (0, l.jsx)("p", {
          className: "mt-1 text-muted-foreground text-sm leading-5",
          children: e.label,
        }),
      ],
    });
  }
  function P({ quote: e, className: t }) {
    return (0, l.jsxs)("figure", {
      className: (0, h.cn)("flex items-start gap-4", t),
      children: [
        (0, l.jsx)("img", {
          src: e.avatar,
          alt: "",
          width: 48,
          height: 48,
          loading: "lazy",
          className: "size-12 shrink-0 rounded-full object-cover",
        }),
        (0, l.jsxs)("div", {
          className: "min-w-0",
          children: [
            (0, l.jsxs)("blockquote", {
              className: "text-pretty text-base leading-7",
              children: ["“", e.text, "”"],
            }),
            (0, l.jsxs)("figcaption", {
              className: "mt-2 text-muted-foreground text-sm",
              children: [
                (0, l.jsx)("span", {
                  className: "font-medium text-foreground",
                  children: e.name,
                }),
                " · ",
                e.role,
              ],
            }),
          ],
        }),
      ],
    });
  }
  function L({
    story: e,
    industry: t,
    featured: a = !1,
    canHover: r,
    onOpen: s,
    labels: i,
  }) {
    return (0, l.jsxs)("article", {
      className: (0, h.cn)(
        "group relative flex h-full flex-col overflow-clip rounded-3xl border border-border bg-background p-2 transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground",
        r && "hover:border-foreground/25",
        a && "lg:flex-row",
      ),
      children: [
        (0, l.jsx)("div", {
          className: (0, h.cn)(
            "relative aspect-[4/3] shrink-0 overflow-clip rounded-2xl bg-muted",
            a && "sm:aspect-video lg:aspect-auto lg:min-h-80 lg:w-1/2",
          ),
          children: (0, l.jsx)("img", {
            src: e.cover,
            alt: e.coverAlt,
            loading: "lazy",
            className: (0, h.cn)(
              "absolute inset-0 size-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none",
              r && "group-hover:scale-105",
            ),
          }),
        }),
        (0, l.jsxs)("div", {
          className: "flex flex-1 flex-col gap-6 p-4 sm:p-5",
          children: [
            (0, l.jsxs)("div", {
              children: [
                (0, l.jsxs)("div", {
                  className:
                    "flex flex-wrap items-center gap-2 text-muted-foreground text-xs",
                  children: [
                    (0, l.jsx)("span", {
                      className: "font-medium text-foreground",
                      children: e.customer,
                    }),
                    (0, l.jsx)("span", {
                      "aria-hidden": "true",
                      children: "·",
                    }),
                    (0, l.jsx)("span", { children: e.location }),
                  ],
                }),
                (0, l.jsx)("h3", {
                  className: "mt-3 text-balance font-medium text-xl",
                  children: (0, l.jsx)(E.Button, {
                    variant: "plain",
                    type: "button",
                    onClick: s,
                    "aria-haspopup": "dialog",
                    whileHover: void 0,
                    whileTap: void 0,
                    className:
                      "text-left font-medium text-xl after:absolute after:inset-0 after:content-[''] focus-visible:ring-0 focus-visible:ring-offset-0",
                    children: e.headline,
                  }),
                }),
                a
                  ? (0, l.jsx)("p", {
                      className:
                        "mt-3 hidden text-pretty text-muted-foreground text-sm leading-6 lg:block",
                      children: e.summary,
                    })
                  : null,
              ],
            }),
            (0, l.jsx)("div", {
              className: (0, h.cn)(
                "mt-auto grid gap-4",
                a ? "grid-cols-2" : "grid-cols-1",
              ),
              children: e.metrics
                .slice(0, a ? 2 : 1)
                .map((e) => (0, l.jsx)(q, { metric: e }, e.label)),
            }),
            (0, l.jsxs)("div", {
              className:
                "flex items-center justify-between gap-3 border-border border-t pt-4",
              children: [
                (0, l.jsx)(R, { industry: t, fallback: e.industry }),
                (0, l.jsxs)("span", {
                  className:
                    "inline-flex items-center gap-1 text-muted-foreground text-sm transition-colors duration-200 group-hover:text-foreground",
                  children: [
                    i.readStory,
                    (0, l.jsx)(M.ArrowUpRight, {
                      className: (0, h.cn)(
                        "size-4 transition-transform duration-300 ease-out motion-reduce:transition-none",
                        r &&
                          "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                      ),
                      "aria-hidden": "true",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var O = e.i(689664),
    z = e.i(263676);
  function F({ metrics: e, barClassName: t, labels: a, reduce: s }) {
    let i = e.filter((e) => void 0 !== e.before);
    return 0 === i.length
      ? null
      : (0, l.jsx)("ul", {
          className: "space-y-5",
          children: i.map((e, i) => {
            let n = e.before ?? 0,
              d = Math.max(n, e.value) || 1,
              c = [
                {
                  key: "before",
                  label: a.before,
                  value: n,
                  className: "bg-muted-foreground/30",
                },
                {
                  key: "after",
                  label: a.after,
                  value: e.value,
                  className: t ?? "bg-foreground",
                },
              ];
            return (0, l.jsxs)(
              "li",
              {
                children: [
                  (0, l.jsx)("p", { className: "text-sm", children: e.label }),
                  (0, l.jsx)("div", {
                    className: "mt-2 space-y-1.5",
                    children: c.map((t) =>
                      (0, l.jsxs)(
                        "div",
                        {
                          className:
                            "grid grid-cols-[3.5rem_1fr_4.5rem] items-center gap-3 text-xs",
                          children: [
                            (0, l.jsx)("span", {
                              className: "text-muted-foreground",
                              children: t.label,
                            }),
                            (0, l.jsx)("div", {
                              className:
                                "h-2 overflow-hidden rounded-full bg-muted",
                              children: (0, l.jsx)(o.motion.div, {
                                initial: { scaleX: s ? t.value / d : 0 },
                                animate: { scaleX: t.value / d },
                                transition: s
                                  ? g
                                  : {
                                      duration: 0.9,
                                      ease: p.EASE_OUT,
                                      delay: 0.2 + 0.1 * i,
                                    },
                                className: (0, h.cn)(
                                  "h-full origin-left rounded-full",
                                  t.className,
                                ),
                              }),
                            }),
                            (0, l.jsx)("span", {
                              className: "text-right font-mono tabular-nums",
                              children: r(e, t.value),
                            }),
                          ],
                        },
                        t.key,
                      ),
                    ),
                  }),
                ],
              },
              e.label,
            );
          }),
        });
  }
  function _({ story: e, industry: t, onClose: a, labels: r, reduce: s }) {
    return (0, l.jsxs)("div", {
      children: [
        (0, l.jsxs)("div", {
          className:
            "relative m-2 aspect-video overflow-clip rounded-2xl sm:aspect-[21/9]",
          children: [
            (0, l.jsx)(o.motion.img, {
              src: e.cover,
              alt: e.coverAlt,
              initial: N(s),
              animate: k,
              transition: A(s),
              className: "size-full object-cover",
            }),
            (0, l.jsx)(E.Button, {
              type: "button",
              variant: "secondary",
              size: "icon",
              "aria-label": r.closeStory,
              onClick: a,
              "data-autofocus": !0,
              className:
                "absolute top-3 right-3 bg-background/80 backdrop-blur",
              children: (0, l.jsx)(z.X, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
        (0, l.jsxs)("div", {
          className: "space-y-8 px-6 pt-4 pb-8 sm:px-8",
          children: [
            (0, l.jsxs)(o.motion.header, {
              initial: v(s),
              animate: y,
              transition: j(s, 1),
              children: [
                (0, l.jsxs)("div", {
                  className:
                    "flex flex-wrap items-center gap-2 text-muted-foreground text-sm",
                  children: [
                    (0, l.jsx)("span", {
                      className: "font-medium text-foreground",
                      children: e.customer,
                    }),
                    (0, l.jsx)("span", {
                      "aria-hidden": "true",
                      children: "·",
                    }),
                    (0, l.jsx)("span", { children: e.location }),
                    (0, l.jsx)(R, {
                      industry: t,
                      fallback: e.industry,
                      className: "ml-1",
                    }),
                  ],
                }),
                (0, l.jsx)(u.AnimatedModalTitle, {
                  className:
                    "mt-3 text-balance font-medium text-xl sm:text-2xl",
                  children: e.headline,
                }),
                (0, l.jsx)(u.AnimatedModalDescription, {
                  className:
                    "mt-3 text-pretty text-muted-foreground text-sm leading-6",
                  children: e.summary,
                }),
              ],
            }),
            (0, l.jsx)(F, {
              metrics: e.metrics,
              barClassName: t?.dotClassName,
              labels: r,
              reduce: s,
            }),
            (0, l.jsx)("div", {
              className: "grid gap-6 sm:grid-cols-2",
              children: [
                { title: r.challenge, body: e.challenge },
                { title: r.approach, body: e.approach },
              ].map((e, t) =>
                (0, l.jsxs)(
                  o.motion.div,
                  {
                    initial: v(s),
                    animate: y,
                    transition: j(s, t + 2),
                    children: [
                      (0, l.jsx)("p", {
                        className:
                          "font-mono text-muted-foreground text-xs uppercase tracking-widest",
                        children: e.title,
                      }),
                      (0, l.jsx)("p", {
                        className: "mt-2 text-pretty text-sm leading-6",
                        children: e.body,
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
            (0, l.jsxs)("div", {
              children: [
                (0, l.jsx)("p", {
                  className:
                    "font-mono text-muted-foreground text-xs uppercase tracking-widest",
                  children: r.results,
                }),
                (0, l.jsx)("ul", {
                  className: "mt-3 space-y-3",
                  children: e.results.map((e, t) =>
                    (0, l.jsxs)(
                      o.motion.li,
                      {
                        initial: !s && { opacity: 0, y: 6 },
                        animate: { opacity: 1, y: 0 },
                        transition: s
                          ? g
                          : { ...p.SPRING_PANEL, delay: 0.3 + 0.06 * t },
                        className: "flex items-start gap-3 text-sm leading-6",
                        children: [
                          (0, l.jsx)("span", {
                            className:
                              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted",
                            children: (0, l.jsx)(O.Check, {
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
              ],
            }),
            (0, l.jsx)(P, {
              quote: e.quote,
              className: "border-border border-t pt-6",
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "CaseStudiesGrid",
      0,
      function ({
        stories: e = i,
        industries: r = a,
        labels: s,
        onOpenStory: x,
        className: b,
      }) {
        let v = { ...t, ...s },
          w = (0, d.useReducedMotion)(),
          j = (0, m.useHoverCapable)() && !w,
          N = (0, c.useId)(),
          [k, A] = (0, c.useState)("all"),
          [M, E] = (0, c.useState)(!1),
          [I, R] = (0, c.useState)(null),
          q = (0, c.useMemo)(
            () => e.filter((e) => "all" === k || e.industry === k),
            [e, k],
          ),
          P = (e) => r.find((t) => t.id === e);
        return (0, l.jsxs)("section", {
          className: (0, h.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            b,
          ),
          "aria-labelledby": N,
          children: [
            (0, l.jsxs)("div", {
              className: "mx-auto w-full max-w-6xl",
              children: [
                (0, l.jsx)(f, {
                  titleId: N,
                  stories: e,
                  industries: r,
                  filter: k,
                  onFilterChange: A,
                  labels: v,
                }),
                (0, l.jsx)("ul", {
                  "aria-label": v.storiesAriaLabel,
                  className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                  children: (0, l.jsx)(n.AnimatePresence, {
                    mode: "popLayout",
                    children: q.map((e, t) =>
                      (0, l.jsx)(
                        o.motion.li,
                        {
                          layout: !w,
                          initial: C(w),
                          animate: y,
                          exit: S(w),
                          transition: w
                            ? g
                            : {
                                default: {
                                  duration: 0.5,
                                  ease: p.EASE_OUT,
                                  delay: 0.05 * t,
                                },
                                layout: p.SPRING_LAYOUT,
                              },
                          className: (0, h.cn)(0 === t && "sm:col-span-2"),
                          children: (0, l.jsx)(L, {
                            story: e,
                            industry: P(e.industry),
                            featured: 0 === t,
                            canHover: j,
                            onOpen: () => {
                              (R(e), E(!0), x?.(e));
                            },
                            labels: v,
                          }),
                        },
                        e.id,
                      ),
                    ),
                  }),
                }),
              ],
            }),
            (0, l.jsx)(u.AnimatedModal, {
              open: M,
              onOpenChange: E,
              onExitComplete: () => R(null),
              ...T,
              children: I
                ? (0, l.jsx)(_, {
                    story: I,
                    industry: P(I.industry),
                    onClose: () => E(!1),
                    labels: v,
                    reduce: w,
                  })
                : null,
            }),
          ],
        });
      },
    ],
    561995,
  );
  var B = e.i(387652),
    $ = e.i(420865);
  function U({ story: e, industry: t, onOpen: a, labels: r, reduce: s }) {
    return (0, l.jsxs)("article", {
      className:
        "grid overflow-clip rounded-3xl border border-border bg-background p-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
      children: [
        (0, l.jsxs)("div", {
          className:
            "relative aspect-video overflow-clip rounded-2xl bg-muted lg:aspect-auto lg:min-h-96",
          children: [
            (0, l.jsx)(n.AnimatePresence, {
              initial: !1,
              children: (0, l.jsx)(
                o.motion.img,
                {
                  src: e.cover,
                  alt: e.coverAlt,
                  initial: N(s),
                  animate: k,
                  exit: s
                    ? { opacity: 0, transition: g }
                    : {
                        opacity: 0,
                        transition: { duration: 0.35, ease: p.EASE_IN },
                      },
                  transition: A(s),
                  className: "absolute inset-0 size-full object-cover",
                },
                e.id,
              ),
            }),
            (0, l.jsx)("div", {
              "aria-hidden": "true",
              className:
                "absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent",
            }),
            (0, l.jsx)(n.AnimatePresence, {
              initial: !1,
              mode: "wait",
              children: (0, l.jsxs)(
                o.motion.div,
                {
                  initial: v(s),
                  animate: y,
                  exit: w(s),
                  transition: j(s, 2),
                  className:
                    "absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-white",
                  children: [
                    (0, l.jsx)("p", {
                      className: "truncate font-medium text-lg",
                      children: e.customer,
                    }),
                    (0, l.jsxs)("span", {
                      className:
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-md",
                      children: [
                        (0, l.jsx)($.MapPin, {
                          className: "size-3.5",
                          "aria-hidden": "true",
                        }),
                        e.location,
                      ],
                    }),
                  ],
                },
                e.id,
              ),
            }),
          ],
        }),
        (0, l.jsx)("div", {
          className: "grid",
          children: (0, l.jsx)(n.AnimatePresence, {
            initial: !1,
            children: (0, l.jsxs)(
              o.motion.div,
              {
                exit: w(s),
                className:
                  "col-start-1 row-start-1 flex flex-col gap-8 p-4 sm:p-6 lg:p-8",
                children: [
                  (0, l.jsxs)(o.motion.div, {
                    initial: v(s),
                    animate: y,
                    transition: j(s, 0),
                    children: [
                      (0, l.jsx)(R, { industry: t, fallback: e.industry }),
                      (0, l.jsx)("h3", {
                        className: "mt-4 text-balance font-medium text-xl",
                        children: e.headline,
                      }),
                      (0, l.jsx)("p", {
                        className:
                          "mt-3 text-pretty text-muted-foreground text-sm leading-6",
                        children: e.summary,
                      }),
                    ],
                  }),
                  (0, l.jsx)(o.motion.div, {
                    initial: v(s),
                    animate: y,
                    transition: j(s, 1),
                    className:
                      "grid grid-cols-3 gap-4 border-border border-y py-5",
                    children: e.metrics
                      .slice(0, 3)
                      .map((e) =>
                        (0, l.jsx)(
                          q,
                          { metric: e, valueClassName: "text-2xl sm:text-3xl" },
                          e.label,
                        ),
                      ),
                  }),
                  (0, l.jsxs)(o.motion.div, {
                    initial: v(s),
                    animate: y,
                    transition: j(s, 2),
                    className: "mt-auto flex flex-col gap-6",
                    children: [
                      (0, l.jsx)(P, { quote: e.quote }),
                      (0, l.jsxs)(E.Button, {
                        type: "button",
                        variant: "secondary",
                        onClick: a,
                        "aria-haspopup": "dialog",
                        className: "h-9 self-start px-4 text-sm",
                        children: [
                          r.readStory,
                          (0, l.jsx)(M.ArrowUpRight, {
                            className: "size-4",
                            "aria-hidden": "true",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              e.id,
            ),
          }),
        }),
      ],
    });
  }
  function W({
    stories: e,
    activeId: t,
    progress: a,
    industryById: s,
    onSelect: i,
    highlightId: d,
    ariaLabel: u,
    reduce: m,
    className: x,
  }) {
    let f = (0, c.useRef)(null);
    return (
      (0, c.useEffect)(() => {
        let e = f.current;
        if (!e || e.scrollWidth <= e.clientWidth) return;
        let a = e.querySelector(`[data-story="${t}"]`);
        a &&
          e.scrollTo({
            left: a.offsetLeft - 16,
            behavior: m ? "auto" : "smooth",
          });
      }, [t, m]),
      (0, l.jsx)("ul", {
        ref: f,
        "aria-label": u,
        className: (0, h.cn)(
          "relative -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0",
          x,
        ),
        children: (0, l.jsx)(n.AnimatePresence, {
          initial: !1,
          mode: "popLayout",
          children: e.map((e) => {
            let n = e.id === t,
              c = s(e.industry),
              u = e.metrics[0];
            return (0, l.jsxs)(
              o.motion.li,
              {
                "data-story": e.id,
                layout: !m,
                initial: C(m),
                animate: y,
                exit: S(m),
                transition: b(m),
                className:
                  "relative w-60 shrink-0 snap-start rounded-2xl has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground lg:w-auto",
                children: [
                  n
                    ? (0, l.jsx)(o.motion.span, {
                        layoutId: m ? void 0 : d,
                        transition: b(m),
                        "aria-hidden": "true",
                        className:
                          "pointer-events-none absolute inset-0 rounded-2xl border border-border bg-background",
                        children: (0, l.jsx)("span", {
                          className:
                            "absolute inset-x-4 bottom-2 h-0.5 overflow-hidden rounded-full bg-muted",
                          children: (0, l.jsx)(o.motion.span, {
                            style: { scaleX: a },
                            className: (0, h.cn)(
                              "block h-full origin-left rounded-full",
                              c?.dotClassName ?? "bg-foreground",
                            ),
                          }),
                        }),
                      })
                    : null,
                  (0, l.jsxs)(E.Button, {
                    variant: "plain",
                    type: "button",
                    onClick: () => i(e.id),
                    "aria-current": n ? "true" : void 0,
                    whileHover: void 0,
                    whileTap: void 0,
                    className: (0, h.cn)(
                      "relative flex w-full flex-col items-start gap-1 px-4 pt-3 pb-4 text-left transition-colors duration-200 focus-visible:ring-0 focus-visible:ring-offset-0",
                      n
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    ),
                    children: [
                      (0, l.jsxs)("span", {
                        className: "flex w-full items-center gap-2",
                        children: [
                          (0, l.jsx)("span", {
                            "aria-hidden": "true",
                            className: (0, h.cn)(
                              "size-2 shrink-0 rounded-full",
                              c?.dotClassName ?? "bg-muted-foreground",
                            ),
                          }),
                          (0, l.jsx)("span", {
                            className: "truncate font-medium text-sm",
                            children: e.customer,
                          }),
                        ],
                      }),
                      u
                        ? (0, l.jsxs)("span", {
                            className: "text-xs",
                            children: [
                              (0, l.jsx)("span", {
                                className: "font-mono tabular-nums",
                                children: r(u),
                              }),
                              " ",
                              u.label,
                            ],
                          })
                        : null,
                    ],
                  }),
                ],
              },
              e.id,
            );
          }),
        }),
      })
    );
  }
  var D = e.i(676662),
    H = e.i(887652);
  (e.s(
    [
      "CaseStudiesSpotlight",
      0,
      function ({
        stories: e = i,
        industries: r = a,
        labels: s,
        intervalMs: n = 7e3,
        onStoryChange: o,
        onOpenStory: m,
        className: x,
      }) {
        let p = { ...t, ...s },
          g = (0, d.useReducedMotion)(),
          b = (0, c.useId)(),
          v = (0, c.useId)(),
          y = (0, c.useRef)(null),
          w = (0, B.useInView)(y, { amount: 0.35 }),
          [j, N] = (0, c.useState)("all"),
          [k, A] = (0, c.useState)(e[0]?.id),
          [C, S] = (0, c.useState)(!1),
          [M, E] = (0, c.useState)(!1),
          [I, R] = (0, c.useState)(!1),
          q = (0, c.useMemo)(
            () => e.filter((e) => "all" === j || e.industry === j),
            [e, j],
          ),
          P = q.find((e) => e.id === k) ?? q[0],
          L = (e) => r.find((t) => t.id === e),
          O = (t) => {
            if (t === P?.id) return;
            A(t);
            let a = e.find((e) => e.id === t);
            a && o?.(a);
          },
          z = (function ({
            activeKey: e,
            durationMs: t,
            paused: a,
            disabled: r,
            onComplete: s,
          }) {
            let i = (0, H.useMotionValue)(0),
              l = (0, c.useRef)(s);
            return (
              (l.current = s),
              (0, c.useEffect)(() => {
                i.set(0);
              }, [e, i]),
              (0, D.useAnimationFrame)((s, n) => {
                if (r || a || void 0 === e || i.get() >= 1) return;
                let o = i.get() + n / t;
                if (o >= 1) {
                  (i.set(1), l.current());
                  return;
                }
                i.set(o);
              }),
              i
            );
          })({
            activeKey: P?.id,
            durationMs: n,
            paused: C || M || I || !w,
            disabled: !!g || n <= 0 || q.length < 2,
            onComplete: () => {
              if (!P || q.length < 2) return;
              let e = q.findIndex((e) => e.id === P.id);
              O(q[(e + 1) % q.length].id);
            },
          });
        return (0, l.jsxs)("section", {
          className: (0, h.cn)(
            "w-full bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
            x,
          ),
          "aria-labelledby": b,
          children: [
            (0, l.jsxs)("div", {
              className: "mx-auto w-full max-w-6xl",
              children: [
                (0, l.jsx)(f, {
                  titleId: b,
                  stories: e,
                  industries: r,
                  filter: j,
                  onFilterChange: (t) => {
                    N(t);
                    let a = e.find((e) => "all" === t || e.industry === t);
                    a && "all" !== t && O(a.id);
                  },
                  labels: p,
                }),
                (0, l.jsxs)("div", {
                  ref: y,
                  className:
                    "mt-12 grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-6",
                  ...{
                    onPointerEnter: () => S(!0),
                    onPointerLeave: () => S(!1),
                    onFocus: () => E(!0),
                    onBlur: (e) => {
                      e.currentTarget.contains(e.relatedTarget) || E(!1);
                    },
                  },
                  children: [
                    (0, l.jsx)(W, {
                      stories: q,
                      activeId: P?.id,
                      progress: z,
                      industryById: L,
                      onSelect: O,
                      highlightId: v,
                      ariaLabel: p.storiesAriaLabel,
                      reduce: g,
                      className: "order-2 lg:order-1",
                    }),
                    (0, l.jsx)("div", {
                      className: "order-1 lg:order-2",
                      children: P
                        ? (0, l.jsx)(U, {
                            story: P,
                            industry: L(P.industry),
                            onOpen: () => {
                              P && (R(!0), m?.(P));
                            },
                            labels: p,
                            reduce: g,
                          })
                        : (0, l.jsx)("p", {
                            className:
                              "rounded-3xl border border-border border-dashed p-12 text-center text-muted-foreground text-sm",
                            children: p.empty,
                          }),
                    }),
                  ],
                }),
              ],
            }),
            (0, l.jsx)(u.AnimatedModal, {
              open: I,
              onOpenChange: R,
              ...T,
              children: P
                ? (0, l.jsx)(_, {
                    story: P,
                    industry: L(P.industry),
                    onClose: () => R(!1),
                    labels: p,
                    reduce: g,
                  })
                : null,
            }),
          ],
        });
      },
    ],
    480713,
  ),
    e.s([], 833931));
}
