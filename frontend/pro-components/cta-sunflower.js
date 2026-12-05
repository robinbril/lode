// Module 263347
{
  ("use strict");
  var t = e.i(843476),
    s = e.i(375775),
    i = e.i(328523),
    r = e.i(21357),
    o = e.i(387652),
    a = e.i(772328),
    l = e.i(271645),
    n = e.i(824524),
    d = e.i(237581),
    c = e.i(647163);
  let u = Array.from({ length: 30 }, (e, t) => ({
      angle: 12 * t,
      length: 0.88 + (t % 4) * 0.05,
    })),
    f = Array.from({ length: 180 }, (e, t) => {
      let s = 2.399963 * t,
        i = 37 * Math.sqrt(t / 180);
      return {
        id: t,
        x: Number((130 + Math.cos(s) * i).toFixed(3)),
        y: Number((112 + Math.sin(s) * i).toFixed(3)),
        radius: t < 30 ? 1.2 : 1.7,
      };
    });
  function h() {
    let e = (0, l.useId)().replace(/:/g, "");
    return (0, t.jsxs)("svg", {
      "aria-hidden": "true",
      viewBox: "0 0 260 600",
      className: "size-full overflow-visible",
      fill: "none",
      children: [
        (0, t.jsxs)("defs", {
          children: [
            (0, t.jsxs)("linearGradient", {
              id: `${e}-petal`,
              x1: "120",
              y1: "12",
              x2: "139",
              y2: "100",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, t.jsx)("stop", { stopColor: "#fff3a1" }),
                (0, t.jsx)("stop", { offset: ".3", stopColor: "#ffd64d" }),
                (0, t.jsx)("stop", { offset: ".75", stopColor: "#f5a623" }),
                (0, t.jsx)("stop", { offset: "1", stopColor: "#c56a12" }),
              ],
            }),
            (0, t.jsxs)("linearGradient", {
              id: `${e}-leaf`,
              x1: "35",
              y1: "0",
              x2: "210",
              y2: "0",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, t.jsx)("stop", { stopColor: "#254b2d" }),
                (0, t.jsx)("stop", { offset: ".5", stopColor: "#638b36" }),
                (0, t.jsx)("stop", { offset: "1", stopColor: "#a4b955" }),
              ],
            }),
            (0, t.jsxs)("linearGradient", {
              id: `${e}-stem`,
              x1: "110",
              y1: "0",
              x2: "147",
              y2: "0",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, t.jsx)("stop", { stopColor: "#294c2c" }),
                (0, t.jsx)("stop", { offset: ".6", stopColor: "#7e9b48" }),
                (0, t.jsx)("stop", { offset: "1", stopColor: "#426530" }),
              ],
            }),
            (0, t.jsxs)("radialGradient", {
              id: `${e}-disc`,
              children: [
                (0, t.jsx)("stop", { stopColor: "#3c3520" }),
                (0, t.jsx)("stop", { offset: ".6", stopColor: "#653614" }),
                (0, t.jsx)("stop", { offset: "1", stopColor: "#a85b18" }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("path", {
          d: "M143 610C145 490 115 360 125 248C130 191 131 149 130 112",
          stroke: `url(#${e}-stem)`,
          strokeWidth: "11",
        }),
        (0, t.jsx)("path", {
          d: "M141 607C142 469 116 351 128 242",
          stroke: "#b0bd66",
          strokeWidth: "2",
          opacity: ".55",
        }),
        (0, t.jsxs)("g", {
          fill: `url(#${e}-leaf)`,
          stroke: "#426632",
          strokeWidth: "1",
          children: [
            (0, t.jsx)("path", {
              d: "M125 281C84 278 53 251 36 202C79 202 122 220 125 281Z",
            }),
            (0, t.jsx)("path", {
              d: "M124 344C151 287 190 282 230 280C218 328 181 350 124 344Z",
            }),
            (0, t.jsx)("path", {
              d: "M135 445C83 443 50 410 15 364C79 353 133 381 135 445Z",
            }),
            (0, t.jsx)("path", {
              d: "M145 515C164 453 207 421 251 426C234 484 199 515 145 515Z",
            }),
          ],
        }),
        (0, t.jsxs)("g", {
          stroke: "#c1cf79",
          strokeWidth: "1.3",
          opacity: ".55",
          children: [
            (0, t.jsx)("path", {
              d: "M125 281Q80 245 36 202M124 344Q172 322 230 280M135 445Q85 402 15 364M145 515Q203 477 251 426",
            }),
            (0, t.jsx)("path", {
              d: "m83 243-10-26m29 43-4-32m65 97 19 3m-2-13 7-19m-101 112-13-29m38 49-6-34m82 82 3-28m-20 42 33-1",
            }),
          ],
        }),
        (0, t.jsx)("g", {
          transform: "translate(0 4) rotate(6 130 112)",
          children: u.map(({ angle: e, length: s }) =>
            (0, t.jsx)(
              "path",
              {
                d: "M130 101C113 84 115 44 128 12C145 38 146 77 136 101Z",
                fill: "#eaa128",
                stroke: "#c9831c",
                strokeWidth: ".7",
                transform: `rotate(${e + 6} 130 112) translate(0 ${112 * (1 - s)}) scale(1 ${s})`,
              },
              e,
            ),
          ),
        }),
        u.map(({ angle: s, length: i }) =>
          (0, t.jsxs)(
            "g",
            {
              transform: `rotate(${s} 130 112) translate(0 ${112 * (1 - i)}) scale(1 ${i})`,
              children: [
                (0, t.jsx)("path", {
                  d: "M124 101C114 77 116 41 132 18C142 44 147 78 137 102Z",
                  fill: `url(#${e}-petal)`,
                  stroke: "#e2a22d",
                  strokeWidth: ".65",
                }),
                (0, t.jsx)("path", {
                  d: "M131 30Q126 63 131 91",
                  stroke: "#fff0a0",
                  strokeWidth: "1",
                  opacity: ".7",
                }),
              ],
            },
            s,
          ),
        ),
        (0, t.jsx)("circle", {
          cx: "130",
          cy: "112",
          r: "43",
          fill: "#b77320",
        }),
        (0, t.jsx)("circle", {
          cx: "130",
          cy: "112",
          r: "39",
          fill: `url(#${e}-disc)`,
        }),
        f.map((e) =>
          (0, t.jsx)(
            "circle",
            {
              cx: e.x,
              cy: e.y,
              r: e.radius,
              fill: e.id % 3 == 0 ? "#e8b448" : "#bb812f",
              opacity: e.id < 25 ? 0.35 : 0.85,
            },
            e.id,
          ),
        ),
      ],
    });
  }
  let m = [
    {
      id: "far-right",
      position:
        "-right-16 bottom-0 h-72 w-32 lg:-right-12 lg:h-[28rem] lg:w-52",
      lean: 12,
      duration: 7.4,
      delay: -2,
    },
    {
      id: "back-left",
      position:
        "left-[12%] -bottom-16 h-72 w-32 lg:left-[49%] lg:-bottom-20 lg:h-[26rem] lg:w-48",
      lean: -10,
      duration: 8.2,
      delay: -4,
    },
    {
      id: "tall-back",
      position:
        "right-[24%] -bottom-10 h-80 w-36 lg:right-[19%] lg:bottom-0 lg:h-[31rem] lg:w-56",
      lean: -12,
      duration: 7,
      delay: -1.5,
    },
    {
      id: "main",
      position:
        "right-[1%] -bottom-16 h-96 w-44 lg:right-[3%] lg:-bottom-20 lg:h-[40rem] lg:w-72",
      lean: 8,
      duration: 8.8,
      delay: -3,
    },
    {
      id: "front-left",
      position:
        "-left-10 -bottom-32 h-80 w-36 lg:left-[5%] lg:-bottom-72 lg:h-[29rem] lg:w-52",
      lean: -9,
      duration: 7.8,
      delay: -5,
    },
    {
      id: "front-middle",
      position:
        "left-[39%] -bottom-36 h-72 w-32 lg:left-[37%] lg:-bottom-56 lg:h-[30rem] lg:w-56",
      lean: 8,
      duration: 8.5,
      delay: -1,
    },
  ];
  e.s(
    [
      "CtaSunflower",
      0,
      function ({
        eyebrow: e = "For the idea still in your notebook",
        title: u = "Make today day one.",
        description:
          f = "Collect your ideas, choose a first step, and give that side project a little time each day.",
        action: x = { label: "Start a project", href: "#" },
        note: p = "No perfect plan needed.",
        className: g,
      }) {
        let b = (0, l.useRef)(null),
          j = (0, o.useInView)(b, { amount: 0.1 }),
          y = (0, a.useReducedMotion)(),
          [w, v] = (0, l.useState)(!1),
          k = (0, l.useId)(),
          C = j && !y && !w;
        return (0, t.jsx)("section", {
          "aria-labelledby": k,
          className: (0, c.cn)("w-full px-4 py-8 lg:px-8 lg:py-12", g),
          children: (0, t.jsxs)("div", {
            ref: b,
            className:
              "relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border bg-background text-foreground",
            children: [
              (0, t.jsx)("div", {
                className: "relative z-10 px-6 pt-12 lg:px-20 lg:pt-24",
                children: (0, t.jsxs)("div", {
                  className: "max-w-md lg:max-w-[48%]",
                  children: [
                    (0, t.jsx)("p", {
                      className: "text-xs font-medium tracking-wide opacity-85",
                      children: e,
                    }),
                    (0, t.jsx)("h2", {
                      id: k,
                      className:
                        "mt-5 max-w-md text-balance text-4xl font-medium leading-tight tracking-tight",
                      children: u,
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-5 max-w-sm text-pretty text-sm leading-relaxed opacity-90 lg:text-base",
                      children: f,
                    }),
                    (0, t.jsxs)(n.ButtonLink, {
                      href: x.href,
                      className:
                        "relative mt-7 h-9 after:absolute after:inset-x-0 after:-inset-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                      ...(x.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {}),
                      children: [
                        x.label,
                        (0, t.jsx)(s.ArrowUpRight, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className:
                        "mt-8 max-w-60 text-xs leading-relaxed opacity-80 lg:mt-12",
                      children: p,
                    }),
                  ],
                }),
              }),
              (0, t.jsx)("div", {
                "aria-hidden": "true",
                className: "pointer-events-none relative h-80 lg:h-40",
                children: (0, t.jsx)("div", {
                  className: "absolute inset-x-0 bottom-0 h-80 lg:h-[40rem]",
                  children: m.map((e) =>
                    (0, t.jsx)(
                      "div",
                      {
                        className: (0, c.cn)(
                          "absolute origin-bottom",
                          e.position,
                        ),
                        style: { transform: `rotate(${e.lean}deg)` },
                        children: (0, t.jsx)("div", {
                          className:
                            "beui-sunflower-wind size-full origin-bottom",
                          style: {
                            "--wind-duration": `${e.duration}s`,
                            "--wind-delay": `${e.delay}s`,
                            "--wind-ease": `cubic-bezier(${d.EASE_IN_OUT.join(",")})`,
                            animationPlayState: C ? "running" : "paused",
                          },
                          children: (0, t.jsx)(h, {}),
                        }),
                      },
                      e.id,
                    ),
                  ),
                }),
              }),
              !y &&
                (0, t.jsx)(n.Button, {
                  variant: "ghost",
                  size: "icon",
                  "aria-label": w
                    ? "Resume flower animation"
                    : "Pause flower animation",
                  "aria-pressed": w,
                  onClick: () => v(!w),
                  className:
                    "absolute right-4 bottom-4 z-20 size-9 rounded-full border border-border bg-background/90 text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  children: w
                    ? (0, t.jsx)(r.Play, {
                        "aria-hidden": !0,
                        className: "size-3.5",
                      })
                    : (0, t.jsx)(i.Pause, {
                        "aria-hidden": !0,
                        className: "size-3.5",
                      }),
                }),
              (0, t.jsx)("style", {
                children: `
          @keyframes beui-sunflower-wind {
            0%, 100% { transform: rotate(-2deg); }
            50% { transform: rotate(2deg); }
          }
          .beui-sunflower-wind {
            animation: beui-sunflower-wind var(--wind-duration) var(--wind-ease) var(--wind-delay) infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .beui-sunflower-wind { animation: none; }
          }
        `,
              }),
            ],
          }),
        });
      },
    ],
    263347,
  );
}
