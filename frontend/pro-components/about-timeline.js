// Module 123029
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(768877),
    a = e.i(128276),
    i = e.i(831458),
    n = e.i(656582),
    r = e.i(364569),
    l = e.i(532181),
    o = e.i(772328),
    d = e.i(824524),
    m = e.i(308568),
    c = e.i(237581),
    x = e.i(647163),
    u = e.i(96398);
  e.i(920636);
  var h = e.i(709120);
  e.i(30881);
  var p = e.i(434980),
    f = e.i(791557);
  let g = [
      {
        icon: a.Compass,
        title: "Craft over noise",
        body: "We sweat the details others skip: motion, timing, and the small interactions that make software feel alive.",
      },
      {
        icon: n.HeartHandshake,
        title: "Customers first",
        body: "Every roadmap call starts with the people using the product. We build with them, not just for them.",
      },
      {
        icon: r.Zap,
        title: "Ship, then sharpen",
        body: "We move fast and refine in the open. Small focused releases beat big risky ones, every time.",
      },
    ],
    b = [
      f.TEAM_PHOTOS.ana,
      f.TEAM_PHOTOS.dev,
      f.TEAM_PHOTOS.lior,
      f.TEAM_PHOTOS.kenji,
      f.TEAM_PHOTOS.noa,
    ],
    j = [
      { value: 14, suffix: "k+", label: "Teams building", sub: "worldwide" },
      {
        value: 92,
        suffix: "+",
        label: "Countries reached",
        sub: "and counting",
      },
      { value: 60, suffix: "", label: "Teammates", sub: "nine time zones" },
      {
        value: 8,
        suffix: "yrs",
        label: "Shipping since 2018",
        sub: "in the open",
      },
    ],
    w = [
      {
        name: "Priya Nair",
        role: "Co-founder & CEO",
        image: (0, f.teamPortrait)(f.TEAM_PHOTOS.ana, 640),
      },
      {
        name: "Marcus Vale",
        role: "Co-founder & CTO",
        image: (0, f.teamPortrait)(f.TEAM_PHOTOS.dev, 640),
      },
      {
        name: "Lena Ortiz",
        role: "Head of Design",
        image: (0, f.teamPortrait)(f.TEAM_PHOTOS.lior, 640),
      },
      {
        name: "Theo Park",
        role: "Head of Engineering",
        image: (0, f.teamPortrait)(f.TEAM_PHOTOS.kenji, 640),
      },
    ];
  e.s(
    [
      "AboutStory",
      0,
      function ({ brand: e = "beUI", className: a }) {
        let n = (0, o.useReducedMotion)(),
          r = (e = 0) =>
            n
              ? { initial: !1 }
              : {
                  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
                  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                  viewport: { once: !0, margin: "-80px" },
                  transition: { duration: 0.6, ease: c.EASE_OUT, delay: e },
                };
        return (0, t.jsxs)("div", {
          className: (0, x.cn)("w-full", a),
          children: [
            (0, t.jsx)("section", {
              className: "w-full px-4 pt-20 sm:px-8",
              children: (0, t.jsxs)("div", {
                className: "mx-auto w-full max-w-6xl",
                children: [
                  (0, t.jsxs)("div", {
                    className: "mx-auto max-w-3xl text-center",
                    children: [
                      (0, t.jsxs)(l.motion.span, {
                        ...r(),
                        className:
                          "inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 font-medium text-muted-foreground text-xs",
                        children: ["About ", e],
                      }),
                      (0, t.jsx)(m.TextReveal, {
                        as: "h1",
                        text: [
                          "We build the motion layer",
                          "modern teams ship with.",
                        ],
                        split: "word",
                        blur: 10,
                        className:
                          "mt-6 text-balance font-sans text-foreground leading-[1.05] text-3xl md:text-4xl font-medium",
                      }),
                      (0, t.jsxs)(l.motion.p, {
                        ...r(0.12),
                        className:
                          "mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-8",
                        children: [
                          e,
                          " started with a simple frustration: great products deserve great motion, but it's the first thing teams cut for time. So we made it copy-paste easy.",
                        ],
                      }),
                      (0, t.jsxs)(l.motion.div, {
                        ...r(0.18),
                        className:
                          "mt-8 flex flex-wrap items-center justify-center gap-3",
                        children: [
                          (0, t.jsxs)(d.ButtonLink, {
                            href: "#",
                            size: "lg",
                            className: "rounded-full h-9",
                            children: [
                              "Join the team",
                              (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                            ],
                          }),
                          (0, t.jsx)(d.ButtonLink, {
                            href: "#",
                            variant: "secondary",
                            size: "lg",
                            className: "rounded-full h-9",
                            children: "Our story",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)(l.motion.div, {
                    ...r(0.1),
                    className:
                      "mt-16 grid gap-3 sm:grid-cols-3 sm:grid-rows-2 sm:[height:24rem]",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "relative overflow-hidden rounded-3xl border border-border sm:col-span-2 sm:row-span-2",
                        children: [
                          (0, t.jsx)(u.Grainient, {
                            className: "absolute inset-0",
                            color1: "#dfe9a6",
                            color2: "#6fb389",
                            color3: "#cf9a5c",
                            grainAmount: 0.09,
                            contrast: 1.15,
                            zoom: 0.8,
                          }),
                          (0, t.jsxs)("div", {
                            className:
                              "relative flex h-full min-h-44 flex-col justify-end p-7",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "font-sans text-2xl text-white sm:text-3xl",
                                children: "Remote-first, craft-obsessed",
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-1 max-w-sm text-sm text-white/80",
                                children:
                                  "A small team across nine time zones, shipping in the open.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "flex flex-col justify-between rounded-3xl border border-border p-6",
                        children: [
                          (0, t.jsx)("div", {
                            className: "flex -space-x-2.5",
                            children: b.map((e) =>
                              (0, t.jsx)(
                                "img",
                                {
                                  src: (0, f.teamPortrait)(e, 96),
                                  alt: "",
                                  "aria-hidden": !0,
                                  className:
                                    "size-9 rounded-full bg-muted object-cover ring-2 ring-background",
                                },
                                e,
                              ),
                            ),
                          }),
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("p", {
                                className: "font-medium text-foreground",
                                children: "A senior crew",
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-0.5 text-muted-foreground text-sm",
                                children:
                                  "Designers and engineers who've shipped at scale.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "flex flex-col justify-between rounded-3xl border border-border p-6",
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "grid size-10 place-items-center rounded-full bg-accent/15 text-accent",
                            children: (0, t.jsx)(i.Flag, {
                              className: "size-5",
                            }),
                          }),
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("p", {
                                className: "font-sans text-3xl text-foreground",
                                children: "Est. 2018",
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-0.5 text-muted-foreground text-sm",
                                children: "Building in the open ever since.",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-20 grid gap-12 lg:grid-cols-2 lg:gap-16",
                    children: [
                      (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)(l.motion.h2, {
                            ...r(),
                            className:
                              "text-balance font-sans text-foreground leading-tight text-4xl font-medium",
                            children:
                              "Our mission is to make premium feel default.",
                          }),
                          (0, t.jsx)(l.motion.p, {
                            ...r(0.08),
                            className:
                              "mt-5 text-pretty text-muted-foreground leading-8",
                            children:
                              "For too long, the polish that makes products feel premium lived only inside a handful of well-funded design teams. We're changing that by packaging the motion, the timing, and the taste into source you own and ship the same day.",
                          }),
                          (0, t.jsx)(l.motion.p, {
                            ...r(0.14),
                            className:
                              "mt-4 text-pretty text-muted-foreground leading-8",
                            children:
                              "No black-box dependencies, no lock-in. Just thoughtful components, built to be read, tweaked, and made yours.",
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className: "flex flex-col gap-4",
                        children: g.map((e, s) =>
                          (0, t.jsxs)(
                            l.motion.div,
                            {
                              ...r(0.08 * s),
                              className:
                                "flex gap-4 rounded-3xl border border-border p-5",
                              children: [
                                (0, t.jsx)("span", {
                                  className:
                                    "grid size-11 shrink-0 place-items-center rounded-full bg-accent/15 text-accent",
                                  children: (0, t.jsx)(e.icon, {
                                    className: "size-5",
                                  }),
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("h3", {
                                      className: "font-medium text-foreground",
                                      children: e.title,
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-1 text-muted-foreground text-sm leading-6",
                                      children: e.body,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.title,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, t.jsx)(h.StatsBand, {
              eyebrow: "By the numbers",
              title: "Trusted by teams who care about craft.",
              stats: j,
            }),
            (0, t.jsx)(p.TeamGrid, {
              eyebrow: "Team",
              title: "The people behind it.",
              subtext:
                "Designers and engineers who've shipped at the companies you know, now building in the open.",
              members: w,
            }),
            (0, t.jsx)("section", {
              className: "w-full px-4 py-20 sm:px-8",
              children: (0, t.jsx)("div", {
                className: "mx-auto w-full max-w-6xl",
                children: (0, t.jsxs)(l.motion.div, {
                  ...r(),
                  className:
                    "flex flex-col items-center gap-5 rounded-3xl border border-border p-10 text-center sm:p-16",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "inline-flex items-center rounded-full border border-border px-3.5 py-1.5 font-medium text-muted-foreground text-xs",
                      children: "Careers",
                    }),
                    (0, t.jsx)("h2", {
                      className:
                        "max-w-xl text-balance font-sans text-foreground text-4xl font-medium",
                      children: "Want to build the future of motion with us?",
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "max-w-md text-pretty text-muted-foreground leading-7",
                      children:
                        "We're hiring across design and engineering, fully remote. Come help us make premium the default.",
                    }),
                    (0, t.jsxs)("div", {
                      className:
                        "mt-2 flex flex-wrap items-center justify-center gap-3",
                      children: [
                        (0, t.jsxs)(d.ButtonLink, {
                          href: "#",
                          size: "lg",
                          className: "rounded-full h-9",
                          children: [
                            "See open roles",
                            (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                          ],
                        }),
                        (0, t.jsx)(d.ButtonLink, {
                          href: "#",
                          variant: "secondary",
                          size: "lg",
                          className: "rounded-full h-9",
                          children: "Say hello",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          ],
        });
      },
    ],
    558376,
  );
  var y = e.i(689664),
    v = e.i(387652),
    N = e.i(271645),
    T = e.i(18391);
  let k = [
      {
        year: "2018",
        title: "Two people, one repo",
        body: "Started as a side project: a handful of motion components we kept copying between client builds.",
      },
      {
        year: "2020",
        title: "Open-sourced the core",
        body: "Released the free library. It hit the front page and the issues started pouring in, in a good way.",
      },
      {
        year: "2023",
        title: "Went premium",
        body: "Launched the private registry so teams could install polished blocks and templates the same day.",
      },
      {
        year: "2026",
        title: "A platform, not a package",
        body: "Now thousands of teams ship with our blocks, templates, and agent primitives across nine time zones.",
      },
    ],
    O = [
      { value: 14, suffix: "k+", label: "Teams building", sub: "worldwide" },
      {
        value: 92,
        suffix: "+",
        label: "Countries reached",
        sub: "and counting",
      },
      { value: 60, suffix: "", label: "Teammates", sub: "nine time zones" },
      {
        value: 8,
        suffix: "yrs",
        label: "Shipping since 2018",
        sub: "in the open",
      },
    ],
    A = [
      {
        name: "Priya Nair",
        role: "Co-founder & CEO",
        bio: "Sets the vision and keeps the bar absurdly high. Ex-design systems lead.",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=75&w=720&h=960",
      },
      {
        name: "Marcus Vale",
        role: "Co-founder & CTO",
        bio: "Owns the registry and runtime. Believes motion is a feature, not a finish.",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=75&w=720&h=960",
      },
      {
        name: "Lena Ortiz",
        role: "Head of Design",
        bio: "Crafts every spring and easing curve until it feels physical.",
        image:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&fm=webp&q=75&w=720&h=960",
      },
      {
        name: "Theo Park",
        role: "Head of Engineering",
        bio: "Performance obsessive. Ships 60fps or doesn't ship at all.",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&fm=webp&q=75&w=720&h=960",
      },
    ],
    S = [
      { year: "2018", label: "First commit pushed" },
      { year: "2020", label: "Open-sourced the core" },
      { year: "2023", label: "Premium registry launched" },
      { year: "2026", label: "10k+ teams shipping" },
    ];
  function z({ reduce: e }) {
    let s = (0, N.useRef)(null),
      a = (0, v.useInView)(s, { margin: "-10% 0px" }),
      i = !!e || !a,
      n = (function (e) {
        let [t, s] = (0, N.useState)(0);
        return (
          (0, N.useEffect)(() => {
            if (e) return;
            let t = setInterval(() => s((e) => e + 1), 5200);
            return () => clearInterval(t);
          }, [e, 5200]),
          t
        );
      })(i);
    return (0, t.jsxs)("div", {
      ref: s,
      className: "relative grid h-full place-items-center p-7",
      children: [
        (0, t.jsx)(u.Grainient, {
          className: "absolute inset-0",
          color1: "#cfe0fb",
          color2: "#5b8def",
          color3: "#2f5fb0",
          grainAmount: 0.09,
          contrast: 1.15,
          zoom: 0.85,
        }),
        (0, t.jsxs)("div", {
          className:
            "relative w-full max-w-[19rem] rounded-2xl border border-white/10 bg-background p-4 backdrop-blur-md",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between",
              children: [
                (0, t.jsx)("span", {
                  className: "font-medium font-mono text-white text-xs",
                  children: "shipping in the open",
                }),
                (0, t.jsxs)("span", {
                  className: "flex items-center gap-1.5 text-xs text-white/60",
                  children: [
                    (0, t.jsx)("span", {
                      className: "size-1.5 rounded-full bg-emerald-400",
                    }),
                    "live",
                  ],
                }),
              ],
            }),
            (0, t.jsx)(
              l.motion.div,
              {
                className: "mt-3.5 flex flex-col gap-3",
                children: S.map((e, s) =>
                  (0, t.jsxs)(
                    l.motion.div,
                    {
                      ...(i
                        ? {}
                        : {
                            initial: { opacity: 0, y: 6 },
                            animate: { opacity: 1, y: 0 },
                            transition: {
                              duration: 0.3,
                              ease: c.EASE_OUT,
                              delay: 0.2 + 0.55 * s,
                            },
                          }),
                      className: "flex items-center gap-2.5",
                      children: [
                        (0, t.jsx)(l.motion.span, {
                          ...(i
                            ? {}
                            : {
                                initial: { scale: 0.5, opacity: 0 },
                                animate: { scale: 1, opacity: 1 },
                                transition: {
                                  ...c.SPRING_BOUNCE,
                                  delay: 0.35 + 0.55 * s,
                                },
                              }),
                          className:
                            "grid size-5 shrink-0 place-items-center rounded-full bg-emerald-400 text-neutral-900",
                          children: (0, t.jsx)(y.Check, {
                            className: "size-3",
                          }),
                        }),
                        (0, t.jsx)("span", {
                          className: "font-mono text-xs text-sky-300",
                          children: e.year,
                        }),
                        (0, t.jsx)("span", {
                          className: "truncate text-white/85 text-xs",
                          children: e.label,
                        }),
                      ],
                    },
                    e.year,
                  ),
                ),
              },
              n,
            ),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "absolute inset-x-0 bottom-0 p-7",
          children: [
            (0, t.jsx)("div", {
              className: "flex -space-x-2.5",
              children: A.map((e) =>
                (0, t.jsx)(
                  "img",
                  {
                    src: e.image.replace("w=720&h=960", "w=96&h=96"),
                    alt: "",
                    "aria-hidden": !0,
                    className:
                      "size-8 rounded-full bg-white/40 object-cover ring-2 ring-white/60",
                  },
                  e.name,
                ),
              ),
            }),
            (0, t.jsx)("p", {
              className: "mt-3 font-sans text-2xl text-white",
              children: "Building in the open",
            }),
            (0, t.jsx)("p", {
              className: "mt-1 max-w-xs text-sm text-white/80",
              children: "A senior team across nine time zones, since 2018.",
            }),
          ],
        }),
      ],
    });
  }
  (e.s(
    [
      "AboutTimeline",
      0,
      function ({ brand: e = "beUI", className: a }) {
        let i = (0, o.useReducedMotion)(),
          n = (e = 0) =>
            i
              ? { initial: !1 }
              : {
                  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
                  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                  viewport: { once: !0, margin: "-80px" },
                  transition: { duration: 0.6, ease: c.EASE_OUT, delay: e },
                };
        return (0, t.jsxs)("div", {
          className: (0, x.cn)("w-full", a),
          children: [
            (0, t.jsx)("section", {
              className: "w-full px-4 pt-20 sm:px-8",
              children: (0, t.jsxs)("div", {
                className:
                  "mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)(l.motion.span, {
                        ...n(),
                        className:
                          "inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 font-medium text-muted-foreground text-xs",
                        children: "Our story",
                      }),
                      (0, t.jsx)(l.motion.h1, {
                        ...n(0.06),
                        className:
                          "mt-6 text-balance font-sans text-foreground leading-[1.05] text-3xl md:text-4xl font-medium",
                        children:
                          "From a shared repo to the motion layer for modern teams.",
                      }),
                      (0, t.jsxs)(l.motion.p, {
                        ...n(0.12),
                        className:
                          "mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-8",
                        children: [
                          e,
                          " has always been about one thing: making premium motion something any team can ship, not a luxury reserved for the few.",
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "relative mt-14 pl-8 sm:pl-10",
                        children: [
                          (0, t.jsx)("span", {
                            className:
                              "absolute top-2 bottom-2 left-[7px] w-px bg-border sm:left-[9px]",
                          }),
                          (0, t.jsx)("div", {
                            className: "flex flex-col gap-10",
                            children: k.map((e, s) =>
                              (0, t.jsxs)(
                                l.motion.div,
                                {
                                  ...n(0.05 * s),
                                  className: "relative",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className:
                                        "absolute top-1.5 left-[-30px] grid place-items-center sm:left-[-38px]",
                                      children: (0, t.jsx)("span", {
                                        className:
                                          "size-4 rounded-full border-2 border-background bg-accent ring-1 ring-border",
                                      }),
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "font-medium font-mono text-accent text-sm",
                                      children: e.year,
                                    }),
                                    (0, t.jsx)("h3", {
                                      className:
                                        "mt-1 font-sans text-foreground text-xl font-medium",
                                      children: e.title,
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-1.5 max-w-lg text-pretty text-muted-foreground leading-7",
                                      children: e.body,
                                    }),
                                  ],
                                },
                                e.year,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "hidden lg:block",
                    children: (0, t.jsx)(l.motion.div, {
                      ...n(0.16),
                      className:
                        "sticky top-24 h-[34rem] overflow-hidden rounded-3xl border border-border",
                      children: (0, t.jsx)(z, { reduce: i }),
                    }),
                  }),
                ],
              }),
            }),
            (0, t.jsx)(h.StatsBand, {
              eyebrow: "By the numbers",
              title: "Trusted by teams who care about craft.",
              stats: O,
            }),
            (0, t.jsx)(T.TeamPanels, {
              eyebrow: "Leadership",
              title: "The people behind it.",
              subtext: "Hover a panel to meet the crew building in the open.",
              members: A,
            }),
            (0, t.jsx)("section", {
              className: "w-full px-4 py-20 sm:px-8",
              children: (0, t.jsx)("div", {
                className: "mx-auto w-full max-w-5xl",
                children: (0, t.jsxs)(l.motion.div, {
                  ...n(),
                  className:
                    "flex flex-col items-start justify-between gap-5 rounded-3xl border border-border p-10 sm:flex-row sm:items-center sm:p-12",
                  children: [
                    (0, t.jsx)("h2", {
                      className:
                        "max-w-md text-balance font-sans text-foreground text-4xl font-medium",
                      children: "We're hiring across design and engineering.",
                    }),
                    (0, t.jsxs)(d.ButtonLink, {
                      href: "#",
                      size: "lg",
                      className: "shrink-0 rounded-full h-9",
                      children: [
                        "See open roles",
                        (0, t.jsx)(s.ArrowRight, { className: "size-4" }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          ],
        });
      },
    ],
    123029,
  ),
    e.s([], 173689));
}
