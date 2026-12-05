// Module 970599
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(395925),
    s = e.i(271645),
    a = e.i(824524),
    n = e.i(532181),
    r = e.i(647163),
    l = e.i(237581);
  function o({
    labels: e,
    privacyHref: i,
    illustration: s,
    reduce: c,
    onRejectAll: d,
    onCustomize: u,
    onAcceptAll: h,
    className: m,
  }) {
    let p = c
      ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
      : {
          hidden: { opacity: 0, y: 6 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: l.EASE_OUT },
          },
        };
    return (0, t.jsxs)(n.motion.section, {
      "aria-label": e.regionLabel,
      ...{
        variants: c
          ? {
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { duration: 0.2, ease: l.EASE_OUT },
              },
              exit: {
                opacity: 0,
                transition: { duration: 0.12, ease: l.EASE_IN },
              },
            }
          : {
              hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 0.5,
                  ease: l.EASE_OUT,
                  delayChildren: 0.08,
                  staggerChildren: 0.07,
                },
              },
              exit: {
                opacity: 0,
                y: 12,
                filter: "blur(4px)",
                transition: { duration: 0.15, ease: l.EASE_IN },
              },
            },
        initial: "hidden",
        animate: "show",
        exit: "exit",
      },
      className: (0, r.cn)(
        "pointer-events-auto w-full max-w-sm rounded-3xl border border-border bg-background p-4 text-foreground will-change-transform",
        m,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start gap-3",
          children: [
            s
              ? (0, t.jsx)(n.motion.div, {
                  variants: p,
                  className:
                    "flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-foreground",
                  children: s,
                })
              : null,
            (0, t.jsxs)(n.motion.div, {
              variants: p,
              className: "min-w-0 flex-1 pt-0.5",
              children: [
                (0, t.jsx)("p", {
                  className: "font-medium text-sm",
                  children: e.title,
                }),
                (0, t.jsxs)("p", {
                  className: "mt-1 text-muted-foreground text-xs leading-5",
                  children: [
                    e.message,
                    " ",
                    i
                      ? (0, t.jsx)("a", {
                          href: i,
                          className:
                            "rounded-sm text-foreground underline decoration-border underline-offset-2 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          children: e.privacy,
                        })
                      : null,
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)(n.motion.div, {
          variants: p,
          className: "mt-4 flex flex-wrap items-center gap-2",
          children: [
            (0, t.jsx)(a.Button, {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: d,
              className: "h-8 px-3 text-xs",
              children: e.rejectAll,
            }),
            (0, t.jsx)(a.Button, {
              type: "button",
              size: "sm",
              variant: "ghost",
              onClick: u,
              className: "h-8 px-3 text-xs",
              children: e.customize,
            }),
            (0, t.jsx)(a.Button, {
              type: "button",
              size: "sm",
              variant: "primary",
              onClick: h,
              className: "ml-auto h-8 px-3 text-xs",
              children: e.acceptAll,
            }),
          ],
        }),
      ],
    });
  }
  var c = e.i(313786);
  function d({
    category: e,
    checked: i,
    onCheckedChange: s,
    alwaysOnLabel: a,
    index: r,
    reduce: o,
  }) {
    let u = e.icon;
    return (0, t.jsxs)(n.motion.li, {
      ...(o
        ? { initial: !1 }
        : {
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            transition: {
              delay: 0.06 + 0.045 * r,
              duration: 0.32,
              ease: l.EASE_OUT,
            },
          }),
      className: "flex items-center gap-3 py-3",
      children: [
        u
          ? (0, t.jsx)("span", {
              className:
                "flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground",
              children: (0, t.jsx)(u, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            })
          : null,
        (0, t.jsxs)("div", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsxs)("p", {
              className: "flex items-center gap-2 font-medium text-sm",
              children: [
                e.label,
                e.required
                  ? (0, t.jsx)("span", {
                      className:
                        "rounded-full px-2 py-0.5 font-normal text-muted-foreground text-xs shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_3px_rgba(255,255,255,0.08)]",
                      children: a,
                    })
                  : null,
              ],
            }),
            (0, t.jsx)("p", {
              className: "text-muted-foreground text-xs",
              children: e.description,
            }),
          ],
        }),
        (0, t.jsx)(c.Switch, {
          checked: !!e.required || i,
          onCheckedChange: s,
          disabled: e.required,
          className: "shrink-0",
          ariaLabel: e.required ? `${e.label}, ${a.toLowerCase()}` : e.label,
        }),
      ],
    });
  }
  var u = e.i(88653),
    h = e.i(772328),
    m = e.i(18643),
    p = e.i(456420);
  let x = {
    name: "chart-no-axes-column",
    size: 24,
    node: [
      ["path", { d: "M5 21v-6", key: "1hz6c0" }],
      ["path", { d: "M12 21V3", key: "1lcnhd" }],
      ["path", { d: "M19 21V9", key: "unv183" }],
    ],
    aliases: ["bar-chart-2"],
  };
  x.node;
  let f = (0, p.default)(x);
  var y = e.i(165489),
    g = e.i(584026),
    b = e.i(112092);
  let j = [
      {
        id: "necessary",
        label: "Necessary",
        description: "Keeps the site secure and remembers your session.",
        required: !0,
        icon: g.ShieldCheck,
      },
      {
        id: "analytics",
        label: "Analytics",
        description: "Counts visits so we can see which pages help.",
        icon: f,
      },
      {
        id: "marketing",
        label: "Marketing",
        description: "Shows ads that match what you looked at here.",
        icon: y.Megaphone,
      },
      {
        id: "functional",
        label: "Functional",
        description: "Remembers choices like language and theme.",
        icon: b.SlidersHorizontal,
      },
    ],
    k = {
      regionLabel: "Cookie consent",
      title: "We use cookies",
      message:
        "Some keep the site running. Others help us measure and improve it, only with your OK.",
      privacy: "Privacy policy",
      rejectAll: "Reject all",
      customize: "Customize",
      acceptAll: "Accept all",
      preferencesTitle: "Cookie preferences",
      preferencesDescription:
        "Pick what we can use. You can change this any time.",
      alwaysOn: "Always on",
      save: "Save choices",
      saved: "Saved",
      close: "Close",
      settings: "Cookie settings",
      count: (e, t) => `${e} of ${t} on`,
    };
  function v(e) {
    return Object.fromEntries(e.map((e) => [e.id, !0]));
  }
  function w(e) {
    return Object.fromEntries(
      e.map((e) => [e.id, !!e.required || !!e.defaultEnabled]),
    );
  }
  function N(e, t) {
    return Object.fromEntries(e.map((e) => [e.id, !!e.required || !!t[e.id]]));
  }
  let C = { duration: 3.2, ease: "easeInOut", repeat: 1 / 0 };
  function S({ accentClassName: e = "text-amber-500", className: i }) {
    let a = (0, h.useReducedMotion)(),
      l = `cookie-bite-${(0, s.useId)().replace(/:/g, "")}`;
    return (0, t.jsxs)("svg", {
      viewBox: "0 0 48 48",
      fill: "none",
      "aria-hidden": "true",
      className: (0, r.cn)("size-12", i),
      children: [
        (0, t.jsx)("defs", {
          children: (0, t.jsxs)("mask", {
            id: l,
            children: [
              (0, t.jsx)("rect", { width: "48", height: "48", fill: "white" }),
              (0, t.jsx)("circle", {
                cx: "29.4",
                cy: "10.6",
                r: "2.8",
                fill: "black",
              }),
            ],
          }),
        }),
        (0, t.jsx)(n.motion.g, {
          className: e,
          animate: a ? void 0 : { y: [0, -1.5, 0] },
          transition: C,
          children: (0, t.jsxs)("g", {
            mask: `url(#${l})`,
            children: [
              (0, t.jsx)("circle", {
                cx: "24",
                cy: "15.5",
                r: "6.5",
                fill: "currentColor",
              }),
              (0, t.jsx)("circle", {
                cx: "21",
                cy: "13.4",
                r: "0.9",
                fill: "black",
                fillOpacity: "0.35",
              }),
              (0, t.jsx)("circle", {
                cx: "24.6",
                cy: "11.8",
                r: "0.8",
                fill: "black",
                fillOpacity: "0.35",
              }),
              (0, t.jsx)("circle", {
                cx: "26.2",
                cy: "15.6",
                r: "0.9",
                fill: "black",
                fillOpacity: "0.35",
              }),
              (0, t.jsx)("circle", {
                cx: "20.8",
                cy: "17",
                r: "0.7",
                fill: "black",
                fillOpacity: "0.35",
              }),
            ],
          }),
        }),
        (0, t.jsx)("path", {
          d: "M17 20h14v2c2.5.6 4 2.6 4 5v9a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4v-9c0-2.4 1.5-4.4 4-5z",
          className: "fill-muted",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinejoin: "round",
        }),
        (0, t.jsx)("rect", {
          x: "15.5",
          y: "18.25",
          width: "17",
          height: "2.75",
          rx: "1.375",
          className: "fill-muted",
          stroke: "currentColor",
          strokeWidth: "1.5",
        }),
        (0, t.jsx)("rect", {
          x: "18.5",
          y: "27",
          width: "11",
          height: "7",
          rx: "2",
          stroke: "currentColor",
          strokeOpacity: "0.35",
          strokeWidth: "1.25",
        }),
        (0, t.jsx)("path", {
          d: "M21 30.5h6",
          stroke: "currentColor",
          strokeOpacity: "0.35",
          strokeWidth: "1.25",
          strokeLinecap: "round",
        }),
        (0, t.jsx)("g", {
          transform: "translate(35.5 9.5)",
          children: (0, t.jsxs)(n.motion.g, {
            style: { transformBox: "fill-box", transformOrigin: "center" },
            initial: { rotate: 22 },
            animate: a ? { rotate: 22 } : { rotate: [22, 14, 22] },
            transition: a ? { duration: 0 } : C,
            children: [
              (0, t.jsx)("rect", {
                x: "-7",
                y: "-1.4",
                width: "14",
                height: "2.8",
                rx: "1.4",
                className: "fill-muted",
                stroke: "currentColor",
                strokeWidth: "1.5",
              }),
              (0, t.jsx)("rect", {
                x: "-2",
                y: "-3.6",
                width: "4",
                height: "2.2",
                rx: "1.1",
                stroke: "currentColor",
                strokeWidth: "1.5",
              }),
            ],
          }),
        }),
      ],
    });
  }
  var M = e.i(897171);
  function z({
    categories: e,
    draft: i,
    onToggle: s,
    labels: n,
    saveState: r,
    busy: l,
    onSave: o,
    onAcceptAll: c,
    reduce: u,
  }) {
    let h = e.filter((e) => e.required || i[e.id]).length;
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsxs)(M.AnimatedModalHeader, {
          closeLabel: n.close,
          children: [
            (0, t.jsx)(m.AnimatedModalTitle, {
              className: "font-medium text-base",
              children: n.preferencesTitle,
            }),
            (0, t.jsx)(m.AnimatedModalDescription, {
              className: "mt-0.5 text-muted-foreground text-xs",
              children: n.preferencesDescription,
            }),
          ],
        }),
        (0, t.jsx)(M.AnimatedModalBody, {
          className: "px-5 py-1",
          children: (0, t.jsx)("ul", {
            className: "divide-y divide-border",
            children: e.map((e, a) =>
              (0, t.jsx)(
                d,
                {
                  category: e,
                  checked: !!i[e.id],
                  onCheckedChange: (t) => s(e.id, t),
                  alwaysOnLabel: n.alwaysOn,
                  index: a,
                  reduce: u,
                },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsxs)(M.AnimatedModalFooter, {
          className: "items-center gap-2 py-3",
          children: [
            (0, t.jsx)("p", {
              "aria-live": "polite",
              className:
                "mr-auto font-mono text-muted-foreground text-xs tabular-nums",
              children: n.count(h, e.length),
            }),
            (0, t.jsx)(a.StatefulButton, {
              type: "button",
              size: "sm",
              variant: "outline",
              state: r,
              successText: n.saved,
              onClick: () => {
                l || o();
              },
              className: "h-8 px-3 text-xs",
              children: n.save,
            }),
            (0, t.jsx)(a.Button, {
              type: "button",
              size: "sm",
              variant: "primary",
              onClick: () => {
                l || c();
              },
              className: "h-8 px-3 text-xs",
              children: n.acceptAll,
            }),
          ],
        }),
      ],
    });
  }
  let A = {
    name: "cookie",
    size: 24,
    node: [
      ["path", { d: "M11 17h.01", key: "dukryu" }],
      [
        "path",
        {
          d: "M11.496 2c.324-.016.558.292.529.615a4 4 0 004.235 4.368.713.713 0 01.758.757 4 4 0 004.366 4.237c.323-.03.63.204.614.527a10 10 0 01-2.915 6.566A1 1 0 114.93 4.918 10 10 0 0111.496 2",
          key: "1x76et",
        },
      ],
      ["path", { d: "M12 12h.01", key: "1mp3jc" }],
      ["path", { d: "M16 16h.01", key: "1f9h7w" }],
      ["path", { d: "M16 3h.01", key: "ll0zb8" }],
      ["path", { d: "M21 4h.01", key: "uw58yv" }],
      ["path", { d: "M21 8h.01", key: "17axm7" }],
      ["path", { d: "M7 14h.01", key: "1qa3f1" }],
      ["path", { d: "M9 8h.01", key: "1jwowd" }],
    ],
  };
  A.node;
  let E = (0, p.default)(A);
  e.i(422626);
  var O = e.i(332021);
  function T({ label: e, onOpen: i, takeFocus: r = !1, side: o, reduce: c }) {
    let d = (0, s.useRef)(null);
    return (
      (0, s.useEffect)(() => {
        r && d.current?.focus({ preventScroll: !0 });
      }, [r]),
      (0, t.jsx)(n.motion.div, {
        ...(c
          ? {
              initial: { opacity: 0 },
              animate: {
                opacity: 1,
                transition: { duration: 0.2, ease: l.EASE_OUT },
              },
              exit: {
                opacity: 0,
                transition: { duration: 0.12, ease: l.EASE_IN },
              },
            }
          : {
              initial: { opacity: 0, y: 8, scale: 0.96 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.24, ease: l.EASE_OUT },
              },
              exit: {
                opacity: 0,
                y: 8,
                scale: 0.96,
                transition: { duration: 0.15, ease: l.EASE_IN },
              },
            }),
        className: "pointer-events-auto",
        children: (0, t.jsx)(O.MorphicTooltip, {
          content: e,
          side: "left" === o ? "right" : "left",
          children: (0, t.jsx)(a.Button, {
            ref: d,
            type: "button",
            size: "icon",
            variant: "outline",
            "aria-label": e,
            onClick: i,
            className: "bg-background text-foreground",
            children: (0, t.jsx)(E, {
              className: "size-4",
              "aria-hidden": "true",
            }),
          }),
        }),
      })
    );
  }
  function _({
    categories: e = j,
    value: i,
    defaultValue: a,
    onChange: n,
    onAcceptAll: l,
    onRejectAll: c,
    open: d,
    defaultOpen: p,
    onOpenChange: x,
    labels: f,
    privacyHref: y = "#privacy",
    position: g = "fixed",
    side: b = "left",
    storageKey: C,
    showSettingsButton: M = !0,
    illustration: A,
    className: E,
  }) {
    let O = { ...k, ...f },
      q = !!(0, h.useReducedMotion)(),
      {
        consent: R,
        commit: B,
        bannerOpen: H,
        setBannerOpen: I,
        ready: L,
      } = (function ({
        categories: e,
        value: t,
        defaultValue: i = null,
        onChange: a,
        open: n,
        defaultOpen: r,
        onOpenChange: l,
        storageKey: o,
      }) {
        let [c, d] = (0, s.useState)(i),
          [u, h] = (0, s.useState)(r ?? !i),
          [m, p] = (0, s.useState)(!o),
          x = void 0 !== t ? t : c,
          f = n ?? u,
          y = (0, s.useCallback)(
            (e) => {
              (void 0 === n && h(e), l?.(e));
            },
            [n, l],
          );
        return (
          (0, s.useEffect)(() => {
            if (!o) return;
            let t = (function (e) {
              try {
                let t = window.localStorage.getItem(e);
                if (!t) return null;
                let i = JSON.parse(t);
                return i.consent && "object" == typeof i.consent
                  ? i.consent
                  : null;
              } catch {
                return null;
              }
            })(o);
            (t && (d(N(e, t)), h(!1), l?.(!1)), p(!0));
          }, [o]),
          {
            consent: x,
            commit: (0, s.useCallback)(
              (i, s) => {
                let n = N(e, i);
                return (
                  void 0 === t && d(n),
                  o &&
                    (function (e, t) {
                      try {
                        window.localStorage.setItem(
                          e,
                          JSON.stringify({
                            consent: t,
                            savedAt: new Date().toISOString(),
                          }),
                        );
                      } catch {}
                    })(o, n),
                  a?.(n, s),
                  n
                );
              },
              [e, a, o, t],
            ),
            bannerOpen: f,
            setBannerOpen: y,
            ready: m,
          }
        );
      })({
        categories: e,
        value: i,
        defaultValue: a,
        onChange: n,
        open: d,
        defaultOpen: p,
        onOpenChange: x,
        storageKey: C,
      }),
      [P, U] = (0, s.useState)(!1),
      [W, $] = (0, s.useState)(() => w(e)),
      [F, D] = (0, s.useState)("idle"),
      [K, V] = (0, s.useState)(!1),
      [J, Y] = (0, s.useState)(!1),
      G = (0, s.useRef)(!1),
      Q = (0, s.useRef)([]);
    (0, s.useEffect)(
      () => () => {
        for (let e of Q.current) window.clearTimeout(e);
      },
      [],
    );
    let X = () => {
        let e = document.activeElement;
        Y(e instanceof HTMLElement && e.matches(":focus-visible"));
      },
      Z = (e, t) => {
        (B(e, t), "accept-all" === t && l?.(), "reject-all" === t && c?.());
      },
      ee = (t) => {
        (X(),
          Z(
            "accept-all" === t
              ? v(e)
              : Object.fromEntries(e.map((e) => [e.id, !!e.required])),
            t,
          ),
          I(!1));
      },
      et = () => {
        ($(R ?? w(e)), D("idle"), V(!1), U(!0));
      },
      ei = (e) => {
        (H && X(),
          (G.current = H),
          Q.current.push(window.setTimeout(() => U(!1), e)));
      };
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("div", {
          className: (0, r.cn)(
            "fixed" === g ? "fixed" : "absolute",
            "pointer-events-none inset-x-4 bottom-4 z-50 flex",
            "right" === b ? "justify-end" : "justify-start",
            E,
          ),
          children: (0, t.jsx)(u.AnimatePresence, {
            mode: "wait",
            children:
              L && H
                ? (0, t.jsx)(
                    o,
                    {
                      labels: O,
                      privacyHref: y,
                      illustration: void 0 === A ? (0, t.jsx)(S, {}) : A,
                      reduce: q,
                      onRejectAll: () => ee("reject-all"),
                      onCustomize: et,
                      onAcceptAll: () => ee("accept-all"),
                    },
                    "banner",
                  )
                : L && !H && M
                  ? (0, t.jsx)(
                      T,
                      {
                        label: O.settings,
                        onOpen: et,
                        takeFocus: J,
                        side: b,
                        reduce: q,
                      },
                      "settings",
                    )
                  : null,
          }),
        }),
        (0, t.jsx)(m.AnimatedModal, {
          open: P,
          onOpenChange: (e) => {
            (e || !K) && U(e);
          },
          onExitComplete: () => {
            (V(!1), G.current && ((G.current = !1), I(!1)));
          },
          children: (0, t.jsx)(z, {
            categories: e,
            draft: W,
            onToggle: (e, t) => $((i) => ({ ...i, [e]: t })),
            labels: O,
            saveState: F,
            busy: K,
            onSave: () => {
              (V(!0), Z(W, "custom"), D("success"), ei(q ? 500 : 750));
            },
            onAcceptAll: () => {
              (V(!0), $(v(e)), Z(v(e), "accept-all"), ei(360 * !q));
            },
            reduce: q,
          }),
        }),
      ],
    });
  }
  let q = ["w-11/12", "w-10/12", "w-9/12"];
  e.s(
    [
      "CookieConsentPreview",
      0,
      function () {
        let [e, n] = (0, s.useState)(!0),
          [r, l] = (0, s.useState)(null);
        return (0, t.jsx)("div", {
          className: "w-full px-4 py-10",
          children: (0, t.jsxs)("div", {
            className:
              "relative mx-auto h-96 w-full max-w-3xl overflow-clip rounded-3xl border border-border bg-background",
            children: [
              (0, t.jsxs)("div", {
                "aria-hidden": "true",
                className: "space-y-8 p-5 sm:p-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [
                      (0, t.jsx)("span", {
                        className: "size-6 rounded-full bg-muted",
                      }),
                      (0, t.jsx)("span", {
                        className: "h-2 w-12 rounded-full bg-muted",
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "hidden h-2 w-10 rounded-full bg-muted sm:block",
                      }),
                      (0, t.jsx)("span", {
                        className:
                          "hidden h-2 w-14 rounded-full bg-muted sm:block",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "max-w-md space-y-3",
                    children: [
                      (0, t.jsx)("span", {
                        className: "block h-4 w-3/4 rounded-full bg-muted",
                      }),
                      (0, t.jsx)("span", {
                        className: "block h-4 w-1/2 rounded-full bg-muted",
                      }),
                      (0, t.jsx)("div", {
                        className: "space-y-2 pt-2",
                        children: q.map((e) =>
                          (0, t.jsx)(
                            "span",
                            {
                              className: `block h-2 rounded-full bg-muted/70 ${e}`,
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)(a.Button, {
                type: "button",
                size: "sm",
                variant: "outline",
                disabled: e,
                onClick: () => {
                  (l(null), n(!0));
                },
                className: "absolute top-4 right-4 h-8 px-3 text-xs",
                children: [
                  (0, t.jsx)(i.RotateCcw, {
                    className: "size-3.5",
                    "aria-hidden": "true",
                  }),
                  "Reset",
                ],
              }),
              (0, t.jsx)(_, {
                position: "absolute",
                value: r,
                onChange: l,
                open: e,
                onOpenChange: n,
              }),
            ],
          }),
        });
      },
    ],
    970599,
  );
}
