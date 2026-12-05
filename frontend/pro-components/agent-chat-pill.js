// Module 930149
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(96892),
    n = e.i(510008),
    i = e.i(42693),
    s = e.i(829600),
    r = e.i(13285),
    o = e.i(218964),
    l = e.i(638292),
    d = e.i(64801),
    c = e.i(77071),
    u = e.i(929272),
    m = e.i(697886),
    M = e.i(263676),
    j = e.i(532181),
    p = e.i(772328),
    x = e.i(271645),
    h = e.i(9982),
    g = e.i(824524),
    N = e.i(513904);
  e.i(168038);
  var A = e.i(669614),
    y = e.i(390781),
    L = e.i(237581),
    v = e.i(647163),
    f = e.i(240669),
    z = e.i(77367);
  let D =
    "relative size-9 shrink-0 rounded-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:-inset-0.5";
  e.s([
    "AgentChatPill",
    0,
    function ({
      value: e,
      defaultValue: S = "",
      onValueChange: b,
      models: w = y.SAMPLE_MODELS,
      model: I,
      defaultModel: T = w[0]?.id ?? "",
      onModelChange: C,
      onSubmit: k,
      onStop: E,
      onCreate: O,
      onPluginSelect: U,
      onDictationClick: Q,
      onVoiceClick: G,
      status: P = "ready",
      disabled: Y = !1,
      placeholder: Z = "Ask anything",
      acceptedFileTypes: R,
      allowFileUpload: V = !0,
      showOptions: B = !0,
      clearOnSubmit: W = !0,
      className: H,
      children: q,
      slots: J,
    }) {
      let [K, F] = (0, z.useControllableString)({
          value: e,
          defaultValue: S,
          onChange: b,
        }),
        [X, $] = (0, z.useControllableString)({
          value: I,
          defaultValue: T,
          onChange: C,
        }),
        _ = (0, p.useReducedMotion)(),
        ee = K.includes("\n"),
        [et, ea] = (0, x.useState)(!1),
        [en, ei] = (0, x.useState)(!1),
        [es, er] = (0, x.useState)(!1),
        [eo, el] = (0, x.useState)([]),
        ed = (0, x.useRef)(null),
        ec = (0, x.useRef)(null),
        eu = (0, x.useRef)(null),
        [em, eM] = (0, x.useState)(40),
        ej = (0, x.useRef)(null),
        [ep, ex] = (0, x.useState)(160),
        eh = _ ? { duration: 0 } : { duration: 0.28, ease: L.EASE_OUT };
      ((0, x.useLayoutEffect)(() => {
        let e = ej.current;
        if (!e) return;
        let t = () => ex(e.offsetWidth);
        t();
        let a = new ResizeObserver(t);
        return (a.observe(e), () => a.disconnect());
      }, []),
        (0, x.useLayoutEffect)(() => {
          let e = ec.current,
            t = eu.current;
          if (!e || !t) return;
          function a() {
            e &&
              t &&
              ((t.style.width = `${e.clientWidth}px`),
              eM(Math.min(160, Math.max(ee ? 60 : 40, t.scrollHeight))));
          }
          a();
          let n = e.clientWidth,
            i = new ResizeObserver(() => {
              e.clientWidth !== n && ((n = e.clientWidth), a());
            });
          return (i.observe(e), () => i.disconnect());
        }, [K, ee]));
      let eg = "submitted" === P || "streaming" === P,
        eN = K.trim().length > 0 || eo.length > 0,
        eA = eg ? "stop" : eN ? "send" : "voice",
        ey = eg ? "Stop response" : eN ? "Send message" : "Start voice chat";
      function eL() {
        !Y &&
          !eg &&
          eN &&
          k &&
          (k({
            text: K.trim(),
            model: X,
            files: [...eo],
            planMode: en,
            pursueGoal: es,
          }),
          W && (F(""), el([])),
          ec.current?.focus());
      }
      let ev = (0, t.jsx)(j.motion.textarea, {
          initial: !1,
          animate:
            void 0 !== q
              ? void 0
              : { left: ee || !B ? 12 : 46, right: ee ? 12 : ep + 12 },
          transition: eh,
          style: {
            height: void 0 !== q || ee ? Math.max(60, em) : 40,
            overflowY: em >= 160 ? "auto" : "hidden",
          },
          rows: 1,
          ref: ec,
          "aria-label": "Message",
          value: K,
          onChange: (e) => F(e.target.value),
          placeholder: Z,
          disabled: Y || eg,
          onKeyDown: (e) => {
            "Enter" !== e.key ||
              e.shiftKey ||
              e.nativeEvent.isComposing ||
              (e.preventDefault(), eL());
          },
          className: (0, v.cn)(
            "min-w-0 resize-none rounded-2xl bg-transparent px-1 py-2.5 text-sm leading-5 text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50",
            void 0 === q ? "absolute top-1.5 z-10" : "relative block w-full",
          ),
        }),
        ef = ({ side: e = "top", align: a = "end", className: n } = {}) =>
          w.length > 0 &&
          (0, t.jsx)(A.ModelPicker, {
            models: w,
            variant: "catalog",
            value: X,
            onValueChange: $,
            disabled: Y || eg,
            side: e,
            align: a,
            className: (0, v.cn)(
              "h-10 min-w-0 max-w-28 gap-1 border-0 bg-transparent px-2 hover:bg-foreground/5 sm:max-w-40",
              n,
            ),
          }),
        ez = (0, t.jsxs)(N.AnimatedDropdown, {
          open: et && !Y && !eg,
          onOpenChange: ea,
          children: [
            (0, t.jsx)(N.AnimatedDropdownTrigger, {
              asChild: !0,
              children: (0, t.jsx)(g.Button, {
                variant: "ghost",
                size: "icon",
                className: D,
                "aria-label": "Open agent actions",
                title: "Agent actions",
                disabled: Y || eg,
                children: (0, t.jsx)(j.motion.span, {
                  "aria-hidden": !0,
                  animate: { rotate: !et || Y || eg ? 0 : 45 },
                  transition: _ ? { duration: 0 } : L.SPRING_SWAP,
                  className: "inline-flex",
                  children: (0, t.jsx)(c.Plus, { className: "size-5" }),
                }),
              }),
            }),
            (0, t.jsxs)(N.AnimatedDropdownContent, {
              side: "top",
              align: "start",
              className: "w-64",
              children: [
                V &&
                  (0, t.jsxs)(t.Fragment, {
                    children: [
                      (0, t.jsxs)(N.AnimatedDropdownItem, {
                        onSelect: () => ed.current?.click(),
                        children: [
                          (0, t.jsx)(N.AnimatedDropdownItemIcon, {
                            children: (0, t.jsx)(d.Paperclip, {}),
                          }),
                          (0, t.jsx)(N.AnimatedDropdownItemText, {
                            children: "Add photos & files",
                          }),
                        ],
                      }),
                      (0, t.jsx)(N.AnimatedDropdownSeparator, {}),
                    ],
                  }),
                (0, t.jsxs)(N.AnimatedDropdownCheckboxItem, {
                  indicatorSide: "right",
                  checked: en,
                  onCheckedChange: (e) => ei(!0 === e),
                  onSelect: (e) => e.preventDefault(),
                  children: [
                    (0, t.jsx)(N.AnimatedDropdownItemIcon, {
                      children: (0, t.jsx)(o.ListChecks, {}),
                    }),
                    (0, t.jsx)(N.AnimatedDropdownItemText, {
                      children: "Plan mode",
                    }),
                  ],
                }),
                (0, t.jsxs)(N.AnimatedDropdownCheckboxItem, {
                  indicatorSide: "right",
                  checked: es,
                  onCheckedChange: (e) => er(!0 === e),
                  onSelect: (e) => e.preventDefault(),
                  children: [
                    (0, t.jsx)(N.AnimatedDropdownItemIcon, {
                      children: (0, t.jsx)(m.Target, {}),
                    }),
                    (0, t.jsx)(N.AnimatedDropdownItemText, {
                      children: "Pursue goal",
                    }),
                  ],
                }),
                (0, t.jsx)(N.AnimatedDropdownSeparator, {}),
                (0, t.jsxs)(N.AnimatedDropdownSub, {
                  children: [
                    (0, t.jsxs)(N.AnimatedDropdownSubTrigger, {
                      children: [
                        (0, t.jsx)(N.AnimatedDropdownItemIcon, {
                          children: (0, t.jsx)(r.Layers, {}),
                        }),
                        (0, t.jsx)(N.AnimatedDropdownItemText, {
                          children: "Create",
                        }),
                      ],
                    }),
                    (0, t.jsx)(N.AnimatedDropdownSubContent, {
                      alignOffset: -8,
                      className: "w-56",
                      children: ["Component", "Block", "Template"].map((e) =>
                        (0, t.jsx)(
                          N.AnimatedDropdownItem,
                          {
                            onSelect: () => {
                              O ? O(e) : F(`Create a ${e.toLowerCase()}`);
                            },
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, t.jsxs)(N.AnimatedDropdownSub, {
                  children: [
                    (0, t.jsxs)(N.AnimatedDropdownSubTrigger, {
                      disabled: !U,
                      children: [
                        (0, t.jsx)(N.AnimatedDropdownItemIcon, {
                          children: (0, t.jsx)(i.Blocks, {}),
                        }),
                        (0, t.jsx)(N.AnimatedDropdownItemText, {
                          children: "Plugins",
                        }),
                      ],
                    }),
                    (0, t.jsx)(N.AnimatedDropdownSubContent, {
                      alignOffset: -8,
                      className: "w-56",
                      children: ["GitHub", "Supabase", "Linear"].map((e) =>
                        (0, t.jsx)(
                          N.AnimatedDropdownItem,
                          { onSelect: () => U?.(e), children: e },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        eD = (0, t.jsx)(g.Button, {
          size: "icon",
          className: (0, v.cn)(
            D,
            "bg-foreground text-background hover:bg-foreground/90 rounded-full h-9",
          ),
          "aria-label": ey,
          title: ey,
          disabled: Y || (eg ? !E : eN ? !k : !G),
          onClick: () => {
            eg ? E?.() : eN ? eL() : G?.();
          },
          children: (0, t.jsx)(h.ActionSwapIcon, {
            value: eA,
            animation: "roll",
            className: "size-5",
            children: eg
              ? (0, t.jsx)(u.Square, { className: "size-4 fill-current" })
              : eN
                ? (0, t.jsx)(a.ArrowUp, { className: "size-5" })
                : (0, t.jsx)(n.AudioLines, { className: "size-5" }),
          }),
        }),
        eS =
          Q &&
          (0, t.jsx)(g.Button, {
            variant: "ghost",
            size: "icon",
            className: D,
            "aria-label": "Dictate message",
            title: "Dictate message",
            disabled: Y || eg,
            onClick: Q,
            children: (0, t.jsx)(l.Mic, {
              "aria-hidden": !0,
              className: "size-5",
            }),
          }),
        eb = V
          ? (0, t.jsx)(g.Button, {
              type: "button",
              variant: "ghost",
              size: "icon",
              className: D,
              "aria-label": "Attach files",
              disabled: Y || eg,
              onClick: () => ed.current?.click(),
              children: (0, t.jsx)(d.Paperclip, {
                "aria-hidden": !0,
                className: "size-5",
              }),
            })
          : null,
        ew = (0, t.jsxs)("div", {
          className: (0, v.cn)(
            "flex h-10 items-center gap-1",
            void 0 === q &&
              "pointer-events-none absolute inset-x-1.5 bottom-1.5",
          ),
          children: [
            B
              ? (0, t.jsx)("div", {
                  className: "pointer-events-auto flex shrink-0 items-center",
                  children: ez,
                })
              : null,
            (0, t.jsx)("div", { "aria-hidden": !0, className: "flex-1" }),
            (0, t.jsxs)("div", {
              ref: ej,
              className: "pointer-events-auto flex shrink-0 items-center gap-1",
              children: [ef(), eS, eD],
            }),
          ],
        }),
        eI =
          eo.length > 0 &&
          (0, t.jsx)("ul", {
            "aria-label": "Attachments",
            className: "mb-3 flex flex-wrap gap-2 px-3",
            children: eo.map((e, a) =>
              (0, t.jsxs)(
                "li",
                {
                  className:
                    "flex max-w-full items-center gap-2 rounded-full border border-border bg-background py-1 pl-3 pr-1 text-sm",
                  children: [
                    (0, t.jsx)(s.File, {
                      "aria-hidden": !0,
                      className: "size-4 shrink-0 text-muted-foreground",
                    }),
                    (0, t.jsx)("span", {
                      className: "max-w-40 truncate",
                      children: e.name,
                    }),
                    (0, t.jsx)(g.Button, {
                      variant: "ghost",
                      size: "icon",
                      className: D,
                      "aria-label": `Remove ${e.name}`,
                      title: `Remove ${e.name}`,
                      disabled: Y || eg,
                      onClick: () => el(eo.filter((e, t) => t !== a)),
                      children: (0, t.jsx)(M.X, { className: "size-4" }),
                    }),
                  ],
                },
                `${e.name}-${e.lastModified}-${a}`,
              ),
            ),
          });
      return (0, t.jsx)(f.AgentComposerProvider, {
        parts: {
          input: ev,
          toolbar: ew,
          attach: eb,
          voice: eS,
          model: ef,
          options: ez,
          action: eD,
          attachments: eI,
        },
        state: {
          text: K,
          model: X,
          models: w.map((e) => ({ id: e.id, label: e.name })),
          busy: eg,
          disabled: Y,
          canSubmit: !Y && !eg && eN && !!k,
          setModel: $,
          submit: eL,
          stop: E,
          attach: V ? () => ed.current?.click() : void 0,
        },
        children: (0, t.jsxs)("div", {
          className: (0, v.cn)("w-full max-w-2xl", H),
          "data-status": P,
          children: [
            void 0 === q && (J?.attachments === void 0 ? eI : J.attachments),
            (0, t.jsx)(j.motion.form, {
              initial: !1,
              animate:
                void 0 === q
                  ? { height: ee ? Math.max(60, em) + 58 : 54 }
                  : void 0,
              transition: eh,
              onSubmit: (e) => {
                (e.preventDefault(), eL());
              },
              className: (0, v.cn)(
                "relative min-w-0 border border-border bg-background",
                ee || void 0 !== q ? "rounded-3xl" : "rounded-full",
              ),
              children:
                void 0 === q
                  ? (0, t.jsxs)(t.Fragment, {
                      children: [
                        J?.input === void 0 ? ev : J.input,
                        J?.toolbar === void 0 ? ew : J.toolbar,
                      ],
                    })
                  : q,
            }),
            (0, t.jsx)("textarea", {
              ref: eu,
              "aria-hidden": !0,
              tabIndex: -1,
              readOnly: !0,
              value: K,
              rows: 1,
              className:
                "pointer-events-none invisible absolute h-0 min-h-0 resize-none overflow-hidden border-0 px-1 py-2.5 text-sm leading-5",
            }),
            (0, t.jsx)("input", {
              ref: ed,
              type: "file",
              hidden: !0,
              multiple: !0,
              accept: R,
              disabled: Y || eg,
              onChange: (e) => {
                (el([...eo, ...Array.from(e.target.files ?? [])]),
                  (e.target.value = ""));
              },
            }),
          ],
        }),
      });
    },
  ]);
}
