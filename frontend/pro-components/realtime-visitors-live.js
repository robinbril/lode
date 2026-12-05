// Module 391119
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(88653),
    n = e.i(271645),
    r = e.i(872289),
    a = e.i(532181),
    s = e.i(71715),
    l = e.i(647163),
    o = e.i(237581);
  let c = { duration: 0.22, ease: o.EASE_OUT },
    u = { duration: 0.15, ease: o.EASE_IN },
    d = { duration: 0.5, ease: o.EASE_OUT };
  function m(e, t) {
    return {
      initial: e ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: e ? { duration: 0.2 } : { ...d, delay: 0.07 * t },
    };
  }
  let x = (e) =>
    `inset(0 ${(100 - 100 * Math.max(0.03, Math.min(1, e))).toFixed(2)}% 0 0 round 0.5rem)`;
  function f({
    row: e,
    tab: i,
    share: n,
    delay: r,
    reduce: o,
    barClassName: d,
    ref: m,
  }) {
    return (0, t.jsxs)(a.motion.li, {
      ref: m,
      layout: "position",
      ...{
        initial: o ? { opacity: 0 } : { opacity: 0, y: 6 },
        animate: {
          opacity: 1,
          y: 0,
          transition: o ? { duration: 0.15 } : { ...c, delay: r },
        },
        exit: { opacity: 0, transition: u },
        transition: { layout: o ? { duration: 0 } : c },
      },
      className: "relative flex h-9 items-center gap-2 px-2 text-sm",
      children: [
        (0, t.jsx)(a.motion.span, {
          "aria-hidden": !0,
          className: (0, l.cn)(
            "absolute inset-y-0.5 left-0 w-full transition-colors duration-200",
            d,
          ),
          initial: !o && { clipPath: x(0) },
          animate: { clipPath: x(n) },
          transition: o ? { duration: 0 } : { ...c, delay: r },
        }),
        e.code
          ? (0, t.jsx)("span", {
              className:
                "relative shrink-0 rounded-full border border-border bg-background px-1.5 font-mono text-[11px] leading-4 text-muted-foreground",
              children: e.code,
            })
          : null,
        (0, t.jsx)("span", {
          className: (0, l.cn)(
            "relative min-w-0 flex-1 truncate",
            "pages" === i && "font-mono text-xs",
          ),
          title: e.label,
          children: e.label,
        }),
        (0, t.jsx)(s.NumberTicker, {
          value: e.visitors,
          locale: !0,
          duration: 0.4,
          startOnView: !1,
          animateOnMount: !1,
          className: "relative shrink-0 font-mono text-xs tabular-nums",
        }),
      ],
    });
  }
  let p = ["pages", "referrers", "countries"];
  function g({
    rows: e,
    tab: a,
    onTabChange: s,
    maxRows: l,
    reduce: o,
    labels: c,
    barClassNames: u,
    onPauseChange: d,
  }) {
    let m = e[a]
        .map((e, t) => ({ row: e, index: t }))
        .filter(({ row: e }) => e.visitors > 0)
        .sort((e, t) => t.row.visitors - e.row.visitors || e.index - t.index)
        .slice(0, l)
        .map(({ row: e }) => e),
      x = Math.max(1, m[0]?.visitors ?? 1),
      [h, y] = (0, n.useState)(!0),
      [v, b] = (0, n.useState)(a);
    return (
      v !== a && (b(a), y(!0)),
      (0, n.useEffect)(() => {
        if (!h) return;
        let e = window.setTimeout(() => y(!1), 600);
        return () => window.clearTimeout(e);
      }, [h]),
      (0, t.jsxs)("section", {
        className: "flex min-w-0 flex-col gap-3",
        onPointerEnter: () => d(!0),
        onPointerLeave: () => d(!1),
        onFocus: () => d(!0),
        onBlur: (e) => {
          e.currentTarget.contains(e.relatedTarget) || d(!1);
        },
        children: [
          (0, t.jsx)(r.Tabs, {
            value: a,
            onValueChange: (e) => s(e),
            variant: "pill",
            children: (0, t.jsx)(r.TabsList, {
              "aria-label": c.tabs,
              className: "w-full *:flex-1",
              children: p.map((e) =>
                (0, t.jsx)(
                  r.TabsTrigger,
                  { value: e, className: "w-full text-xs", children: c[e] },
                  e,
                ),
              ),
            }),
          }),
          (0, t.jsxs)("div", {
            className:
              "flex items-center justify-between px-2 text-xs text-muted-foreground",
            children: [
              (0, t.jsx)("span", { children: c[a] }),
              (0, t.jsx)("span", { children: c.count }),
            ],
          }),
          (0, t.jsxs)("ul", {
            className: "relative flex flex-col",
            style: { minHeight: `${2.25 * l}rem` },
            children: [
              (0, t.jsx)(i.AnimatePresence, {
                mode: "popLayout",
                children: m.map((e, i) =>
                  (0, t.jsx)(
                    f,
                    {
                      row: e,
                      tab: a,
                      share: e.visitors / x,
                      delay: h ? 0.045 * i : 0,
                      reduce: o,
                      barClassName: u[a],
                    },
                    e.id,
                  ),
                ),
              }),
              0 === m.length
                ? (0, t.jsx)("li", {
                    className: "py-8 text-center text-sm text-muted-foreground",
                    children: c.empty,
                  })
                : null,
            ],
          }),
        ],
      })
    );
  }
  function h(e, t, i) {
    let n = e.reduce((e, i) => e + t(i), 0);
    if (n <= 0) return -1;
    let r = i * n;
    for (let i = 0; i < e.length; i++) if ((r -= t(e[i])) < 0) return i;
    return e.length - 1;
  }
  function y(e, t, i) {
    return t < 0
      ? e
      : e.map((e, n) =>
          n === t ? { ...e, visitors: Math.max(0, e.visitors + i) } : e,
        );
  }
  function v({
    events: e,
    clock: n,
    maxEvents: r,
    activeCityId: s,
    onActiveCityChange: o,
    reduce: m,
    labels: x,
    accentClassName: f,
    onPauseChange: p,
  }) {
    return (0, t.jsxs)("section", {
      className: "flex min-w-0 flex-col gap-1.5",
      onPointerEnter: () => p?.(!0),
      onPointerLeave: () => p?.(!1),
      children: [
        (0, t.jsx)("p", {
          className: "px-2 text-xs text-muted-foreground",
          children: x.activity,
        }),
        (0, t.jsx)("ul", {
          "aria-live": "polite",
          "aria-relevant": "additions",
          className: "relative flex flex-col overflow-hidden",
          style: { height: `${2.25 * r}rem` },
          children: (0, t.jsx)(i.AnimatePresence, {
            initial: !1,
            mode: "popLayout",
            children: e.slice(0, r).map((e, i) => {
              var r;
              let p = n - e.at,
                g = s === e.cityId;
              return (0, t.jsxs)(
                a.motion.li,
                {
                  layout: "position",
                  ...{
                    initial: m ? { opacity: 0 } : { opacity: 0, y: -10 },
                    animate: {
                      opacity: 1,
                      y: 0,
                      transition: m ? { duration: 0.15 } : d,
                    },
                    exit: { opacity: 0, transition: u },
                    transition: { layout: m ? { duration: 0 } : c },
                  },
                  onPointerEnter: () => o(e.cityId),
                  onPointerLeave: () => o(null),
                  className: (0, l.cn)(
                    "flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-xs transition-colors duration-150",
                    g && "bg-muted",
                  ),
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "relative grid size-1.5 shrink-0 place-items-center",
                      children: (0, t.jsx)("span", {
                        className: (0, l.cn)(
                          "size-1.5 rounded-full transition-colors duration-500",
                          0 === i && p < 5 ? f : "bg-muted-foreground/40",
                        ),
                      }),
                    }),
                    (0, t.jsx)("span", {
                      className:
                        "shrink-0 rounded-full border border-border px-1.5 font-mono text-[11px] leading-4 text-muted-foreground",
                      children: e.countryCode,
                    }),
                    (0, t.jsx)("span", {
                      className: "shrink-0 font-medium text-foreground",
                      children: e.city,
                    }),
                    (0, t.jsxs)("span", {
                      className:
                        "min-w-0 flex-1 truncate text-muted-foreground",
                      children: [
                        (0, t.jsx)("span", {
                          className: "font-mono",
                          children: e.page,
                        }),
                        " ",
                        x.from,
                        " ",
                        e.referrer,
                      ],
                    }),
                    (0, t.jsx)("span", {
                      className:
                        "shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground",
                      children:
                        ((r = x.now),
                        p < 5
                          ? r
                          : p < 60
                            ? `${Math.floor(p)}s`
                            : `${Math.floor(p / 60)}m`),
                    }),
                  ],
                },
                e.id,
              );
            }),
          }),
        }),
      ],
    });
  }
  var b = e.i(886048),
    j = e.i(375775);
  function N({ from: e, to: i, suffix: n, className: r }) {
    let a = e > 0 ? Math.round(((i - e) / e) * 100) : 0,
      o = a >= 0,
      c = o ? j.ArrowUpRight : b.ArrowDownRight;
    return (0, t.jsxs)("span", {
      className: (0, l.cn)(
        "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
        r,
      ),
      children: [
        (0, t.jsxs)("span", {
          className: (0, l.cn)(
            "inline-flex items-center gap-0.5 rounded-full border px-1.5 font-mono text-[11px] leading-5 tabular-nums transition-colors duration-200",
            o
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
          ),
          children: [
            (0, t.jsx)(c, { "aria-hidden": !0, className: "size-3" }),
            (0, t.jsx)(s.NumberTicker, {
              value: Math.abs(a),
              duration: 0.4,
              startOnView: !1,
              animateOnMount: !1,
              suffix: "%",
            }),
          ],
        }),
        n,
      ],
    });
  }
  function w({
    values: e,
    tick: i,
    reduce: n,
    barClassName: r = "bg-emerald-500",
    restClassName: s = "bg-foreground/30",
    label: o,
    className: u,
  }) {
    let d = e.length,
      m = Math.max(1, ...e),
      x = Math.min(...e),
      f = Math.max(0, x - (m - x) * 0.6),
      p = 100 / d;
    return (0, t.jsx)("div", {
      role: "img",
      "aria-label": o,
      className: (0, l.cn)("relative h-10 w-full overflow-hidden", u),
      children: (0, t.jsx)(
        a.motion.div,
        {
          className: "flex h-full",
          style: { width: `${(d / (d - 1)) * 100}%` },
          initial: 0 !== i && !n && { x: "0%" },
          animate: { x: `-${p}%` },
          transition: c,
          children: e.map((e, i) =>
            (0, t.jsx)(
              "div",
              {
                className: "flex h-full items-end px-0.5",
                style: { width: `${p}%` },
                children: (0, t.jsx)(a.motion.div, {
                  className: (0, l.cn)("h-full w-full", i === d - 1 ? r : s),
                  style: { opacity: i === d - 1 ? 1 : 0.35 + (i / d) * 0.65 },
                  initial: !1,
                  animate: {
                    clipPath: `inset(${((1 - Math.max(0.1, (e - f) / Math.max(1, m - f))) * 100).toFixed(2)}% 0 0 0 round 999px)`,
                  },
                  transition: n ? { duration: 0 } : c,
                }),
              },
              i,
            ),
          ),
        },
        i,
      ),
    });
  }
  function k({
    total: e,
    minutes: i,
    minuteTick: n,
    running: r,
    reduce: c,
    labels: u,
    accentClassName: d,
  }) {
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-3",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            (0, t.jsx)("p", {
              className: "text-sm font-medium",
              children: u.title,
            }),
            (0, t.jsxs)("span", {
              className:
                "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
              children: [
                (0, t.jsxs)("span", {
                  className: "relative grid size-2 place-items-center",
                  children: [
                    r && !c
                      ? (0, t.jsx)(a.motion.span, {
                          "aria-hidden": !0,
                          className: (0, l.cn)(
                            "absolute size-2 rounded-full",
                            d,
                          ),
                          initial: { scale: 1, opacity: 0.6 },
                          animate: { scale: 2.6, opacity: 0 },
                          transition: {
                            duration: 1.4,
                            ease: o.EASE_OUT,
                            repeat: 1 / 0,
                          },
                        })
                      : null,
                    (0, t.jsx)("span", {
                      className: (0, l.cn)(
                        "size-2 rounded-full transition-colors duration-200",
                        r ? d : "bg-muted-foreground/50",
                      ),
                    }),
                  ],
                }),
                r ? u.live : u.paused,
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
          children: [
            (0, t.jsx)(s.NumberTicker, {
              value: e,
              locale: !0,
              duration: 0.5,
              startOnView: !1,
              animateOnMount: !1,
              className: "font-mono text-3xl font-medium tabular-nums",
            }),
            (0, t.jsx)("span", {
              className: "text-sm text-muted-foreground",
              children: u.visitors,
            }),
            (0, t.jsx)(N, { from: i[1] ?? e, to: e, suffix: u.delta }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-col gap-1.5",
          children: [
            (0, t.jsx)(w, {
              values: i,
              tick: n,
              reduce: c,
              barClassName: d,
              label: `${u.minutes}: ${i.slice(1).join(", ")}`,
            }),
            (0, t.jsxs)("div", {
              className:
                "flex justify-between text-[11px] text-muted-foreground",
              children: [
                (0, t.jsx)("span", { children: u.minutesStart }),
                (0, t.jsx)("span", { children: u.minutesEnd }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var C = e.i(387652),
    S = e.i(772328);
  let E = [
      "t.1 v.7 13.h 2k.1",
      "n.1 w.3 10.i 1t.2",
      "n.2 r.2 u.4 15.d 27.2 2h.9 2y.5",
      "j.1 l.3 p.1 r.1 u.6 16.b 26.1 2b.4 2g.f 2z.3",
      "6.f n.2 s.2 w.1 z.3 17.9 1u.7 29.1 2b.11",
      "1.3 5.r 10.4 17.5 1i.2 1t.7 22.1a",
      "6.o 11.2 18.2 1r.4 1w.1g",
      "6.5 d.g z.2 1q.5 1w.1 1y.16 36.2",
      "g.f z.5 1m.2 1r.1 1t.1 1w.13 35.2",
      "g.h y.7 1l.1 1r.17 34.2",
      "i.o 1n.1c",
      "k.j 15.2 1n.1c",
      "j.j 13.1 1o.a 21.3 26.s",
      "j.i 1l.5 1r.3 1v.3 22.3 26.q 2z.1",
      "j.g 1l.3 1v.1 1x.8 26.m 2u.1 2z.1",
      "k.f 1p.3 21.s 2v.1 2y.1",
      "l.d 1m.6 20.t",
      "n.8 1l.18",
      "m.1 o.4 x.1 1k.l 26.n",
      "p.3 1j.h 21.7 2b.h",
      "p.3 u.2 y.1 1j.i 22.6 2d.5 2j.5",
      "q.5 12.1 1j.i 22.5 2d.3 2k.4",
      "u.3 1j.j 23.2 2d.2 2l.4",
      "w.1 10.1 1j.k 25.1 2e.1 2l.1 2n.2",
      "y.6 1k.l 2e.2 2l.1 2n.1 2u.1",
      "z.6 1l.4 1q.f 2m.1 2r.1",
      "z.9 1s.c 2l.2 2q.2",
      "y.a 1s.b 2m.1 2p.4",
      "y.d 1s.a 2m.2 2p.2 2s.1 2v.1 2y.2",
      "x.g 1t.8 2z.4",
      "y.f 1t.9 2r.1 2u.1 2z.1 31.1",
      "z.d 1t.9",
      "z.d 1t.9 24.1 2u.4 30.1",
      "11.a 1s.9 23.2 2t.8",
      "11.a 1t.7 23.2 2r.b 37.1",
      "11.8 1t.7 23.1 2q.d",
      "11.7 1u.5 2q.e",
      "11.7 1u.5 2r.d",
      "11.6 1v.3 2r.3 2x.6",
      "10.5 2z.4 3a.1",
      "10.4 3b.1",
      "10.3 31.1 3a.1",
      "10.3 38.2",
      "z.4",
      "z.2",
      "10.2",
    ],
    M = null,
    A = new Intl.NumberFormat("en-US"),
    z = (e) => A.format(e),
    T = {
      title: "Right now",
      live: "Live",
      paused: "Paused",
      visitors: "visitors online",
      unit: "visitors",
      minutes: "Visitors per minute, last 30 min",
      minutesStart: "30 min ago",
      minutesEnd: "Now",
      delta: "vs 30 min ago",
      activity: "Latest arrivals",
      now: "now",
      from: "from",
      map: "Visitor locations",
      pages: "Pages",
      referrers: "Referrers",
      countries: "Countries",
      tabs: "Active visitors by",
      count: "Visitors",
      empty: "No one here right now",
    },
    $ = {
      pages: "bg-emerald-500/15 dark:bg-emerald-500/20",
      referrers: "bg-sky-500/15 dark:bg-sky-500/20",
      countries: "bg-amber-500/15 dark:bg-amber-500/20",
    },
    I = [
      { id: "home", label: "/", visitors: 31 },
      { id: "pricing", label: "/pricing", visitors: 22 },
      { id: "start", label: "/docs/getting-started", visitors: 18 },
      { id: "caching", label: "/blog/edge-caching", visitors: 15 },
      { id: "changelog", label: "/changelog", visitors: 12 },
      { id: "events", label: "/docs/api/events", visitors: 10 },
      { id: "signup", label: "/signup", visitors: 9 },
      { id: "about", label: "/about", visitors: 7 },
      { id: "careers", label: "/careers", visitors: 0 },
    ],
    R = [
      { id: "direct", label: "Direct", visitors: 38 },
      { id: "google", label: "google.com", visitors: 29 },
      { id: "hn", label: "news.ycombinator.com", visitors: 21 },
      { id: "github", label: "github.com", visitors: 14 },
      { id: "x", label: "x.com", visitors: 10 },
      { id: "reddit", label: "reddit.com", visitors: 7 },
      { id: "ddg", label: "duckduckgo.com", visitors: 5 },
      { id: "bluesky", label: "bsky.app", visitors: 0 },
    ],
    P = [
      {
        id: "seed-1",
        cityId: "ber",
        city: "Berlin",
        countryCode: "DE",
        page: "/pricing",
        referrer: "google.com",
        at: -3,
      },
      {
        id: "seed-2",
        cityId: "blr",
        city: "Bengaluru",
        countryCode: "IN",
        page: "/docs/getting-started",
        referrer: "github.com",
        at: -14,
      },
      {
        id: "seed-3",
        cityId: "sfo",
        city: "San Francisco",
        countryCode: "US",
        page: "/",
        referrer: "news.ycombinator.com",
        at: -27,
      },
    ],
    U = [
      96, 101, 99, 104, 110, 107, 112, 118, 115, 109, 113, 120, 126, 122, 117,
      121, 128, 131, 125, 119, 123, 127, 133, 129, 124, 120, 126, 130, 127, 124,
    ],
    O = [
      {
        id: "sfo",
        city: "San Francisco",
        country: "United States",
        countryCode: "US",
        lat: 37.77,
        lng: -122.42,
        visitors: 14,
      },
      {
        id: "nyc",
        city: "New York",
        country: "United States",
        countryCode: "US",
        lat: 40.71,
        lng: -74.01,
        visitors: 12,
      },
      {
        id: "aus",
        city: "Austin",
        country: "United States",
        countryCode: "US",
        lat: 30.27,
        lng: -97.74,
        visitors: 0,
      },
      {
        id: "yyz",
        city: "Toronto",
        country: "Canada",
        countryCode: "CA",
        lat: 43.65,
        lng: -79.38,
        visitors: 6,
      },
      {
        id: "mex",
        city: "Mexico City",
        country: "Mexico",
        countryCode: "MX",
        lat: 19.43,
        lng: -99.13,
        visitors: 4,
      },
      {
        id: "gru",
        city: "São Paulo",
        country: "Brazil",
        countryCode: "BR",
        lat: -23.55,
        lng: -46.63,
        visitors: 7,
      },
      {
        id: "eze",
        city: "Buenos Aires",
        country: "Argentina",
        countryCode: "AR",
        lat: -34.6,
        lng: -58.38,
        visitors: 3,
      },
      {
        id: "lhr",
        city: "London",
        country: "United Kingdom",
        countryCode: "GB",
        lat: 51.51,
        lng: -0.13,
        visitors: 13,
      },
      {
        id: "ber",
        city: "Berlin",
        country: "Germany",
        countryCode: "DE",
        lat: 52.52,
        lng: 13.4,
        visitors: 9,
      },
      {
        id: "cdg",
        city: "Paris",
        country: "France",
        countryCode: "FR",
        lat: 48.86,
        lng: 2.35,
        visitors: 6,
      },
      {
        id: "mad",
        city: "Madrid",
        country: "Spain",
        countryCode: "ES",
        lat: 40.42,
        lng: -3.7,
        visitors: 0,
      },
      {
        id: "arn",
        city: "Stockholm",
        country: "Sweden",
        countryCode: "SE",
        lat: 59.33,
        lng: 18.07,
        visitors: 3,
      },
      {
        id: "los",
        city: "Lagos",
        country: "Nigeria",
        countryCode: "NG",
        lat: 6.52,
        lng: 3.38,
        visitors: 4,
      },
      {
        id: "nbo",
        city: "Nairobi",
        country: "Kenya",
        countryCode: "KE",
        lat: -1.29,
        lng: 36.82,
        visitors: 2,
      },
      {
        id: "cpt",
        city: "Cape Town",
        country: "South Africa",
        countryCode: "ZA",
        lat: -33.92,
        lng: 18.42,
        visitors: 0,
      },
      {
        id: "dxb",
        city: "Dubai",
        country: "United Arab Emirates",
        countryCode: "AE",
        lat: 25.2,
        lng: 55.27,
        visitors: 4,
      },
      {
        id: "blr",
        city: "Bengaluru",
        country: "India",
        countryCode: "IN",
        lat: 12.97,
        lng: 77.59,
        visitors: 11,
      },
      {
        id: "sin",
        city: "Singapore",
        country: "Singapore",
        countryCode: "SG",
        lat: 1.35,
        lng: 103.82,
        visitors: 6,
      },
      {
        id: "cgk",
        city: "Jakarta",
        country: "Indonesia",
        countryCode: "ID",
        lat: -6.2,
        lng: 106.85,
        visitors: 0,
      },
      {
        id: "hnd",
        city: "Tokyo",
        country: "Japan",
        countryCode: "JP",
        lat: 35.68,
        lng: 139.65,
        visitors: 10,
      },
      {
        id: "icn",
        city: "Seoul",
        country: "South Korea",
        countryCode: "KR",
        lat: 37.57,
        lng: 126.98,
        visitors: 5,
      },
      {
        id: "syd",
        city: "Sydney",
        country: "Australia",
        countryCode: "AU",
        lat: -33.87,
        lng: 151.21,
        visitors: 5,
      },
      {
        id: "akl",
        city: "Auckland",
        country: "New Zealand",
        countryCode: "NZ",
        lat: -36.85,
        lng: 174.76,
        visitors: 0,
      },
    ],
    F = (e) => e.map((e) => ({ ...e, pulse: 0 })),
    L = (e) => [e[0] ?? 0, ...e];
  var B = e.i(957618);
  let D = (0, n.createContext)(null);
  function _() {
    let e = (0, n.useContext)(D);
    if (!e) throw Error("DotMap parts must be inside DotMap");
    return e;
  }
  function V({ radius: e = 0.26, opacity: i = 0.4, className: r }) {
    let { landColor: s, reduce: c } = _(),
      u = (0, n.useMemo)(
        () =>
          (function () {
            if (M) return M;
            let e = [];
            return (
              E.forEach((t, i) => {
                for (let n of t.split(" ")) {
                  let [t, r] = n.split(".").map((e) => Number.parseInt(e, 36));
                  for (let n = 0; n < r; n++) e.push({ x: t + n, y: i });
                }
              }),
              (M = e),
              e
            );
          })()
            .map(
              ({ x: t, y: i }) =>
                `M${t - e} ${i}a${e} ${e} 0 1 0 ${2 * e} 0a${e} ${e} 0 1 0 ${-(2 * e)} 0`,
            )
            .join(""),
        [e],
      );
    return (0, t.jsx)("svg", {
      viewBox: "-0.5 -0.5 120 46",
      className: (0, l.cn)("absolute inset-0 size-full", r),
      "aria-hidden": "true",
      children: (0, t.jsx)(a.motion.path, {
        d: u,
        fill: s,
        initial: !c && { opacity: 0 },
        animate: { opacity: i },
        transition: { duration: 0.6, ease: o.EASE_OUT },
      }),
    });
  }
  var q = e.i(824524);
  let K = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  function H({ pingDuration: e = 1.6, pingScale: n = 3.2, className: r }) {
    let {
      placed: s,
      active: c,
      setActive: u,
      rovingId: d,
      setFocusId: m,
      reduce: x,
      canHover: f,
      tooltipId: p,
      markerColor: g,
      unit: h,
      formatValue: y,
    } = _();
    return (0, t.jsx)("div", {
      className: (0, l.cn)("pointer-events-none absolute inset-0", r),
      children: (0, t.jsx)(i.AnimatePresence, {
        children: s.map((i, r) => {
          let l = i.color ?? g,
            v = c?.id === i.id,
            b = null !== c && !v;
          return (0, t.jsxs)(
            a.motion.span,
            {
              className: "absolute size-0",
              style: {
                left: `${i.left}%`,
                top: `${i.top}%`,
                zIndex: v ? 2 : 1,
              },
              initial: { opacity: 0 },
              animate: { opacity: b ? 0.45 : 1 },
              exit: {
                opacity: 0,
                transition: { duration: 0.3, ease: o.EASE_IN },
              },
              transition: { duration: 0.22, ease: o.EASE_OUT },
              children: [
                x
                  ? null
                  : (0, t.jsx)(
                      a.motion.span,
                      {
                        "aria-hidden": !0,
                        className:
                          "absolute top-0 left-0 block rounded-full border-2",
                        style: {
                          width: i.size,
                          height: i.size,
                          marginLeft: -i.size / 2,
                          marginTop: -i.size / 2,
                          borderColor: l,
                        },
                        initial: { scale: 1, opacity: 0.7 },
                        animate: { scale: n, opacity: 0 },
                        transition: { duration: e, ease: o.EASE_OUT },
                      },
                      String(i.pulse ?? "rest"),
                    ),
                (0, t.jsx)(q.Button, {
                  variant: "plain",
                  "data-dot-marker": i.id,
                  "aria-label": [
                    i.label,
                    i.meta,
                    void 0 !== i.value ? `${y(i.value)} ${h}` : null,
                  ]
                    .filter(Boolean)
                    .join(", "),
                  "aria-describedby": v ? p : void 0,
                  "aria-pressed": v,
                  tabIndex: i.id === d ? 0 : -1,
                  onPointerEnter: f ? () => u(i.id) : void 0,
                  onPointerLeave: f ? () => u(null) : void 0,
                  onFocus: () => {
                    (m(i.id), u(i.id));
                  },
                  onBlur: () => u(null),
                  onClick: () => u(i.id),
                  onKeyDown: (e) =>
                    ((e, t) => {
                      if ("Escape" === e.key) return void u(null);
                      let i = K[e.key],
                        n =
                          "Home" === e.key
                            ? 0
                            : "End" === e.key
                              ? s.length - 1
                              : i
                                ? (t + i + s.length) % s.length
                                : null;
                      if (null === n) return;
                      e.preventDefault();
                      let r = e.currentTarget.closest("[data-dot-map]");
                      r?.querySelector(
                        `[data-dot-marker="${s[n].id}"]`,
                      )?.focus();
                    })(e, r),
                  whileHover: void 0,
                  whileTap: void 0,
                  className:
                    "pointer-events-auto absolute top-0 left-0 -mt-4 -ml-4 grid size-8 place-items-center",
                  children: (0, t.jsx)(a.motion.span, {
                    "aria-hidden": !0,
                    className:
                      "block rounded-full outline-2 outline-background",
                    style: { width: i.size, height: i.size, background: l },
                    initial: !x && { scale: 0 },
                    animate: { scale: v && !x ? 1.4 : 1 },
                    transition: { duration: 0.22, ease: o.EASE_OUT },
                  }),
                }),
              ],
            },
            i.id,
          );
        }),
      }),
    });
  }
  function G({ children: e, className: n }) {
    let { active: r, tooltipId: a, reduce: s, unit: l, formatValue: o } = _();
    return (0, t.jsx)(i.AnimatePresence, {
      children: r
        ? (0, t.jsx)(
            J,
            {
              marker: r,
              id: a,
              reduce: s,
              className: n,
              children:
                "function" == typeof e
                  ? e(r)
                  : (e ??
                    (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)("span", {
                          className: "font-medium",
                          children: r.label,
                        }),
                        r.meta
                          ? (0, t.jsx)("span", {
                              className: "text-background/60",
                              children: r.meta,
                            })
                          : null,
                        void 0 !== r.value
                          ? (0, t.jsxs)("span", {
                              className: "font-mono tabular-nums",
                              children: [o(r.value), " ", l],
                            })
                          : null,
                      ],
                    })),
            },
            r.id,
          )
        : null,
    });
  }
  function J({ marker: e, id: i, reduce: n, className: r, children: s }) {
    let c = e.left > 60,
      u = e.size / 2 + 10;
    return (0, t.jsx)("div", {
      className: "pointer-events-none absolute z-10 size-0",
      style: { left: `${e.left}%`, top: `${e.top}%` },
      children: (0, t.jsx)(a.motion.div, {
        id: i,
        role: "tooltip",
        className: (0, l.cn)(
          "absolute top-0 flex w-max max-w-48 -translate-y-1/2 flex-col gap-0.5 rounded-xl bg-foreground px-2.5 py-1.5 text-xs text-background",
          r,
        ),
        style: c ? { right: u } : { left: u },
        initial: { opacity: 0, x: n ? 0 : c ? 4 : -4 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, transition: { duration: 0.12, ease: o.EASE_IN } },
        transition: { duration: 0.18, ease: o.EASE_OUT },
        children: s,
      }),
    });
  }
  function Z({ children: e, className: i, label: r = "World map", ...a }) {
    let s = (function ({
      markers: e = [],
      activeId: t,
      defaultActiveId: i = null,
      onActiveChange: r,
      landColor: a = "var(--muted-foreground)",
      markerColor: s = "#10b981",
      markerSize: l = [6, 12],
      unit: o = "visitors",
      formatValue: c = z,
    }) {
      let u = (0, S.useReducedMotion)() ?? !1,
        d = (0, B.useHoverCapable)(),
        m = (0, n.useId)(),
        [x, f] = (0, n.useState)(i),
        p = void 0 === t ? x : t,
        [g, h] = l,
        y = (0, n.useMemo)(() => {
          let t = Math.max(1, ...e.map((e) => e.value ?? 0));
          return e
            .map((e) => {
              var i;
              let { x: n, y: r } =
                  ((i = e.lat),
                  {
                    x: (((((e.lng - -180) % 360) + 360) % 360) / 360) * 120,
                    y: Math.min(45, Math.max(0, (81 - i) / 3)),
                  }),
                a = Math.sqrt(Math.max(0, e.value ?? 0) / t);
              return {
                ...e,
                left: ((n + 0.5) / 120) * 100,
                top: ((r + 0.5) / 46) * 100,
                size: g + (h - g) * a,
              };
            })
            .sort((e, t) => e.left - t.left || e.top - t.top);
        }, [e, g, h]),
        v = y.find((e) => e.id === p) ?? null,
        b = (0, n.useCallback)(
          (e) => {
            (void 0 === t && f(e), r?.(e));
          },
          [t, r],
        ),
        [j, N] = (0, n.useState)(null),
        w = (v?.id ?? y.find((e) => e.id === j)?.id ?? y[0]?.id) || null;
      return {
        placed: y,
        active: v,
        setActive: b,
        rovingId: w,
        setFocusId: N,
        reduce: u,
        canHover: d,
        tooltipId: m,
        landColor: a,
        markerColor: s,
        unit: o,
        formatValue: c,
      };
    })(a);
    return (0, t.jsx)(D.Provider, {
      value: s,
      children: (0, t.jsx)("figure", {
        "data-dot-map": "",
        "aria-label": r,
        className: (0, l.cn)("relative w-full", i),
        style: { aspectRatio: "120 / 46" },
        children:
          void 0 === e
            ? (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsx)(V, {}),
                  (0, t.jsx)(H, {}),
                  (0, t.jsx)(G, {}),
                ],
              })
            : e,
      }),
    });
  }
  function W({
    cities: e,
    color: i,
    label: r,
    unit: a,
    formatValue: s,
    activeId: l,
    onActiveChange: o,
  }) {
    let c = (0, n.useMemo)(
      () =>
        e
          .filter((e) => e.visitors > 0)
          .map((e) => ({
            id: e.id,
            lat: e.lat,
            lng: e.lng,
            label: e.city,
            meta: e.country,
            value: e.visitors,
            pulse: e.pulse,
          })),
      [e],
    );
    return (0, t.jsxs)(Z, {
      markers: c,
      activeId: l,
      onActiveChange: o,
      markerColor: i,
      markerSize: [5, 11],
      unit: a,
      formatValue: s,
      label: r,
      children: [
        (0, t.jsx)(V, { opacity: 0.4 }),
        (0, t.jsx)(H, {}),
        (0, t.jsx)(G, {
          children: (e) =>
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("span", {
                  className: "font-medium",
                  children: e.label,
                }),
                (0, t.jsx)("span", {
                  className: "text-background/60",
                  children: e.meta,
                }),
                (0, t.jsxs)("span", {
                  className:
                    "inline-flex items-center gap-1.5 font-mono tabular-nums",
                  children: [
                    (0, t.jsx)("span", {
                      "aria-hidden": !0,
                      className: "size-1.5 rounded-full",
                      style: { background: i },
                    }),
                    s(e.value ?? 0),
                    " ",
                    a,
                  ],
                }),
              ],
            }),
        }),
      ],
    });
  }
  function X({
    cities: e = O,
    pages: i = I,
    referrers: r = R,
    minutes: s = U,
    events: o = P,
    maxEvents: c = 3,
    live: u = !0,
    intervalMs: d = 1600,
    ticksPerMinute: x = 6,
    maxRows: f = 5,
    tab: p,
    defaultTab: b = "pages",
    onTabChange: j,
    accentColor: N = "#10b981",
    accentClassName: w = "bg-emerald-500",
    barClassNames: E,
    formatValue: M = z,
    labels: A,
    className: B,
  }) {
    let D = { ...T, ...A },
      _ = (0, S.useReducedMotion)() ?? !1,
      V = (0, n.useRef)(null),
      q = (0, C.useInView)(V, { amount: 0.2 }),
      [K, H] = (0, n.useState)(!1),
      [G, J] = (0, n.useState)(null),
      [Z, Y] = (0, n.useState)(b),
      Q = u && q && !_ && !K,
      ee = (function ({
        cities: e,
        pages: t,
        referrers: i,
        minutes: r,
        events: a,
        maxEvents: s,
        active: l,
        intervalMs: o,
        ticksPerMinute: c,
      }) {
        let u,
          [d, m] = (0, n.useState)(() => ({
            cities: F(e),
            pages: t,
            referrers: i,
            minutes: L(r),
            events: a,
            minuteTick: 0,
            clock: 0,
          })),
          x = [e, t, i, r, a],
          [f, p] = (0, n.useState)(x);
        x.some((e, t) => e !== f[t]) &&
          (p(x),
          m({
            cities: F(e),
            pages: t,
            referrers: i,
            minutes: L(r),
            events: a,
            minuteTick: 0,
            clock: 0,
          }));
        let g = e.reduce((e, t) => e + t.visitors, 0),
          v = (0, n.useRef)(0),
          b = (0, n.useRef)(0),
          j = (0, n.useRef)(
            ((u = 7),
            () => {
              let e = Math.imul((u = (u + 0x6d2b79f5) | 0) ^ (u >>> 15), 1 | u);
              return (
                (((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e) ^
                  (e >>> 14)) >>>
                  0) /
                0x100000000
              );
            }),
          );
        (0, n.useEffect)(() => {
          if (!l) return;
          let e = window.setInterval(() => {
            let [e, t, i, n] = [1, 2, 3, 4].map(() => j.current());
            v.current += 1;
            let r = v.current % c == 0,
              a = `live-${b.current++}`;
            m((l) => {
              let c = l.cities.reduce((e, t) => e + t.visitors, 0),
                u = e < (c < 0.9 * g ? 0.7 : c > 1.12 * g ? 0.3 : 0.52),
                d = u ? 1 : -1,
                m = u ? (e) => e.visitors + 1.5 : (e) => e.visitors,
                x = h(l.cities, m, t);
              if (x < 0) return l;
              let f = h(l.pages, m, i),
                p = h(l.referrers, m, n),
                v = l.clock + o / 1e3,
                b = l.cities[x],
                j =
                  u && f >= 0 && p >= 0
                    ? [
                        {
                          id: a,
                          cityId: b.id,
                          city: b.city,
                          countryCode: b.countryCode,
                          page: l.pages[f].label,
                          referrer: l.referrers[p].label,
                          at: v,
                        },
                        ...l.events,
                      ].slice(0, s)
                    : l.events,
                N = Math.max(0, c + d);
              return {
                cities: l.cities.map((e, t) =>
                  t === x
                    ? {
                        ...e,
                        visitors: Math.max(0, e.visitors + d),
                        pulse: u ? e.pulse + 1 : e.pulse,
                      }
                    : e,
                ),
                pages: y(l.pages, f, d),
                referrers: y(l.referrers, p, d),
                minutes: r
                  ? [...l.minutes.slice(1), N]
                  : [...l.minutes.slice(0, -1), N],
                events: j,
                minuteTick: r ? l.minuteTick + 1 : l.minuteTick,
                clock: v,
              };
            });
          }, o);
          return () => window.clearInterval(e);
        }, [l, g, o, s, c]);
        let N = d.cities.reduce((e, t) => e + t.visitors, 0),
          w = (0, n.useMemo)(() => {
            let e = new Map();
            for (let t of d.cities) {
              let i = e.get(t.countryCode);
              i
                ? (i.visitors += t.visitors)
                : e.set(t.countryCode, {
                    id: t.countryCode,
                    label: t.country,
                    code: t.countryCode,
                    visitors: t.visitors,
                  });
            }
            return [...e.values()];
          }, [d.cities]);
        return { ...d, countries: w, total: N };
      })({
        cities: e,
        pages: i,
        referrers: r,
        minutes: s,
        events: o,
        maxEvents: Math.max(1, c),
        active: Q,
        intervalMs: d,
        ticksPerMinute: x,
      });
    return (0, t.jsx)("div", {
      ref: V,
      className: (0, l.cn)(
        "@container mx-auto w-full max-w-4xl rounded-2xl border border-border bg-background",
        B,
      ),
      children: (0, t.jsxs)("div", {
        className: "grid @2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]",
        children: [
          (0, t.jsxs)("div", {
            className: "flex min-w-0 flex-col gap-4 p-4",
            children: [
              (0, t.jsx)(a.motion.div, {
                ...m(_, 0),
                children: (0, t.jsx)(k, {
                  total: ee.total,
                  minutes: ee.minutes,
                  minuteTick: ee.minuteTick,
                  running: Q,
                  reduce: _,
                  labels: D,
                  accentClassName: w,
                }),
              }),
              (0, t.jsx)(a.motion.div, {
                ...m(_, 1),
                className: "my-auto",
                children: (0, t.jsx)(W, {
                  cities: ee.cities,
                  color: N,
                  label: D.map,
                  unit: D.unit,
                  formatValue: M,
                  activeId: G,
                  onActiveChange: J,
                }),
              }),
            ],
          }),
          (0, t.jsxs)(a.motion.div, {
            ...m(_, 2),
            className:
              "flex min-w-0 flex-col gap-3 border-border border-t p-4 @2xl:border-t-0 @2xl:border-l",
            children: [
              (0, t.jsx)(g, {
                rows: {
                  pages: ee.pages,
                  referrers: ee.referrers,
                  countries: ee.countries,
                },
                tab: p ?? Z,
                onTabChange: (e) => {
                  (void 0 === p && Y(e), j?.(e));
                },
                maxRows: f,
                reduce: _,
                labels: D,
                barClassNames: { ...$, ...E },
                onPauseChange: H,
              }),
              c > 0
                ? (0, t.jsx)("div", {
                    className: "mt-auto border-border border-t pt-3",
                    children: (0, t.jsx)(v, {
                      events: ee.events,
                      clock: ee.clock,
                      maxEvents: c,
                      activeCityId: G,
                      onActiveCityChange: J,
                      reduce: _,
                      labels: D,
                      accentClassName: w,
                      onPauseChange: H,
                    }),
                  })
                : null,
            ],
          }),
        ],
      }),
    });
  }
  ((Z.Land = V),
    (Z.Markers = H),
    (Z.Tooltip = G),
    e.s(
      [
        "RealtimeVisitorsLivePreview",
        0,
        function () {
          return (0, t.jsx)("div", {
            className: "w-full px-4 py-10",
            children: (0, t.jsx)(X, {}),
          });
        },
      ],
      391119,
    ));
}
