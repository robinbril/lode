// Module 286094
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(532181),
    n = e.i(772328),
    i = e.i(271645),
    a = e.i(237581),
    s = e.i(957618),
    l = e.i(647163);
  function o(e) {
    let t = new Map();
    return e.map((e) => {
      let r = t.get(e) ?? 0;
      return (t.set(e, r + 1), { key: `${e}-${r}`, letter: e });
    });
  }
  function c({ active: e, entering: n, letters: i, reduce: s }) {
    return (0, t.jsx)("span", {
      className: "col-start-1 row-start-1 inline-flex whitespace-pre",
      children: i.map(({ key: i, letter: l }, o) => {
        let c = o % 2 == 0 ? -1 : 1,
          u = n ? e : !e,
          m = n ? `translateY(${-(115 * c)}%)` : `translateY(${115 * c}%)`,
          f = s ? 0 : 0.014 * o,
          g = s
            ? { duration: 0.15, ease: a.EASE_OUT }
            : {
                transform: { ...a.SPRING_SWAP, delay: f },
                opacity: { duration: 0.18, ease: a.EASE_OUT, delay: f },
                filter: { duration: 0.18, ease: a.EASE_OUT, delay: f },
              };
        return (0, t.jsx)(
          "span",
          {
            className: "inline-grid overflow-hidden align-bottom",
            children: (0, t.jsx)(r.motion.span, {
              initial: !1,
              animate: s
                ? { opacity: +!!u }
                : {
                    transform: u ? "translateY(0%)" : m,
                    opacity: +!!u,
                    filter: u ? "blur(0px)" : "blur(7px)",
                  },
              transition: g,
              className:
                "col-start-1 row-start-1 inline-block will-change-[transform,filter,opacity]",
              children: " " === l ? " " : l,
            }),
          },
          i,
        );
      }),
    });
  }
  e.s(
    [
      "AlternatingTextSwap",
      0,
      function ({ text: e, hoverText: r, as: a = "span", className: u }) {
        let [m, f] = (0, i.useState)(!1),
          g = (0, s.useHoverCapable)(),
          h = (0, n.useReducedMotion)(),
          p = o(Array.from(e)),
          d = o(Array.from(r));
        return (0, t.jsxs)(a, {
          className: (0, l.cn)("inline-grid", u),
          onPointerEnter: () => {
            g && f(!0);
          },
          onPointerLeave: () => {
            g && f(!1);
          },
          onFocus: () => f(!0),
          onBlur: () => f(!1),
          children: [
            (0, t.jsx)("span", { className: "sr-only", children: e }),
            (0, t.jsxs)("span", {
              "aria-hidden": !0,
              className: "inline-grid whitespace-pre",
              children: [
                (0, t.jsx)(c, {
                  active: m,
                  entering: !1,
                  letters: p,
                  reduce: !!h,
                }),
                (0, t.jsx)(c, {
                  active: m,
                  entering: !0,
                  letters: d,
                  reduce: !!h,
                }),
              ],
            }),
          ],
        });
      },
    ],
    781317,
  );
  var u = e.i(387652);
  function m(e) {
    return e.toLocaleLowerCase().replace(/[^\p{L}\p{N}'’-]/gu, "");
  }
  function f({
    text: e,
    highlights: s,
    as: o = "p",
    className: c,
    highlightClassName: g,
    highlightInterval: h = 1800,
    highlightTextClassName: p,
    mode: d = "cycle",
  }) {
    let x = (0, i.useRef)(null),
      y = (0, u.useInView)(x, { amount: 0.45 }),
      v = (0, n.useReducedMotion)(),
      [b, E] = (0, i.useState)(!1),
      [j, w] = (0, i.useState)(-1),
      S = (0, i.useMemo)(() => e.trim().split(/\s+/), [e]),
      N = (0, i.useMemo)(() => {
        let e, t;
        return (
          (e = S.map(m)),
          (t = Array.from({ length: S.length }, () => -1)),
          s.forEach((r, n) => {
            let i = r.trim().split(/\s+/).map(m).filter(Boolean);
            if (0 !== i.length) {
              for (let r = 0; r <= e.length - i.length; r += 1)
                if (i.every((t, n) => e[r + n] === t))
                  for (let e = 0; e < i.length; e += 1)
                    -1 === t[r + e] && (t[r + e] = n);
            }
          }),
          t
        );
      }, [s, S]),
      A = s.length;
    return (
      (0, i.useEffect)(() => {
        y && E(!0);
      }, [y]),
      (0, i.useEffect)(() => {
        if (!y || 0 === A || ("accumulate" === d && j >= A - 1)) return;
        let e = setTimeout(
          () => {
            w((e) =>
              e < 0
                ? 0
                : "accumulate" === d
                  ? Math.min(e + 1, A - 1)
                  : (e + 1) % A,
            );
          },
          -1 === j
            ? v
              ? 200
              : Math.min((S.length - 1) * 45 + 550 + 300, 1800)
            : h,
        );
        return () => clearTimeout(e);
      }, [j, A, h, y, d, v, S.length]),
      (0, t.jsx)(o, {
        ref: x,
        className: (0, l.cn)("text-pretty", c),
        children: S.map((e, n) => {
          let i = S.slice(0, n).filter((t) => t === e).length,
            s = N[n],
            o = s >= 0,
            c = o && N[n + 1] === s,
            u = o && ("accumulate" === d ? s <= j : s === j);
          return (0, t.jsxs)(
            "span",
            {
              children: [
                (0, t.jsxs)(r.motion.span, {
                  initial: v
                    ? { opacity: 0 }
                    : {
                        transform: "translateY(30%)",
                        opacity: 0,
                        filter: "blur(10px)",
                      },
                  animate: b
                    ? v
                      ? { opacity: 1 }
                      : {
                          transform: "translateY(0%)",
                          opacity: 1,
                          filter: "blur(0px)",
                        }
                    : void 0,
                  transition: {
                    duration: v ? 0.2 : 0.55,
                    ease: a.EASE_OUT,
                    delay: v ? 0 : 0.045 * n,
                  },
                  className: (0, l.cn)(
                    "relative isolate inline-block transition-colors duration-200",
                    u && "text-orange-950",
                    u && p,
                  ),
                  children: [
                    o
                      ? (0, t.jsx)(r.motion.span, {
                          "aria-hidden": !0,
                          initial: !1,
                          animate: v
                            ? { opacity: +!!u }
                            : {
                                transform: u ? "scaleX(1)" : "scaleX(0.78)",
                                opacity: +!!u,
                              },
                          transition: v
                            ? { duration: 0.18, ease: a.EASE_OUT }
                            : a.SPRING_SWAP,
                          className: (0, l.cn)(
                            "absolute inset-y-[0.03em] -right-[0.12em] -left-[0.12em] -z-10 bg-orange-200",
                            c && "-right-[0.3em]",
                            "accumulate" === d && "origin-left",
                            g,
                          ),
                        })
                      : null,
                    e,
                  ],
                }),
                n < S.length - 1 ? " " : null,
              ],
            },
            `${e}-${i}`,
          );
        }),
      })
    );
  }
  (e.s(["BlurHighlight", 0, f], 50254),
    e.s(
      [
        "ProgressiveBlurHighlight",
        0,
        function ({ highlightInterval: e = 900, ...r }) {
          return (0, t.jsx)(f, {
            ...r,
            highlightInterval: e,
            mode: "accumulate",
          });
        },
      ],
      286094,
    ),
    e.s([], 440741));
}
