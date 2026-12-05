// Module 897171
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(854878),
    r = e.i(88653),
    i = e.i(532181),
    a = e.i(894951),
    o = e.i(772328),
    s = e.i(271645),
    l = e.i(845129),
    c = e.i(647163),
    u = e.i(237581),
    d = e.i(263676),
    f = e.i(824524);
  e.i(422626);
  var m = e.i(332021);
  let p = (0, s.createContext)(null);
  function h({ label: e = "Close", className: n }) {
    let r = (0, s.useContext)(p);
    return (0, t.jsx)(m.MorphicTooltip, {
      content: e,
      side: "bottom",
      children: (0, t.jsx)(f.Button, {
        size: "icon",
        variant: "ghost",
        "aria-label": e,
        onClick: () => r?.close(),
        className: (0, c.cn)("size-8 shrink-0", n),
        children: (0, t.jsx)(d.X, {
          "aria-hidden": "true",
          className: "size-4",
        }),
      }),
    });
  }
  e.s(
    [
      "AnimatedModalBody",
      0,
      function ({ className: e, ...n }) {
        return (0, t.jsx)("div", { className: (0, c.cn)("p-5", e), ...n });
      },
      "AnimatedModalClose",
      0,
      h,
      "AnimatedModalContext",
      0,
      p,
      "AnimatedModalFooter",
      0,
      function ({ className: e, ...n }) {
        return (0, t.jsx)("footer", {
          className: (0, c.cn)(
            "flex flex-wrap justify-end gap-2 border-border border-t px-5 py-4",
            e,
          ),
          ...n,
        });
      },
      "AnimatedModalHeader",
      0,
      function ({
        children: e,
        hideClose: n = !1,
        closeLabel: r,
        className: i,
      }) {
        return (0, t.jsxs)("header", {
          className: (0, c.cn)(
            "flex items-start gap-4 border-border border-b px-5 py-4",
            i,
          ),
          children: [
            (0, t.jsx)("div", { className: "min-w-0 flex-1", children: e }),
            n ? null : (0, t.jsx)(h, { label: r }),
          ],
        });
      },
    ],
    897171,
  );
  var g = e.i(449492);
  let x = { type: "spring", stiffness: 320, damping: 34, mass: 0.9 };
  function y(e) {
    let t = e.style.borderRadius;
    e.style.borderRadius = "";
    let n = Number.parseFloat(getComputedStyle(e).borderTopLeftRadius);
    return ((e.style.borderRadius = t), Number.isFinite(n) ? n : 0);
  }
  function b(e, t, n) {
    return (0, g.animate)(t, n, {
      ...x,
      onUpdate: (t) => {
        e.style.borderRadius = `${t}px`;
      },
      onComplete: () => {
        e.style.borderRadius = "";
      },
    });
  }
  function v(e, t) {
    let n = t.getBoundingClientRect(),
      r = e.offsetWidth,
      i = e.offsetHeight;
    if (!r || !i || !n.width || !n.height) return null;
    let a = e.getBoundingClientRect();
    return {
      x: n.left + n.width / 2 - (a.left + a.width / 2),
      y: n.top + n.height / 2 - (a.top + a.height / 2),
      scaleX: n.width / r,
      scaleY: n.height / i,
    };
  }
  let w = null;
  window.addEventListener(
    "pointerdown",
    (e) => {
      w = { x: e.clientX, y: e.clientY, at: performance.now() };
    },
    { capture: !0, passive: !0 },
  );
  let j = i.motion.create(n.DialogBackdrop),
    E = i.motion.create(n.DialogPanel),
    k = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };
  function C({
    onClose: e,
    children: n,
    size: r = "md",
    mobileSheet: i = !0,
    expandFrom: d,
    backdropClassName: f,
    viewportClassName: m,
    panelClassName: h,
  }) {
    let M = !!(0, o.useReducedMotion)(),
      _ = (0, l.useMediaQuery)("(max-width: 639.98px)"),
      P = i && _ && !d,
      S = !!d && !M,
      R = (0, s.useRef)(null),
      N = (0, a.useDragControls)(),
      L = (0, s.useMemo)(() => ({ close: e }), [e]);
    (!(function (e, { enabled: t, startScale: n }) {
      (0, s.useLayoutEffect)(() => {
        let r = e.current;
        if (!t || !r) return;
        let i = (function () {
          if (w && performance.now() - w.at < 800) return w;
          let e = document.activeElement;
          if (!(e instanceof HTMLElement) || e === document.body) return null;
          let t = e.getBoundingClientRect();
          return { x: t.left + t.width / 2, y: t.top + t.height / 2 };
        })();
        if (!i) return;
        let a = r.getBoundingClientRect(),
          o = a.width / n,
          s = a.height / n,
          l = a.left + a.width / 2 - o / 2,
          c = a.top + a.height / 2 - s / 2;
        r.style.transformOrigin = `${i.x - l}px ${i.y - c}px`;
      }, [t, e, n]);
    })(R, { enabled: !M && !P && !S, startScale: 0.94 }),
      (0, s.useLayoutEffect)(() => {
        let e = R.current,
          t = d?.current;
        if (!S || !e || !t) return;
        let n = v(e, t);
        if (!n) return;
        let r = y(e),
          i = r / Math.min(n.scaleX, n.scaleY);
        ((e.style.transform = `translateX(${n.x}px) translateY(${n.y}px) scaleX(${n.scaleX}) scaleY(${n.scaleY})`),
          (e.style.borderRadius = `${i}px`));
        let a = (0, g.animate)(
            e,
            {
              x: [n.x, 0],
              y: [n.y, 0],
              scaleX: [n.scaleX, 1],
              scaleY: [n.scaleY, 1],
            },
            x,
          ),
          o = b(e, i, r);
        return () => {
          (a.stop(), o.stop());
        };
      }, [S, R, d]));
    let O = S
      ? {
          initial: !1,
          variants: {
            collapse: () =>
              (function (e, t) {
                if (!e || !t) return null;
                let n = v(e, t);
                if (!n) return null;
                let r = y(e);
                return (b(e, r, r / Math.min(n.scaleX, n.scaleY)), n);
              })(R.current, d?.current) ?? { opacity: 0 },
          },
          exit: "collapse",
          transition: x,
        }
      : M
        ? {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: {
              opacity: 0,
              transition: { duration: 0.1, ease: u.EASE_OUT },
            },
            transition: { duration: 0.1, ease: u.EASE_OUT },
          }
        : P
          ? {
              initial: { y: "110%" },
              animate: { y: 0 },
              exit: {
                y: "110%",
                transition: { duration: 0.22, ease: u.EASE_IN },
              },
              transition: { y: { duration: 0.42, ease: u.EASE_DRAWER } },
            }
          : {
              initial: { opacity: 0, scale: 0.94 },
              animate: { opacity: 1, scale: 1 },
              exit: {
                opacity: 0,
                scale: 0.94,
                transition: { duration: 0.15, ease: u.EASE_OUT },
              },
              transition: u.SPRING_PANEL,
            };
    return (0, t.jsxs)(p.Provider, {
      value: L,
      children: [
        (0, t.jsx)(j, {
          ...{
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: {
              opacity: 0,
              transition: { duration: M ? 0.1 : 0.15, ease: u.EASE_OUT },
            },
            transition: { duration: M ? 0.1 : 0.2, ease: u.EASE_OUT },
          },
          className: (0, c.cn)(
            "fixed inset-0 bg-foreground/15 backdrop-blur-sm",
            f,
          ),
        }),
        (0, t.jsx)("div", {
          className: (0, c.cn)(
            "fixed inset-4 z-[101] overflow-x-hidden overflow-y-auto",
            m,
          ),
          children: (0, t.jsx)("div", {
            className: (0, c.cn)(
              "flex min-h-full justify-center",
              P ? "items-end" : "items-center",
            ),
            children: (0, t.jsxs)(E, {
              ref: R,
              ...O,
              drag: !!P && "y",
              dragListener: !1,
              dragControls: N,
              dragConstraints: { top: 0, bottom: 0 },
              dragElastic: { top: 0, bottom: 1 },
              onDragEnd: (t, n) => {
                (n.offset.y > 96 || n.velocity.y > 500) && e();
              },
              className: (0, c.cn)(
                "relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto rounded-2xl border border-border bg-background text-foreground will-change-transform",
                k[r],
                h,
              ),
              children: [
                P
                  ? (0, t.jsx)("div", {
                      "aria-hidden": "true",
                      onPointerDown: (e) => N.start(e),
                      className:
                        "absolute top-0 left-1/2 z-10 flex h-6 w-24 -translate-x-1/2 cursor-grab touch-none justify-center pt-2 active:cursor-grabbing",
                      children: (0, t.jsx)("span", {
                        className:
                          "h-1 w-10 rounded-full bg-muted-foreground/30",
                      }),
                    })
                  : null,
                n,
              ],
            }),
          }),
        }),
      ],
    });
  }
  let M = n.DialogTitle,
    _ = n.DialogDescription;
  e.s(
    [
      "AnimatedModal",
      0,
      function ({
        open: e,
        onOpenChange: i,
        onExitComplete: a,
        className: o,
        ...s
      }) {
        return (0, t.jsx)(r.AnimatePresence, {
          onExitComplete: a,
          children: e
            ? (0, t.jsx)(
                n.Dialog,
                {
                  open: !0,
                  onClose: () => i(!1),
                  className: (0, c.cn)("relative z-[100]", o),
                  children: (0, t.jsx)(C, { onClose: () => i(!1), ...s }),
                },
                "animated-modal",
              )
            : null,
        });
      },
      "AnimatedModalDescription",
      0,
      _,
      "AnimatedModalTitle",
      0,
      M,
    ],
    18643,
  );
}
