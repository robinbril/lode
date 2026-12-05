// Module 700410
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(730274),
    a = e.i(271645),
    n = e.i(824524),
    r = e.i(647163),
    s = e.i(88653),
    l = e.i(784046),
    o = e.i(847541),
    d = e.i(263676),
    c = e.i(532181),
    u = e.i(689573),
    m = e.i(772328),
    x = e.i(237581);
  let p = { duration: 0.15, ease: x.EASE_IN },
    f = {
      hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
      visible: (e = 0) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.5, ease: x.EASE_OUT, delay: 0.07 * e },
      }),
    },
    h = {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.2 } },
    },
    b = {
      initial: { opacity: 0, scale: 0.6, filter: "blur(4px)" },
      animate: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: x.SPRING_BOUNCE,
      },
      exit: (e = { sent: !1, index: 0 }) =>
        e.sent
          ? {
              opacity: 0,
              y: 28,
              scale: 0.85,
              filter: "blur(4px)",
              transition: {
                duration: 0.28,
                ease: x.EASE_IN,
                delay: 0.04 * e.index,
              },
            }
          : { opacity: 0, scale: 0.7, transition: p },
    },
    g = {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.15 } },
      exit: { opacity: 0, transition: { duration: 0.1 } },
    },
    v = {
      initial: { opacity: 0, y: -10, filter: "blur(4px)" },
      animate: (e = 0) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.4, ease: x.EASE_OUT, delay: e },
      }),
      exit: { opacity: 0, x: 16, transition: p },
    },
    y = {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.15 } },
      exit: { opacity: 0, transition: { duration: 0.1 } },
    },
    j = { x: [0, -6, 6, -4, 4, -2, 0] },
    w = { duration: 0.4 },
    N = { scale: [1, 0.92, 1.06, 1] },
    k = { duration: 0.4, ease: x.EASE_OUT };
  function C({ chip: e, shakeNonce: i, exit: s, disabled: l, onRemove: x }) {
    let p = (0, m.useReducedMotion)(),
      [f, h] = (0, u.useAnimate)(),
      v = !!e.error;
    return (
      (0, a.useEffect)(() => {
        i && !p && f.current && h(f.current, j, w);
      }, [i, p, h, f]),
      (0, t.jsxs)(c.motion.span, {
        ref: f,
        layout: !p && "position",
        variants: p ? g : b,
        initial: "initial",
        animate: "animate",
        exit: "exit",
        custom: s,
        className: (0, r.cn)(
          "inline-flex h-8 max-w-full items-center gap-1.5 rounded-full border pr-0.5 pl-3 text-sm",
          v
            ? "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300"
            : "border-border bg-background text-foreground",
        ),
        children: [
          v
            ? (0, t.jsx)(o.CircleAlert, {
                "aria-hidden": !0,
                className: "-ml-1 size-3.5 shrink-0",
              })
            : null,
          (0, t.jsx)("span", {
            className: "min-w-0 truncate",
            children: e.email,
          }),
          v
            ? (0, t.jsxs)("span", {
                className: "shrink-0 text-xs opacity-80",
                children: ["· ", e.error],
              })
            : null,
          (0, t.jsx)(n.Button, {
            type: "button",
            variant: "ghost",
            size: "icon",
            disabled: l,
            onClick: () => x(e.id),
            "aria-label": `Remove ${e.email}`,
            className:
              "relative size-7 shrink-0 text-current after:absolute after:-inset-1.5 hover:bg-foreground/5",
            children: (0, t.jsx)(d.X, {
              "aria-hidden": !0,
              className: "size-3.5",
            }),
          }),
        ],
      })
    );
  }
  let S = [",", " ", ";"],
    A = /[\s,;]+/,
    M = /^[A-Za-z0-9._%+-]+$/,
    E = /^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  function R(e) {
    return e
      .replace(/[<>"']/g, " ")
      .split(A)
      .map((e) => e.trim().replace(/^mailto:/i, ""))
      .filter((e) => e.length > 0);
  }
  function T(e) {
    return e.trim().toLowerCase();
  }
  let L = 0;
  function z({
    chips: e,
    draft: i,
    onDraftChange: n,
    onAdd: o,
    onCommitDraft: d,
    onRemove: c,
    onRemoveLast: u,
    shake: m,
    sending: x,
    disabled: p,
    label: f,
    placeholder: h,
    hint: b,
    status: g,
  }) {
    let v = (0, a.useId)(),
      y = (0, a.useRef)(null);
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-1.5",
      children: [
        (0, t.jsx)("label", {
          htmlFor: v,
          className: "px-1 font-medium text-foreground text-sm",
          children: f,
        }),
        (0, t.jsxs)("div", {
          onClick: (e) => {
            e.target === e.currentTarget && y.current?.focus();
          },
          className: (0, r.cn)(
            "flex min-h-10 flex-wrap items-center gap-1.5 rounded-3xl border border-border bg-background p-1 transition-colors duration-200",
            "focus-within:border-foreground/60",
            p && "opacity-60",
          ),
          children: [
            (0, t.jsx)(s.AnimatePresence, {
              initial: !1,
              children: e.map((e, i) =>
                (0, t.jsx)(
                  C,
                  {
                    chip: e,
                    shakeNonce: m?.id === e.id ? m.nonce : void 0,
                    exit: { sent: x, index: i },
                    disabled: p,
                    onRemove: c,
                  },
                  e.id,
                ),
              ),
            }),
            (0, t.jsx)(l.Input, {
              ref: y,
              id: v,
              type: "text",
              inputMode: "email",
              autoComplete: "off",
              spellCheck: !1,
              value: i,
              disabled: p,
              onChange: function (e) {
                if (!/[\s,;]/.test(e)) return void n(e);
                let t = e.split(/[\s,;]+/),
                  i = t.pop() ?? "",
                  a = t.filter(Boolean);
                (a.length && o(a), n(i));
              },
              onKeyDown: function (t) {
                let a = S.includes(t.key);
                if ("Enter" === t.key || a) {
                  if (!i.trim()) {
                    a && t.preventDefault();
                    return;
                  }
                  (t.preventDefault(), d());
                } else
                  "Backspace" === t.key &&
                    !i &&
                    e.length > 0 &&
                    (t.preventDefault(), u());
              },
              onPaste: function (e) {
                let t = e.clipboardData.getData("text"),
                  a = R(`${i} ${t}`);
                (!(a.length < 2) || /[\s,;]/.test(t.trim())) &&
                  (e.preventDefault(), o(a), n(""));
              },
              onBlur: d,
              placeholder: e.length ? "" : h,
              "aria-describedby": `${v}-hint`,
              className: "min-w-40 flex-1",
              classNames: {
                field: "h-8 border-0 bg-transparent",
                input: "pl-2",
              },
            }),
          ],
        }),
        (0, t.jsx)("p", {
          id: `${v}-hint`,
          className: "px-1 text-muted-foreground text-xs",
          children: b,
        }),
        (0, t.jsx)("span", {
          className: "sr-only",
          "aria-live": "polite",
          children: g ?? "",
        }),
      ],
    });
  }
  e.i(345538);
  var I = e.i(997659),
    $ = e.i(356352),
    P = e.i(852141),
    D = e.i(939597);
  function O({
    roles: e,
    value: i,
    onValueChange: a,
    label: n,
    disabled: s,
    compact: l,
    align: o = "start",
    className: d,
    buttonClassName: c,
  }) {
    return (0, t.jsxs)(I.AnimatedSelect, {
      value: i,
      onValueChange: (e) => a(e),
      disabled: s,
      children: [
        (0, t.jsx)(D.AnimatedSelectTrigger, {
          "aria-label": n,
          className: (0, r.cn)("w-auto min-w-40", d, c),
        }),
        (0, t.jsx)($.AnimatedSelectContent, {
          align: o,
          minWidth: l ? 256 : 208,
          children: e.map((e) =>
            (0, t.jsx)(
              P.AnimatedSelectItem,
              { value: e.id, description: e.description, children: e.label },
              e.id,
            ),
          ),
        }),
      ],
    });
  }
  function B({
    batch: e,
    roles: s,
    role: l,
    onRoleChange: o,
    note: d,
    onNoteChange: c,
    status: u,
    overBy: m,
    onSend: x,
    labels: p,
  }) {
    let f = (0, a.useId)(),
      h = "loading" === u,
      b = e.invalid.length,
      g = b > 0 ? p.invalidBlocking(b) : m > 0 ? p.seatsOver(m) : null,
      v = e.valid.length > 0 && 0 === b && 0 === m && !h;
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-4",
      children: [
        (0, t.jsx)(z, {
          chips: e.chips,
          draft: e.draft,
          onDraftChange: e.setDraft,
          onAdd: e.add,
          onCommitDraft: e.commitDraft,
          onRemove: e.remove,
          onRemoveLast: e.removeLast,
          shake: e.shake,
          sending: h,
          disabled: h,
          label: p.emailLabel,
          placeholder: p.emailPlaceholder,
          hint: p.emailHint,
          status: e.duplicateNotice ? p.duplicate(e.duplicateNotice) : null,
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-col gap-1.5",
          children: [
            (0, t.jsx)("span", {
              className: "px-1 font-medium text-foreground text-sm",
              children: p.roleLabel,
            }),
            (0, t.jsx)(O, {
              roles: s,
              value: l,
              onValueChange: o,
              label: p.roleLabel,
              disabled: h,
              className: "w-full",
              buttonClassName: "w-full",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-col gap-1.5",
          children: [
            (0, t.jsx)("label", {
              htmlFor: f,
              className: "px-1 font-medium text-foreground text-sm",
              children: p.noteLabel,
            }),
            (0, t.jsx)("textarea", {
              id: f,
              rows: 2,
              value: d,
              disabled: h,
              maxLength: 280,
              onChange: (e) => c(e.target.value),
              placeholder: p.notePlaceholder,
              className: (0, r.cn)(
                "min-h-20 resize-none rounded-2xl border border-border bg-background px-3.5 py-2.5 text-foreground text-sm outline-none transition-colors duration-200",
                "placeholder:text-muted-foreground/60 focus:border-foreground/60 disabled:opacity-60",
              ),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className:
            "flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between",
          children: [
            (0, t.jsx)("p", {
              "aria-live": "polite",
              className: (0, r.cn)(
                "min-h-4 px-1 text-xs",
                g
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-muted-foreground",
              ),
              children: g ?? "",
            }),
            (0, t.jsx)(n.StatefulButton, {
              type: "button",
              state: u,
              onClick: x,
              disabled: !v && "idle" === u,
              loadingText: p.sending,
              successText: p.sent,
              icon: (0, t.jsx)(i.Send, {
                "aria-hidden": !0,
                className: "size-4",
              }),
              className: "w-full sm:w-auto",
              children: p.send,
            }),
          ],
        }),
      ],
    });
  }
  var U = e.i(18643),
    V = e.i(349130);
  function _({ used: e, batch: i, limit: a, labels: n, className: l }) {
    let d = (0, m.useReducedMotion)(),
      u = e + i,
      f = Math.max(0, u - a),
      h = Math.max(0, a - u),
      b = Array.from({ length: a }, (t, i) =>
        i < e ? "used" : i < u ? (f > 0 ? "over" : "batch") : "free",
      );
    return (0, t.jsxs)("div", {
      className: (0, r.cn)("flex flex-col gap-2", l),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-baseline justify-between gap-3 text-sm",
          children: [
            (0, t.jsxs)("p", {
              className: "flex items-center gap-1 text-foreground",
              children: [
                (0, t.jsx)(V.DigitSwap, {
                  value: u,
                  direction: i > 0 ? "up" : "down",
                  className: (0, r.cn)(
                    "font-medium font-mono tabular-nums",
                    f > 0 && "text-amber-700 dark:text-amber-300",
                  ),
                }),
                (0, t.jsx)("span", {
                  className: "text-muted-foreground",
                  children: n.seatsOf(a),
                }),
              ],
            }),
            (0, t.jsx)(s.AnimatePresence, {
              mode: "popLayout",
              initial: !1,
              children: (0, t.jsx)(
                c.motion.p,
                {
                  initial: d ? { opacity: 0 } : { opacity: 0, y: 4 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, transition: p },
                  transition: { duration: 0.25, ease: x.EASE_OUT },
                  className: (0, r.cn)(
                    "flex items-center gap-1 text-xs",
                    f > 0
                      ? "text-amber-700 dark:text-amber-300"
                      : "text-muted-foreground",
                  ),
                  children:
                    f > 0
                      ? (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)(o.CircleAlert, {
                              "aria-hidden": !0,
                              className: "size-3.5",
                            }),
                            n.seatsOver(f),
                          ],
                        })
                      : n.seatsLeft(h),
                },
                f > 0 ? "over" : "left",
              ),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          role: "meter",
          "aria-label": n.seatsSummary(Math.min(u, a), a),
          "aria-valuemin": 0,
          "aria-valuemax": a,
          "aria-valuenow": Math.min(u, a),
          className: "flex h-2 gap-1",
          children: b.map((i, a) =>
            (0, t.jsx)(
              "span",
              {
                className:
                  "relative flex-1 overflow-hidden rounded-full bg-muted",
                children: (0, t.jsx)(c.motion.span, {
                  "aria-hidden": !0,
                  initial: !1,
                  animate: {
                    scaleX: +("free" !== i),
                    opacity: +("free" !== i),
                  },
                  transition: d
                    ? { duration: 0 }
                    : { ...x.SPRING_SWAP, delay: 0.03 * Math.max(0, a - e) },
                  className: (0, r.cn)(
                    "absolute inset-0 origin-left rounded-full transition-colors duration-200",
                    "used" === i && "bg-foreground",
                    "batch" === i && "bg-teal-500",
                    "over" === i && "bg-amber-500",
                  ),
                }),
              },
              a,
            ),
          ),
        }),
        (0, t.jsxs)("span", {
          className: "sr-only",
          "aria-live": "polite",
          children: [n.seatsSummary(u, a), f > 0 ? `. ${n.seatsOver(f)}` : ""],
        }),
      ],
    });
  }
  function q({ open: e, onOpenChange: i, used: a, seatLimit: r, ...s }) {
    let { labels: l, status: o, batch: c } = s,
      u = "loading" === o;
    return (0, t.jsxs)(U.AnimatedModal, {
      open: e,
      onOpenChange: (e) => {
        u || i(e);
      },
      backdropClassName: "bg-foreground/15 backdrop-blur-sm",
      viewportClassName: "overscroll-contain inset-3 sm:inset-6",
      panelClassName: "max-w-xl rounded-3xl",
      children: [
        (0, t.jsxs)("div", {
          className:
            "flex items-start justify-between gap-4 border-border border-b px-5 pt-5 pb-4 sm:px-6",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)(U.AnimatedModalTitle, {
                  className: "font-medium text-xl",
                  children: l.title,
                }),
                (0, t.jsx)(U.AnimatedModalDescription, {
                  className: "mt-1 text-muted-foreground text-sm",
                  children: l.description,
                }),
              ],
            }),
            (0, t.jsx)(n.Button, {
              type: "button",
              variant: "ghost",
              size: "icon",
              "aria-label": l.closeInvite,
              onClick: () => i(!1),
              disabled: u,
              "data-autofocus": !0,
              children: (0, t.jsx)(d.X, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-col gap-5 p-5 sm:p-6",
          children: [
            (0, t.jsx)(_, {
              used: a,
              batch: c.valid.length,
              limit: r,
              labels: l,
            }),
            (0, t.jsx)(B, { ...s }),
          ],
        }),
      ],
    });
  }
  var H = e.i(689664),
    W = e.i(508734),
    K = e.i(926894),
    F = e.i(741120),
    G = e.i(9982),
    X = e.i(313786);
  function Z({ open: e, onOpenChange: i, onConfirm: r, labels: s }) {
    let [l, o] = (0, a.useState)("idle"),
      d = (0, a.useRef)(void 0);
    async function c() {
      o("loading");
      try {
        (await r(), o("success"), (d.current = setTimeout(() => i(!1), 700)));
      } catch {
        o("error");
      }
    }
    return (
      (0, a.useEffect)(() => () => clearTimeout(d.current), []),
      (0, t.jsxs)(U.AnimatedModal, {
        open: e,
        onOpenChange: (e) => {
          "loading" !== l && i(e);
        },
        onExitComplete: () => o("idle"),
        panelClassName: "max-w-md p-6",
        children: [
          (0, t.jsx)(U.AnimatedModalTitle, {
            className: "font-medium text-foreground text-xl",
            children: s.resetTitle,
          }),
          (0, t.jsx)(U.AnimatedModalDescription, {
            className: "mt-2 text-muted-foreground text-sm",
            children: s.resetDescription,
          }),
          (0, t.jsxs)("div", {
            className:
              "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
            children: [
              (0, t.jsx)(n.Button, {
                type: "button",
                variant: "ghost",
                onClick: () => i(!1),
                disabled: "loading" === l,
                children: s.cancel,
              }),
              (0, t.jsx)(n.StatefulButton, {
                type: "button",
                state: l,
                onClick: c,
                loadingText: s.resetting,
                successText: s.resetDone,
                children: s.resetConfirm,
              }),
            ],
          }),
        ],
      })
    );
  }
  function J({
    link: e,
    roles: i,
    labels: s,
    onLinkChange: l,
    onResetLink: o,
    className: d,
  }) {
    let u = (0, m.useReducedMotion)(),
      p = (0, a.useId)(),
      { copied: f, copy: h } = (function (e = 1800) {
        let [t, i] = (0, a.useState)(!1),
          n = (0, a.useRef)(void 0);
        return (
          (0, a.useEffect)(() => () => clearTimeout(n.current), []),
          {
            copied: t,
            copy: (0, a.useCallback)(
              async (t) => {
                try {
                  await navigator.clipboard.writeText(t);
                } catch {
                  return !1;
                }
                return (
                  i(!0),
                  clearTimeout(n.current),
                  (n.current = setTimeout(() => i(!1), e)),
                  !0
                );
              },
              [e],
            ),
          }
        );
      })(),
      [b, g] = (0, a.useState)(!1),
      v = e.url.replace(/^https?:\/\//, "");
    async function y() {
      let t = await o();
      l({ ...e, url: t });
    }
    return (0, t.jsxs)("section", {
      "aria-labelledby": p,
      className: (0, r.cn)(
        "flex flex-col gap-4 rounded-2xl border border-border bg-background p-5",
        d,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start gap-3",
          children: [
            (0, t.jsx)("span", {
              className:
                "grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground",
              children: (0, t.jsx)(K.Link2, {
                "aria-hidden": !0,
                className: "size-4",
              }),
            }),
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)("h3", {
                  id: p,
                  className: "font-medium text-foreground text-base",
                  children: s.linkTitle,
                }),
                (0, t.jsx)("p", {
                  className: "text-muted-foreground text-sm",
                  children: s.linkDescription,
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)(c.motion.div, {
          initial: !1,
          animate: { opacity: e.enabled ? 1 : 0.5 },
          transition: { duration: 0.2, ease: x.EASE_OUT },
          className:
            "flex h-10 items-center gap-2 rounded-full border border-border pr-0.5 pl-4",
          children: [
            (0, t.jsx)("span", {
              className:
                "min-w-0 flex-1 truncate font-mono text-foreground text-xs",
              children: (0, t.jsx)(G.ActionSwapText, {
                value: e.url,
                animation: u ? "blur" : "roll",
                children: v,
              }),
            }),
            (0, t.jsx)(n.Button, {
              type: "button",
              variant: "ghost",
              size: "icon",
              disabled: !e.enabled,
              onClick: () => h(e.url),
              "aria-label": f ? s.copied : s.copyLink,
              className: "size-9 shrink-0",
              children: (0, t.jsx)(G.ActionSwapIcon, {
                value: f ? "copied" : "copy",
                children: f
                  ? (0, t.jsx)(H.Check, {
                      "aria-hidden": !0,
                      className: "size-4",
                    })
                  : (0, t.jsx)(W.Copy, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
              }),
            }),
            (0, t.jsx)("span", {
              className: "sr-only",
              "aria-live": "polite",
              children: f ? s.copied : "",
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-wrap items-center justify-between gap-3",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [
                (0, t.jsx)("span", {
                  className: "text-muted-foreground text-sm",
                  children: s.linkRoleLabel,
                }),
                (0, t.jsx)(O, {
                  roles: i,
                  value: e.role,
                  onValueChange: (t) => l({ ...e, role: t }),
                  label: s.linkRoleLabel,
                  disabled: !e.enabled,
                  compact: !0,
                  buttonClassName: "min-w-28",
                }),
              ],
            }),
            (0, t.jsxs)(n.Button, {
              type: "button",
              variant: "ghost",
              onClick: () => g(!0),
              disabled: !e.enabled,
              className: "gap-1.5 px-3",
              children: [
                (0, t.jsx)(F.RefreshCw, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
                s.resetLink,
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex flex-col gap-2 border-border border-t pt-4",
          children: [
            (0, t.jsx)(X.Switch, {
              checked: e.enabled,
              onCheckedChange: (t) => l({ ...e, enabled: t }),
              label: s.linkEnabled,
            }),
            (0, t.jsx)("p", {
              className: "text-muted-foreground text-xs",
              children: e.enabled ? e.expiresLabel : s.linkDisabledNote,
            }),
          ],
        }),
        (0, t.jsx)(Z, { open: b, onOpenChange: g, onConfirm: y, labels: s }),
      ],
    });
  }
  var Q = e.i(357443),
    Y = e.i(872289);
  function ee({ label: e, src: i, online: a, className: n }) {
    let s, l;
    return (0, t.jsxs)("span", {
      className: (0, r.cn)("relative inline-flex size-9 shrink-0", n),
      children: [
        i
          ? (0, t.jsx)("img", {
              src: i,
              alt: e,
              width: 36,
              height: 36,
              loading: "lazy",
              decoding: "async",
              className:
                "size-full rounded-full border border-border object-cover",
            })
          : (0, t.jsx)("span", {
              "aria-hidden": !0,
              className:
                "grid size-full place-items-center rounded-full border border-border bg-muted font-medium font-mono text-muted-foreground text-xs",
              children:
                ((l = (s = e.split("@")[0] ?? e)
                  .split(/[._\-\s]+/)
                  .filter(Boolean)).length > 1
                  ? `${l[0]?.[0] ?? ""}${l[1]?.[0] ?? ""}`
                  : s.slice(0, 2)
                ).toUpperCase() || "?",
            }),
        a
          ? (0, t.jsx)("span", {
              "aria-hidden": !0,
              className:
                "absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-background bg-emerald-500",
            })
          : null,
      ],
    });
  }
  function et({ members: e, roles: i, labels: a }) {
    let n = (0, m.useReducedMotion)();
    return (0, t.jsx)("ul", {
      className: "divide-y divide-border",
      children: e.map((e, r) =>
        (0, t.jsx)(
          ei,
          {
            member: e,
            roleLabel: i.find((t) => t.id === e.role)?.label ?? e.role,
            ownerLabel: a.owner,
            delay: n ? 0 : 0.045 * r,
            reduce: !!n,
          },
          e.id,
        ),
      ),
    });
  }
  function ei({ member: e, roleLabel: i, ownerLabel: a, delay: n, reduce: s }) {
    return (0, t.jsxs)(c.motion.li, {
      variants: s ? y : v,
      initial: "initial",
      animate: "animate",
      custom: n,
      className: "flex items-center gap-3 px-4 py-3",
      children: [
        (0, t.jsx)(ee, { label: e.name, src: e.avatar, online: e.online }),
        (0, t.jsxs)("div", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsxs)("p", {
              className:
                "flex items-center gap-2 truncate font-medium text-foreground text-sm",
              children: [
                (0, t.jsx)("span", { className: "truncate", children: e.name }),
                e.owner
                  ? (0, t.jsx)("span", {
                      className:
                        "shrink-0 rounded-full border border-border px-2 py-0.5 font-normal text-muted-foreground text-xs",
                      children: a,
                    })
                  : null,
              ],
            }),
            (0, t.jsx)("p", {
              className: "truncate text-muted-foreground text-xs",
              children: e.email,
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "flex shrink-0 flex-col items-end gap-1 text-right",
          children: [
            (0, t.jsx)("span", {
              className: "font-medium text-foreground text-sm",
              children: i,
            }),
            (0, t.jsx)("span", {
              className: (0, r.cn)(
                "text-xs",
                e.online
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-muted-foreground",
              ),
              children: e.lastActive,
            }),
          ],
        }),
      ],
    });
  }
  var ea = e.i(456420);
  let en = {
    name: "mail-plus",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8",
          key: "12jkf8",
        },
      ],
      [
        "path",
        { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" },
      ],
      ["path", { d: "M19 16v6", key: "tddt3s" }],
      ["path", { d: "M16 19h6", key: "xwg31i" }],
    ],
  };
  en.node;
  let er = (0, ea.default)(en);
  var es = e.i(825398);
  let el = (0, a.forwardRef)(function (
    {
      invite: e,
      roles: i,
      labels: r,
      delay: s,
      onResend: l,
      onRevoke: o,
      onChangeRole: x,
    },
    p,
  ) {
    let f = (0, m.useReducedMotion)(),
      [h, b] = (0, u.useAnimate)(),
      [g, j] = (0, a.useState)(!1),
      w = (0, a.useRef)(void 0);
    async function C() {
      g ||
        (!f && h.current && b(h.current, N, k),
        await l(e.id),
        j(!0),
        clearTimeout(w.current),
        (w.current = setTimeout(() => j(!1), 2200)));
    }
    return (
      (0, a.useEffect)(() => () => clearTimeout(w.current), []),
      (0, t.jsxs)(c.motion.li, {
        ref: p,
        layout: !f && "position",
        variants: f ? y : v,
        initial: "initial",
        animate: "animate",
        exit: "exit",
        custom: s,
        className: "flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center",
        children: [
          (0, t.jsxs)("div", {
            className: "flex min-w-0 flex-1 items-center gap-3",
            children: [
              (0, t.jsx)(ee, { label: e.email, src: e.avatar }),
              (0, t.jsxs)("div", {
                className: "min-w-0",
                children: [
                  (0, t.jsx)("p", {
                    className: "truncate font-medium text-foreground text-sm",
                    children: e.email,
                  }),
                  (0, t.jsx)("p", {
                    className: "text-muted-foreground text-xs",
                    children: r.invited(e.invitedAt),
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "flex items-center gap-1.5 pl-12 sm:pl-0",
            children: [
              (0, t.jsx)(O, {
                roles: i,
                value: e.role,
                onValueChange: (t) => x(e.id, t),
                label: `Role for ${e.email}`,
                compact: !0,
                align: "end",
                buttonClassName: "min-w-28",
              }),
              (0, t.jsx)("span", {
                ref: h,
                className: "inline-flex",
                children: (0, t.jsxs)(n.Button, {
                  type: "button",
                  variant: "ghost",
                  onClick: C,
                  "aria-label": g ? r.resent : `${r.resend} ${e.email}`,
                  className: "h-10 gap-1.5 px-3 text-sm",
                  children: [
                    (0, t.jsx)(G.ActionSwapIcon, {
                      value: g ? "sent" : "resend",
                      children: g
                        ? (0, t.jsx)(H.Check, {
                            "aria-hidden": !0,
                            className: "size-3.5",
                          })
                        : (0, t.jsx)(es.RotateCw, {
                            "aria-hidden": !0,
                            className: "size-3.5",
                          }),
                    }),
                    (0, t.jsx)(G.ActionSwapText, {
                      value: g ? "sent" : "resend",
                      children: g ? r.resent : r.resend,
                    }),
                  ],
                }),
              }),
              (0, t.jsx)(n.Button, {
                type: "button",
                variant: "ghost",
                size: "icon",
                onClick: () => o(e.id),
                "aria-label": `${r.revoke} ${e.email}`,
                className:
                  "size-10 text-muted-foreground hover:text-foreground",
                children: (0, t.jsx)(d.X, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
              }),
            ],
          }),
        ],
      })
    );
  });
  function eo({ pending: e, labels: i, lead: n = 0.18, ...r }) {
    let l = (0, m.useReducedMotion)(),
      o = (function (e, t = 0) {
        let i = (0, a.useRef)(null),
          n = null === i.current,
          r = i.current ?? new Set(),
          s = new Map(),
          l = 0;
        return (
          e.forEach((e, i) => {
            n
              ? s.set(e, 0.045 * i)
              : r.has(e)
                ? s.set(e, 0)
                : (s.set(e, t + 0.045 * l), (l += 1));
          }),
          (0, a.useEffect)(() => {
            i.current = new Set(e);
          }),
          s
        );
      })(
        e.map((e) => e.id),
        n,
      );
    return (0, t.jsxs)("div", {
      className: "relative",
      children: [
        (0, t.jsx)("ul", {
          className: "relative divide-y divide-border",
          children: (0, t.jsx)(s.AnimatePresence, {
            mode: "popLayout",
            children: e.map((e) =>
              (0, t.jsx)(
                el,
                {
                  invite: e,
                  labels: i,
                  delay: l ? 0 : (o.get(e.id) ?? 0),
                  ...r,
                },
                e.id,
              ),
            ),
          }),
        }),
        (0, t.jsx)(s.AnimatePresence, {
          initial: !1,
          children:
            0 === e.length
              ? (0, t.jsxs)(
                  c.motion.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0, transition: { duration: 0.1 } },
                    transition: { duration: 0.3, ease: x.EASE_OUT, delay: 0.1 },
                    className:
                      "flex flex-col items-center gap-3 px-6 py-10 text-center",
                    children: [
                      (0, t.jsx)("span", {
                        className:
                          "grid size-10 place-items-center rounded-full bg-muted text-muted-foreground",
                        children: (0, t.jsx)(er, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                      }),
                      (0, t.jsx)("p", {
                        className: "max-w-xs text-muted-foreground text-sm",
                        children: i.emptyPending,
                      }),
                    ],
                  },
                  "empty",
                )
              : null,
        }),
      ],
    });
  }
  function ed({
    tab: e,
    onTabChange: i,
    members: n,
    pending: r,
    roles: l,
    labels: o,
    onResend: d,
    onRevoke: u,
    onChangeRole: m,
  }) {
    let f = (0, a.useId)(),
      h = [
        { value: "members", label: o.membersTab, count: n.length },
        { value: "pending", label: o.pendingTab, count: r.length },
      ];
    return (0, t.jsxs)(Y.Tabs, {
      value: e,
      onValueChange: i,
      children: [
        (0, t.jsx)("div", {
          className: "px-5 pt-5 sm:px-6",
          children: (0, t.jsx)(Y.TabsList, {
            "aria-label": o.title,
            children: h.map((e) =>
              (0, t.jsx)(
                Y.TabsTrigger,
                {
                  value: e.value,
                  id: `${f}-${e.value}-tab`,
                  "aria-controls": `${f}-${e.value}-panel`,
                  children: (0, t.jsxs)("span", {
                    className: "inline-flex items-center gap-2",
                    children: [
                      e.label,
                      (0, t.jsx)("span", {
                        className:
                          "inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border px-1.5 font-mono text-muted-foreground text-xs tabular-nums leading-none",
                        children: (0, t.jsx)(V.DigitSwap, {
                          value: e.count,
                          className: "leading-none",
                        }),
                      }),
                    ],
                  }),
                },
                e.value,
              ),
            ),
          }),
        }),
        (0, t.jsx)(s.AnimatePresence, {
          mode: "wait",
          initial: !1,
          children: (0, t.jsx)(
            c.motion.div,
            {
              role: "tabpanel",
              id: `${f}-${e}-panel`,
              "aria-labelledby": `${f}-${e}-tab`,
              initial: { opacity: 0 },
              animate: {
                opacity: 1,
                transition: { duration: 0.2, ease: x.EASE_OUT },
              },
              exit: { opacity: 0, transition: p },
              className: "py-2",
              children:
                "members" === e
                  ? (0, t.jsx)(et, { members: n, roles: l, labels: o })
                  : (0, t.jsx)(eo, {
                      pending: r,
                      roles: l,
                      labels: o,
                      onResend: d,
                      onRevoke: u,
                      onChangeRole: m,
                    }),
            },
            e,
          ),
        }),
      ],
    });
  }
  let ec = {
      title: "Invite teammates",
      description: "Add people to Northwind Studio. They get an email to join.",
      emailLabel: "Email addresses",
      emailPlaceholder: "name@company.com",
      emailHint:
        "Press Enter, comma, or space to add. Paste a list to add many.",
      roleLabel: "Role for this batch",
      noteLabel: "Personal note",
      notePlaceholder: "Optional. Shown in the invite email.",
      send: "Send invites",
      sending: "Sending",
      sent: "Invites sent",
      seatsOf: (e) => `of ${e} seats used`,
      seatsSummary: (e, t) => `${e} of ${t} seats used`,
      seatsOver: (e) =>
        `${e} ${1 === e ? "invite exceeds" : "invites exceed"} your seat limit`,
      seatsLeft: (e) => `${e} ${1 === e ? "seat" : "seats"} left`,
      invalidBlocking: (e) =>
        `Fix or remove ${e} invalid ${1 === e ? "address" : "addresses"}`,
      duplicate: (e) => `${e} is already in this batch`,
      membersTab: "Members",
      pendingTab: "Pending",
      emptyPending: "No pending invites. New invites land here.",
      invited: (e) => `Invited ${e}`,
      resend: "Resend",
      resent: "Sent",
      revoke: "Revoke",
      linkTitle: "Invite link",
      linkDescription: "Anyone with this link can join the workspace.",
      linkEnabled: "Allow joining by link",
      linkDisabledNote: "Link is off. People who open it see a closed page.",
      copyLink: "Copy invite link",
      copied: "Link copied",
      resetLink: "Reset link",
      resetTitle: "Reset invite link?",
      resetDescription:
        "The current link stops working right away. Anyone who has not joined yet needs the new one.",
      resetConfirm: "Reset link",
      resetting: "Resetting",
      resetDone: "New link ready",
      cancel: "Cancel",
      linkRoleLabel: "Joins as",
      teamTitle: "Team",
      teamDescription:
        "Manage who can access Northwind Studio and invite new people.",
      openInvite: "Invite teammates",
      closeInvite: "Close invite form",
      owner: "Owner",
    },
    eu = [
      {
        id: "admin",
        label: "Admin",
        description: "Manages billing, seats, and settings",
      },
      {
        id: "member",
        label: "Member",
        description: "Creates and edits projects",
      },
      {
        id: "viewer",
        label: "Viewer",
        description: "Can view and comment only",
      },
    ],
    em = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=96&h=96&q=80`,
    ex = [
      {
        id: "m-ana",
        name: "Ana Okafor",
        email: "ana@northwind.studio",
        role: "admin",
        avatar: em("1494790108377-be9c29b29330"),
        lastActive: "Active now",
        online: !0,
        owner: !0,
      },
      {
        id: "m-jon",
        name: "Jon Reyes",
        email: "jon@northwind.studio",
        role: "admin",
        avatar: em("1500648767791-00dcc994a43e"),
        lastActive: "12m ago",
        online: !0,
      },
      {
        id: "m-lena",
        name: "Lena Brandt",
        email: "lena@northwind.studio",
        role: "member",
        avatar: em("1438761681033-6461ffad8d80"),
        lastActive: "2h ago",
      },
      {
        id: "m-rui",
        name: "Rui Tanaka",
        email: "rui@northwind.studio",
        role: "member",
        avatar: em("1507003211169-0a1dd7228f2d"),
        lastActive: "Yesterday",
      },
      {
        id: "m-sofia",
        name: "Sofia Marin",
        email: "sofia@northwind.studio",
        role: "viewer",
        avatar: em("1529626455594-4ff0802cfb7e"),
        lastActive: "3d ago",
      },
    ],
    ep = [
      {
        id: "p-theo",
        email: "theo@northwind.studio",
        role: "member",
        invitedAt: "2d ago",
        avatar: em("1506794778202-cad84cf45f1d"),
      },
      {
        id: "p-priya",
        email: "priya.k@fieldnotes.io",
        role: "viewer",
        invitedAt: "5d ago",
      },
    ],
    ef = {
      url: "https://app.northwind.studio/join/k7Qm-29xa",
      role: "member",
      enabled: !0,
      expiresLabel: "Expires in 7 days",
    },
    eh = (e) => new Promise((t) => setTimeout(t, e));
  function eb({
    members: e = ex,
    pending: i = ep,
    roles: s = eu,
    seatLimit: l = 10,
    inviteLink: o = ef,
    defaultRole: d = "member",
    labels: u,
    onInvite: x = () => eh(900),
    onResend: p = () => eh(450),
    onRevoke: b,
    onChangeRole: g,
    onResetLink: v = async () => (
      await eh(800),
      `https://app.northwind.studio/join/${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 6)}`
    ),
    onLinkChange: y,
    className: j,
  }) {
    let w = (0, m.useReducedMotion)(),
      N = (0, a.useId)(),
      k = (0, a.useMemo)(() => ({ ...ec, ...u }), [u]),
      [C, S] = (0, a.useState)(() => [...i]),
      [A, z] = (0, a.useState)(o),
      [I, $] = (0, a.useState)(d),
      [P, D] = (0, a.useState)(""),
      [O, B] = (0, a.useState)("idle"),
      [U, V] = (0, a.useState)("members"),
      [H, W] = (0, a.useState)(!1),
      K = (function (e) {
        let [t, i] = (0, a.useState)([]),
          [n, r] = (0, a.useState)(""),
          [s, l] = (0, a.useState)(null),
          [o, d] = (0, a.useState)(null),
          c = (0, a.useCallback)(
            (a) => {
              if (0 === a.length) return;
              let n = (function (e, t, i = new Set()) {
                  let a = [...e],
                    n = [];
                  for (let e of t) {
                    let t = T(e);
                    if (!t) continue;
                    let r = a.find((e) => e.email === t);
                    if (r) {
                      n.push(r);
                      continue;
                    }
                    let s = (function (e) {
                      let t = T(e);
                      return (
                        (L += 1),
                        {
                          id: `chip-${L}-${t}`,
                          email: t,
                          error: (function (e) {
                            let t = e.indexOf("@");
                            if (-1 === t) return "Missing @";
                            if (-1 !== e.indexOf("@", t + 1))
                              return "Too many @";
                            let i = e.slice(0, t),
                              a = e.slice(t + 1);
                            return i
                              ? a
                                ? !M.test(i) || i.startsWith(".")
                                  ? "Invalid characters"
                                  : a.includes(".")
                                    ? E.test(a)
                                      ? void 0
                                      : "Check the domain"
                                    : "Missing domain ending"
                                : "Missing domain"
                              : "Missing name";
                          })(t),
                        }
                      );
                    })(t);
                    (i.has(t) && (s.error = "Already on the team"), a.push(s));
                  }
                  return { chips: a, duplicates: n };
                })(t, a, e),
                r = n.duplicates.at(-1);
              (r && l((e) => ({ id: r.id, nonce: (e?.nonce ?? 0) + 1 })),
                d(r ? r.email : null),
                i(n.chips));
            },
            [t, e],
          ),
          u = (0, a.useCallback)(() => {
            let e = R(n);
            0 !== e.length && (c(e), r(""));
          }, [c, n]),
          m = (0, a.useCallback)((e) => {
            (i((t) => t.filter((t) => t.id !== e)), d(null));
          }, []),
          x = (0, a.useCallback)(() => {
            i((e) => e.slice(0, -1));
          }, []),
          p = (0, a.useCallback)(() => {
            (i([]), r(""), d(null));
          }, []),
          f = (0, a.useMemo)(() => t.filter((e) => !e.error), [t]),
          h = (0, a.useMemo)(() => t.filter((e) => e.error), [t]);
        return {
          chips: t,
          valid: f,
          invalid: h,
          draft: n,
          setDraft: r,
          shake: s,
          duplicateNotice: o,
          add: c,
          commitDraft: u,
          remove: m,
          removeLast: x,
          clear: p,
        };
      })(
        (0, a.useMemo)(
          () =>
            new Set([
              ...e.map((e) => e.email.toLowerCase()),
              ...C.map((e) => e.email.toLowerCase()),
            ]),
          [e, C],
        ),
      ),
      F = e.length + C.length,
      G = Math.max(0, F + K.valid.length - l);
    async function X() {
      if (K.draft.trim()) return void K.commitDraft();
      if (!K.valid.length || K.invalid.length || G > 0) return;
      let e = K.valid.map((e) => e.email);
      B("loading");
      try {
        await x(e, I, P.trim());
      } catch {
        (B("error"), setTimeout(() => B("idle"), 1600));
        return;
      }
      let t = Date.now();
      (S((i) => [
        ...e.map((e, i) => ({
          id: `invite-${t}-${i}`,
          email: e,
          role: I,
          invitedAt: "Just now",
        })),
        ...i,
      ]),
        K.clear(),
        D(""),
        B("success"),
        setTimeout(() => {
          (W(!1), V("pending"), B("idle"));
        }, 700));
    }
    let Z = w ? h : f,
      Y = (e) => ({
        variants: Z,
        initial: "hidden",
        animate: "visible",
        custom: e,
      });
    return (0, t.jsxs)("section", {
      "aria-labelledby": N,
      className: (0, r.cn)(
        "mx-auto w-full max-w-5xl overflow-clip rounded-3xl border border-border bg-background text-foreground",
        j,
      ),
      children: [
        (0, t.jsxs)(c.motion.header, {
          ...Y(0),
          className:
            "flex flex-col gap-5 border-border border-b p-5 sm:p-6 md:flex-row md:items-end md:justify-between",
          children: [
            (0, t.jsxs)("div", {
              className: "max-w-md",
              children: [
                (0, t.jsx)("h2", {
                  id: N,
                  className: "font-medium text-xl",
                  children: k.teamTitle,
                }),
                (0, t.jsx)("p", {
                  className: "mt-1 text-muted-foreground text-sm",
                  children: k.teamDescription,
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "flex w-full flex-col gap-4 sm:flex-row sm:items-end md:w-auto",
              children: [
                (0, t.jsx)(_, {
                  used: F,
                  batch: 0,
                  limit: l,
                  labels: k,
                  className: "w-full sm:w-56",
                }),
                (0, t.jsxs)(n.Button, {
                  type: "button",
                  onClick: () => W(!0),
                  "aria-haspopup": "dialog",
                  className: "shrink-0",
                  children: [
                    (0, t.jsx)(Q.UserPlus, {
                      className: "size-4",
                      "aria-hidden": "true",
                    }),
                    k.openInvite,
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("div", {
          className: "grid lg:grid-cols-[minmax(0,1fr)_22rem]",
          children: [
            (0, t.jsx)(c.motion.div, {
              ...Y(1),
              className: "min-w-0 lg:border-border lg:border-r",
              children: (0, t.jsx)(ed, {
                tab: U,
                onTabChange: V,
                members: e,
                pending: C,
                roles: s,
                labels: k,
                onResend: p,
                onRevoke: function (e) {
                  (S((t) => t.filter((t) => t.id !== e)), b?.(e));
                },
                onChangeRole: function (e, t) {
                  (S((i) => i.map((i) => (i.id === e ? { ...i, role: t } : i))),
                    g?.(e, t));
                },
              }),
            }),
            (0, t.jsx)(c.motion.div, {
              ...Y(2),
              className: "border-border border-t p-5 sm:p-6 lg:border-t-0",
              children: (0, t.jsx)(J, {
                link: A,
                roles: s,
                labels: k,
                onLinkChange: function (e) {
                  (z(e), y?.(e));
                },
                onResetLink: v,
              }),
            }),
          ],
        }),
        (0, t.jsx)(q, {
          open: H,
          onOpenChange: W,
          used: F,
          seatLimit: l,
          batch: K,
          roles: s,
          role: I,
          onRoleChange: $,
          note: P,
          onNoteChange: D,
          status: O,
          overBy: G,
          onSend: X,
          labels: k,
        }),
      ],
    });
  }
  e.s(
    [
      "TeamInvitePreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className: "w-full",
          children: (0, t.jsx)(eb, {}),
        });
      },
    ],
    700410,
  );
}
