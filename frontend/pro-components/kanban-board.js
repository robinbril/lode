// Module 103751
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(285595),
    a = e.i(559092),
    r = e.i(456420);
  let i = {
    name: "list-todo",
    size: 24,
    node: [
      ["path", { d: "M13 5h8", key: "a7qcls" }],
      ["path", { d: "M13 12h8", key: "h98zly" }],
      ["path", { d: "M13 19h8", key: "c3s6r1" }],
      ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
      [
        "rect",
        { x: "3", y: "4", width: "6", height: "6", rx: "1", key: "cif1o7" },
      ],
    ],
  };
  i.node;
  let l = (0, r.default)(i);
  var s = e.i(395925),
    o = e.i(271645),
    d = e.i(824524),
    c = e.i(77071),
    u = e.i(566595),
    m = e.i(263676),
    h = e.i(624006),
    p = e.i(532181),
    f = e.i(465468),
    x = e.i(174080),
    g = e.i(784046),
    b = e.i(872289);
  e.i(422626);
  var v = e.i(332021),
    y = e.i(237581),
    k = e.i(647163),
    w = e.i(689664),
    j = e.i(515281);
  let N =
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    I = [
      { id: "low", label: "Low" },
      { id: "normal", label: "Normal" },
      { id: "high", label: "High" },
    ];
  function C({
    column: e,
    count: n,
    canRename: a,
    canAddTask: r,
    onRename: i,
    onAddTask: s,
    children: u,
  }) {
    let [h, p] = (0, o.useState)(!1),
      [f, x] = (0, o.useState)(e.title),
      [b, y] = (0, o.useState)(!1),
      I = (0, o.useRef)(null),
      S = (0, o.useRef)(null);
    function A() {
      (p(!1),
        requestAnimationFrame(() => I.current?.focus({ preventScroll: !0 })));
    }
    return (
      (0, o.useLayoutEffect)(() => {
        h && S.current?.focus({ preventScroll: !0 });
      }, [h]),
      (0, t.jsxs)("section", {
        "data-kanban-column": e.id,
        "aria-label": `${e.title} column`,
        className: "flex min-h-0 flex-col bg-background",
        children: [
          (0, t.jsx)("header", {
            className:
              "flex min-h-16 shrink-0 items-center justify-between gap-2 px-3 py-2",
            children: h
              ? (0, t.jsxs)("form", {
                  className: "flex min-w-0 flex-1 items-center gap-1",
                  onSubmit: (e) => {
                    (e.preventDefault(), f.trim() && (i(f.trim()), A()));
                  },
                  children: [
                    (0, t.jsx)(g.Input, {
                      "aria-label": "Column name",
                      ref: S,
                      value: f,
                      onChange: x,
                      onKeyDown: (e) => {
                        "Escape" === e.key && (e.preventDefault(), A());
                      },
                      className: "min-w-0 flex-1",
                      classNames: {
                        field:
                          "h-10 bg-background ring-0 focus-within:border-foreground/60",
                        input: "text-sm",
                      },
                    }),
                    (0, t.jsx)(d.Button, {
                      type: "submit",
                      variant: "ghost",
                      size: "icon",
                      tabIndex: 0,
                      "aria-label": "Save column name",
                      disabled: !f.trim(),
                      className: (0, k.cn)("size-9 shrink-0 rounded-full", N),
                      children: (0, t.jsx)(w.Check, {
                        "aria-hidden": !0,
                        className: "size-4",
                      }),
                    }),
                    (0, t.jsx)(d.Button, {
                      variant: "ghost",
                      size: "icon",
                      tabIndex: 0,
                      "aria-label": "Cancel column rename",
                      onClick: A,
                      className: (0, k.cn)("size-9 shrink-0 rounded-full", N),
                      children: (0, t.jsx)(m.X, {
                        "aria-hidden": !0,
                        className: "size-4",
                      }),
                    }),
                  ],
                })
              : (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex min-w-0 items-center gap-2",
                      children: [
                        (0, t.jsx)("span", {
                          "aria-hidden": !0,
                          className:
                            "grid size-6 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground [&_svg]:size-3.5",
                          children: e.icon ?? (0, t.jsx)(l, {}),
                        }),
                        (0, t.jsx)("h3", {
                          className: "truncate text-sm font-medium",
                          children: e.title,
                        }),
                        (0, t.jsx)("span", {
                          className:
                            "font-mono text-xs tabular-nums text-muted-foreground",
                          children: n,
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex shrink-0 items-center",
                      children: [
                        a &&
                          (0, t.jsx)(v.MorphicTooltip, {
                            content: "Rename column",
                            children: (0, t.jsx)(d.Button, {
                              ref: I,
                              variant: "ghost",
                              size: "icon",
                              tabIndex: 0,
                              "aria-label": `Rename ${e.title} column`,
                              onClick: () => {
                                (x(e.title), p(!0));
                              },
                              className: (0, k.cn)("size-9 rounded-full", N),
                              children: (0, t.jsx)(j.Pencil, {
                                "aria-hidden": !0,
                                className: "size-3.5",
                              }),
                            }),
                          }),
                        r &&
                          (0, t.jsx)(v.MorphicTooltip, {
                            content: "Add task",
                            children: (0, t.jsx)(d.Button, {
                              variant: "ghost",
                              size: "icon",
                              tabIndex: 0,
                              "aria-label": `Add task to ${e.title}`,
                              onClick: s,
                              className: (0, k.cn)("size-9 rounded-full", N),
                              children: (0, t.jsx)(c.Plus, {
                                "aria-hidden": !0,
                                className: "size-4",
                              }),
                            }),
                          }),
                      ],
                    }),
                  ],
                }),
          }),
          (0, t.jsx)("div", {
            "data-kanban-cards": !0,
            onScroll: (e) => y(e.currentTarget.scrollTop > 0),
            className: (0, k.cn)(
              "min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 pb-3",
              b
                ? "[mask-image:linear-gradient(to_bottom,transparent,black_20px,black_calc(100%_-_20px),transparent)]"
                : "[mask-image:linear-gradient(to_bottom,black_calc(100%_-_20px),transparent)]",
            ),
            children: u,
          }),
        ],
      })
    );
  }
  var S = e.i(635416),
    A = e.i(96892),
    E = e.i(129768);
  let M = {
    name: "square-check-big",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",
          key: "2acyp4",
        },
      ],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
    ],
    aliases: ["check-square"],
  };
  M.node;
  let T = (0, r.default)(M);
  var z = e.i(428359),
    R = e.i(935829),
    D = e.i(772328);
  function L({ member: e }) {
    let [n, a] = (0, o.useState)(!1);
    return (0, t.jsx)("span", {
      className:
        "grid size-5 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-background text-xs text-muted-foreground",
      children:
        e.avatarUrl && !n
          ? (0, t.jsx)("img", {
              src: e.avatarUrl,
              alt: "",
              className: "size-full object-cover",
              draggable: !1,
              onError: () => a(!0),
            })
          : e.name
              .split(" ")
              .map((e) => e[0])
              .slice(0, 2)
              .join(""),
    });
  }
  function P({ task: e }) {
    let n = e.priority ?? "normal",
      a = "high" === n ? A.ArrowUp : "low" === n ? S.ArrowDown : R.Minus;
    return (0, t.jsxs)("span", {
      className: (0, k.cn)(
        "inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-border px-1.5 text-xs font-normal text-muted-foreground",
        "high" === n && "text-foreground",
      ),
      children: [
        (0, t.jsx)(a, { "aria-hidden": !0, className: "size-3" }),
        "high" === n ? "High" : "low" === n ? "Low" : "Normal",
      ],
    });
  }
  function $({ task: e, member: n }) {
    let a = e.checklist?.filter((e) => e.done).length ?? 0;
    return (0, t.jsxs)("span", {
      className: "block",
      children: [
        (0, t.jsxs)("span", {
          className: "block px-4 pt-4 pb-3",
          children: [
            (0, t.jsx)("span", {
              className:
                "block pr-7 text-sm font-medium leading-6 text-foreground",
              children: e.title,
            }),
            e.description &&
              (0, t.jsx)("span", {
                className:
                  "mt-1 line-clamp-1 text-xs font-normal leading-relaxed text-muted-foreground",
                children: e.description,
              }),
            (!!e.tags?.length || !!e.checklist?.length) &&
              (0, t.jsxs)("span", {
                className:
                  "mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-normal text-muted-foreground",
                children: [
                  e.tags?.map((e, n) =>
                    (0, t.jsxs)(
                      "span",
                      {
                        className: "inline-flex items-center gap-2",
                        children: [
                          n > 0 &&
                            (0, t.jsx)("span", {
                              "aria-hidden": !0,
                              children: "·",
                            }),
                          e,
                        ],
                      },
                      e,
                    ),
                  ),
                  !!e.checklist?.length &&
                    (0, t.jsxs)("span", {
                      className: "inline-flex items-center gap-1",
                      children: [
                        !!e.tags?.length &&
                          (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "mr-1",
                            children: "·",
                          }),
                        (0, t.jsx)(T, {
                          "aria-hidden": !0,
                          className: "size-3",
                        }),
                        (0, t.jsxs)("span", {
                          children: [
                            a,
                            "/",
                            e.checklist.length,
                            (0, t.jsx)("span", {
                              className: "sr-only",
                              children: " checklist items completed",
                            }),
                          ],
                        }),
                      ],
                    }),
                ],
              }),
          ],
        }),
        (0, t.jsxs)("span", {
          className:
            "flex flex-wrap items-center gap-1.5 border-t border-border px-3 py-3 text-xs font-normal text-muted-foreground",
          children: [
            (0, t.jsx)(P, { task: e }),
            n &&
              (0, t.jsxs)("span", {
                className:
                  "inline-flex h-7 max-w-full min-w-0 items-center gap-1 rounded-full border border-border px-1.5",
                children: [
                  (0, t.jsx)(L, { member: n }),
                  (0, t.jsx)("span", {
                    className: "max-w-28 truncate",
                    children: n.name,
                  }),
                ],
              }),
            e.dueDate &&
              (0, t.jsxs)("span", {
                className:
                  "inline-flex h-7 max-w-full min-w-0 items-center gap-1 rounded-full border border-border px-1.5",
                children: [
                  (0, t.jsx)(E.CalendarDays, {
                    "aria-hidden": !0,
                    className: "size-3 shrink-0",
                  }),
                  (0, t.jsx)("span", {
                    className: "truncate",
                    children: e.dueDate,
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  }
  function q({
    task: e,
    member: n,
    layoutId: a,
    dragging: r,
    instant: i,
    editable: l,
    instructions: s,
    onOpen: o,
    onDragStart: c,
    onTouchDragStart: u,
    onMove: m,
  }) {
    let h = (0, D.useReducedMotion)();
    return (0, t.jsxs)(p.motion.article, {
      "data-kanban-task": e.id,
      layout: !h,
      layoutId: h ? void 0 : a,
      transition: { layout: i ? { duration: 0 } : y.SPRING_LAYOUT },
      style: { opacity: r ? 0.35 : 1 },
      onPointerDown: l ? c : void 0,
      onTouchStart: l ? u : void 0,
      className: "relative rounded-2xl border border-border bg-background",
      children: [
        l &&
          (0, t.jsx)(v.MorphicTooltip, {
            content:
              "Drag the card to move. On touch, hold then drag. Arrow keys to reorder.",
            disabled: r,
            className: "absolute top-2 right-2 z-10",
            children: (0, t.jsx)(d.Button, {
              variant: "ghost",
              size: "icon",
              tabIndex: 0,
              "data-kanban-handle": e.id,
              "aria-label": `Move task: ${e.title}`,
              "aria-describedby": s,
              whileHover: void 0,
              whileTap: void 0,
              onKeyDown: m,
              className: (0, k.cn)(
                "size-9 touch-none cursor-grab rounded-full active:cursor-grabbing",
                N,
              ),
              children: (0, t.jsx)(z.GripVertical, {
                "aria-hidden": !0,
                className: "size-3.5",
              }),
            }),
          }),
        (0, t.jsx)(d.Button, {
          variant: "ghost",
          tabIndex: 0,
          "aria-label": `Open task: ${e.title}`,
          "aria-haspopup": "dialog",
          "data-kanban-open": e.id,
          whileHover: void 0,
          whileTap: void 0,
          onClick: (e) => o(0 === e.detail),
          onContextMenu: (e) => {
            r && e.preventDefault();
          },
          layout: !h && !i && "position",
          className: (0, k.cn)(
            "block h-auto w-full rounded-full p-0 text-left hover:bg-transparent",
            l &&
              "cursor-grab active:cursor-grabbing [-webkit-touch-callout:none]",
            N,
          ),
          children: (0, t.jsx)($, { task: e, member: n }),
        }),
      ],
    });
  }
  function O({ task: e, member: n }) {
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("span", {
          "aria-hidden": !0,
          className:
            "absolute top-2 right-2 grid size-9 place-items-center rounded-full text-muted-foreground",
          children: (0, t.jsx)(z.GripVertical, { className: "size-3.5" }),
        }),
        (0, t.jsx)($, { task: e, member: n }),
      ],
    });
  }
  var V = e.i(18643),
    U = e.i(605535);
  e.i(345538);
  var B = e.i(997659),
    _ = e.i(356352),
    X = e.i(852141),
    H = e.i(939597);
  let Y = "w-full min-w-0 text-xs",
    F = {
      label: "px-0 text-xs font-normal text-muted-foreground",
      field:
        "h-10 bg-background opacity-100 ring-0 data-[state=focused]:border-foreground/60",
      input: "text-sm",
    };
  function K({
    task: e,
    columns: n,
    members: a,
    instant: r,
    editable: i,
    isNew: l,
    onSave: s,
    onClose: c,
  }) {
    let u = (0, D.useReducedMotion)(),
      [h, f] = (0, o.useState)(!0),
      [x, b] = (0, o.useState)(e),
      [v, w] = (0, o.useState)(""),
      j = n.some((e) => e.id === x.columnId) ? x.columnId : n[0]?.id;
    return (0, t.jsx)(V.AnimatedModal, {
      open: h,
      onOpenChange: f,
      onExitComplete: c,
      panelClassName: "max-w-lg rounded-2xl border border-border",
      children: (0, t.jsxs)(p.motion.div, {
        layout: !u && !r && "position",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.15, ease: y.EASE_OUT },
        children: [
          (0, t.jsxs)("header", {
            className:
              "flex items-center justify-between gap-3 border-b border-border px-5 py-3",
            children: [
              (0, t.jsx)(V.AnimatedModalTitle, {
                className: "text-xl font-medium",
                children: l ? "New task" : "Task details",
              }),
              (0, t.jsx)(d.Button, {
                variant: "ghost",
                size: "icon",
                tabIndex: 0,
                "aria-label": "Close task details",
                "data-autofocus": !l || void 0,
                onClick: () => f(!1),
                className: (0, k.cn)("size-9 rounded-full", N),
                children: (0, t.jsx)(m.X, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
              }),
            ],
          }),
          (0, t.jsxs)("form", {
            className: "space-y-4 p-5",
            onSubmit: (e) => {
              (e.preventDefault(), x.title.trim())
                ? j
                  ? (s({
                      ...x,
                      title: x.title.trim(),
                      columnId: j,
                      description: x.description?.trim(),
                    }),
                    f(!1))
                  : w("Add a column before saving a task.")
                : w("Give this task a title.");
            },
            children: [
              (0, t.jsx)(g.Input, {
                label: "Title",
                "aria-label": "Task title",
                "data-autofocus": !!l || void 0,
                value: x.title,
                disabled: !i,
                onChange: (e) => {
                  (b({ ...x, title: e }), w(""));
                },
                classNames: F,
                error: !!v,
              }),
              (0, t.jsxs)("label", {
                className: "block space-y-1.5 text-xs text-muted-foreground",
                children: [
                  (0, t.jsx)("span", { children: "Description" }),
                  (0, t.jsx)("textarea", {
                    "aria-label": "Task description",
                    rows: 3,
                    value: x.description ?? "",
                    disabled: !i,
                    onChange: (e) => b({ ...x, description: e.target.value }),
                    className:
                      "w-full resize-y rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-foreground/60 disabled:opacity-100",
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                  (0, t.jsxs)("div", {
                    className: "space-y-1.5 text-xs text-muted-foreground",
                    children: [
                      (0, t.jsx)("span", {
                        className: "block",
                        children: "Status",
                      }),
                      (0, t.jsxs)(B.AnimatedSelect, {
                        value: j,
                        onValueChange: (e) => b({ ...x, columnId: e }),
                        disabled: !i,
                        children: [
                          (0, t.jsx)(H.AnimatedSelectTrigger, {
                            "aria-label": "Task status",
                            className: Y,
                          }),
                          (0, t.jsx)(_.AnimatedSelectContent, {
                            children: n.map((e) =>
                              (0, t.jsx)(
                                X.AnimatedSelectItem,
                                { value: e.id, children: e.title },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "space-y-1.5 text-xs text-muted-foreground",
                    children: [
                      (0, t.jsx)("span", {
                        className: "block",
                        children: "Priority",
                      }),
                      (0, t.jsxs)(B.AnimatedSelect, {
                        value: x.priority ?? "normal",
                        onValueChange: (e) => b({ ...x, priority: e }),
                        disabled: !i,
                        children: [
                          (0, t.jsx)(H.AnimatedSelectTrigger, {
                            "aria-label": "Task priority",
                            className: Y,
                          }),
                          (0, t.jsx)(_.AnimatedSelectContent, {
                            children: I.map((e) =>
                              (0, t.jsx)(
                                X.AnimatedSelectItem,
                                { value: e.id, children: e.label },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                  (0, t.jsxs)("div", {
                    className: "space-y-1.5 text-xs text-muted-foreground",
                    children: [
                      (0, t.jsx)("span", {
                        className: "block",
                        children: "Assignee",
                      }),
                      (0, t.jsxs)(B.AnimatedSelect, {
                        value: x.assigneeId ?? "",
                        onValueChange: (e) =>
                          b({ ...x, assigneeId: e || void 0 }),
                        disabled: !i,
                        children: [
                          (0, t.jsx)(H.AnimatedSelectTrigger, {
                            "aria-label": "Task assignee",
                            className: Y,
                          }),
                          (0, t.jsxs)(_.AnimatedSelectContent, {
                            children: [
                              (0, t.jsx)(X.AnimatedSelectItem, {
                                value: "",
                                children: "Unassigned",
                              }),
                              a.map((e) =>
                                (0, t.jsx)(
                                  X.AnimatedSelectItem,
                                  { value: e.id, children: e.name },
                                  e.id,
                                ),
                              ),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)(g.Input, {
                    label: "Due date",
                    "aria-label": "Task due date",
                    placeholder: "e.g. Oct 12",
                    value: x.dueDate ?? "",
                    disabled: !i,
                    onChange: (e) => b({ ...x, dueDate: e }),
                    classNames: { ...F, input: "text-xs" },
                  }),
                ],
              }),
              !!x.checklist?.length &&
                (0, t.jsxs)("fieldset", {
                  className: "space-y-2 border-t border-border pt-4",
                  children: [
                    (0, t.jsx)("legend", {
                      className: "px-1 text-xs text-muted-foreground",
                      children: "Checklist",
                    }),
                    x.checklist.map((e) =>
                      (0, t.jsx)(
                        U.Checkbox,
                        {
                          label: e.label,
                          checked: e.done,
                          disabled: !i,
                          onCheckedChange: (t) =>
                            b({
                              ...x,
                              checklist: x.checklist?.map((n) =>
                                n.id === e.id ? { ...n, done: t } : n,
                              ),
                            }),
                          className: (0, k.cn)(
                            "flex gap-2.5",
                            e.done &&
                              "[&_span]:text-muted-foreground [&_span]:line-through",
                          ),
                        },
                        e.id,
                      ),
                    ),
                  ],
                }),
              v &&
                (0, t.jsx)("p", {
                  role: "alert",
                  className: "text-xs text-destructive",
                  children: v,
                }),
              (0, t.jsxs)("footer", {
                className: "flex justify-end gap-2 border-t border-border pt-4",
                children: [
                  (0, t.jsx)(d.Button, {
                    variant: "ghost",
                    tabIndex: 0,
                    type: "button",
                    onClick: () => f(!1),
                    className: (0, k.cn)("h-9 rounded-full px-4 text-xs", N),
                    children: i ? "Cancel" : "Close",
                  }),
                  i &&
                    (0, t.jsx)(d.Button, {
                      type: "submit",
                      tabIndex: 0,
                      className: (0, k.cn)("h-9 rounded-full px-4 text-xs", N),
                      children: l ? "Create task" : "Save changes",
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  var G = e.i(887652);
  function W(e) {
    null !== e.pointerId &&
      e.trigger.hasPointerCapture(e.pointerId) &&
      e.trigger.releasePointerCapture(e.pointerId);
  }
  function Q({
    columns: e,
    defaultColumns: n = [],
    onColumnsChange: a,
    tasks: r,
    defaultTasks: i = [],
    onTasksChange: l,
    members: s = [],
    currentUserId: w,
    title: j = "Project board",
    readOnly: I = !1,
    headerActions: S,
    className: A,
  }) {
    let [E, M] = (0, o.useState)(n),
      [T, z] = (0, o.useState)(i),
      R = e ?? E,
      D = r ?? T,
      L = !I && (void 0 === r || !!l),
      P = !I && (void 0 === e || !!a),
      [$, V] = (0, o.useState)("all"),
      [U, B] = (0, o.useState)(""),
      [_, X] = (0, o.useState)(null),
      [H, Y] = (0, o.useState)(!1),
      [F, J] = (0, o.useState)(""),
      Z = (0, o.useRef)(null),
      ee = (0, o.useRef)(null),
      et = (0, o.useRef)(null),
      en = (0, o.useRef)(null),
      ea = (0, o.useId)(),
      er = U.trim().toLocaleLowerCase(),
      ei = D.filter(
        (e) =>
          ("high" !== $ || "high" === e.priority) &&
          ("mine" !== $ || e.assigneeId === w) &&
          (!er ||
            [
              e.title,
              e.description,
              ...(e.tags ?? []),
              s.find((t) => t.id === e.assigneeId)?.name,
            ]
              .join(" ")
              .toLocaleLowerCase()
              .includes(er)),
      ),
      el = [
        { value: "all", label: "All tasks" },
        { value: "high", label: "High priority" },
        ...(w ? [{ value: "mine", label: "Mine" }] : []),
      ];
    function es(e) {
      L && (void 0 === r && z(e), l?.(e));
    }
    function eo(e, t, n = !1) {
      if (!L || !R.some((e) => e.id === t.columnId)) return;
      let a = (function (e, t, n) {
        let a = e.find((e) => e.id === t);
        if (!a || n.beforeId === t) return e;
        let r = e.filter((e) => e.id !== t),
          i = r.findIndex(
            (e) => e.id === n.beforeId && e.columnId === n.columnId,
          ),
          l = r.findLastIndex((e) => e.columnId === n.columnId),
          s = i >= 0 ? i : l >= 0 ? l + 1 : r.length;
        return (
          r.splice(s, 0, { ...a, columnId: n.columnId }),
          r.every((t, n) => t.id === e[n]?.id && t.columnId === e[n]?.columnId)
            ? e
            : r
        );
      })(D, e, t);
      if (a === D) return;
      (Y(n), (et.current = e), es(a));
      let r = a.find((t) => t.id === e),
        i = R.find((e) => e.id === t.columnId),
        l = a.filter((e) => e.columnId === t.columnId);
      J(
        `${r?.title} moved to ${i?.title}, position ${l.findIndex((t) => t.id === e) + 1} of ${l.length}.`,
      );
    }
    (0, o.useLayoutEffect)(() => {
      let e = et.current;
      e &&
        ((et.current = null),
        Array.from(Z.current?.querySelectorAll("[data-kanban-handle]") ?? [])
          .find((t) => t.dataset.kanbanHandle === e)
          ?.focus({ preventScroll: !0 }));
    });
    let ed = (function ({ root: e, onDrop: t, onCancel: n }) {
        let a = (0, o.useRef)(null),
          r = (0, o.useRef)(null),
          i = (0, o.useRef)(!1),
          l = (0, o.useRef)(0),
          s = (0, o.useRef)({ onDrop: t, onCancel: n });
        (0, o.useLayoutEffect)(() => {
          s.current = { onDrop: t, onCancel: n };
        });
        let [d, c] = (0, o.useState)(null),
          [u, m] = (0, o.useState)(null),
          h = (0, G.useMotionValue)(0),
          p = (0, G.useMotionValue)(0),
          f = (0, o.useCallback)(() => {
            (null !== r.current && clearTimeout(r.current), (r.current = null));
          }, []),
          x = (0, o.useCallback)((e) => {
            ((e.active = !0),
              (i.current = !0),
              null !== e.pointerId &&
                (e.trigger.focus({ preventScroll: !0 }),
                e.trigger.setPointerCapture(e.pointerId)),
              c({ task: e.task, width: e.width }));
          }, []);
        return (
          (0, o.useEffect)(() => {
            function t(t) {
              let n = document
                  .elementFromPoint(t.x, t.y)
                  ?.closest("[data-kanban-column]"),
                a = null;
              if (n && e.current?.contains(n)) {
                let e = Array.from(
                  n.querySelectorAll("[data-kanban-task]"),
                ).find((e) => {
                  if (e.dataset.kanbanTask === t.task.id) return !1;
                  let n = e.getBoundingClientRect();
                  return t.y < n.top + n.height / 2;
                });
                a = {
                  columnId: n.dataset.kanbanColumn ?? "",
                  beforeId: e?.dataset.kanbanTask,
                };
              }
              (a?.columnId !== t.target?.columnId ||
                a?.beforeId !== t.target?.beforeId) &&
                ((t.target = a), m(a));
            }
            function n() {
              let r = a.current;
              if (!r?.active) return;
              let i = e.current?.querySelector("[data-kanban-scroll]");
              if (i) {
                let e = i.getBoundingClientRect(),
                  t = r.x < e.left + 28 ? -1 : +(r.x > e.right - 28);
                t &&
                  r.y >= e.top &&
                  r.y <= e.bottom &&
                  (i.scrollLeft += 10 * t);
              }
              let s = document
                .elementFromPoint(r.x, r.y)
                ?.closest("[data-kanban-cards]");
              if (s && e.current?.contains(s)) {
                let e = s.getBoundingClientRect();
                r.y < e.top + 28
                  ? (s.scrollTop -= 8)
                  : r.y > e.bottom - 28 && (s.scrollTop += 8);
              }
              (t(r), (l.current = requestAnimationFrame(n)));
            }
            function r(e, n, a) {
              ((e.x = n),
                (e.y = a),
                h.set(e.x - e.offsetX),
                p.set(e.y - e.offsetY),
                t(e));
            }
            function o(e) {
              let t = a.current;
              !t ||
                ((a.current = null),
                f(),
                W(t),
                cancelAnimationFrame(l.current),
                (l.current = 0),
                c(null),
                m(null),
                t.active &&
                  (!e && t.target
                    ? s.current.onDrop(t.task.id, t.target)
                    : s.current.onCancel()));
            }
            function d(e) {
              let t = a.current;
              if (t && null !== t.pointerId && t.pointerId === e.pointerId) {
                if (!t.active) {
                  if (
                    6 > Math.hypot(e.clientX - t.startX, e.clientY - t.startY)
                  )
                    return;
                  (x(t), (l.current = requestAnimationFrame(n)));
                }
                (e.preventDefault(), r(t, e.clientX, e.clientY));
              }
            }
            function u(e) {
              let t = a.current;
              t &&
                null !== t.pointerId &&
                t.pointerId === e.pointerId &&
                o("pointerup" !== e.type);
            }
            function g(e) {
              let t = a.current;
              if (!t || null === t.touchId) return;
              let s = Array.from(e.changedTouches).find(
                (e) => e.identifier === t.touchId,
              );
              if (s) {
                if (!t.active) {
                  Math.hypot(s.clientX - t.startX, s.clientY - t.startY) >= 6 &&
                    ((i.current = !0), o(!0));
                  return;
                }
                (e.cancelable && e.preventDefault(),
                  l.current || (l.current = requestAnimationFrame(n)),
                  r(t, s.clientX, s.clientY));
              }
            }
            function b(e) {
              let t = a.current;
              !t ||
                null === t.touchId ||
                (Array.from(e.changedTouches).some(
                  (e) => e.identifier === t.touchId,
                ) &&
                  o("touchend" !== e.type));
            }
            function v(e) {
              "Escape" === e.key && a.current && (e.preventDefault(), o(!0));
            }
            return (
              window.addEventListener("pointermove", d, { passive: !1 }),
              window.addEventListener("pointerup", u),
              window.addEventListener("pointercancel", u),
              window.addEventListener("keydown", v),
              window.addEventListener("touchmove", g, { passive: !1 }),
              window.addEventListener("touchend", b),
              window.addEventListener("touchcancel", b),
              () => {
                (cancelAnimationFrame(l.current),
                  (l.current = 0),
                  f(),
                  a.current && W(a.current),
                  (a.current = null),
                  window.removeEventListener("pointermove", d),
                  window.removeEventListener("pointerup", u),
                  window.removeEventListener("pointercancel", u),
                  window.removeEventListener("keydown", v),
                  window.removeEventListener("touchmove", g),
                  window.removeEventListener("touchend", b),
                  window.removeEventListener("touchcancel", b));
              }
            );
          }, [e, h, p, x, f]),
          {
            drag: d,
            target: u,
            x: h,
            y: p,
            start: function (e, t) {
              if (0 !== e.button || !e.isPrimary) return;
              let n = e.target.closest("[data-kanban-handle]");
              if ("touch" === e.pointerType && !n) return;
              i.current = !1;
              let r = e.currentTarget.closest("[data-kanban-task]");
              if (!r) return;
              let l = r.getBoundingClientRect(),
                s = n ?? r.querySelector("[data-kanban-open]");
              s &&
                (f(),
                (a.current = {
                  pointerId: e.pointerId,
                  touchId: null,
                  trigger: s,
                  task: t,
                  startX: e.clientX,
                  startY: e.clientY,
                  x: e.clientX,
                  y: e.clientY,
                  offsetX: e.clientX - l.left,
                  offsetY: e.clientY - l.top,
                  width: l.width,
                  active: !1,
                  target: null,
                }),
                h.set(l.left),
                p.set(l.top));
            },
            startTouch: function (e, t) {
              if (e.target.closest("[data-kanban-handle]")) return;
              if (1 !== e.touches.length) {
                (f(),
                  cancelAnimationFrame(l.current),
                  (l.current = 0),
                  a.current && W(a.current),
                  (a.current = null),
                  c(null),
                  m(null));
                return;
              }
              let n = e.currentTarget.closest("[data-kanban-task]"),
                s = n?.querySelector("[data-kanban-open]");
              if (!n || !s) return;
              (f(), (i.current = !1));
              let o = e.touches[0],
                d = n.getBoundingClientRect(),
                u = {
                  pointerId: null,
                  touchId: o.identifier,
                  trigger: s,
                  task: t,
                  startX: o.clientX,
                  startY: o.clientY,
                  x: o.clientX,
                  y: o.clientY,
                  offsetX: o.clientX - d.left,
                  offsetY: o.clientY - d.top,
                  width: d.width,
                  active: !1,
                  target: null,
                };
              ((a.current = u),
                h.set(d.left),
                p.set(d.top),
                (r.current = setTimeout(() => {
                  ((r.current = null), a.current === u && x(u));
                }, 200)));
            },
            shouldSuppressClick: () => i.current,
          }
        );
      })({ root: Z, onDrop: eo, onCancel: () => J("Move cancelled.") }),
      ec = f.useMotionTemplate`translate3d(${ed.x}px, ${ed.y}px, 0)`;
    function eu(e) {
      X({
        task: {
          id: crypto.randomUUID(),
          columnId: e,
          title: "",
          priority: "normal",
        },
        isNew: !0,
        instant: !1,
      });
    }
    function em(e) {
      (V(e), Y(!0));
    }
    return (0, t.jsx)(h.LayoutGroup, {
      id: ea,
      children: (0, t.jsx)("section", {
        ref: Z,
        "aria-labelledby": `${ea}-title`,
        className: (0, k.cn)(
          "w-full max-w-6xl bg-background p-3 text-foreground sm:p-5",
          A,
        ),
        children: (0, t.jsxs)(v.MorphicTooltipProvider, {
          delay: 180,
          children: [
            (0, t.jsxs)("header", {
              className:
                "flex flex-wrap items-center justify-between gap-3 px-1 pb-4",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsx)("h2", {
                      id: `${ea}-title`,
                      className: "text-xl font-medium",
                      children: j,
                    }),
                    (0, t.jsxs)("p", {
                      className: "mt-1 text-xs text-muted-foreground",
                      children: [D.length, " tasks · ", R.length, " columns"],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    S,
                    L &&
                      (0, t.jsxs)(d.Button, {
                        tabIndex: 0,
                        disabled: !R.length,
                        onClick: () => eu(R[0].id),
                        className: (0, k.cn)(
                          "h-9 rounded-full px-3 text-xs",
                          N,
                        ),
                        children: [
                          (0, t.jsx)(c.Plus, {
                            "aria-hidden": !0,
                            className: "size-3.5",
                          }),
                          "New task",
                        ],
                      }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)(b.Tabs, {
              value: $,
              onValueChange: em,
              variant: "pill",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "mb-4 flex flex-wrap items-center justify-between gap-3 px-1",
                  children: [
                    (0, t.jsx)("div", {
                      className: "max-w-full overflow-x-auto",
                      children: (0, t.jsx)(b.TabsList, {
                        "aria-label": "Filter tasks",
                        className: "gap-0.5 p-0.5",
                        onKeyDown: (e) => {
                          if (
                            ![
                              "ArrowLeft",
                              "ArrowRight",
                              "Home",
                              "End",
                            ].includes(e.key)
                          )
                            return;
                          e.preventDefault();
                          let t = el.findIndex((e) => e.value === $),
                            n =
                              "Home" === e.key
                                ? 0
                                : "End" === e.key
                                  ? el.length - 1
                                  : (t +
                                      ("ArrowRight" === e.key ? 1 : -1) +
                                      el.length) %
                                    el.length;
                          (em(el[n].value),
                            e.currentTarget
                              .querySelectorAll('[role="tab"]')
                              [n]?.focus());
                        },
                        children: el.map((e) =>
                          (0, t.jsx)(
                            b.TabsTrigger,
                            {
                              value: e.value,
                              id: `${ea}-${e.value}`,
                              "aria-controls": `${ea}-columns`,
                              tabIndex: $ === e.value ? 0 : -1,
                              className: (0, k.cn)("h-8 px-3 py-0 text-xs", N),
                              children: e.label,
                            },
                            e.value,
                          ),
                        ),
                      }),
                    }),
                    (0, t.jsx)(g.Input, {
                      ref: ee,
                      type: "search",
                      "aria-label": "Search tasks",
                      placeholder: "Search tasks…",
                      value: U,
                      onChange: (e) => {
                        (B(e), Y(!0));
                      },
                      onKeyDown: (e) => {
                        "Escape" === e.key && U && (e.preventDefault(), B(""));
                      },
                      className: "w-full sm:w-60",
                      classNames: {
                        field:
                          "h-10 bg-background ring-0 focus-within:border-foreground/60",
                        input:
                          "min-w-0 text-xs [&::-webkit-search-cancel-button]:hidden",
                        rightIcon: "[&_button]:size-9",
                      },
                      leftIcon: (0, t.jsx)(u.Search, { "aria-hidden": !0 }),
                      rightIcon: U
                        ? (0, t.jsx)(v.MorphicTooltip, {
                            content: "Clear search",
                            children: (0, t.jsx)(d.Button, {
                              variant: "ghost",
                              size: "icon",
                              tabIndex: 0,
                              "aria-label": "Clear task search",
                              onClick: () => {
                                (B(""), ee.current?.focus());
                              },
                              className: (0, k.cn)("size-9 rounded-full", N),
                              children: (0, t.jsx)(m.X, {
                                "aria-hidden": !0,
                                className: "size-3.5",
                              }),
                            }),
                          })
                        : void 0,
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  role: "tabpanel",
                  id: `${ea}-columns`,
                  "aria-labelledby": `${ea}-${$}`,
                  "data-kanban-scroll": !0,
                  className: "overflow-x-auto overscroll-x-contain pb-1",
                  children: R.length
                    ? (0, t.jsx)(
                        p.motion.div,
                        {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          transition: { duration: 0.14, ease: y.EASE_OUT },
                          className:
                            "grid h-120 min-w-full auto-cols-[minmax(17rem,1fr)] grid-flow-col gap-3",
                          children: R.map((n) => {
                            let r = ei.filter((e) => e.columnId === n.id),
                              i =
                                ed.target?.columnId === n.id ? ed.target : null;
                            return (0, t.jsxs)(
                              C,
                              {
                                column: n,
                                count: r.length,
                                canRename: P,
                                canAddTask: L,
                                onRename: (t) => {
                                  let r = R.map((e) =>
                                    e.id === n.id ? { ...e, title: t } : e,
                                  );
                                  (void 0 === e && M(r),
                                    a?.(r),
                                    J(`Column renamed to ${t}.`));
                                },
                                onAddTask: () => eu(n.id),
                                children: [
                                  r.map((e) =>
                                    (0, t.jsxs)(
                                      "div",
                                      {
                                        className: "relative",
                                        children: [
                                          i?.beforeId === e.id &&
                                            (0, t.jsx)("div", {
                                              "aria-hidden": !0,
                                              className:
                                                "pointer-events-none absolute inset-x-0 -top-2 h-1 rounded-full bg-primary/40",
                                            }),
                                          (0, t.jsx)(q, {
                                            task: e,
                                            member: s.find(
                                              (t) => t.id === e.assigneeId,
                                            ),
                                            layoutId: `task-${e.id}`,
                                            dragging: ed.drag?.task.id === e.id,
                                            instant: H,
                                            editable: L,
                                            instructions: `${ea}-instructions`,
                                            onOpen: (t) => {
                                              !(
                                                !t && ed.shouldSuppressClick()
                                              ) &&
                                                ((en.current = e.id),
                                                Y(t),
                                                X({
                                                  task: e,
                                                  isNew: !1,
                                                  instant: t,
                                                }));
                                            },
                                            onDragStart: (t) => {
                                              (Y(!1), ed.start(t, e));
                                            },
                                            onTouchDragStart: (t) => {
                                              (Y(!1), ed.startTouch(t, e));
                                            },
                                            onMove: (t) =>
                                              (function (e, t) {
                                                if (
                                                  ![
                                                    "ArrowUp",
                                                    "ArrowDown",
                                                    "ArrowLeft",
                                                    "ArrowRight",
                                                    "Home",
                                                    "End",
                                                  ].includes(t.key)
                                                )
                                                  return;
                                                if (
                                                  (t.preventDefault(),
                                                  "ArrowLeft" === t.key ||
                                                    "ArrowRight" === t.key)
                                                ) {
                                                  let n = R.findIndex(
                                                      (t) =>
                                                        t.id === e.columnId,
                                                    ),
                                                    a =
                                                      R[
                                                        n +
                                                          ("ArrowRight" ===
                                                          t.key
                                                            ? 1
                                                            : -1)
                                                      ];
                                                  a &&
                                                    eo(
                                                      e.id,
                                                      { columnId: a.id },
                                                      !0,
                                                    );
                                                  return;
                                                }
                                                let n = ei.filter(
                                                    (t) =>
                                                      t.columnId === e.columnId,
                                                  ),
                                                  a = n.findIndex(
                                                    (t) => t.id === e.id,
                                                  ),
                                                  r =
                                                    "Home" === t.key
                                                      ? 0
                                                      : "End" === t.key
                                                        ? n.length - 1
                                                        : a +
                                                          ("ArrowDown" === t.key
                                                            ? 1
                                                            : -1);
                                                if (
                                                  r < 0 ||
                                                  r >= n.length ||
                                                  a === r
                                                )
                                                  return;
                                                let i = n.filter(
                                                  (t) => t.id !== e.id,
                                                );
                                                eo(
                                                  e.id,
                                                  {
                                                    columnId: e.columnId,
                                                    beforeId: i[r]?.id,
                                                  },
                                                  !0,
                                                );
                                              })(e, t),
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                  i &&
                                    !i.beforeId &&
                                    (0, t.jsx)("div", {
                                      "aria-hidden": !0,
                                      className:
                                        "h-1 rounded-full bg-primary/40",
                                    }),
                                  !r.length &&
                                    (0, t.jsx)("div", {
                                      className:
                                        "grid min-h-32 place-items-center rounded-xl border border-dashed border-border px-3 text-center text-xs text-muted-foreground",
                                      children:
                                        er || "all" !== $
                                          ? "No matching tasks"
                                          : "Drop a task here",
                                    }),
                                ],
                              },
                              n.id,
                            );
                          }),
                        },
                        $,
                      )
                    : (0, t.jsx)("div", {
                        className:
                          "grid min-h-72 place-items-center rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground",
                        children: "No columns yet.",
                      }),
                }),
              ],
            }),
            (0, t.jsx)("p", {
              id: `${ea}-instructions`,
              className: "sr-only",
              children:
                "Drag anywhere on a card to move it. On touch, hold briefly before dragging; swipe to scroll. With the handle focused, use Up or Down to reorder, Left or Right to change columns, and Home or End to move to the edges. Escape cancels a drag.",
            }),
            (0, t.jsx)("output", {
              "aria-live": "polite",
              className: "sr-only",
              children: F,
            }),
            ed.drag &&
              (0, x.createPortal)(
                (0, t.jsx)(p.motion.div, {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none fixed top-0 left-0 z-[110] rounded-2xl border border-border-strong bg-background text-foreground",
                  style: { transform: ec, width: ed.drag.width },
                  children: (0, t.jsx)(O, {
                    task: ed.drag.task,
                    member: s.find((e) => e.id === ed.drag?.task.assigneeId),
                  }),
                }),
                document.body,
              ),
            _ &&
              (0, t.jsx)(
                K,
                {
                  task: _.task,
                  columns: R,
                  members: s,
                  instant: _.instant,
                  editable: L,
                  isNew: _.isNew,
                  onClose: () => {
                    let e;
                    (X(null),
                      (e = en.current),
                      (en.current = null),
                      e &&
                        requestAnimationFrame(() => {
                          let t = Array.from(
                            Z.current?.querySelectorAll("[data-kanban-open]") ??
                              [],
                          ).find((t) => t.dataset.kanbanOpen === e);
                          (t ?? ee.current)?.focus({ preventScroll: !0 });
                        }));
                  },
                  onSave: (e) => {
                    (es(
                      _.isNew
                        ? [...D, e]
                        : D.map((t) => (t.id === e.id ? e : t)),
                    ),
                      (en.current = e.id),
                      J(`${e.title} ${_.isNew ? "created" : "updated"}.`));
                  },
                },
                _.task.id,
              ),
          ],
        }),
      }),
    });
  }
  let J = [
      {
        id: "ria",
        name: "Ria Shah",
        avatarUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      {
        id: "noah",
        name: "Noah Park",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      {
        id: "lea",
        name: "Lea Ortiz",
        avatarUrl:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
    ],
    Z = [
      { id: "planned", title: "Planned", icon: (0, t.jsx)(l, {}) },
      {
        id: "building",
        title: "In progress",
        icon: (0, t.jsx)(a.CircleDot, { className: "text-primary" }),
      },
      {
        id: "ready",
        title: "Ready",
        icon: (0, t.jsx)(n.CircleCheck, { className: "text-foreground" }),
      },
    ],
    ee = [
      {
        id: "navigation",
        columnId: "planned",
        title: "Simplify the account navigation",
        description:
          "Keep the most useful destinations close and give account actions a clearer home.",
        priority: "high",
        assigneeId: "ria",
        tags: ["Design"],
        dueDate: "Oct 12",
        checklist: [
          { id: "audit", label: "Map the current destinations", done: !0 },
          { id: "draft", label: "Draft the new navigation", done: !1 },
          { id: "review", label: "Review with the team", done: !1 },
        ],
      },
      {
        id: "uploads",
        columnId: "planned",
        title: "Add a clearer upload state",
        description:
          "Show progress and make interrupted uploads easy to resume.",
        priority: "normal",
        assigneeId: "noah",
        tags: ["Product"],
        dueDate: "Oct 14",
      },
      {
        id: "shortcuts",
        columnId: "planned",
        title: "Write the keyboard shortcut guide",
        description: "A short reference for the actions people use most.",
        priority: "low",
        tags: ["Docs"],
      },
      {
        id: "search",
        columnId: "building",
        title: "Improve search result ranking",
        description:
          "Bring recent, relevant items to the top without hiding exact matches.",
        priority: "high",
        assigneeId: "noah",
        tags: ["Engineering"],
        dueDate: "Oct 10",
        checklist: [
          { id: "weights", label: "Tune the relevance weights", done: !0 },
          { id: "samples", label: "Check common queries", done: !1 },
        ],
      },
      {
        id: "empty",
        columnId: "building",
        title: "Refine the empty states",
        description:
          "Make the next action obvious when a collection has no items.",
        priority: "normal",
        assigneeId: "ria",
        tags: ["Design"],
        dueDate: "Oct 11",
      },
      {
        id: "handoff",
        columnId: "building",
        title: "Prepare the release handoff",
        description: "Collect the final notes, screenshots, and review links.",
        priority: "normal",
        assigneeId: "lea",
        tags: ["Release"],
      },
      {
        id: "settings",
        columnId: "ready",
        title: "Group the notification settings",
        description:
          "Keep delivery preferences together and make their labels consistent.",
        priority: "normal",
        assigneeId: "lea",
        tags: ["Product"],
        dueDate: "Oct 8",
        checklist: [
          { id: "group", label: "Group the preferences", done: !0 },
          { id: "labels", label: "Review the labels", done: !0 },
        ],
      },
      {
        id: "contrast",
        columnId: "ready",
        title: "Check contrast in both themes",
        description:
          "Review the controls, metadata, and focus states across the workspace.",
        priority: "high",
        assigneeId: "ria",
        tags: ["Accessibility"],
      },
    ];
  e.s(
    [
      "KanbanBoardPreview",
      0,
      function () {
        let [e, n] = (0, o.useState)(Z),
          [a, r] = (0, o.useState)(ee);
        return (0, t.jsx)("div", {
          className: "flex w-full justify-center p-3 sm:p-6",
          children: (0, t.jsx)(Q, {
            title: "Release board",
            columns: e,
            onColumnsChange: n,
            tasks: a,
            onTasksChange: r,
            members: J,
            currentUserId: "ria",
            headerActions: (0, t.jsx)(v.MorphicTooltip, {
              content: "Reset board",
              children: (0, t.jsx)(d.Button, {
                variant: "ghost",
                size: "icon",
                tabIndex: 0,
                "aria-label": "Reset board",
                className:
                  "size-9 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                onClick: () => {
                  (r(ee), n(Z));
                },
                children: (0, t.jsx)(s.RotateCcw, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
              }),
            }),
          }),
        });
      },
    ],
    103751,
  );
}
