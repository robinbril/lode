// Module 298518
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(689664),
    r = e.i(271645),
    i = e.i(824524);
  function a({
    defaultTagName: e,
    props: t,
    render: n,
    state: i = {},
    stateAttributesMapping: o,
  }) {
    let u = l(
      (function (e, t) {
        let n = {};
        for (let r of Object.keys(e)) {
          let i = e[r],
            a = t?.[r]?.(i);
          if (a) {
            Object.assign(n, a);
            continue;
          }
          if ("slot" === r) {
            n["data-slot"] = i;
            continue;
          }
          let l = `data-${String(r).replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`;
          "boolean" == typeof i
            ? (n[l] = i ? "" : void 0)
            : null != i && (n[l] = String(i));
        }
        return n;
      })(i, o),
      t,
    );
    if (!n) return r.createElement(e, u);
    if ("function" == typeof n) return n(u, i);
    if (!r.isValidElement(n)) return null;
    let d = n.props,
      c = { ...l(u, d), ref: s(u.ref, d.ref) };
    return r.cloneElement(n, c);
  }
  function l(...e) {
    let t = {};
    for (let r of e)
      if (r)
        for (let e of Object.keys(r)) {
          var n;
          let i = r[e];
          if (void 0 === i) continue;
          let a = t[e];
          "className" === e
            ? (t[e] = [a, i].filter(Boolean).join(" "))
            : "style" === e
              ? (t[e] = { ...a, ...i })
              : "ref" === e
                ? (t[e] = s(a, i))
                : ((n = e),
                    /^on[A-Z]/.test(n) &&
                      "function" == typeof a &&
                      "function" == typeof i)
                  ? (t[e] = (function (e, t) {
                      return function (n) {
                        (e(n), n.defaultPrevented || t(n));
                      };
                    })(i, a))
                  : (t[e] = i);
        }
    return t;
  }
  function s(...e) {
    let t = e.filter(Boolean);
    if (0 !== t.length)
      return (e) => {
        for (let n of t) "function" == typeof n ? n(e) : n && (n.current = e);
      };
  }
  var o = r.createContext(null),
    u = r.createContext(null),
    d = r.createContext(null);
  function c(e) {
    let t = r.useContext(u);
    if (!t)
      throw Error(`${e} must be used within a Questionnaire.Root component.`);
    return t;
  }
  function f(e) {
    let t = r.useContext(o);
    if (!t)
      throw Error(`${e} must be used within a Questionnaire.Choice component.`);
    return t;
  }
  function m(e) {
    let t = r.useContext(d);
    if (!t)
      throw Error(`${e} must be used within a Questionnaire.Item component.`);
    return t;
  }
  function p(e) {
    return Array.isArray(e)
      ? e.some((e) => String(e).trim().length > 0)
      : null != e && String(e).trim().length > 0;
  }
  function h(e) {
    return "letters" === e
      ? Array.from({ length: 26 }, (e, t) => String.fromCharCode(65 + t))
      : "numbers" === e
        ? Array.from({ length: 9 }, (e, t) => String(t + 1))
        : [];
  }
  function b(e, t) {
    return [e, t ? "Enter" : null].filter(Boolean).join(" ") || void 0;
  }
  function v(e) {
    return "choice" === e.type
      ? e.element.checked
      : e.element.hasAttribute("name") && p(e.element.value);
  }
  function g(e) {
    return (
      !!(e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement) ||
      (e instanceof HTMLInputElement
        ? !["button", "checkbox", "radio", "reset", "submit"].includes(e.type)
        : e instanceof HTMLElement && e.isContentEditable)
    );
  }
  function x(e) {
    return e instanceof HTMLInputElement && "radio" === e.type;
  }
  function y(e, t) {
    if (e.element === t.element) return 0;
    let n = e.element.compareDocumentPosition(t.element);
    return n & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : n & Node.DOCUMENT_POSITION_PRECEDING
        ? 1
        : 0;
  }
  function k(e, t) {
    if (e.element === t.element) return 0;
    let n = e.element.compareDocumentPosition(t.element);
    return n & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : n & Node.DOCUMENT_POSITION_PRECEDING
        ? 1
        : 0;
  }
  function w(e, t) {
    if (!e) return t ?? null;
    let n = t ? e.itemByName.get(t) : void 0;
    return n && !n.disabled ? n.name : (e.enabledItems[0]?.name ?? null);
  }
  function C({
    children: e,
    disabled: t,
    onClick: n,
    props: r,
    render: i,
    shortcut: s,
    status: o,
    tabIndex: u,
    type: d,
    visible: c,
  }) {
    let f = c && !t ? (s ?? null) : null;
    return a({
      defaultTagName: "button",
      props: l(
        {
          "aria-hidden": !c || void 0,
          "aria-keyshortcuts": f ?? void 0,
          children: e,
          disabled: t,
          hidden: !c,
          inert: !c,
          onClick: n,
          tabIndex: c ? u : -1,
          type: d,
        },
        r,
      ),
      render: i,
      state: { disabled: t, shortcut: f, status: o, visible: c },
      stateAttributesMapping: {
        visible: (e) => ({
          "data-hidden": e ? void 0 : "",
          "data-visible": e ? "" : void 0,
        }),
      },
    });
  }
  var j = function ({
      defaultItem: e,
      item: n,
      items: i,
      noValidate: o = !0,
      onItemChange: d,
      onReset: c,
      onSubmit: f,
      ref: m,
      shortcuts: p,
      ...b
    }) {
      let {
          context: k,
          rootProps: C,
          state: j,
        } = (function ({
          defaultItem: e,
          item: t,
          items: n,
          noValidate: i,
          onItemChange: a,
          onReset: l,
          onSubmit: o,
          ref: u,
          shortcuts: d,
        }) {
          let c = r.useMemo(
              () =>
                void 0 === n
                  ? null
                  : {
                      enabledItems: n.filter((e) => !e.disabled),
                      itemByName: new Map(n.map((e) => [e.name, e])),
                      items: n,
                    },
              [n],
            ),
            [f, m] = r.useState([]),
            [p, b] = r.useState(() => w(c, e)),
            [k, C] = r.useState(null),
            [j, I] = r.useState(0),
            N = r.useRef(null),
            S = void 0 !== t,
            A = S ? t : p,
            E = r.useRef(A),
            P = !1 === i,
            M = d ?? null;
          (r.useRef(new Set()),
            r.useLayoutEffect(() => {}, [c, e, f, k, M]),
            r.useLayoutEffect(() => {
              if (!k || typeof MutationObserver > "u") return;
              let e = new MutationObserver(() => {
                I((e) => e + 1);
              });
              return (
                e.observe(k, { childList: !0, subtree: !0 }),
                () => e.disconnect()
              );
            }, [k]));
          let L = r.useMemo(() => f.filter((e) => !e.disabled).sort(y), [j, f]),
            T = r.useMemo(() => new Map(L.map((e) => [e.name, e])), [L]),
            R = c?.enabledItems ?? L,
            q = R.findIndex((e) => e.name === A),
            B = q < 0 || !A ? null : (T.get(A) ?? null),
            D = A ? c?.itemByName.get(A) : void 0,
            O = q < 0 ? null : D ? !!D.required : (B?.required ?? !1),
            _ = q < 0 ? null : (B?.status ?? (A ? "unanswered" : null)),
            Q = r.useMemo(
              () =>
                c
                  ? c.enabledItems.flatMap((e) => {
                      let t = T.get(e.name);
                      return t ? [t] : [];
                    })
                  : L,
              [c, T, L],
            ),
            V = R.length,
            F = q < 0 ? 0 : q + 1,
            G = V > 0 && 0 === q,
            U = V > 0 && q === V - 1,
            z = r.useCallback(
              (e, t = "item") => {
                e !== A &&
                  ((N.current = { name: e, target: t }), S || b(e), a?.(e));
              },
              [A, S, a],
            );
          r.useLayoutEffect(() => {
            if (0 === V) return;
            if (q < 0)
              return S || null !== A ? void z(R[0].name) : void b(R[0].name);
            let e = N.current,
              t = E.current !== A;
            if (((E.current = A), !e || e.name !== A)) {
              S && t && ((N.current = null), B?.focus());
              return;
            }
            ("invalid" === e.target ? B?.focusInvalid() : B?.focus(),
              (N.current = null));
          }, [B, A, S, q, R, z, V]);
          let K = r.useCallback(
              (e) => (
                m((t) => [
                  ...t.filter(
                    (t) => t.element !== e.element && t.name !== e.name,
                  ),
                  e,
                ]),
                () => {
                  m((t) => t.filter((t) => t !== e));
                }
              ),
              [],
            ),
            $ = r.useCallback(() => {
              q <= 0 || z(R[q - 1].name);
            }, [q, R, z]),
            W = r.useCallback(() => {
              if (!(!B || q >= V - 1)) {
                if (!B.validate()) return void B.focusInvalid();
                z(R[q + 1].name);
              }
            }, [B, q, R, z, V]),
            H = r.useCallback(() => {
              if (B) {
                if (!B.validate()) return void B.focusInvalid();
                if (U) return void k?.requestSubmit();
                z(R[q + 1].name);
              }
            }, [B, q, U, R, k, z]),
            Y = r.useCallback(() => {
              if (!(!B || B.required)) {
                if ((B.skip(), !U)) return void z(R[q + 1].name);
                queueMicrotask(() => {
                  k?.requestSubmit();
                });
              }
            }, [B, q, U, R, k, z]),
            Z = { current: F, first: G, last: U, total: V };
          return {
            context: r.useMemo(
              () => ({
                ...Z,
                activeItem: B,
                activeItemName: A,
                activeItemRequired: O,
                activeItemStatus: _,
                domVersion: j,
                goNext: W,
                goPrevious: $,
                itemDefinitionByName: c?.itemByName ?? null,
                nativeValidation: P,
                registerItem: K,
                shortcuts: M,
                skipCurrent: Y,
              }),
              [B, A, O, _, c, F, j, G, W, $, U, P, K, M, Y, V],
            ),
            rootProps: {
              "data-shortcuts": M ?? void 0,
              onKeyDown: function (e) {
                var t;
                let n;
                if (
                  e.defaultPrevented ||
                  e.nativeEvent.isComposing ||
                  229 === e.keyCode ||
                  !B ||
                  !(e.target instanceof Element)
                )
                  return;
                if (
                  "Enter" === e.key &&
                  (e.metaKey || e.ctrlKey) &&
                  !e.altKey &&
                  !e.shiftKey
                ) {
                  (e.preventDefault(), e.repeat || H());
                  return;
                }
                if (e.metaKey || e.ctrlKey || e.altKey) return;
                if (
                  ("ArrowUp" === e.key || "ArrowDown" === e.key) &&
                  B.moveAnswerFocus(
                    e.target,
                    "ArrowDown" === e.key ? "next" : "previous",
                  )
                )
                  return void e.preventDefault();
                if (
                  ("ArrowLeft" === e.key || "ArrowRight" === e.key) &&
                  !g(e.target) &&
                  !x(e.target)
                ) {
                  if ((e.preventDefault(), e.repeat)) return;
                  "ArrowLeft" === e.key
                    ? $()
                    : "unanswered" !== B.status && W();
                  return;
                }
                if ("Enter" === e.key) {
                  let t = B.getAnswerByElement(e.target);
                  if (!t) return;
                  (e.preventDefault(), !e.repeat && v(t) && H());
                  return;
                }
                if (!M || g(e.target)) return;
                let r =
                    ((t = e.key),
                    (n = "letters" === M ? t.toUpperCase() : t),
                    h(M).includes(n) ? n : null),
                  i = r ? B.getAnswerByShortcut(r) : null;
                i &&
                  (e.preventDefault(),
                  e.repeat ||
                    (i.element.focus(),
                    "choice" === i.type && i.element.click()));
              },
              onReset: function (t) {
                if ((l?.(t), t.defaultPrevented)) return;
                for (let e of f) e.reset();
                let n = c
                  ? w(c, e)
                  : (L.find((t) => t.name === e)?.name ?? L[0]?.name);
                n && z(n);
              },
              onSubmit: function (e) {
                let t = Q.find((e) => !e.validate());
                if (t) {
                  (e.preventDefault(),
                    z(t.name, "invalid"),
                    t.name === A && (t.focusInvalid(), (N.current = null)));
                  return;
                }
                o?.(e);
              },
              ref: r.useCallback(
                (e) => {
                  (C(e), s(u)?.(e));
                },
                [u],
              ),
            },
            state: Z,
          };
        })({
          defaultItem: e,
          item: n,
          items: i,
          noValidate: o,
          onItemChange: d,
          onReset: c,
          onSubmit: f,
          ref: m,
          shortcuts: p,
        }),
        I = a({
          defaultTagName: "form",
          props: l({ ...C, noValidate: o }, b),
          state: j,
        });
      return (0, t.jsx)(u.Provider, { value: k, children: I });
    },
    I = function ({ children: e, render: t, ...n }) {
      let {
          current: r,
          first: i,
          last: s,
          total: o,
        } = c("Questionnaire.Progress"),
        u = o ? `Question ${r} of ${o}` : void 0;
      return a({
        defaultTagName: "div",
        props: l(
          {
            "aria-label": "Questionnaire progress",
            "aria-live": "polite",
            "aria-valuemax": o || void 0,
            "aria-valuemin": o ? 1 : void 0,
            "aria-valuenow": o ? r : void 0,
            "aria-valuetext": u,
            children: e ?? u,
            role: "progressbar",
          },
          n,
        ),
        render: t,
        state: { current: r, first: i, last: s, total: o },
      });
    },
    N = function ({ render: e, ...t }) {
      return (
        m("Questionnaire.Title"),
        a({ defaultTagName: "legend", props: t, render: e })
      );
    },
    S = function ({ render: e, ...t }) {
      let { shortcuts: n } = m("Questionnaire.Choices");
      return a({
        defaultTagName: "div",
        props: t,
        render: e,
        state: { shortcuts: n },
      });
    },
    A = function ({
      checked: e,
      children: n,
      defaultChecked: i = !1,
      disabled: s = !1,
      onChange: u,
      render: d,
      value: c,
      ...f
    }) {
      let { inputProps: p, state: h } = (function ({
          checked: e,
          defaultChecked: t = !1,
          disabled: n = !1,
          onChange: i,
          value: a,
        }) {
          let {
              disabled: l,
              hasInputAnswer: s,
              invalid: o,
              multiple: u,
              name: d,
              registerAnswerControl: c,
              registerAnswerSelection: f,
              required: p,
              resetVersion: h,
              selectedAnswerIds: v,
              setAnswerDefault: g,
              setAnswerSelectionFromInteraction: x,
              shortcutByAnswerId: y,
              shortcutByChoiceValue: k,
              status: w,
              syncControlledAnswerSelection: C,
            } = m("Questionnaire.Choice"),
            j = r.useId(),
            [I, N] = r.useState(null),
            S = r.useRef(t),
            A = void 0 !== e,
            E = l || n,
            P = v.includes(j),
            M = A ? "skipped" !== w && e : P,
            L = u ? "checkbox" : "radio",
            T = k?.get(a) ?? y.get(j) ?? null;
          return (
            r.useLayoutEffect(() => f(j, S.current), [j, f]),
            r.useLayoutEffect(() => g(j, t), [j, t, g]),
            r.useLayoutEffect(() => {
              if (I)
                return c({
                  disabled: E,
                  element: I,
                  id: j,
                  ownDisabled: n,
                  type: "choice",
                  value: a,
                });
            }, [j, n, E, I, c, a]),
            r.useLayoutEffect(() => {
              A && C(j, e);
            }, [j, A, e, h, C]),
            r.useLayoutEffect(() => {
              I && ((I.defaultChecked = A ? e : t), h > 0 && (I.checked = M));
            }, [M, A, e, t, I, h]),
            {
              inputProps: {
                ref: N,
                "aria-invalid": o || void 0,
                "aria-keyshortcuts": b(T, !E && M),
                checked: M,
                disabled: E,
                id: j,
                name: "skipped" === w ? void 0 : d,
                onChange: function (t) {
                  if ((i?.(t), !t.defaultPrevented)) {
                    if (!A) return void x(j, t.target.checked);
                    "skipped" === w && e === t.target.checked && x(j, e);
                  }
                },
                required: p && !u && !s,
                type: L,
                value: a,
              },
              state: {
                checked: M,
                disabled: E,
                invalid: o,
                shortcut: T,
                type: L,
              },
            }
          );
        })({
          checked: e,
          defaultChecked: i,
          disabled: s,
          onChange: u,
          value: c,
        }),
        v = a({
          defaultTagName: "label",
          props: l({ children: n }, f),
          render: d,
          state: h,
          stateAttributesMapping: {
            checked: (e) => ({
              "data-checked": e ? "" : void 0,
              "data-unchecked": e ? void 0 : "",
            }),
          },
        });
      return (0, t.jsx)(o.Provider, {
        value: { inputProps: p, state: h },
        children: v,
      });
    },
    E = function ({ render: e, ...t }) {
      let { inputProps: n, state: r } = f("Questionnaire.ChoiceInput");
      return a({
        defaultTagName: "input",
        props: l(n, t),
        render: e,
        state: r,
        stateAttributesMapping: {
          checked: (e) => ({
            "data-checked": e ? "" : void 0,
            "data-unchecked": e ? void 0 : "",
          }),
        },
      });
    },
    P = function ({ render: e, ...t }) {
      return (
        f("Questionnaire.ChoiceLabel"),
        a({ defaultTagName: "span", props: t, render: e })
      );
    },
    M = function ({ children: e, render: t, ...n }) {
      let { state: r } = f("Questionnaire.ChoiceShortcut"),
        i = { shortcut: r.shortcut };
      return a({
        defaultTagName: "span",
        props: l(
          {
            "aria-hidden": !0,
            children: e ?? r.shortcut,
            hidden: null === r.shortcut,
          },
          n,
        ),
        render: t,
        state: i,
      });
    },
    L = function ({
      defaultValue: e,
      disabled: t = !1,
      onChange: n,
      ref: i,
      render: o,
      type: u = "text",
      value: d,
      ...c
    }) {
      let { inputProps: f, state: h } = (function ({
        defaultValue: e,
        disabled: t = !1,
        onChange: n,
        ref: i,
        type: a = "text",
        value: l,
      }) {
        let {
            disabled: o,
            invalid: u,
            name: d,
            registerAnswerControl: c,
            registerAnswerSelection: f,
            resetVersion: h,
            selectedAnswerIds: v,
            setAnswerDefault: g,
            setAnswerSelectionFromInteraction: x,
            syncControlledAnswerSelection: y,
          } = m("Questionnaire.Input"),
          k = r.useId(),
          w = r.useRef(null),
          C = r.useRef(p(e)),
          j = void 0 !== l,
          I = p(e),
          N = p(l),
          [S, A] = r.useState(I),
          E = o || t,
          P = j ? N : S,
          M = v.includes(k);
        (r.useLayoutEffect(() => f(k, C.current), [k, f]),
          r.useLayoutEffect(() => g(k, I), [I, k, g]),
          r.useLayoutEffect(() => {
            let e = w.current;
            if (e) return c({ disabled: E, element: e, id: k, type: "input" });
          }, [E, k, c]),
          r.useLayoutEffect(() => {
            j ? y(k, N) : h > 0 && A(I);
          }, [j, N, l, I, k, h, y]),
          r.useLayoutEffect(() => {
            let e = w.current;
            e && j && (e.defaultValue = String(l));
          }, [j, l]));
        let L = r.useCallback(
          (e) => {
            ((w.current = e), s(i)?.(e));
          },
          [i],
        );
        return {
          inputProps: {
            "aria-invalid": u || void 0,
            "aria-keyshortcuts": b(null, !E && P && M),
            defaultValue: j ? void 0 : e,
            disabled: E,
            form: M ? void 0 : "",
            id: k,
            name: M ? d : void 0,
            onChange: function (e) {
              if ((n?.(e), e.defaultPrevented)) return;
              let t = e.target.value.trim().length > 0;
              j || (A(t), x(k, t));
            },
            ref: L,
            type: a,
            value: j ? l : void 0,
          },
          state: { disabled: E, filled: P, invalid: u },
        };
      })({
        defaultValue: e,
        disabled: t,
        onChange: n,
        ref: i,
        type: u,
        value: d,
      });
      return a({
        defaultTagName: "input",
        props: l(f, c),
        render: o,
        state: h,
        stateAttributesMapping: {
          filled: (e) => ({
            "data-empty": e ? void 0 : "",
            "data-filled": e ? "" : void 0,
          }),
        },
      });
    },
    T = function ({ children: e, id: t, render: n, ...i }) {
      let {
          invalid: s,
          registerError: o,
          required: u,
        } = m("Questionnaire.Error"),
        d = r.useId(),
        c = t ?? d;
      return (
        r.useLayoutEffect(() => o(c), [c, o]),
        a({
          defaultTagName: "p",
          props: l(
            {
              children:
                e ??
                (u
                  ? "Choose an answer to continue."
                  : "Choose an answer or skip this question."),
              hidden: !s,
              id: c,
              role: s ? "alert" : void 0,
            },
            i,
          ),
          render: n,
          state: { invalid: s },
        })
      );
    },
    R = function ({
      children: e,
      disabled: t = !1,
      onClick: n,
      render: r,
      tabIndex: i,
      type: a = "button",
      ...l
    }) {
      let s = c("Questionnaire.Previous"),
        o = s.total > 1 && !s.first;
      return C({
        children: e ?? "Previous",
        disabled: t,
        onClick: function (e) {
          (n?.(e), e.defaultPrevented || s.goPrevious());
        },
        props: l,
        render: r,
        status: s.activeItemStatus,
        tabIndex: i,
        type: a,
        visible: o,
      });
    },
    q = function ({
      children: e,
      disabled: t = !1,
      onClick: n,
      render: r,
      tabIndex: i,
      type: a = "button",
      ...l
    }) {
      let s = c("Questionnaire.Skip"),
        o = !1 === s.activeItemRequired;
      return C({
        children: e ?? "Skip",
        disabled: t,
        onClick: function (e) {
          (n?.(e), e.defaultPrevented || s.skipCurrent());
        },
        props: l,
        render: r,
        status: s.activeItemStatus,
        tabIndex: i,
        type: a,
        visible: o,
      });
    },
    B = function ({
      children: e,
      disabled: t = !1,
      onClick: n,
      render: r,
      tabIndex: i,
      type: a = "button",
      ...l
    }) {
      let s = c("Questionnaire.Next"),
        o = s.total > 1 && !s.last;
      return C({
        children: e ?? "Next",
        disabled: t,
        onClick: function (e) {
          (n?.(e), e.defaultPrevented || s.goNext());
        },
        props: l,
        render: r,
        shortcut: "Enter",
        status: s.activeItemStatus,
        tabIndex: i,
        type: a,
        visible: o,
      });
    },
    D = function ({
      children: e,
      disabled: t = !1,
      render: n,
      tabIndex: r,
      type: i = "submit",
      ...a
    }) {
      let l = c("Questionnaire.Submit"),
        s = l.total > 0 && l.last;
      return C({
        children: e ?? "Submit",
        disabled: t,
        props: a,
        render: n,
        shortcut: "Enter",
        status: l.activeItemStatus,
        tabIndex: r,
        type: i,
        visible: s,
      });
    },
    O = e.i(711241),
    _ = e.i(919191),
    Q = e.i(532181),
    V = e.i(772328),
    F = e.i(605535),
    G = e.i(63209),
    U = e.i(237581),
    z = e.i(647163);
  let K = (0, r.createContext)(null);
  function $({
    value: e,
    defaultValue: n = "",
    onValueChange: i,
    children: a,
    className: l,
    orientation: s = "vertical",
  }) {
    let [o, u] = (0, r.useState)(n),
      d = (0, r.useId)(),
      c = (0, V.useReducedMotion)(),
      f = void 0 !== e,
      m = f ? e : o,
      p = (0, r.useCallback)(
        (e) => {
          (f || u(e), i?.(e));
        },
        [f, i],
      ),
      h = (0, r.useMemo)(
        () => ({ value: m, setValue: p, layoutId: d }),
        [m, d, p],
      );
    return (0, t.jsx)(G.MotionConfig, {
      transition: c ? { duration: 0 } : U.SPRING_LAYOUT,
      children: (0, t.jsx)(K.Provider, {
        value: h,
        children: (0, t.jsx)("div", {
          role: "radiogroup",
          className: (0, z.cn)(
            "flex gap-3",
            "vertical" === s ? "flex-col" : "flex-row flex-wrap",
            l,
          ),
          children: a,
        }),
      }),
    });
  }
  function W({ value: e, label: n, disabled: i, className: a, id: l }) {
    let {
        value: s,
        setValue: o,
        layoutId: u,
      } = (function () {
        let e = (0, r.useContext)(K);
        if (!e) throw Error("RadioGroupItem must be used inside <RadioGroup>");
        return e;
      })(),
      d = (0, r.useId)(),
      c = l ?? d,
      f = (0, V.useReducedMotion)(),
      m = s === e;
    return (0, t.jsxs)("label", {
      htmlFor: c,
      className: (0, z.cn)(
        "inline-flex items-center gap-3",
        i ? "cursor-not-allowed" : "cursor-pointer",
        a,
      ),
      children: [
        (0, t.jsx)(Q.motion.button, {
          id: c,
          type: "button",
          role: "radio",
          "aria-checked": m,
          disabled: i,
          onClick: () => !i && o(e),
          whileTap: f || i ? void 0 : { scale: 0.92 },
          transition: U.SPRING_PRESS,
          "data-state": m ? "checked" : "unchecked",
          className: (0, z.cn)(
            "relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 outline-none transition-colors duration-200",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:cursor-not-allowed disabled:opacity-60",
            m
              ? "border-primary"
              : "border-muted-foreground/50 hover:border-muted-foreground",
          ),
          children: m
            ? (0, t.jsx)(Q.motion.span, {
                layoutId: u,
                className: "absolute inset-1 rounded-full bg-primary",
                transition: f ? { duration: 0 } : U.SPRING_LAYOUT,
              })
            : null,
        }),
        n
          ? (0, t.jsx)("span", {
              className: (0, z.cn)(
                "select-none text-sm text-foreground",
                i && "opacity-60",
              ),
              children: n,
            })
          : null,
      ],
    });
  }
  let H = (0, r.createContext)({ active: "", direction: 1 }),
    Y = (0, r.createContext)(""),
    Z = Q.motion.create(function ({
      "aria-describedby": e,
      "aria-keyshortcuts": n,
      children: i,
      disabled: o = !1,
      invalid: u = !1,
      multiple: f = !1,
      name: m,
      onStatusChange: b,
      ref: y,
      required: w = !1,
      ...C
    }) {
      let {
          context: j,
          itemProps: I,
          state: N,
        } = (function ({
          "aria-describedby": e,
          "aria-keyshortcuts": t,
          disabled: n = !1,
          invalid: i = !1,
          multiple: a = !1,
          name: l,
          onStatusChange: o,
          ref: u,
          required: d = !1,
        }) {
          let {
              activeItemName: f,
              domVersion: m,
              first: b,
              itemDefinitionByName: y,
              last: w,
              nativeValidation: C,
              registerItem: j,
              shortcuts: I,
            } = c("Questionnaire.Item"),
            [N, S] = r.useState(null),
            [A, E] = r.useState([]),
            [P, M] = r.useState(!1),
            [L, T] = r.useState([]),
            [R, q] = r.useState(!1),
            [B, D] = r.useState(0),
            [O, _] = r.useState([]),
            [Q, V] = r.useState([]),
            F = r.useRef([]),
            G = r.useRef(a),
            U = r.useRef(a);
          G.current = a;
          let z = !n && f === l,
            K = r.useMemo(() => [...A].sort(k), [A, m]),
            $ = r.useMemo(() => K.filter((e) => !e.disabled), [K]),
            W = $.some((e) => L.includes(e.id)),
            H = R ? "skipped" : W ? "answered" : "unanswered",
            Y = "skipped" === H && !d,
            Z = n || Y || (!i && "answered" === H),
            J = !n && !Y && (i || (P && !Z)),
            X = $.some((e) => "input" === e.type),
            ee = r.useRef(H),
            et = y?.get(l),
            en = r.useMemo(
              () =>
                y
                  ? (function (e, t) {
                      let n = new Map();
                      if (!e || !t) return n;
                      let r = h(t),
                        i = 0;
                      for (let t of e.choices ?? []) {
                        if (t.disabled) continue;
                        let e = r[i];
                        if (!e) break;
                        (n.set(t.value, e), (i += 1));
                      }
                      return n;
                    })(et, I)
                  : null,
              [et, y, I],
            ),
            er = r.useMemo(() => {
              if (en) return new Map();
              let e = h(I);
              return new Map(
                $.filter((e) => "choice" === e.type)
                  .slice(0, e.length)
                  .map((t, n) => [t.id, e[n]]),
              );
            }, [$, en, I]),
            ei = r.useCallback(
              (e) => (
                E((t) => [
                  ...t.filter((t) => t.element !== e.element && t.id !== e.id),
                  e,
                ]),
                () => {
                  E((t) => t.filter((t) => t !== e));
                }
              ),
              [],
            );
          r.useLayoutEffect(() => {
            ee.current !== H && ((ee.current = H), o?.(H));
          }, [o, H]);
          let ea = r.useCallback(
              (e, t) => {
                T((n) =>
                  t
                    ? a
                      ? n.includes(e)
                        ? n
                        : [...n, e]
                      : [e]
                    : n.filter((t) => t !== e),
                );
              },
              [a],
            ),
            el = r.useCallback(
              (e, t) => {
                (q(!1), ea(e, t));
              },
              [ea],
            ),
            es = r.useCallback(
              (e, t) => {
                (t && q(!1), ea(e, t));
              },
              [ea],
            ),
            eo = r.useCallback(
              (e, t) => (
                t &&
                  ((F.current = [...F.current.filter((t) => t !== e), e]),
                  T((t) =>
                    G.current
                      ? t.includes(e)
                        ? t
                        : [...t, e]
                      : t.length
                        ? t
                        : [e],
                  )),
                () => {
                  ((F.current = F.current.filter((t) => t !== e)),
                    T((t) => t.filter((t) => t !== e)));
                }
              ),
              [],
            ),
            eu = r.useCallback((e, t) => {
              if (t) {
                F.current = F.current.includes(e)
                  ? F.current
                  : [...F.current, e];
                return;
              }
              F.current = F.current.filter((t) => t !== e);
            }, []),
            ed = r.useCallback(
              (e) => (
                _((t) => (t.includes(e) ? t : [...t, e])),
                () => {
                  _((t) => t.filter((t) => t !== e));
                }
              ),
              [],
            ),
            ec = r.useCallback(
              (e) => (
                V((t) => (t.includes(e) ? t : [...t, e])),
                () => {
                  V((t) => t.filter((t) => t !== e));
                }
              ),
              [],
            ),
            ef = r.useCallback(() => {
              if ((M(!0), !Z)) return !1;
              if (!C) return !0;
              let e = $.find(
                (e) =>
                  v(e) && e.element.willValidate && !e.element.validity.valid,
              );
              return !e || (e.element.focus(), e.element.reportValidity(), !1);
            }, [$, C, Z]),
            em = r.useCallback(() => {
              N?.focus();
            }, [N]),
            ep = r.useCallback(() => {
              let e = N?.querySelector(
                  "input[data-filled][name]:not(:disabled)",
                ),
                t = N?.querySelector(
                  "input:not([type=hidden]):not(:disabled), textarea:not(:disabled)",
                );
              (e ?? t ?? N)?.focus();
            }, [N]),
            eh = r.useCallback(() => {
              (M(!1),
                q(!1),
                T(a ? [...F.current] : F.current.slice(0, 1)),
                D((e) => e + 1));
            }, [a]),
            eb = r.useCallback(() => {
              d || (T([]), q(!0));
            }, [d]);
          r.useLayoutEffect(() => {
            let e = U.current;
            ((U.current = a),
              !e ||
                a ||
                T((e) => {
                  let t = $.find((t) => e.includes(t.id));
                  return t ? [t.id] : [];
                }));
          }, [$, a]);
          let ev = r.useCallback(
              (e) => $.find((t) => t.element === e) ?? null,
              [$],
            ),
            eg = r.useCallback(
              (e) => {
                if (en) {
                  let t = Array.from(en.entries()).find(
                    ([, t]) => t === e,
                  )?.[0];
                  return (
                    $.find((e) => "choice" === e.type && e.value === t) ?? null
                  );
                }
                let t = Array.from(er.entries()).find(([, t]) => t === e)?.[0];
                return $.find((e) => e.id === t) ?? null;
              },
              [$, er, en],
            ),
            ex = r.useCallback(
              (e, t) => {
                let n = $.findIndex((t) => t.element === e),
                  r = n < 0 ? null : ($[n] ?? null);
                if (
                  !$.length ||
                  (g(e) &&
                    (!(
                      r?.type === "input" &&
                      [
                        "email",
                        "password",
                        "search",
                        "tel",
                        "text",
                        "url",
                      ].includes(r.element.type)
                    ) ||
                      p(r.element.value))) ||
                  (n < 0 && e !== N)
                )
                  return !1;
                let i =
                  n < 0
                    ? ($.find(v) ?? ("next" === t ? $[0] : $[$.length - 1]))
                    : $[(n + ("next" === t ? 1 : -1) + $.length) % $.length];
                return (
                  !(
                    !i ||
                    i.element === e ||
                    (n >= 0 && x(e) && x(i.element))
                  ) &&
                  (i.element.focus(),
                  "choice" === i.type && x(i.element) && i.element.click(),
                  !0)
                );
              },
              [$, N],
            );
          r.useLayoutEffect(() => {
            if (N)
              return j({
                choices: K.flatMap((e) =>
                  "choice" === e.type
                    ? [{ disabled: e.ownDisabled, value: e.value }]
                    : [],
                ),
                disabled: n,
                element: N,
                focus: em,
                focusInvalid: ep,
                getAnswerByElement: ev,
                getAnswerByShortcut: eg,
                moveAnswerFocus: ex,
                name: l,
                required: d,
                reset: eh,
                skip: eb,
                status: H,
                validate: ef,
              });
          }, [K, n, N, em, ep, ev, eg, ex, l, j, d, eh, eb, H, ef]);
          let ey = r.useMemo(
              () => ({
                active: z,
                disabled: n,
                hasInputAnswer: X,
                invalid: J,
                multiple: a,
                name: l,
                registerAnswerControl: ei,
                registerAnswerSelection: eo,
                registerDescription: ed,
                registerError: ec,
                required: d,
                resetVersion: B,
                selectedAnswerIds: L,
                setAnswerDefault: eu,
                setAnswerSelectionFromInteraction: el,
                shortcutByAnswerId: er,
                shortcutByChoiceValue: en,
                shortcuts: I,
                status: H,
                syncControlledAnswerSelection: es,
              }),
              [
                z,
                n,
                X,
                J,
                a,
                l,
                ei,
                eo,
                ed,
                ec,
                d,
                B,
                L,
                eu,
                el,
                er,
                en,
                I,
                H,
                es,
              ],
            ),
            ek = r.useCallback(
              (e) => {
                (S(e), s(u)?.(e));
              },
              [u],
            );
          return {
            context: ey,
            itemProps: {
              "aria-describedby":
                [...O, ...(J ? Q : []), e].filter(Boolean).join(" ") || void 0,
              "aria-invalid": J || void 0,
              "aria-keyshortcuts":
                [
                  t,
                  z ? "Meta+Enter Control+Enter" : void 0,
                  z && $.length ? "ArrowUp ArrowDown" : void 0,
                  z && !b ? "ArrowLeft" : void 0,
                  z && !w && "unanswered" !== H ? "ArrowRight" : void 0,
                ]
                  .filter(Boolean)
                  .join(" ") || void 0,
              disabled: n,
              hidden: !z,
              inert: !z,
              ref: ek,
              tabIndex: -1,
            },
            state: {
              active: z,
              disabled: n,
              invalid: J,
              multiple: a,
              required: d,
              status: H,
            },
          };
        })({
          "aria-describedby": e,
          "aria-keyshortcuts": n,
          disabled: o,
          invalid: u,
          multiple: f,
          name: m,
          onStatusChange: b,
          ref: y,
          required: w,
        }),
        S = a({
          defaultTagName: "fieldset",
          props: l({ ...I, children: i }, C),
          state: N,
          stateAttributesMapping: {
            active: (e) => ({ "data-active": e ? "" : void 0 }),
          },
        });
      return (0, t.jsx)(d.Provider, { value: j, children: S });
    }),
    J =
      "h-9 gap-2 rounded-full px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 data-hidden:hidden";
  function X({
    className: e,
    items: n,
    item: i,
    defaultItem: a,
    onItemChange: l,
    children: s,
    ...o
  }) {
    let [u, d] = (0, r.useState)(a ?? n?.find((e) => !e.disabled)?.name ?? ""),
      [c, f] = (0, r.useState)(1),
      m = i ?? u;
    return (0, t.jsx)(H.Provider, {
      value: { active: m, direction: c },
      children: (0, t.jsx)(j, {
        ...o,
        items: n,
        item: i,
        defaultItem: a,
        shortcuts: o.shortcuts ?? "numbers",
        onItemChange: (e) => {
          let t = n?.findIndex((e) => e.name === m) ?? 0;
          (f((n?.findIndex((t) => t.name === e) ?? 0) < t ? -1 : 1),
            d(e),
            l?.(e));
        },
        className: (0, z.cn)(
          "w-full max-w-xl rounded-2xl border border-border bg-background p-2 text-foreground",
          e,
        ),
        children: s,
      }),
    });
  }
  function ee({ className: e, ...n }) {
    return (0, t.jsx)(I, {
      ...n,
      className: (0, z.cn)("px-3 pt-2 text-xs text-muted-foreground", e),
    });
  }
  function et({ name: e, className: n, children: i, ...a }) {
    let { active: l, direction: s } = (0, r.useContext)(H),
      o = (0, V.useReducedMotion)(),
      u = (0, r.useId)();
    return (0, t.jsx)(Y.Provider, {
      value: u,
      children: (0, t.jsx)(Z, {
        ...a,
        name: e,
        initial: !1,
        animate: {
          opacity: +(!l || l === e),
          x: o || !l || l === e ? 0 : 10 * s,
        },
        transition: { duration: 0.2 * !o, ease: U.EASE_OUT },
        className: (0, z.cn)("min-w-0 border-0 p-0 outline-none", n),
        children: i,
      }),
    });
  }
  function en({ className: e, ...n }) {
    return (0, t.jsx)(N, {
      ...n,
      className: (0, z.cn)("mb-2 w-full px-3 pt-2 text-xl font-medium", e),
    });
  }
  function er({ className: e, ...n }) {
    return (0, t.jsx)(S, { ...n, className: (0, z.cn)("space-y-1", e) });
  }
  function ei({ className: e, children: i, variant: a = "row", ...l }) {
    let s = (0, r.useContext)(Y),
      o = (0, r.useId)(),
      u = (0, V.useReducedMotion)();
    return (0, t.jsx)(A, {
      ...l,
      className: (0, z.cn)(
        "group relative flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm outline-none transition-colors data-disabled:pointer-events-none data-disabled:opacity-50",
        "control" === a
          ? "items-start gap-3 py-2.5"
          : "hover:bg-foreground/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        e,
      ),
      render: (e, r) =>
        (0, t.jsxs)("div", {
          ...e,
          children: [
            r.checked &&
              "row" === a &&
              (0, t.jsx)(Q.motion.span, {
                "aria-hidden": !0,
                layoutId:
                  u || "checkbox" === r.type ? void 0 : `${s}-selection`,
                initial: !1,
                transition: U.SPRING_PANEL,
                className: "absolute inset-0 rounded-xl bg-foreground/7",
              }),
            (0, t.jsx)(E, {
              "aria-labelledby": o,
              className:
                "absolute inset-0 z-20 size-full cursor-pointer opacity-0",
            }),
            "control" === a &&
              (0, t.jsx)("div", {
                "aria-hidden": !0,
                inert: !0,
                className: (0, z.cn)(
                  "pointer-events-none mt-0.5 shrink-0 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-ring group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-background",
                  "checkbox" === r.type ? "rounded-md" : "rounded-full",
                ),
                children:
                  "checkbox" === r.type
                    ? (0, t.jsx)(F.Checkbox, {
                        className:
                          "flex [&_button]:size-4 [&_button]:border [&_svg]:size-2.5",
                        checked: r.checked,
                        disabled: r.disabled,
                        onCheckedChange: () => {},
                      })
                    : (0, t.jsx)($, {
                        value: r.checked ? l.value : "",
                        children: (0, t.jsx)(W, {
                          className:
                            "flex [&_button]:size-4 [&_button]:border [&_button>span]:inset-1",
                          value: l.value,
                          disabled: r.disabled,
                        }),
                      }),
              }),
            (0, t.jsx)(P, {
              id: o,
              className: "relative z-10 min-w-0 flex-1 leading-5",
              children: i,
            }),
            "row" === a &&
              (0, t.jsx)("span", {
                "aria-hidden": !0,
                className:
                  "relative z-10 grid size-6 shrink-0 place-items-center rounded-lg border border-border text-xs tabular-nums text-muted-foreground",
                children: r.checked
                  ? (0, t.jsx)(Q.motion.span, {
                      initial: !u && { scale: 0.7, opacity: 0 },
                      animate: { scale: 1, opacity: 1 },
                      transition: U.SPRING_PANEL,
                      children: (0, t.jsx)(n.Check, { className: "size-3.5" }),
                    })
                  : (0, t.jsx)(M, {}),
              }),
          ],
        }),
    });
  }
  function ea({ className: e, ...n }) {
    return (0, t.jsx)(L, {
      ...n,
      className: (0, z.cn)(
        "my-2 h-10 w-full rounded-full border border-border bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring",
        e,
      ),
    });
  }
  function el({ className: e, ...n }) {
    return (0, t.jsx)(T, {
      ...n,
      className: (0, z.cn)("mt-3 px-3 text-sm text-destructive sm:px-4", e),
    });
  }
  function es({ className: e, ...n }) {
    return (0, t.jsx)("div", {
      ...n,
      className: (0, z.cn)(
        "mt-3 flex items-center justify-end gap-2 px-1 pb-1",
        e,
      ),
    });
  }
  function eo({ className: e, children: n, ...r }) {
    return (0, t.jsx)(R, {
      ...r,
      className: (0, z.cn)(J, "mr-auto", e),
      render: (0, t.jsx)(i.Button, { variant: "ghost" }),
      children:
        n ??
        (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(O.ArrowLeft, { "aria-hidden": !0, className: "size-4" }),
            "Back",
          ],
        }),
    });
  }
  function eu({ className: e, children: n, ...r }) {
    return (0, t.jsx)(q, {
      ...r,
      className: (0, z.cn)(J, e),
      render: (0, t.jsx)(i.Button, { variant: "ghost" }),
      children: n ?? "Skip",
    });
  }
  function ed({ children: e }) {
    return (0, t.jsxs)(t.Fragment, {
      children: [
        e,
        (0, t.jsx)("kbd", {
          "aria-hidden": !0,
          className:
            "flex items-center rounded-md border border-current/15 px-1.5 py-0.5 text-xs",
          children: (0, t.jsx)(_.CornerDownLeft, { className: "size-3" }),
        }),
      ],
    });
  }
  function ec({ className: e, children: n, ...r }) {
    return (0, t.jsx)(B, {
      ...r,
      className: (0, z.cn)(J, e),
      render: (0, t.jsx)(i.Button, {}),
      children: n ?? (0, t.jsx)(ed, { children: "Continue" }),
    });
  }
  function ef({ className: e, children: n, ...r }) {
    return (0, t.jsx)(D, {
      ...r,
      className: (0, z.cn)(J, e),
      render: (0, t.jsx)(i.Button, {}),
      children: n ?? (0, t.jsx)(ed, { children: "Send answers" }),
    });
  }
  let em = [
      {
        name: "task",
        prompt: "What would you like to work on?",
        required: !1,
        multiple: !1,
        choices: [
          {
            value: "build",
            label: "Build something new",
            description: "Turn an idea into a first version",
          },
          {
            value: "fix",
            label: "Fix a problem",
            description: "Find what’s wrong and put it right",
          },
          {
            value: "polish",
            label: "Polish what’s there",
            description: "Improve the details and interactions",
          },
          {
            value: "explore",
            label: "Explore an idea",
            description: "Compare a few directions before building",
          },
        ],
      },
      {
        name: "starting-point",
        prompt: "Where should I start?",
        required: !0,
        multiple: !1,
        choices: [
          {
            value: "plan",
            label: "Make a plan",
            description: "Walk me through the approach first",
          },
          {
            value: "draft",
            label: "Show me a draft",
            description: "Give me something I can react to",
          },
          {
            value: "begin",
            label: "Get started",
            description: "Work through it and share the result",
          },
        ],
      },
      {
        name: "notes",
        prompt: "Any details I should know?",
        required: !1,
        multiple: !1,
        choices: [],
        input: {
          label: "Project details",
          placeholder: "A reference, a constraint, or something to avoid…",
        },
      },
    ],
    ep = [
      {
        name: "checks",
        prompt: "What should I check before finishing?",
        required: !1,
        multiple: !0,
        choices: [
          { value: "tests", label: "Run the relevant tests" },
          { value: "mobile", label: "Check the mobile layout" },
          { value: "keyboard", label: "Try the keyboard controls" },
          { value: "changes", label: "Review the final changes" },
        ],
      },
      {
        name: "update",
        prompt: "How would you like the update?",
        required: !0,
        multiple: !1,
        choices: [
          { value: "brief", label: "Keep it short" },
          { value: "changes", label: "Explain what changed and why" },
          { value: "walkthrough", label: "Walk me through the result" },
        ],
      },
      {
        name: "notes",
        prompt: "Anything you’d like me to leave alone?",
        required: !1,
        multiple: !1,
        choices: [],
        input: {
          label: "Things to leave unchanged",
          placeholder: "For example, keep the existing colors and copy…",
        },
      },
    ];
  function eh({ controls: e = !1 }) {
    let a = e ? ep : em,
      [l, s] = (0, r.useState)([]),
      [o, u] = (0, r.useState)(!1);
    return (0, t.jsx)("div", {
      className: "flex min-h-96 w-full items-center justify-center px-4 py-8",
      children: o
        ? (0, t.jsxs)("div", {
            className:
              "w-full max-w-xl rounded-2xl border border-border bg-background p-5",
            children: [
              (0, t.jsxs)("div", {
                className: "flex items-center gap-2 text-sm",
                children: [
                  (0, t.jsx)(n.Check, { className: "size-4" }),
                  "All set",
                ],
              }),
              (0, t.jsx)("p", {
                className: "mt-2 text-sm text-muted-foreground",
                children: l.length
                  ? `${l.length} answer${1 === l.length ? "" : "s"} noted for the next step.`
                  : "All optional questions were skipped.",
              }),
              (0, t.jsx)(i.Button, {
                variant: "outline",
                className: "mt-5 h-9 rounded-full",
                onClick: () => u(!1),
                children: "Start again",
              }),
            ],
          })
        : (0, t.jsxs)(X, {
            items: a,
            "aria-label": e ? "Review preferences" : "Plan your next task",
            shortcuts: "numbers",
            onSubmit: (e) => {
              (e.preventDefault(),
                s(
                  Array.from(new FormData(e.currentTarget).entries()).map(
                    ([e, t]) => [e, String(t)],
                  ),
                ),
                u(!0));
            },
            children: [
              (0, t.jsx)(ee, {}),
              a.map((n) =>
                (0, t.jsxs)(
                  et,
                  {
                    name: n.name,
                    required: n.required,
                    multiple: n.multiple,
                    children: [
                      (0, t.jsx)(en, { children: n.prompt }),
                      (0, t.jsxs)(er, {
                        className: e ? "space-y-1" : void 0,
                        children: [
                          n.choices.map((n) =>
                            (0, t.jsxs)(
                              ei,
                              {
                                value: n.value,
                                variant: e ? "control" : "row",
                                children: [
                                  (0, t.jsx)("span", {
                                    className: "font-medium",
                                    children: n.label,
                                  }),
                                  !e &&
                                    (0, t.jsxs)(t.Fragment, {
                                      children: [
                                        " ",
                                        (0, t.jsx)("span", {
                                          className: "text-muted-foreground",
                                          children: n.description,
                                        }),
                                      ],
                                    }),
                                ],
                              },
                              n.value,
                            ),
                          ),
                          n.input &&
                            (0, t.jsx)("div", {
                              className: "px-3",
                              children: (0, t.jsx)(ea, {
                                "aria-label": n.input.label,
                                placeholder: n.input.placeholder,
                              }),
                            }),
                        ],
                      }),
                      (0, t.jsx)(el, {}),
                    ],
                  },
                  n.name,
                ),
              ),
              (0, t.jsxs)(es, {
                children: [
                  (0, t.jsx)(eo, {}),
                  (0, t.jsx)(eu, {}),
                  (0, t.jsx)(ec, {}),
                  (0, t.jsx)(ef, {}),
                ],
              }),
            ],
          }),
    });
  }
  e.s(
    [
      "QuestionnairePreview",
      0,
      function () {
        return (0, t.jsx)(eh, {});
      },
      "QuestionnaireSelectionPreview",
      0,
      function () {
        return (0, t.jsx)(eh, { controls: !0 });
      },
    ],
    298518,
  );
}
