// Module 738944
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(129768),
    i = e.i(713616),
    s = e.i(557657),
    r = e.i(270904);
  let n = {
      eyebrow: "Mobile app",
      primaryCta: "Download for iPhone",
      secondaryCta: "Get it on Android",
      featuresLabel: "App features",
      screenLabel: "App screen",
      planDay: "Day 2",
      routeEyebrow: "Day 2 route",
      routeTotalSuffix: "min on foot",
      routeStart: "Start",
      routeStepSuffix: "min",
      splitEyebrow: "Shared costs",
      splitTitle: "Weekend by the river",
      splitTotal: "Group total",
      currency: "$",
      ticketsEyebrow: "Saved offline",
      ticketsTitle: "Your passes",
      seat: "Seat",
      group: "Group",
    },
    l = (e, t) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&fm=webp&q=80&w=${t}&h=${t}`,
    o = {
      ana: { name: "Ana", avatar: l("1494790108377-be9c29b29330", 96) },
      jon: { name: "Jon", avatar: l("1500648767791-00dcc994a43e", 96) },
      rui: { name: "Rui", avatar: l("1507003211169-0a1dd7228f2d", 96) },
      lea: { name: "Lea", avatar: l("1438761681033-6461ffad8d80", 96) },
    },
    d = [
      {
        id: "plan",
        label: "Plan",
        title: "Plan every day",
        description:
          "Drop bookings, notes, and ideas into a day-by-day plan the whole group can edit.",
        icon: a.CalendarDays,
        notice: { person: "lea", text: "Lea added dinner at 19:00" },
      },
      {
        id: "route",
        label: "Route",
        title: "See the route",
        description:
          "Each day turns into a walkable route with travel times between every stop.",
        icon: i.Route,
        notice: { person: "rui", text: "Rui moved the museum earlier" },
      },
      {
        id: "split",
        label: "Split",
        title: "Split costs fairly",
        description:
          "Log a purchase once and everyone’s share updates, ready to settle at the end.",
        icon: r.Wallet,
        notice: { person: "jon", text: "Jon paid $42 for lunch" },
      },
      {
        id: "tickets",
        label: "Tickets",
        title: "Tickets offline",
        description:
          "Passes and reservations stay on your phone, even with no signal at the gate.",
        icon: s.Ticket,
        notice: { person: "ana", text: "Ana shared 2 museum passes" },
      },
    ],
    c = { name: "Old town", image: l("1555881400-74d7acaacd8b", 640) },
    u = ["ana", "jon", "lea"],
    m = [
      {
        time: "09:00",
        title: "Market coffee",
        image: l("1495474472287-4d71bcdd2085", 96),
      },
      {
        time: "10:30",
        title: "Sunset bridge",
        image: l("1499856871958-5b9627545d1a", 96),
      },
      {
        time: "13:00",
        title: "River lunch",
        image: l("1504674900247-0877df9cc836", 96),
      },
      {
        time: "15:30",
        title: "Art museum",
        image: l("1554907984-15263bfd63bd", 96),
      },
      {
        time: "19:00",
        title: "Group dinner",
        image: l("1414235077428-338989a2e8c0", 96),
      },
    ],
    p = [
      { name: "Market hall", minutes: 0, x: 36, y: 150 },
      { name: "Old bridge", minutes: 12, x: 92, y: 74 },
      { name: "Riverside", minutes: 9, x: 168, y: 112 },
      { name: "Art museum", minutes: 15, x: 214, y: 36 },
    ],
    x = [
      { person: "ana", share: 142 },
      { person: "jon", share: 118 },
      { person: "rui", share: 96 },
      { person: "lea", share: 131 },
    ],
    h = {
      eyebrow: "Flight · Gate B12",
      title: "Boarding 18:40",
      seat: "14A",
      group: "2",
      note: "Works without signal",
      extra: {
        title: "Museum entry",
        time: "15:30",
        image: l("1554907984-15263bfd63bd", 96),
      },
    },
    f = ["#f3d9c2", "#9fd6c9", "#f0c08f", "#b9d3ea"];
  var b = e.i(986206),
    g = e.i(387652),
    y = e.i(772328),
    v = e.i(271645),
    j = e.i(824524),
    N = e.i(647163),
    w = e.i(532181);
  function k({
    feature: e,
    active: a,
    running: i,
    reduce: s,
    interval: r,
    onSelect: n,
  }) {
    let l = e.icon;
    return (0, t.jsx)("li", {
      className: (0, N.cn)(
        "rounded-2xl border transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground",
        a ? "border-border" : "border-transparent",
      ),
      children: (0, t.jsxs)(j.Button, {
        variant: "plain",
        type: "button",
        "aria-pressed": a,
        onClick: n,
        whileHover: void 0,
        whileTap: void 0,
        className:
          "block w-full p-5 text-left focus-visible:ring-0 focus-visible:ring-offset-0",
        children: [
          (0, t.jsxs)("span", {
            className: "flex items-center gap-3",
            children: [
              (0, t.jsx)("span", {
                className: (0, N.cn)(
                  "grid size-9 shrink-0 place-items-center rounded-full bg-muted transition-colors duration-300",
                  a ? "text-foreground" : "text-muted-foreground",
                ),
                children: (0, t.jsx)(l, {
                  className: "size-4",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsx)("span", {
                className: (0, N.cn)(
                  "font-medium text-xl transition-colors duration-300",
                  a ? "text-foreground" : "text-muted-foreground",
                ),
                children: e.title,
              }),
            ],
          }),
          (0, t.jsx)("span", {
            className: "mt-3 block text-muted-foreground text-sm leading-6",
            children: e.description,
          }),
          (0, t.jsx)("span", {
            className:
              "mt-4 block h-0.5 overflow-hidden rounded-full bg-border",
            children: a
              ? (0, t.jsx)(
                  w.motion.span,
                  {
                    initial: { scaleX: +!i },
                    animate: { scaleX: 1 },
                    transition:
                      i && !s
                        ? { duration: r / 1e3, ease: "linear" }
                        : { duration: 0 },
                    className: "block h-full origin-left bg-foreground",
                  },
                  i ? "running" : "still",
                )
              : null,
          }),
        ],
      }),
    });
  }
  var S = e.i(88653),
    L = e.i(872289),
    M = e.i(237581);
  function P({ features: e, active: a, reduce: i, label: s, onSelect: r }) {
    return (0, t.jsxs)("div", {
      className: "lg:hidden",
      children: [
        (0, t.jsx)(L.Tabs, {
          value: a.id,
          onValueChange: (t) => r(e.findIndex((e) => e.id === t)),
          variant: "pill",
          children: (0, t.jsx)(L.TabsList, {
            "aria-label": s,
            className: "w-full *:flex-1",
            children: e.map((e) =>
              (0, t.jsx)(
                L.TabsTrigger,
                { value: e.id, className: "w-full px-2", children: e.label },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsx)(S.AnimatePresence, {
          mode: "wait",
          initial: !1,
          children: (0, t.jsx)(
            w.motion.p,
            {
              initial: !i && { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: i ? { opacity: 0 } : { opacity: 0, y: -4 },
              transition: i ? { duration: 0 } : M.SPRING_PANEL,
              className:
                "mt-4 min-h-12 text-center text-muted-foreground text-sm leading-6",
              "aria-live": "polite",
              children: a.description,
            },
            a.id,
          ),
        }),
      ],
    });
  }
  let T = {
      enter: (e) => ({ x: `${24 * e}%`, opacity: 0, filter: "blur(6px)" }),
      center: { x: "0%", opacity: 1, filter: "blur(0px)" },
      exit: (e) => ({ x: `${-24 * e}%`, opacity: 0, filter: "blur(6px)" }),
    },
    E = {
      hidden: {},
      show: { transition: { delayChildren: 0.2, staggerChildren: 0.06 } },
    },
    A = {
      hidden: { opacity: 0, y: 10 },
      show: { opacity: 1, y: 0, transition: M.SPRING_PANEL },
    };
  function R({ screenKey: e, label: a, direction: i, reduce: s, children: r }) {
    return (0, t.jsx)("div", {
      role: "img",
      "aria-label": a,
      className:
        "relative w-72 rounded-4xl border border-border bg-background p-2",
      children: (0, t.jsxs)("div", {
        className:
          "relative h-[32rem] overflow-hidden rounded-3xl border border-border bg-background",
        children: [
          (0, t.jsxs)("div", {
            className:
              "flex items-center justify-between px-5 pt-3 pb-2 font-medium text-xs",
            children: [
              (0, t.jsx)("span", {
                className: "tabular-nums",
                children: "9:41",
              }),
              (0, t.jsx)("span", {
                className: "h-5 w-20 rounded-full bg-foreground",
              }),
              (0, t.jsx)("span", {
                className: "text-muted-foreground",
                children: "5G",
              }),
            ],
          }),
          (0, t.jsx)(S.AnimatePresence, {
            initial: !1,
            custom: i,
            mode: "popLayout",
            children: (0, t.jsx)(
              w.motion.div,
              {
                custom: i,
                variants: s ? void 0 : T,
                initial: !s && "enter",
                animate: "center",
                exit: s ? { opacity: 0, transition: { duration: 0 } } : "exit",
                transition: s ? { duration: 0 } : M.SPRING_LAYOUT,
                className: "absolute inset-x-0 top-10 bottom-0 px-4 pb-4",
                children: r,
              },
              e,
            ),
          }),
        ],
      }),
    });
  }
  function z({
    destination: e,
    items: a,
    members: i,
    people: s,
    day: r,
    reduce: n,
  }) {
    return (0, t.jsxs)("div", {
      className: "pt-1",
      children: [
        (0, t.jsxs)(w.motion.div, {
          initial: !n && { opacity: 0, scale: 1.04 },
          animate: { opacity: 1, scale: 1 },
          transition: n ? { duration: 0 } : { duration: 0.6, ease: M.EASE_OUT },
          className: "relative h-32 overflow-hidden rounded-2xl",
          children: [
            (0, t.jsx)("img", {
              src: e.image,
              alt: "",
              className: "size-full object-cover",
            }),
            (0, t.jsxs)("div", {
              className:
                "absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-full bg-background/85 py-1 pr-1 pl-3 backdrop-blur-md",
              children: [
                (0, t.jsxs)("span", {
                  className: "truncate font-medium text-xs",
                  children: [r, " · ", e.name],
                }),
                (0, t.jsx)("span", {
                  className: "flex -space-x-1.5",
                  children: i.map((e) => {
                    let a = s[e];
                    return a
                      ? (0, t.jsx)(
                          "img",
                          {
                            src: a.avatar,
                            alt: "",
                            width: 22,
                            height: 22,
                            className:
                              "size-5.5 rounded-full object-cover ring-2 ring-background",
                          },
                          e,
                        )
                      : null;
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)(w.motion.ul, {
          variants: E,
          initial: !n && "hidden",
          animate: "show",
          className: "mt-3 space-y-1.5",
          children: a.map((e) =>
            (0, t.jsxs)(
              w.motion.li,
              {
                variants: A,
                className:
                  "flex items-center gap-3 rounded-2xl border border-border p-1.5 pr-3",
                children: [
                  (0, t.jsx)("img", {
                    src: e.image,
                    alt: "",
                    width: 36,
                    height: 36,
                    className: "size-9 shrink-0 rounded-xl object-cover",
                  }),
                  (0, t.jsx)("span", {
                    className: "min-w-0 flex-1 truncate text-sm",
                    children: e.title,
                  }),
                  (0, t.jsx)("span", {
                    className:
                      "font-mono text-muted-foreground text-xs tabular-nums",
                    children: e.time,
                  }),
                ],
              },
              e.title,
            ),
          ),
        }),
      ],
    });
  }
  var $ = e.i(420865);
  function C({ eyebrow: e, title: a }) {
    return (0, t.jsxs)("div", {
      className: "pt-2 pb-4",
      children: [
        (0, t.jsx)("p", {
          className: "text-muted-foreground text-xs",
          children: e,
        }),
        (0, t.jsx)("p", { className: "mt-1 font-medium text-xl", children: a }),
      ],
    });
  }
  function G({
    stops: e,
    eyebrow: a,
    totalSuffix: i,
    startLabel: s,
    stepSuffix: r,
    reduce: n,
  }) {
    let l = `app-showcase-grid-${(0, v.useId)().replace(/:/g, "")}`,
      o = `M ${e.map((e) => `${e.x} ${e.y}`).join(" L ")}`,
      d = e.reduce((e, t) => e + t.minutes, 0);
    return (0, t.jsxs)("div", {
      children: [
        (0, t.jsx)(C, { eyebrow: a, title: `${d} ${i}` }),
        (0, t.jsx)("div", {
          className:
            "relative overflow-hidden rounded-2xl border border-border",
          children: (0, t.jsxs)("svg", {
            viewBox: "0 0 250 186",
            className: "block w-full",
            "aria-hidden": "true",
            children: [
              (0, t.jsx)("defs", {
                children: (0, t.jsx)("pattern", {
                  id: l,
                  width: "14",
                  height: "14",
                  patternUnits: "userSpaceOnUse",
                  children: (0, t.jsx)("circle", {
                    cx: "1",
                    cy: "1",
                    r: "1",
                    className: "fill-border",
                  }),
                }),
              }),
              (0, t.jsx)("rect", {
                width: "250",
                height: "186",
                fill: `url(#${l})`,
              }),
              (0, t.jsx)(w.motion.path, {
                d: o,
                fill: "none",
                strokeWidth: "3",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "stroke-foreground",
                initial: { pathLength: +!!n },
                animate: { pathLength: 1 },
                transition: n
                  ? { duration: 0 }
                  : { duration: 1.2, ease: M.EASE_OUT, delay: 0.2 },
              }),
              e.map((e, a) =>
                (0, t.jsx)(
                  w.motion.circle,
                  {
                    cx: e.x,
                    cy: e.y,
                    r: "6",
                    strokeWidth: "3",
                    className: "fill-background stroke-foreground",
                    initial: !n && { scale: 0, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    transition: n
                      ? { duration: 0 }
                      : { ...M.SPRING_PANEL, delay: 0.25 + 0.3 * a },
                    style: { transformOrigin: `${e.x}px ${e.y}px` },
                  },
                  `${e.x}-${e.y}`,
                ),
              ),
            ],
          }),
        }),
        (0, t.jsx)("ol", {
          className: "mt-3 space-y-1.5",
          children: e.map((e, a) =>
            (0, t.jsxs)(
              "li",
              {
                className: "flex items-center justify-between gap-3 text-sm",
                children: [
                  (0, t.jsxs)("span", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, t.jsx)($.MapPin, {
                        className: "size-3.5 text-muted-foreground",
                        "aria-hidden": "true",
                      }),
                      e.name,
                    ],
                  }),
                  (0, t.jsx)("span", {
                    className:
                      "font-mono text-muted-foreground text-xs tabular-nums",
                    children: 0 === a ? s : `+${e.minutes} ${r}`,
                  }),
                ],
              },
              e.name,
            ),
          ),
        }),
      ],
    });
  }
  var I = e.i(349130);
  function _({
    entries: e,
    people: a,
    eyebrow: i,
    title: s,
    totalLabel: r,
    currency: n,
    reduce: l,
  }) {
    let o = e.reduce((e, t) => e + t.share, 0),
      d = Math.max(1, ...e.map((e) => e.share)),
      [c, u] = (0, v.useState)(l ? o : 0);
    return (
      (0, v.useEffect)(() => {
        if (l) return;
        let e = setTimeout(() => u(o), 180);
        return () => clearTimeout(e);
      }, [l, o]),
      (0, t.jsxs)("div", {
        children: [
          (0, t.jsx)(C, { eyebrow: i, title: s }),
          (0, t.jsxs)("div", {
            className: "rounded-2xl border border-border p-4",
            children: [
              (0, t.jsx)("p", {
                className: "text-muted-foreground text-xs",
                children: r,
              }),
              (0, t.jsxs)("p", {
                className:
                  "mt-1 flex items-baseline gap-1 font-medium text-4xl tracking-tight",
                children: [
                  (0, t.jsx)("span", {
                    className: "text-muted-foreground text-xl",
                    children: n,
                  }),
                  (0, t.jsx)(I.DigitSwap, {
                    value: c,
                    className: "tabular-nums",
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("ul", {
            className: "mt-3 space-y-3",
            children: e.map((e, i) => {
              let s = a[e.person];
              return (0, t.jsxs)(
                "li",
                {
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex items-center justify-between gap-3 text-sm",
                      children: [
                        (0, t.jsxs)("span", {
                          className: "flex items-center gap-2",
                          children: [
                            s
                              ? (0, t.jsx)("img", {
                                  src: s.avatar,
                                  alt: "",
                                  width: 28,
                                  height: 28,
                                  className: "size-7 rounded-full object-cover",
                                })
                              : null,
                            s?.name ?? e.person,
                          ],
                        }),
                        (0, t.jsxs)("span", {
                          className: "font-mono text-xs tabular-nums",
                          children: [n, e.share],
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
                      children: (0, t.jsx)(w.motion.div, {
                        initial: { scaleX: l ? e.share / d : 0 },
                        animate: { scaleX: e.share / d },
                        transition: l
                          ? { duration: 0 }
                          : { ...M.SPRING_LAYOUT, delay: 0.2 + 0.07 * i },
                        className:
                          "h-full origin-left rounded-full bg-foreground",
                      }),
                    }),
                  ],
                },
                e.person,
              );
            }),
          }),
        ],
      })
    );
  }
  var O = e.i(69355);
  let B = Array.from(
    { length: 81 },
    (e, t) => ((0x9e3779b1 * t) >>> 0) % 7 < 3,
  );
  function U({
    ticket: e,
    eyebrow: a,
    title: i,
    seatLabel: s,
    groupLabel: r,
    reduce: n,
  }) {
    return (0, t.jsxs)("div", {
      style: { perspective: 800 },
      children: [
        (0, t.jsx)(C, { eyebrow: a, title: i }),
        (0, t.jsxs)(w.motion.div, {
          initial: !n && { rotateX: -24, y: 24, opacity: 0 },
          animate: { rotateX: 0, y: 0, opacity: 1 },
          transition: n ? { duration: 0 } : { ...M.SPRING_PANEL, delay: 0.1 },
          style: { transformOrigin: "50% 0%" },
          className: "rounded-3xl border border-border",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between p-4",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-muted-foreground text-xs",
                      children: e.eyebrow,
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-1 font-medium text-xl",
                      children: e.title,
                    }),
                  ],
                }),
                (0, t.jsx)("span", {
                  className:
                    "grid size-9 place-items-center rounded-full bg-muted",
                  children: (0, t.jsx)(O.Plane, {
                    className: "size-4",
                    "aria-hidden": "true",
                  }),
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "mx-4 border-border border-t border-dashed",
            }),
            (0, t.jsxs)("div", {
              className: "flex items-center gap-4 p-4",
              children: [
                (0, t.jsx)("div", {
                  className:
                    "grid size-24 shrink-0 grid-cols-9 grid-rows-9 gap-0.5 rounded-xl border border-border p-2",
                  children: B.map((e, a) =>
                    (0, t.jsx)(
                      "span",
                      {
                        className: (0, N.cn)(
                          "aspect-square rounded-full",
                          e ? "bg-foreground" : "bg-transparent",
                        ),
                      },
                      a,
                    ),
                  ),
                }),
                (0, t.jsxs)("div", {
                  className: "space-y-2 text-xs",
                  children: [
                    (0, t.jsxs)("p", {
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-muted-foreground",
                          children: s,
                        }),
                        " ",
                        e.seat,
                      ],
                    }),
                    (0, t.jsxs)("p", {
                      children: [
                        (0, t.jsx)("span", {
                          className: "text-muted-foreground",
                          children: r,
                        }),
                        " ",
                        e.group,
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "text-muted-foreground",
                      children: e.note,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)(w.motion.div, {
          initial: !n && { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: n ? { duration: 0 } : { ...M.SPRING_PANEL, delay: 0.3 },
          className:
            "mt-3 flex items-center gap-3 rounded-2xl border border-border p-1.5 pr-3 text-sm",
          children: [
            (0, t.jsx)("img", {
              src: e.extra.image,
              alt: "",
              width: 36,
              height: 36,
              className: "size-9 rounded-xl object-cover",
            }),
            (0, t.jsx)("span", {
              className: "flex-1",
              children: e.extra.title,
            }),
            (0, t.jsx)("span", {
              className: "font-mono text-muted-foreground text-xs",
              children: e.extra.time,
            }),
          ],
        }),
      ],
    });
  }
  let D = ["plan", "route", "split", "tickets"];
  function q({ screen: e, content: a, labels: i, reduce: s }) {
    switch (e) {
      case "plan":
        return (0, t.jsx)(z, {
          destination: a.destination,
          items: a.planItems,
          members: a.planMembers,
          people: a.people,
          day: i.planDay,
          reduce: s,
        });
      case "route":
        return (0, t.jsx)(G, {
          stops: a.stops,
          eyebrow: i.routeEyebrow,
          totalSuffix: i.routeTotalSuffix,
          startLabel: i.routeStart,
          stepSuffix: i.routeStepSuffix,
          reduce: s,
        });
      case "split":
        return (0, t.jsx)(_, {
          entries: a.split,
          people: a.people,
          eyebrow: i.splitEyebrow,
          title: i.splitTitle,
          totalLabel: i.splitTotal,
          currency: i.currency,
          reduce: s,
        });
      case "tickets":
        return (0, t.jsx)(U, {
          ticket: a.ticket,
          eyebrow: i.ticketsEyebrow,
          title: i.ticketsTitle,
          seatLabel: i.seat,
          groupLabel: i.group,
          reduce: s,
        });
    }
  }
  var X = e.i(887652),
    H = e.i(591994),
    V = e.i(895420),
    W = e.i(24875),
    K = e.i(957618);
  function Y({
    noticeKey: e,
    noticeText: a,
    noticePerson: i,
    shaderColors: s,
    reduce: r,
    children: n,
  }) {
    let l = (0, K.useHoverCapable)() && !r,
      o = (0, X.useMotionValue)(0),
      d = (0, X.useMotionValue)(0),
      c = (0, H.useSpring)(
        (0, V.useTransform)(o, [-0.5, 0.5], [-7, 7]),
        M.SPRING_MOUSE,
      ),
      u = (0, H.useSpring)(
        (0, V.useTransform)(d, [-0.5, 0.5], [7, -7]),
        M.SPRING_MOUSE,
      );
    return (0, t.jsxs)("div", {
      onPointerMove: (e) => {
        if (!l) return;
        let t = e.currentTarget.getBoundingClientRect();
        (o.set((e.clientX - t.left) / t.width - 0.5),
          d.set((e.clientY - t.top) / t.height - 0.5));
      },
      onPointerLeave: () => {
        (o.set(0), d.set(0));
      },
      className:
        "relative mx-auto grid w-full max-w-md place-items-center overflow-hidden rounded-4xl border border-border px-6 py-10 sm:px-12 lg:w-md",
      style: { perspective: 1200 },
      children: [
        (0, t.jsxs)("div", {
          "aria-hidden": "true",
          className: "absolute inset-0",
          children: [
            (0, t.jsx)(W.ShaderBackground, {
              variant: "mesh-gradient",
              colors: [...s],
              distortion: 0.55,
              swirl: 0.3,
              speed: 0.14,
            }),
            (0, t.jsx)("div", {
              className:
                "absolute inset-0 bg-background/10 dark:bg-background/30",
            }),
          ],
        }),
        (0, t.jsx)(w.motion.div, {
          style: l ? { rotateX: u, rotateY: c } : void 0,
          className: "relative",
          children: n,
        }),
        (0, t.jsx)("div", {
          className:
            "pointer-events-none absolute inset-x-4 bottom-5 flex justify-center sm:inset-x-6",
          children: (0, t.jsx)(S.AnimatePresence, {
            mode: "popLayout",
            initial: !1,
            children: (0, t.jsxs)(
              w.motion.div,
              {
                initial: !r && {
                  opacity: 0,
                  y: 14,
                  scale: 0.92,
                  filter: "blur(4px)",
                },
                animate: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: r
                    ? { duration: 0 }
                    : { ...M.SPRING_PANEL, delay: 0.35 },
                },
                exit: r
                  ? { opacity: 0, transition: { duration: 0 } }
                  : {
                      opacity: 0,
                      y: -8,
                      scale: 0.96,
                      transition: { duration: 0.15 },
                    },
                className:
                  "flex items-center gap-2.5 rounded-full border border-border bg-background/85 py-1.5 pr-4 pl-1.5 text-sm backdrop-blur-md",
                children: [
                  i
                    ? (0, t.jsx)("img", {
                        src: i.avatar,
                        alt: "",
                        width: 28,
                        height: 28,
                        className: "size-7 rounded-full object-cover",
                      })
                    : null,
                  (0, t.jsx)("span", {
                    className: "whitespace-nowrap",
                    children: a,
                  }),
                ],
              },
              e,
            ),
          }),
        }),
      ],
    });
  }
  function J({
    title: e = "The whole trip, in your pocket.",
    description:
      a = "Plan together before you leave, then keep routes, costs, and tickets close once you land.",
    features: i = d,
    people: s = o,
    destination: r = c,
    planItems: l = m,
    planMembers: w = u,
    stops: S = p,
    split: L = x,
    ticket: M = h,
    shaderColors: T = f,
    interval: E = 5e3,
    primaryHref: A = "#",
    secondaryHref: z = "#",
    labels: $,
    renderScreen: C,
    className: G,
  }) {
    let I = (0, y.useReducedMotion)(),
      _ = { ...n, ...$ },
      O = (0, v.useRef)(null),
      B = (0, g.useInView)(O, { margin: "-20% 0px" }),
      { ref: U, paused: X } = (function () {
        let e = (0, v.useRef)(null),
          [t, a] = (0, v.useState)(!1);
        return (
          (0, v.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let i = () => a(!0),
              s = () => a(!1),
              r = (e) => {
                t.contains(e.relatedTarget) || s();
              };
            return (
              t.addEventListener("pointerenter", i),
              t.addEventListener("pointerleave", s),
              t.addEventListener("focusin", i),
              t.addEventListener("focusout", r),
              () => {
                (t.removeEventListener("pointerenter", i),
                  t.removeEventListener("pointerleave", s),
                  t.removeEventListener("focusin", i),
                  t.removeEventListener("focusout", r));
              }
            );
          }, []),
          { ref: e, paused: t }
        );
      })(),
      [[H, V], W] = (0, v.useState)([0, 1]),
      K = i.length,
      F = Math.min(H, Math.max(0, K - 1)),
      Z = !I && B && !X && K > 1,
      Q = (e) => {
        e < 0 || W(([t]) => [e, e >= t ? 1 : -1]);
      };
    !(function ({ running: e, index: t, interval: a, advance: i }) {
      let s = (0, v.useRef)(i);
      ((s.current = i),
        (0, v.useEffect)(() => {
          if (!e) return;
          let t = setTimeout(() => s.current(), a);
          return () => clearTimeout(t);
        }, [e, t, a]));
    })({
      running: Z,
      index: F,
      interval: E,
      advance: () => W([(F + 1) % K, 1]),
    });
    let ee = i[F];
    if (!ee) return null;
    let et = ee.screen ?? ee.id,
      ea =
        C?.(ee.id) ??
        (D.includes(et)
          ? (0, t.jsx)(q, {
              screen: et,
              content: {
                people: s,
                destination: r,
                planItems: l,
                planMembers: w,
                stops: S,
                split: L,
                ticket: M,
              },
              labels: _,
              reduce: I,
            })
          : null),
      ei = Math.ceil(K / 2),
      es = (e, a) =>
        i
          .slice(e, a)
          .map((a, i) =>
            (0, t.jsx)(
              k,
              {
                feature: a,
                active: e + i === F,
                running: Z,
                reduce: I,
                interval: E,
                onSelect: () => Q(e + i),
              },
              a.id,
            ),
          );
    return (0, t.jsx)("section", {
      ref: O,
      "aria-labelledby": "app-showcase-title",
      className: (0, N.cn)(
        "w-full overflow-hidden bg-background px-4 py-16 font-sans text-foreground sm:px-8 sm:py-24",
        G,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto w-full max-w-6xl",
        children: [
          (0, t.jsxs)("div", {
            className:
              "mx-auto flex max-w-xl flex-col items-center text-center",
            children: [
              (0, t.jsx)("p", {
                className:
                  "font-mono text-muted-foreground text-xs uppercase tracking-widest",
                children: _.eyebrow,
              }),
              (0, t.jsx)("h2", {
                id: "app-showcase-title",
                className:
                  "mt-4 text-balance font-medium text-4xl tracking-tight",
                children: e,
              }),
              (0, t.jsx)("p", {
                className: "mt-4 text-pretty text-muted-foreground leading-7",
                children: a,
              }),
              (0, t.jsxs)("div", {
                className: "mt-8 flex flex-wrap justify-center gap-2",
                children: [
                  (0, t.jsxs)(j.ButtonLink, {
                    href: A,
                    children: [
                      (0, t.jsx)(b.Smartphone, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                      _.primaryCta,
                    ],
                  }),
                  (0, t.jsx)(j.ButtonLink, {
                    href: z,
                    variant: "outline",
                    children: _.secondaryCta,
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            ref: U,
            className:
              "mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10",
            children: [
              (0, t.jsx)("ul", {
                className: "hidden space-y-2 lg:block",
                children: es(0, ei),
              }),
              (0, t.jsx)(P, {
                features: i,
                active: ee,
                reduce: I,
                label: _.featuresLabel,
                onSelect: Q,
              }),
              (0, t.jsx)(Y, {
                noticeKey: ee.id,
                noticeText: ee.notice.text,
                noticePerson: s[ee.notice.person],
                shaderColors: T,
                reduce: I,
                children: (0, t.jsx)(R, {
                  screenKey: ee.id,
                  label: `${_.screenLabel}: ${ee.title}`,
                  direction: V,
                  reduce: I,
                  children: ea,
                }),
              }),
              (0, t.jsx)("ul", {
                className: "hidden space-y-2 lg:block",
                children: es(ei, K),
              }),
            ],
          }),
        ],
      }),
    });
  }
  e.s(
    [
      "AppShowcasePhonePreview",
      0,
      function () {
        return (0, t.jsx)(J, {});
      },
    ],
    738944,
  );
}
