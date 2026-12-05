// Module 469188
{
  ("use strict");
  var a = e.i(843476),
    t = e.i(375775),
    i = e.i(77071),
    n = e.i(88653),
    r = e.i(532181),
    s = e.i(387652),
    o = e.i(772328),
    l = e.i(271645),
    d = e.i(824524),
    c = e.i(872289),
    m = e.i(237581),
    u = e.i(647163),
    x = e.i(969669),
    p = e.i(791557);
  let f = {
      all: "All",
      filter: "Filter by team",
      people: (e) => `${e} ${1 === e ? "person" : "people"}`,
      countries: (e) => `${e} ${1 === e ? "country" : "countries"}`,
      hiringTitle: "Your face here",
      hiringBody: (e) =>
        `${e} open ${1 === e ? "role" : "roles"} across the team. Remote friendly.`,
      hiringCta: "See open roles",
      localTime: "Local time",
    },
    h = [
      { id: "leadership", label: "Leadership" },
      { id: "engineering", label: "Engineering" },
      { id: "design", label: "Design" },
      { id: "product", label: "Product" },
    ],
    g = (e, a) => ({
      ...a,
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS[e], 640, 800),
      website: `#${e}`,
      social: `#${e}-social`,
    }),
    b = [
      g("maya", {
        name: "Maya Okafor",
        role: "Founder & CEO",
        team: "leadership",
        bio: "Sets the bar and the roadmap.",
        location: "Lagos, NG",
        timeZone: "Africa/Lagos",
      }),
      g("dev", {
        name: "Dev Sharma",
        role: "Head of Engineering",
        team: "leadership",
        bio: "Owns the registry and runtime.",
        location: "Bengaluru, IN",
        timeZone: "Asia/Kolkata",
      }),
      g("lior", {
        name: "Lior Adler",
        role: "Design Lead",
        team: "design",
        bio: "Tunes every spring by feel.",
        location: "Tel Aviv, IL",
        timeZone: "Asia/Jerusalem",
      }),
      g("ana", {
        name: "Ana Ruiz",
        role: "Developer Advocate",
        team: "product",
        bio: "Writes the docs you copy first.",
        location: "Madrid, ES",
        timeZone: "Europe/Madrid",
      }),
      g("kenji", {
        name: "Kenji Mori",
        role: "Staff Engineer",
        team: "engineering",
        bio: "Ships at 60fps or not at all.",
        location: "Tokyo, JP",
        timeZone: "Asia/Tokyo",
      }),
      g("priya", {
        name: "Priya Nair",
        role: "Product Manager",
        team: "product",
        bio: "Keeps scope honest.",
        location: "London, GB",
        timeZone: "Europe/London",
      }),
      g("sam", {
        name: "Sam Cole",
        role: "Motion Designer",
        team: "design",
        bio: "Storyboards before code.",
        location: "Toronto, CA",
        timeZone: "America/Toronto",
      }),
      g("tariq", {
        name: "Tariq Hassan",
        role: "Infra Engineer",
        team: "engineering",
        bio: "Keeps deploys boring.",
        location: "Toronto, CA",
        timeZone: "America/Toronto",
      }),
    ];
  e.s(
    [
      "TeamGrid",
      0,
      function ({
        eyebrow: e = "Team",
        title: p = "The people behind beUI.",
        subtext:
          g = "A small, senior team obsessed with motion, craft, and developer experience.",
        members: y = b,
        teams: v = h,
        labels: j,
        hiringHref: w = "/",
        openRoles: N = 4,
        className: T,
      }) {
        let A = { ...f, ...j },
          S = (0, o.useReducedMotion)() ?? !1,
          E = (0, l.useId)(),
          [P, O] = (0, l.useState)("all"),
          [k, _] = (0, l.useState)(!0),
          M = (0, l.useRef)(null),
          z = (0, s.useInView)(M, { once: !0, margin: "-60px" }),
          $ = v.filter((e) => y.some((a) => a.team === e.id)),
          H = $.length > 1 ? [{ id: "all", label: A.all }, ...$] : [],
          R = "all" === P ? y : y.filter((e) => e.team === P),
          I = new Set(
            y.map((e) => e.location?.split(",").at(-1)?.trim()).filter(Boolean),
          ).size,
          L = (e) => ({
            initial: S
              ? { opacity: 0 }
              : { opacity: 0, y: 18, filter: "blur(6px)" },
            animate: z
              ? {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.45,
                    ease: m.EASE_OUT,
                    delay: k ? Math.min(0.06 * e, 0.42) : 0,
                  },
                }
              : void 0,
            exit: {
              opacity: 0,
              transition: { duration: 0.15, ease: m.EASE_IN },
            },
            transition: m.SPRING_LAYOUT,
          });
        return (0, a.jsx)("section", {
          className: (0, u.cn)("w-full px-4 py-20 sm:px-8", T),
          children: (0, a.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, a.jsxs)("div", {
                className:
                  "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
                children: [
                  (0, a.jsxs)("div", {
                    className: "max-w-2xl",
                    children: [
                      e
                        ? (0, a.jsx)("span", {
                            className:
                              "inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]",
                            children: e,
                          })
                        : null,
                      (0, a.jsx)("h2", {
                        className:
                          "mt-5 text-balance text-4xl font-medium text-foreground",
                        children: p,
                      }),
                      g
                        ? (0, a.jsx)("p", {
                            className:
                              "mt-4 max-w-xl text-pretty text-sm leading-7 text-muted-foreground",
                            children: g,
                          })
                        : null,
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [
                      (0, a.jsx)("div", {
                        className: "flex -space-x-2.5",
                        children: y
                          .slice(0, 5)
                          .map((e, t) =>
                            (0, a.jsx)(
                              r.motion.img,
                              {
                                src: e.image,
                                alt: "",
                                initial: !S && { opacity: 0, x: -8 },
                                whileInView: { opacity: 1, x: 0 },
                                viewport: { once: !0 },
                                transition: {
                                  duration: 0.4,
                                  ease: m.EASE_OUT,
                                  delay: 0.05 * t,
                                },
                                className:
                                  "size-9 rounded-full bg-muted object-cover object-[50%_25%] ring-2 ring-background",
                              },
                              e.name,
                            ),
                          ),
                      }),
                      (0, a.jsxs)("p", {
                        className: "text-sm text-muted-foreground",
                        children: [
                          (0, a.jsx)("span", {
                            className: "font-medium text-foreground",
                            children: A.people(y.length),
                          }),
                          I
                            ? (0, a.jsxs)(a.Fragment, {
                                children: [" · ", A.countries(I)],
                              })
                            : null,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              H.length
                ? (0, a.jsx)(c.Tabs, {
                    value: P,
                    onValueChange: (e) => {
                      (_(!1), O(e));
                    },
                    className: "mt-10",
                    children: (0, a.jsx)(c.TabsList, {
                      "aria-label": A.filter,
                      className:
                        "flex max-w-full overflow-x-auto [scrollbar-width:none] sm:inline-flex",
                      children: H.map((e, t) => {
                        let i =
                          "all" === e.id
                            ? y.length
                            : y.filter((a) => a.team === e.id).length;
                        return (0, a.jsxs)(
                          c.TabsTrigger,
                          {
                            value: e.id,
                            id: `${E}-team-${e.id}`,
                            tabIndex: P === e.id ? 0 : -1,
                            className: "h-8 gap-1.5 px-3 text-xs",
                            onKeyDown: (e) => {
                              let a =
                                "ArrowRight" === e.key
                                  ? 1
                                  : "ArrowLeft" === e.key
                                    ? -1
                                    : 0;
                              if (!a) return;
                              e.preventDefault();
                              let i = H[(t + a + H.length) % H.length];
                              (_(!1),
                                O(i.id),
                                document
                                  .getElementById(`${E}-team-${i.id}`)
                                  ?.focus());
                            },
                            children: [
                              e.label,
                              (0, a.jsx)("span", {
                                className: "text-muted-foreground tabular-nums",
                                children: i,
                              }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    }),
                  })
                : null,
              (0, a.jsx)("ul", {
                ref: M,
                className: (0, u.cn)(
                  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
                  H.length ? "mt-6" : "mt-12",
                ),
                children: (0, a.jsxs)(n.AnimatePresence, {
                  mode: "popLayout",
                  initial: !S,
                  children: [
                    R.map((e, t) =>
                      (0, a.jsx)(
                        r.motion.li,
                        {
                          layout: !S && "position",
                          ...L(t),
                          children: (0, a.jsx)(x.TeamGridCard, {
                            member: e,
                            labels: A,
                            reduce: S,
                          }),
                        },
                        e.name,
                      ),
                    ),
                    w
                      ? (0, a.jsx)(
                          r.motion.li,
                          {
                            layout: !S && "position",
                            ...L(R.length),
                            children: (0, a.jsxs)("div", {
                              className:
                                "flex h-full min-h-72 flex-col justify-between rounded-3xl border border-dashed border-border bg-background p-5 transition-colors duration-300 hover:border-foreground/30",
                              children: [
                                (0, a.jsx)("span", {
                                  className:
                                    "grid size-11 place-items-center rounded-full bg-muted",
                                  children: (0, a.jsx)(i.Plus, {
                                    className: "size-5",
                                    "aria-hidden": "true",
                                  }),
                                }),
                                (0, a.jsxs)("div", {
                                  children: [
                                    (0, a.jsx)("h3", {
                                      className:
                                        "text-xl font-medium text-foreground",
                                      children: A.hiringTitle,
                                    }),
                                    (0, a.jsx)("p", {
                                      className:
                                        "mt-2 text-sm leading-6 text-muted-foreground",
                                      children: A.hiringBody(N),
                                    }),
                                    (0, a.jsxs)(d.ButtonLink, {
                                      href: w,
                                      variant: "outline",
                                      className: "mt-5 gap-1.5 bg-background",
                                      children: [
                                        A.hiringCta,
                                        (0, a.jsx)(t.ArrowUpRight, {
                                          className: "size-4",
                                          "aria-hidden": "true",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          "hiring",
                        )
                      : null,
                  ],
                }),
              }),
            ],
          }),
        });
      },
    ],
    434980,
  );
  var y = e.i(477132),
    v = e.i(91511),
    j = e.i(676662),
    w = e.i(887652),
    N = e.i(308568);
  let T = [
    {
      name: "Maya Okafor",
      role: "Founder & CEO",
      bio: "Sets the vision and keeps the bar high. Ex-design systems lead.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.maya, 96),
      website: "#maya",
      social: "#maya-social",
    },
    {
      name: "Dev Sharma",
      role: "Head of Engineering",
      bio: "Owns the registry and runtime. Motion is a feature, not a finish.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.dev, 96),
      website: "#dev",
      social: "#dev-social",
    },
    {
      name: "Lior Adler",
      role: "Design Lead",
      bio: "Tunes every spring and curve until it feels physical.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.lior, 96),
      website: "#lior",
      social: "#lior-social",
    },
    {
      name: "Ana Ruiz",
      role: "Developer Advocate",
      bio: "Turns complex APIs into docs people enjoy reading.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.ana, 96),
      website: "#ana",
      social: "#ana-social",
    },
    {
      name: "Kenji Mori",
      role: "Staff Engineer",
      bio: "Performance obsessive who ships at 60fps or not at all.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.kenji, 96),
      website: "#kenji",
      social: "#kenji-social",
    },
    {
      name: "Priya Nair",
      role: "Product Manager",
      bio: "Keeps the roadmap honest and the scope ruthless.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.priya, 96),
      website: "#priya",
      social: "#priya-social",
    },
    {
      name: "Sam Cole",
      role: "Motion Designer",
      bio: "Storyboards the interactions before a line of code is written.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.sam, 96),
      website: "#sam",
      social: "#sam-social",
    },
    {
      name: "Tariq Hassan",
      role: "Infra Engineer",
      bio: "Keeps the edge fast and the deploys boring.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.tariq, 96),
      website: "#tariq",
      social: "#tariq-social",
    },
    {
      name: "Noa Berger",
      role: "Frontend Engineer",
      bio: "Lives in the component layer; allergic to layout shift.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.noa, 96),
      website: "#noa",
      social: "#noa-social",
    },
    {
      name: "Ravi Menon",
      role: "Platform Engineer",
      bio: "Builds the tooling that makes everyone else faster.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.ravi, 96),
      website: "#ravi",
      social: "#ravi-social",
    },
  ];
  function A({ items: e, paused: t, speed: i, reverse: n = !1 }) {
    let s = (0, w.useMotionValue)(0),
      o = (0, l.useRef)(null),
      d = (0, l.useRef)(0);
    ((0, l.useEffect)(() => {
      let e = () => {
        o.current && (d.current = o.current.scrollWidth / 2);
      };
      return (
        e(),
        window.addEventListener("resize", e),
        () => window.removeEventListener("resize", e)
      );
    }, [e]),
      (0, j.useAnimationFrame)((e, a) => {
        if (t) return;
        let r = d.current;
        if (!r) return;
        let o = s.get() + (i * a * (n ? 1 : -1)) / 1e3;
        (o <= -r && (o += r), o > 0 && (o -= r), s.set(o));
      }));
    let c = [...e, ...e];
    return (0, a.jsx)("div", {
      ref: o,
      className: "flex w-max",
      children: (0, a.jsx)(r.motion.div, {
        style: { x: s },
        className: "flex w-max gap-4",
        children: c.map((e, t) =>
          (0, a.jsx)(S, { member: e }, `${e.name}-${t}`),
        ),
      }),
    });
  }
  function S({ member: e }) {
    return (0, a.jsxs)("div", {
      className:
        "flex w-80 shrink-0 flex-col rounded-2xl border border-border bg-background p-4 transition-colors hover:border-foreground/20",
      children: [
        (0, a.jsxs)("div", {
          className: "flex items-center gap-3",
          children: [
            (0, a.jsx)("img", {
              src: e.image,
              alt: "",
              loading: "lazy",
              className:
                "size-11 shrink-0 rounded-full bg-muted object-cover object-[50%_25%]",
            }),
            (0, a.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, a.jsx)("p", {
                  className: "truncate font-medium text-foreground text-sm",
                  children: e.name,
                }),
                (0, a.jsx)("p", {
                  className: "truncate text-muted-foreground text-xs",
                  children: e.role,
                }),
              ],
            }),
          ],
        }),
        (0, a.jsx)("p", {
          className: "mt-3 text-pretty text-muted-foreground text-xs leading-5",
          children: e.bio,
        }),
        e.website || e.social
          ? (0, a.jsx)("div", {
              className: "mt-3 flex items-center gap-1.5",
              children: [
                [e.website, v.Globe, "website"],
                [e.social, y.AtSign, "social profile"],
              ].map(([t, i, n]) =>
                t
                  ? (0, a.jsx)(
                      d.ButtonLink,
                      {
                        href: t,
                        size: "icon",
                        variant: "outline",
                        "aria-label": `${e.name} ${n}`,
                        className:
                          "size-8 bg-background text-muted-foreground hover:text-foreground",
                        children: (0, a.jsx)(i, {
                          className: "size-3.5",
                          "aria-hidden": "true",
                        }),
                      },
                      n,
                    )
                  : null,
              ),
            })
          : null,
      ],
    });
  }
  e.s(
    [
      "TeamMarquee",
      0,
      function ({
        eyebrow: e = "Team",
        title: t = ["The humans behind", "every component."],
        subtext:
          i = "A small, senior crew obsessed with motion, craft, and developer experience.",
        members: n = T,
        className: r,
      }) {
        let d = (0, o.useReducedMotion)(),
          c = (0, l.useRef)(null),
          m = (0, s.useInView)(c, { margin: "-10% 0px" }),
          [x, p] = (0, l.useState)(!1),
          f = !!d || !m || x,
          h = Math.ceil(n.length / 2),
          g = n.slice(0, h),
          b = n.slice(h).concat(n.slice(0, 1));
        return (0, a.jsxs)("section", {
          ref: c,
          className: (0, u.cn)("w-full px-4 py-20 sm:px-8", r),
          children: [
            (0, a.jsxs)("div", {
              className: "mx-auto w-full max-w-2xl text-center",
              children: [
                e
                  ? (0, a.jsx)("span", {
                      className:
                        "inline-flex items-center rounded-full bg-muted px-3 py-1 font-medium text-muted-foreground text-xs shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]",
                      children: e,
                    })
                  : null,
                (0, a.jsx)(N.TextReveal, {
                  as: "h2",
                  text: t,
                  split: "word",
                  blur: 10,
                  className:
                    "mt-5 text-balance font-sans text-foreground leading-[1.1] text-4xl font-medium",
                }),
                i
                  ? (0, a.jsx)("p", {
                      className:
                        "mx-auto mt-4 max-w-md text-pretty text-muted-foreground text-sm leading-7",
                      children: i,
                    })
                  : null,
              ],
            }),
            (0, a.jsxs)("div", {
              className:
                "relative mt-14 flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
              onPointerEnter: () => p(!0),
              onPointerLeave: () => p(!1),
              children: [
                (0, a.jsx)(A, { items: g, paused: f, speed: 26 }),
                (0, a.jsx)(A, { items: b, paused: f, speed: 20, reverse: !0 }),
              ],
            }),
          ],
        });
      },
    ],
    26611,
  );
  let E = { type: "spring", stiffness: 210, damping: 34, mass: 0.9 },
    P = (e) => (0, p.teamPortrait)(e, 720, 960),
    O = [
      {
        name: "Maya Okafor",
        role: "Founder & CEO",
        bio: "Sets the vision and keeps the bar high. Spent a decade leading design systems teams.",
        image: P(p.TEAM_PHOTOS.maya),
        href: "#maya",
      },
      {
        name: "Dev Sharma",
        role: "Head of Engineering",
        bio: "Owns the registry and runtime, and treats motion as a feature, not a finish.",
        image: P(p.TEAM_PHOTOS.dev),
        href: "#dev",
      },
      {
        name: "Lior Adler",
        role: "Design Lead",
        bio: "Tunes every spring and easing curve until it feels physical.",
        image: P(p.TEAM_PHOTOS.lior),
        href: "#lior",
      },
      {
        name: "Ana Ruiz",
        role: "Developer Advocate",
        bio: "Turns complex APIs into docs people actually enjoy reading.",
        image: P(p.TEAM_PHOTOS.ana),
        href: "#ana",
      },
      {
        name: "Kenji Mori",
        role: "Staff Engineer",
        bio: "Performance obsessive who ships at 60fps or not at all.",
        image: P(p.TEAM_PHOTOS.kenji),
        href: "#kenji",
      },
    ];
  e.s(
    [
      "TeamPanels",
      0,
      function ({
        eyebrow: e = "Team",
        title: i = "Meet the makers.",
        subtext:
          n = "Hover or tap a panel to meet the people behind every component.",
        members: s = O,
        profileLabel: c = "Profile",
        className: x,
      }) {
        let p = (0, o.useReducedMotion)(),
          [f, h] = (0, l.useState)(0);
        return (0, a.jsx)("section", {
          className: (0, u.cn)("w-full px-4 py-20 sm:px-8", x),
          children: (0, a.jsxs)("div", {
            className: "mx-auto w-full max-w-6xl",
            children: [
              (0, a.jsxs)("div", {
                className: "mx-auto max-w-xl text-center",
                children: [
                  e
                    ? (0, a.jsx)("span", {
                        className:
                          "inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]",
                        children: e,
                      })
                    : null,
                  (0, a.jsx)("h2", {
                    className:
                      "mt-5 text-balance text-4xl font-medium text-foreground",
                    children: i,
                  }),
                  n
                    ? (0, a.jsx)("p", {
                        className:
                          "mx-auto mt-4 max-w-md text-pretty text-sm leading-7 text-muted-foreground",
                        children: n,
                      })
                    : null,
                ],
              }),
              (0, a.jsx)("ul", {
                className:
                  "mt-12 flex h-[38rem] flex-col gap-2.5 md:h-[28rem] md:flex-row",
                children: s.map((e, i) => {
                  let n = i === f;
                  return (0, a.jsxs)(
                    r.motion.li,
                    {
                      initial: !1,
                      animate: { flexGrow: n ? 3.4 : 1 },
                      transition: p ? { duration: 0 } : E,
                      style: { flexBasis: 0 },
                      onMouseEnter: () => h(i),
                      className: (0, u.cn)(
                        "group relative min-h-0 min-w-0 overflow-hidden rounded-3xl border bg-muted transition-colors duration-300",
                        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
                        n ? "border-foreground/15" : "border-border",
                      ),
                      children: [
                        (0, a.jsx)("img", {
                          src: e.image,
                          alt: "",
                          loading: "lazy",
                          className: (0, u.cn)(
                            "absolute inset-0 size-full object-cover object-[50%_25%] transition-[transform,filter] duration-700",
                            n
                              ? "scale-100 grayscale-0"
                              : "scale-105 grayscale-[0.85] brightness-90",
                            p && "transition-none",
                          ),
                          style: { transitionTimingFunction: m.EASE_OUT_CSS },
                        }),
                        (0, a.jsx)("div", {
                          "aria-hidden": "true",
                          className:
                            "absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent",
                        }),
                        (0, a.jsx)(d.Button, {
                          type: "button",
                          variant: "plain",
                          "aria-label": `${e.name}, ${e.role}`,
                          "aria-expanded": n,
                          onClick: () => h(i),
                          onFocus: () => h(i),
                          whileHover: void 0,
                          whileTap: void 0,
                          className: "absolute inset-0 size-full outline-none",
                        }),
                        (0, a.jsxs)("div", {
                          className: "absolute inset-x-0 bottom-0 p-5",
                          children: [
                            (0, a.jsxs)(r.motion.div, {
                              "aria-hidden": !n,
                              initial: !1,
                              animate: p
                                ? { opacity: +!!n }
                                : { opacity: +!!n, y: 10 * !n },
                              transition: p
                                ? { duration: 0 }
                                : n
                                  ? { ...m.SPRING_SWAP, delay: 0.08 }
                                  : { duration: 0.15, ease: m.EASE_OUT },
                              className: (0, u.cn)(
                                "mb-4 w-64 max-w-full",
                                !n && "pointer-events-none",
                              ),
                              children: [
                                (0, a.jsx)("p", {
                                  className:
                                    "text-pretty text-sm leading-6 text-white/85",
                                  children: e.bio,
                                }),
                                e.href
                                  ? (0, a.jsxs)(d.ButtonLink, {
                                      href: e.href,
                                      variant: "secondary",
                                      tabIndex: n ? 0 : -1,
                                      className:
                                        "relative z-10 mt-3 h-8 gap-1 bg-white/15 px-3 text-xs text-white backdrop-blur-sm hover:bg-white/25",
                                      children: [
                                        c,
                                        (0, a.jsx)(t.ArrowUpRight, {
                                          className: "size-3.5",
                                          "aria-hidden": "true",
                                        }),
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                            (0, a.jsx)("p", {
                              className:
                                "truncate text-base font-medium text-white",
                              children: e.name,
                            }),
                            (0, a.jsx)("p", {
                              className: "truncate text-xs text-white/70",
                              children: e.role,
                            }),
                          ],
                        }),
                      ],
                    },
                    e.name,
                  );
                }),
              }),
            ],
          }),
        });
      },
    ],
    18391,
  );
  let k = [
    {
      name: "Maya Okafor",
      role: "Founder & CEO",
      bio: "Sets the vision and keeps the bar high. Led design systems teams for a decade before starting beUI.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.maya, 480),
      website: "#maya",
      social: "#maya-social",
      profile: "#maya-profile",
    },
    {
      name: "Dev Sharma",
      role: "Head of Engineering",
      bio: "Owns the registry and runtime. Treats motion as a feature, not a finish, and readable source as a promise.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.dev, 480),
      website: "#dev",
      social: "#dev-social",
      profile: "#dev-profile",
    },
    {
      name: "Lior Adler",
      role: "Design Lead",
      bio: "Crafts every spring and easing curve until it feels physical. Obsessed with the half-pixel details nobody notices but everybody feels.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.lior, 480),
      website: "#lior",
      social: "#lior-social",
      profile: "#lior-profile",
    },
    {
      name: "Ana Ruiz",
      role: "Developer Advocate",
      bio: "Turns complex APIs into docs people enjoy reading. Runs the community and ships the examples you copy first.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.ana, 480),
      website: "#ana",
      social: "#ana-social",
      profile: "#ana-profile",
    },
    {
      name: "Kenji Mori",
      role: "Staff Engineer",
      bio: "Performance obsessive who ships at 60fps or not at all. Keeps the bundle small and the interactions smooth.",
      image: (0, p.teamPortrait)(p.TEAM_PHOTOS.kenji, 480),
      website: "#kenji",
      social: "#kenji-social",
      profile: "#kenji-profile",
    },
  ];
  (e.s(
    [
      "TeamSpotlight",
      0,
      function ({
        eyebrow: e = "Team",
        title: i = "The crew behind the craft.",
        subtext: s = "Pick a face to meet the person behind the components.",
        members: c = k,
        className: x,
      }) {
        let p = (0, o.useReducedMotion)(),
          [f, h] = (0, l.useState)(0),
          g = c[f];
        return (0, a.jsx)("section", {
          className: (0, u.cn)("w-full px-4 py-20 sm:px-8", x),
          children: (0, a.jsxs)("div", {
            className: "mx-auto w-full max-w-4xl",
            children: [
              (0, a.jsxs)("div", {
                className: "mx-auto max-w-xl text-center",
                children: [
                  e
                    ? (0, a.jsx)("span", {
                        className:
                          "inline-flex items-center rounded-full bg-muted px-3 py-1 font-medium text-muted-foreground text-xs shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]",
                        children: e,
                      })
                    : null,
                  (0, a.jsx)("h2", {
                    className:
                      "mt-5 text-balance font-sans text-foreground leading-[1.1] text-4xl font-medium",
                    children: i,
                  }),
                  s
                    ? (0, a.jsx)("p", {
                        className:
                          "mx-auto mt-4 max-w-md text-pretty text-muted-foreground text-sm leading-7",
                        children: s,
                      })
                    : null,
                ],
              }),
              (0, a.jsxs)("div", {
                className:
                  "mt-12 overflow-hidden rounded-3xl border border-border/60 bg-background",
                children: [
                  (0, a.jsxs)("div", {
                    className:
                      "grid items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8",
                    children: [
                      (0, a.jsx)(n.AnimatePresence, {
                        mode: "wait",
                        initial: !1,
                        children: (0, a.jsx)(
                          r.motion.div,
                          {
                            initial: !p && { opacity: 0, scale: 0.94 },
                            animate: { opacity: 1, scale: 1 },
                            exit: p
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.94 },
                            transition: p
                              ? { duration: 0 }
                              : { duration: 0.3, ease: m.EASE_OUT },
                            className:
                              "mx-auto size-40 overflow-hidden rounded-3xl bg-muted sm:mx-0",
                            children: (0, a.jsx)("img", {
                              src: g.image,
                              alt: g.name,
                              className:
                                "size-full object-cover object-[50%_25%]",
                            }),
                          },
                          `avatar-${g.name}`,
                        ),
                      }),
                      (0, a.jsx)(n.AnimatePresence, {
                        mode: "wait",
                        initial: !1,
                        children: (0, a.jsxs)(
                          r.motion.div,
                          {
                            initial: !p && { opacity: 0, y: 10 },
                            animate: { opacity: 1, y: 0 },
                            exit: p ? { opacity: 0 } : { opacity: 0, y: -10 },
                            transition: p
                              ? { duration: 0 }
                              : { duration: 0.3, ease: m.EASE_OUT },
                            className: "text-center sm:text-left",
                            children: [
                              (0, a.jsx)("h3", {
                                className:
                                  "font-sans text-foreground text-xl font-medium",
                                children: g.name,
                              }),
                              (0, a.jsx)("p", {
                                className:
                                  "mt-1 font-medium text-primary text-sm",
                                children: g.role,
                              }),
                              (0, a.jsx)("p", {
                                className:
                                  "mt-3 text-pretty text-muted-foreground text-sm leading-6",
                                children: g.bio,
                              }),
                              (0, a.jsxs)("div", {
                                className:
                                  "mt-4 flex items-center justify-center gap-1.5 sm:justify-start",
                                children: [
                                  [
                                    [g.website, v.Globe, "website"],
                                    [g.social, y.AtSign, "social profile"],
                                  ].map(([e, t, i]) =>
                                    e
                                      ? (0, a.jsx)(
                                          d.ButtonLink,
                                          {
                                            href: e,
                                            size: "icon",
                                            variant: "outline",
                                            "aria-label": `${g.name} ${i}`,
                                            className:
                                              "bg-background text-muted-foreground hover:text-foreground",
                                            children: (0, a.jsx)(t, {
                                              className: "size-3.5",
                                              "aria-hidden": "true",
                                            }),
                                          },
                                          i,
                                        )
                                      : null,
                                  ),
                                  g.profile
                                    ? (0, a.jsxs)(d.ButtonLink, {
                                        href: g.profile,
                                        variant: "ghost",
                                        className: "ml-1 gap-1 px-3",
                                        children: [
                                          "Full profile",
                                          (0, a.jsx)(t.ArrowUpRight, {
                                            className: "size-4",
                                            "aria-hidden": "true",
                                          }),
                                        ],
                                      })
                                    : null,
                                ],
                              }),
                            ],
                          },
                          `info-${g.name}`,
                        ),
                      }),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className:
                      "flex items-center gap-2 overflow-x-auto border-border/60 border-t bg-background/40 p-3",
                    children: c.map((e, t) => {
                      let i = t === f;
                      return (0, a.jsx)(
                        d.Button,
                        {
                          variant: "plain",
                          type: "button",
                          onClick: () => h(t),
                          onMouseEnter: () => h(t),
                          "aria-label": e.name,
                          "aria-pressed": i,
                          className: (0, u.cn)(
                            "relative shrink-0 rounded-full p-0.5 transition-all duration-300",
                            i ? "scale-105" : "opacity-60 hover:opacity-100",
                          ),
                          children: (0, a.jsx)("span", {
                            className: (0, u.cn)(
                              "grid size-9 place-items-center overflow-hidden rounded-full border-2 bg-muted",
                              i ? "border-primary" : "border-transparent",
                            ),
                            children: (0, a.jsx)("img", {
                              src: e.image,
                              alt: "",
                              className:
                                "size-full rounded-full object-cover object-[50%_25%]",
                            }),
                          }),
                        },
                        e.name,
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      },
    ],
    469188,
  ),
    e.s([], 30881));
}
