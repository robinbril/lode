// Module 543482
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(96892),
    i = e.i(716327),
    n = e.i(770990),
    s = e.i(611568),
    r = e.i(446513),
    l = e.i(64801),
    o = e.i(456420);
  let d = {
    name: "rectangle-horizontal",
    size: 24,
    node: [
      [
        "rect",
        { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" },
      ],
    ],
  };
  d.node;
  let c = (0, o.default)(d),
    u = {
      name: "rectangle-vertical",
      size: 24,
      node: [
        [
          "rect",
          { width: "12", height: "20", x: "6", y: "2", rx: "2", key: "1oxtiu" },
        ],
      ],
    };
  u.node;
  let m = (0, o.default)(u);
  var M = e.i(929272),
    j = e.i(438583),
    p = e.i(263676),
    x = e.i(271645),
    g = e.i(824524),
    N = e.i(513904);
  e.i(168038);
  var h = e.i(669614),
    A = e.i(390781),
    L = e.i(647163),
    y = e.i(240669);
  let z = A.SAMPLE_MODELS.map(({ name: e, ...t }) => ({ ...t, label: e })),
    D = ["Image", "4K", "16:9"],
    v = [
      { value: "Image", label: "Image", icon: n.ImageIcon },
      { value: "Video", label: "Video", icon: j.Video },
    ],
    f = [
      { value: "HD", label: "HD · 1080p", icon: r.Monitor },
      { value: "2K", label: "2K · 1440p", icon: r.Monitor },
      { value: "4K", label: "4K · 2160p", icon: r.Monitor },
    ],
    S = [
      { value: "16:9", label: "Landscape · 16:9", icon: c },
      { value: "9:16", label: "Portrait · 9:16", icon: m },
      { value: "1:1", label: "Square · 1:1", icon: M.Square },
      { value: "4:3", label: "Landscape · 4:3", icon: c },
      { value: "3:4", label: "Portrait · 3:4", icon: m },
    ];
  function b({
    label: e,
    value: a,
    choices: n,
    disabled: s,
    onChange: r,
    align: l = "start",
    showLabel: o = !1,
  }) {
    let d = n.find((e) => e.value === a) ?? n[0],
      c = d?.icon;
    return (0, t.jsxs)(N.AnimatedDropdown, {
      children: [
        (0, t.jsx)(N.AnimatedDropdownTrigger, {
          asChild: !0,
          children: (0, t.jsxs)(g.Button, {
            tabIndex: 0,
            type: "button",
            variant: "outline",
            disabled: s || !d,
            "aria-label": `Select ${e}`,
            className: "h-10 gap-1.5 rounded-full bg-background px-3",
            children: [
              c &&
                (0, t.jsx)(c, {
                  "aria-hidden": !0,
                  className: "size-4 text-muted-foreground",
                }),
              d ? (o ? d.label : d.value) : "No models",
              (0, t.jsx)(i.ChevronDown, {
                "aria-hidden": !0,
                className: "size-3.5 text-muted-foreground",
              }),
            ],
          }),
        }),
        (0, t.jsxs)(N.AnimatedDropdownContent, {
          side: "top",
          align: l,
          className: "w-56",
          children: [
            (0, t.jsx)(N.AnimatedDropdownLabel, { children: e }),
            (0, t.jsx)(N.AnimatedDropdownRadioGroup, {
              value: a,
              onValueChange: r,
              children: n.map((e) =>
                (0, t.jsxs)(
                  N.AnimatedDropdownRadioItem,
                  {
                    value: e.value,
                    children: [
                      e.icon &&
                        (0, t.jsx)(e.icon, {
                          "aria-hidden": !0,
                          className: "size-4 shrink-0 text-muted-foreground",
                        }),
                      e.label,
                    ],
                  },
                  e.value,
                ),
              ),
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "AgentChatCreative",
      0,
      function ({
        placeholder: e = "What would you like to create?",
        models: i = z,
        initialOptions: n = D,
        onSubmit: r,
        className: o,
        children: d,
        slots: c,
      }) {
        let u = (0, x.useRef)(null),
          [m, M] = (0, x.useState)(""),
          [j, N] = (0, x.useState)(i[0]?.id ?? ""),
          [A, I] = (0, x.useState)(
            n.find((e) => v.some((t) => t.value === e)) ?? "Image",
          ),
          [T, w] = (0, x.useState)(
            n.find((e) => f.some((t) => t.value === e)) ?? "4K",
          ),
          [C, E] = (0, x.useState)(
            n.find((e) => S.some((t) => t.value === e)) ?? "16:9",
          ),
          [k, O] = (0, x.useState)([]),
          [U, Q] = (0, x.useState)(!1),
          [G, P] = (0, x.useState)(""),
          Y = i.find((e) => e.id === j) ?? i[0];
        async function Z() {
          if (m.trim() && !U && Y && r) {
            (Q(!0), P(""));
            try {
              (await r({
                prompt: m.trim(),
                model: Y.id,
                options: [A, T, C],
                files: k,
              }),
                M(""),
                O([]));
            } catch {
              P("Couldn’t send your prompt. Please try again.");
            } finally {
              Q(!1);
            }
          }
        }
        let V = (0, t.jsx)("textarea", {
            "aria-label": "Prompt",
            value: m,
            onChange: (e) => M(e.target.value),
            disabled: U,
            placeholder: e,
            onKeyDown: (e) => {
              "Enter" !== e.key ||
                e.shiftKey ||
                e.nativeEvent.isComposing ||
                (e.preventDefault(), Z());
            },
            className:
              "block min-h-40 w-full resize-none rounded-2xl bg-background p-5 text-sm leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50",
          }),
          B = (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)(b, {
                label: "Output type",
                value: A,
                choices: v,
                disabled: U,
                onChange: I,
              }),
              (0, t.jsx)(b, {
                label: "Resolution",
                value: T,
                choices: f,
                disabled: U,
                onChange: w,
              }),
              (0, t.jsx)(b, {
                label: "Aspect ratio",
                value: C,
                choices: S,
                disabled: U,
                onChange: E,
              }),
            ],
          }),
          R = ({ side: e = "top", align: a = "end", className: n } = {}) =>
            (0, t.jsx)(h.ModelPicker, {
              models: i.map(({ label: e, ...t }) => ({
                ...t,
                name: e,
                provider: t.provider ?? "Models",
              })),
              value: Y?.id ?? "",
              onValueChange: N,
              disabled: U || !i.length,
              side: e,
              align: a,
              className: (0, L.cn)(
                "h-10 min-w-0 max-w-40 rounded-full bg-background px-3",
                n,
              ),
            }),
          K = ({ showSpinner: e = !0 } = {}) =>
            (0, t.jsx)(g.Button, {
              tabIndex: 0,
              type: "submit",
              size: "icon",
              "aria-label": U ? "Sending prompt" : "Send prompt",
              disabled: !m.trim() || U || !Y || !r,
              className: "size-10 rounded-full",
              children:
                U && e
                  ? (0, t.jsx)(s.LoaderCircle, {
                      className: "size-4 motion-safe:animate-spin",
                    })
                  : (0, t.jsx)(a.ArrowUp, {
                      "aria-hidden": !0,
                      className: "size-5",
                    }),
            }),
          H = (0, t.jsx)(g.Button, {
            tabIndex: 0,
            type: "button",
            variant: "outline",
            size: "icon",
            disabled: U,
            className: "size-10 rounded-full bg-background hover:bg-muted",
            "aria-label": "Attach images",
            onClick: () => u.current?.click(),
            children: (0, t.jsx)(l.Paperclip, {
              "aria-hidden": !0,
              className: "size-5",
            }),
          }),
          W = (0, t.jsxs)("div", {
            className: "flex flex-wrap items-center gap-2 p-2",
            children: [
              H,
              B,
              (0, t.jsxs)("div", {
                className: "ml-auto flex items-center gap-2",
                children: [R(), K()],
              }),
            ],
          }),
          q =
            k.length > 0 &&
            (0, t.jsx)("ul", {
              "aria-label": "Attachments",
              className: "flex flex-wrap gap-2 px-3 pb-3",
              children: k.map((e, a) =>
                (0, t.jsxs)(
                  "li",
                  {
                    className:
                      "flex max-w-full items-center rounded-full border border-border bg-background pl-3 text-xs",
                    children: [
                      (0, t.jsx)("span", {
                        className: "truncate",
                        children: e.name,
                      }),
                      (0, t.jsx)(g.Button, {
                        tabIndex: 0,
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        disabled: U,
                        className: "size-9 rounded-full",
                        "aria-label": `Remove attachment ${e.name}`,
                        onClick: () => O((e) => e.filter((e, t) => t !== a)),
                        children: (0, t.jsx)(p.X, { className: "size-3" }),
                      }),
                    ],
                  },
                  `${e.name}-${a}`,
                ),
              ),
            }),
          J =
            G &&
            (0, t.jsx)("p", {
              role: "alert",
              className: "px-3 pb-3 text-sm text-destructive",
              children: G,
            });
        return (0, t.jsx)(y.AgentComposerProvider, {
          parts: {
            input: V,
            toolbar: W,
            attach: H,
            options: B,
            model: R,
            action: K,
            attachments: q,
            error: J,
          },
          state: {
            text: m,
            model: Y?.id ?? "",
            models: i,
            busy: U,
            disabled: !1,
            canSubmit: !!m.trim() && !U && !!Y && !!r,
            setModel: N,
            submit: Z,
            attach: () => u.current?.click(),
          },
          children: (0, t.jsxs)("form", {
            "aria-label": "Creative prompt",
            onSubmit: (e) => {
              (e.preventDefault(), Z());
            },
            className: (0, L.cn)(
              "w-full max-w-3xl rounded-3xl bg-muted p-1.5 text-foreground",
              o,
            ),
            children: [
              void 0 === d
                ? (0, t.jsxs)(t.Fragment, {
                    children: [
                      c?.input === void 0 ? V : c.input,
                      c?.toolbar === void 0 ? W : c.toolbar,
                      c?.attachments === void 0 ? q : c.attachments,
                      J,
                    ],
                  })
                : d,
              (0, t.jsx)("input", {
                ref: u,
                type: "file",
                multiple: !0,
                accept: "image/*",
                "aria-label": "Attach images",
                className: "sr-only",
                tabIndex: -1,
                onChange: (e) => {
                  (O((t) => [...t, ...Array.from(e.target.files ?? [])]),
                    (e.target.value = ""));
                },
              }),
            ],
          }),
        });
      },
    ],
    543482,
  );
}
