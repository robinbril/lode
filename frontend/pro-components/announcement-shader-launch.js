// Module 216906
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(768877),
    r = e.i(375775),
    n = e.i(594371),
    i = e.i(263676),
    s = e.i(88653),
    o = e.i(532181),
    l = e.i(387652),
    c = e.i(856554),
    d = e.i(772328),
    u = e.i(271645),
    p = e.i(824524),
    m = e.i(237581),
    h = e.i(647163);
  let f = ["#60a5fa", "#818cf8", "#c084fc", "#fb7185", "#fbbf24"],
    x = "-14%",
    b = "114%";
  function y({
    prefix: e,
    words: a,
    colors: r = f,
    foregroundColor: n = "var(--foreground)",
    duration: i = 1.2,
    delay: s = 0,
    pauseDuration: c = 0.8,
    loop: p = !0,
    startOnView: g = !0,
    once: w = !0,
    inViewMargin: v,
    className: j,
  }) {
    let N,
      E,
      k = (0, u.useRef)(null),
      A = (0, u.useRef)(null),
      [S, T] = (0, u.useState)(0),
      _ = (0, d.useReducedMotion)(),
      O = (0, l.useInView)(k, { once: w, margin: v, amount: 0.4 }),
      U = !g || O || _,
      z =
        ((E = (N = r.length > 0 ? r : f).map((e, t) => {
          let a = 1 === N.length ? 0 : -14 + (t / (N.length - 1)) * 28,
            r = Number(Math.abs(a).toFixed(2));
          return `${e} calc(var(--chromatic-sweep) ${a < 0 ? "-" : "+"} ${r}%)`;
        })),
        `linear-gradient(90deg, ${n} 0%, ${n} calc(var(--chromatic-sweep) - 14%), ${E.join(", ")}, transparent calc(var(--chromatic-sweep) + 14%), transparent 100%)`),
      R = a.length > 0,
      I = R ? S % a.length : 0,
      M = a[I] ?? "",
      P = Array.from(new Set(a)),
      B = (0, u.useCallback)(() => {
        null !== A.current &&
          (window.clearTimeout(A.current), (A.current = null));
      }, []),
      $ = (0, u.useCallback)(() => {
        B();
        let e = I === a.length - 1;
        _ ||
          !U ||
          a.length < 2 ||
          (e && !p) ||
          (A.current = window.setTimeout(() => {
            T((e) => (e + 1) % a.length);
          }, 1e3 * c));
      }, [I, B, p, c, _, U, a.length]);
    return (
      (0, u.useEffect)(() => B, [B]),
      (0, t.jsxs)("span", {
        ref: k,
        className: (0, h.cn)("inline-flex items-baseline", j),
        children: [
          (0, t.jsxs)("span", {
            className: "whitespace-nowrap",
            children: [e, R ? " " : null],
          }),
          R
            ? (0, t.jsxs)("span", {
                className: "relative inline-grid",
                children: [
                  P.map((e) =>
                    (0, t.jsx)(
                      "span",
                      {
                        "aria-hidden": !0,
                        className:
                          "invisible col-start-1 row-start-1 whitespace-nowrap",
                        children: e,
                      },
                      e,
                    ),
                  ),
                  (0, t.jsx)(
                    o.motion.span,
                    {
                      animate: {
                        "--chromatic-sweep": U ? b : x,
                        opacity: 1,
                        filter: "blur(0px)",
                        transform: "translateY(0px)",
                      },
                      "aria-hidden": !0,
                      className:
                        "absolute start-0 top-0 whitespace-nowrap bg-clip-text text-transparent [background-image:var(--chromatic-gradient)] [contain:paint]",
                      initial: !_ && {
                        opacity: 0.56,
                        filter: "blur(6px)",
                        transform: "translateY(5px)",
                      },
                      onAnimationComplete: $,
                      style: {
                        "--chromatic-sweep": _ ? b : x,
                        "--chromatic-gradient": z,
                        backgroundSize: "100% 100%",
                        backgroundRepeat: "no-repeat",
                      },
                      transition: {
                        "--chromatic-sweep": _
                          ? { duration: 0 }
                          : { duration: i, delay: s, ease: m.EASE_IN_OUT },
                        opacity: _
                          ? { duration: 0 }
                          : { duration: 0.28, ease: m.EASE_OUT },
                        filter: _
                          ? { duration: 0 }
                          : { duration: 0.36, ease: m.EASE_OUT },
                        transform: _
                          ? { duration: 0 }
                          : { duration: 0.36, ease: m.EASE_OUT },
                      },
                      children: M,
                    },
                    `${M}-${I}`,
                  ),
                  (0, t.jsx)("span", { className: "sr-only", children: M }),
                ],
              })
            : null,
        ],
      })
    );
  }
  var g = e.i(24875);
  function w({
    label: e = "The new collection",
    title: n = ["Made to", "connect.", "create.", "launch."],
    description:
      f = "Meet a considered collection shaped for teams who want the work to feel clearer, calmer, and more distinctly their own.",
    primaryHref: x = "#",
    primaryLabel: b = "Explore the release",
    secondaryHref: j = "#",
    secondaryLabel: N = "Read the story",
    dismissible: E = !0,
    onDismiss: k,
    className: A,
  }) {
    let [S, T] = (0, u.useState)(!0),
      _ = (0, d.useReducedMotion)() ?? !1,
      O = (0, u.useRef)(null),
      U = (0, l.useInView)(O, { margin: "120px" }),
      z = (0, c.usePageInView)(),
      R = !_ && U && z,
      I = (function (e) {
        let t = Array.isArray(e) ? e.filter(Boolean) : [e];
        if (t.length > 1) return { prefix: t[0] ?? "", words: t.slice(1) };
        let a = (t[0] ?? "").trim().split(/\s+/),
          r = a.pop() ?? "";
        return { prefix: a.join(" "), words: [r] };
      })(n);
    return (0, t.jsx)("div", {
      className: (0, h.cn)(
        "w-full bg-background px-4 py-14 sm:px-6 lg:px-8",
        A,
      ),
      children: (0, t.jsx)(s.AnimatePresence, {
        initial: !1,
        children: S
          ? (0, t.jsxs)(o.motion.aside, {
              animate: { opacity: 1, scale: 1, y: 0 },
              "aria-label": "Featured announcement",
              className:
                "relative mx-auto w-full max-w-lg overflow-hidden rounded-3xl border border-border/70 bg-background",
              exit: _ ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -10 },
              initial: !_ && { opacity: 0, scale: 0.96, y: 18 },
              ref: O,
              transition: _ ? { duration: 0 } : m.SPRING_PANEL,
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "relative h-64 overflow-hidden border-border/60 border-b sm:h-72",
                  children: [
                    (0, t.jsxs)("div", {
                      "aria-hidden": !0,
                      className: "pointer-events-none absolute inset-0",
                      children: [
                        (0, t.jsx)(g.ShaderBackground, {
                          colorBack: "#efd6bc",
                          colors: ["#f8e2c9", "#efb089", "#d88772", "#b8d5ce"],
                          softness: 0.84,
                          speed: 0.12 * !!R,
                          variant: "grain-gradient",
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "absolute inset-0 bg-background/10 dark:bg-background/58",
                        }),
                      ],
                    }),
                    (0, t.jsx)(o.motion.span, {
                      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
                      className:
                        "absolute top-5 left-5 z-10 inline-flex rounded-full border border-border/55 bg-background/58 px-3 py-1.5 font-medium text-foreground text-xs backdrop-blur-xl",
                      initial: !_ && { opacity: 0, filter: "blur(6px)", y: 8 },
                      transition: { duration: 0.45 * !_, ease: m.EASE_OUT },
                      children: e,
                    }),
                    (0, t.jsx)(v, { shouldPlay: R }),
                    E
                      ? (0, t.jsx)(p.Button, {
                          "aria-label": "Dismiss announcement",
                          className:
                            "absolute top-4 right-4 z-10 size-9 border border-border/55 bg-background/58 backdrop-blur-xl rounded-full h-9",
                          onClick: function () {
                            (T(!1), k?.());
                          },
                          size: "icon",
                          variant: "ghost",
                          children: (0, t.jsx)(i.X, {
                            "aria-hidden": !0,
                            className: "size-4",
                          }),
                        })
                      : null,
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "p-6 sm:p-8",
                  children: [
                    (0, t.jsx)("h2", {
                      className:
                        "text-balance leading-[1.02] tracking-[-0.045em] text-4xl font-medium",
                      children: (0, t.jsx)(y, {
                        className: "max-w-full",
                        duration: 0.9,
                        pauseDuration: 1.15,
                        prefix: I.prefix,
                        startOnView: !1,
                        words: I.words,
                      }),
                    }),
                    (0, t.jsx)(o.motion.p, {
                      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
                      className:
                        "mt-4 max-w-lg text-pretty text-muted-foreground text-sm leading-6",
                      initial: !_ && { opacity: 0, filter: "blur(6px)", y: 8 },
                      transition: {
                        delay: 0.22,
                        duration: 0.45 * !_,
                        ease: m.EASE_OUT,
                      },
                      children: f,
                    }),
                    (0, t.jsxs)(o.motion.div, {
                      animate: { opacity: 1, y: 0 },
                      className: "mt-7 flex flex-col gap-2.5 sm:flex-row",
                      initial: !_ && { opacity: 0, y: 10 },
                      transition: {
                        delay: 0.3,
                        duration: 0.45 * !_,
                        ease: m.EASE_OUT,
                      },
                      children: [
                        (0, t.jsxs)(p.ButtonLink, {
                          className:
                            "justify-center sm:flex-1 rounded-full h-9",
                          href: x,
                          size: "md",
                          children: [
                            b,
                            (0, t.jsx)(a.ArrowRight, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          ],
                        }),
                        (0, t.jsxs)(p.ButtonLink, {
                          className:
                            "justify-center sm:flex-1 rounded-full h-9",
                          href: j,
                          size: "md",
                          variant: "outline",
                          children: [
                            N,
                            (0, t.jsx)(r.ArrowUpRight, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : null,
      }),
    });
  }
  function v({ shouldPlay: e }) {
    return (0, t.jsxs)("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-x-0 top-16 bottom-3",
      children: [
        [
          { rotate: -8, x: -70, y: 10, delay: 0 },
          { rotate: 8, x: 70, y: 10, delay: 0.08 },
        ].map((a) =>
          (0, t.jsx)(
            "div",
            {
              className:
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
              children: (0, t.jsxs)(o.motion.div, {
                animate: e
                  ? {
                      opacity: 1,
                      rotate: [a.rotate, 0.78 * a.rotate, a.rotate],
                      x: a.x,
                      y: [a.y, a.y - 5, a.y],
                    }
                  : { opacity: 1, rotate: a.rotate, x: a.x, y: a.y },
                className:
                  "flex h-28 w-36 flex-col justify-end gap-2 rounded-3xl border border-border/55 bg-background/46 p-4 backdrop-blur-xl",
                initial: !!e && { opacity: 0, rotate: a.rotate, x: a.x, y: 24 },
                transition: e
                  ? {
                      opacity: {
                        delay: a.delay,
                        duration: 0.4,
                        ease: m.EASE_OUT,
                      },
                      rotate: {
                        delay: a.delay,
                        duration: 5.6,
                        ease: m.EASE_IN_OUT,
                        repeat: 1 / 0,
                      },
                      x: { delay: a.delay, duration: 0.5, ease: m.EASE_OUT },
                      y: {
                        delay: a.delay,
                        duration: 5.6,
                        ease: m.EASE_IN_OUT,
                        repeat: 1 / 0,
                      },
                    }
                  : { duration: 0 },
                children: [
                  (0, t.jsx)("span", {
                    className: "h-2 w-3/5 rounded-full bg-foreground/22",
                  }),
                  (0, t.jsx)("span", {
                    className: "h-2 w-full rounded-full bg-foreground/12",
                  }),
                  (0, t.jsx)("span", {
                    className: "h-2 w-4/5 rounded-full bg-foreground/12",
                  }),
                ],
              }),
            },
            a.rotate,
          ),
        ),
        (0, t.jsx)("div", {
          className:
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
          children: (0, t.jsx)(o.motion.div, {
            animate: e
              ? { opacity: 1, rotate: [0, 2, 0, -2, 0], scale: [1, 1.035, 1] }
              : { opacity: 1, rotate: 0, scale: 1 },
            className:
              "grid size-24 place-items-center border border-border/60 bg-background/72 text-foreground backdrop-blur-xl rounded-full",
            initial: !!e && { opacity: 0, scale: 0.86 },
            transition: e
              ? {
                  opacity: { duration: 0.4, ease: m.EASE_OUT },
                  rotate: { duration: 6, ease: m.EASE_IN_OUT, repeat: 1 / 0 },
                  scale: { duration: 3, ease: m.EASE_IN_OUT, repeat: 1 / 0 },
                }
              : { duration: 0 },
            children: (0, t.jsx)(n.Rocket, {
              "aria-hidden": !0,
              className: "size-8",
              strokeWidth: 1.55,
            }),
          }),
        }),
      ],
    });
  }
  e.s(
    [
      "AnnouncementShaderLaunchPreview",
      0,
      function () {
        return (0, t.jsx)(w, {});
      },
    ],
    216906,
  );
}
