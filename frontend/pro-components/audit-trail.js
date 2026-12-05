// Module 577086
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(226091),
    r = e.i(726067),
    s = e.i(758925),
    n = e.i(250832),
    i = e.i(779266),
    l = e.i(566595),
    o = e.i(622060),
    c = e.i(263676),
    d = e.i(532181),
    u = e.i(772328),
    m = e.i(271645),
    x = e.i(824524),
    p = e.i(784046),
    f = e.i(872289);
  e.i(345538);
  var h = e.i(997659),
    b = e.i(356352),
    g = e.i(852141),
    v = e.i(939597);
  e.i(422626);
  var y = e.i(332021),
    j = e.i(237581),
    w = e.i(647163),
    N = e.i(689664),
    k = e.i(508734),
    A = e.i(18643),
    S = e.i(768877),
    C = e.i(271567),
    E = e.i(867927);
  let M =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  function I(e) {
    return null === e ? "Not set" : "" === e ? "Empty" : e;
  }
  function R({ actor: e, className: a }) {
    let [r, s] = (0, m.useState)(),
      n = e.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((e) => e[0])
        .join("");
    return (0, t.jsx)("span", {
      "aria-hidden": !0,
      className: (0, w.cn)(
        "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-xs text-muted-foreground",
        a,
      ),
      children:
        "system" === e.kind
          ? (0, t.jsx)(C.Bot, { className: "size-4" })
          : e.avatarUrl && e.avatarUrl !== r
            ? (0, t.jsx)("img", {
                src: e.avatarUrl,
                alt: "",
                loading: "lazy",
                draggable: !1,
                className: "size-full object-cover",
                onError: () => s(e.avatarUrl),
              })
            : n || (0, t.jsx)(i.History, { className: "size-4" }),
    });
  }
  function z({ event: e, onOpen: a }) {
    let r = e.changes?.length === 1 ? e.changes[0] : null;
    return (0, t.jsx)("li", {
      className: "@container/audit-row",
      children: (0, t.jsxs)("div", {
        className:
          "relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-2 rounded-xl px-3 py-3 text-start text-sm text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background @xl/audit-row:grid-cols-[auto_minmax(0,9rem)_minmax(0,1fr)_auto_auto] @xl/audit-row:gap-x-5 @xl/audit-row:px-4 @xl/audit-row:py-4",
        children: [
          (0, t.jsx)(R, {
            actor: e.actor,
            className: "size-8 @xl/audit-row:size-9",
          }),
          (0, t.jsx)("span", {
            className:
              "col-start-2 row-start-1 min-w-0 break-words text-sm font-medium leading-snug",
            children: e.actor.name,
          }),
          (0, t.jsxs)("span", {
            className:
              "col-span-4 col-start-1 row-start-2 min-w-0 @xl/audit-row:col-span-1 @xl/audit-row:col-start-3 @xl/audit-row:row-start-1",
            children: [
              (0, t.jsxs)("span", {
                className: "block break-words text-sm leading-snug",
                children: [
                  (0, t.jsx)("span", {
                    className: "text-muted-foreground",
                    children: e.action,
                  }),
                  " ",
                  (0, t.jsx)("span", {
                    className: "font-medium",
                    children: e.target,
                  }),
                ],
              }),
              (0, t.jsxs)("span", {
                className:
                  "mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground",
                children: [
                  (0, t.jsxs)("span", {
                    className:
                      "inline-flex min-w-0 max-w-full items-center gap-1.5 [&_svg]:size-3 [&_svg]:shrink-0",
                    children: [
                      e.icon ?? (0, t.jsx)(i.History, { "aria-hidden": !0 }),
                      (0, t.jsx)("span", {
                        className: "truncate",
                        children: e.category,
                      }),
                    ],
                  }),
                  r
                    ? (0, t.jsxs)("span", {
                        className:
                          "inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 gap-y-1",
                        children: [
                          (0, t.jsxs)("span", {
                            className: "max-w-full truncate",
                            children: [r.label, ":"],
                          }),
                          (0, t.jsxs)("span", {
                            className:
                              "inline-flex min-w-0 max-w-full items-center gap-1.5",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "max-w-24 truncate rounded-md border border-border px-1.5 py-0.5",
                                children: I(r.before),
                              }),
                              (0, t.jsx)(S.ArrowRight, {
                                "aria-hidden": !0,
                                className: "size-3 shrink-0 rtl:rotate-180",
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "max-w-24 truncate rounded-md border border-border px-1.5 py-0.5 text-foreground",
                                children: I(r.after),
                              }),
                            ],
                          }),
                        ],
                      })
                    : e.changes?.length
                      ? (0, t.jsxs)("span", {
                          children: [e.changes.length, " fields changed"],
                        })
                      : null,
                ],
              }),
            ],
          }),
          (0, t.jsx)("time", {
            dateTime: e.occurredAt,
            className:
              "col-start-3 row-start-1 max-w-20 break-words text-end text-xs tabular-nums text-muted-foreground @xl/audit-row:col-start-4",
            children: e.timeLabel,
          }),
          (0, t.jsx)(E.ChevronRight, {
            "aria-hidden": !0,
            className:
              "col-start-4 row-start-1 size-3.5 shrink-0 text-muted-foreground @xl/audit-row:col-start-5 rtl:rotate-180",
          }),
          (0, t.jsx)(x.Button, {
            variant: "plain",
            type: "button",
            "data-audit-open": e.id,
            "aria-label": `View event: ${e.actor.name} ${e.action} ${e.target}`,
            "aria-haspopup": "dialog",
            onClick: a,
            whileHover: void 0,
            whileTap: void 0,
            className:
              "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
          }),
        ],
      }),
    });
  }
  function T({ event: e, details: a, onClose: r }) {
    let [s, n] = (0, m.useState)(!0),
      [l, o] = (0, m.useState)("idle"),
      d = (0, m.useRef)(!0);
    async function u() {
      try {
        (await navigator.clipboard.writeText(e.id), d.current && o("copied"));
      } catch {
        d.current && o("error");
      }
    }
    return (
      (0, m.useEffect)(
        () => (
          (d.current = !0),
          () => {
            d.current = !1;
          }
        ),
        [],
      ),
      (0, t.jsxs)(A.AnimatedModal, {
        open: s,
        onOpenChange: n,
        onExitComplete: r,
        backdropClassName: "bg-foreground/15 backdrop-blur-sm",
        panelClassName: "max-w-xl rounded-2xl border border-border",
        children: [
          (0, t.jsxs)("header", {
            className:
              "flex items-start gap-3 border-b border-border px-5 py-4",
            children: [
              (0, t.jsx)("span", {
                "aria-hidden": !0,
                className:
                  "flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground [&_svg]:size-4",
                children: e.icon ?? (0, t.jsx)(i.History, {}),
              }),
              (0, t.jsxs)("div", {
                className: "min-w-0 flex-1",
                children: [
                  (0, t.jsx)("p", {
                    className: "mb-1 text-xs text-muted-foreground",
                    children: e.category,
                  }),
                  (0, t.jsx)(A.AnimatedModalTitle, {
                    className: "break-words text-xl font-medium",
                    children: "Event details",
                  }),
                ],
              }),
              (0, t.jsx)(x.Button, {
                variant: "ghost",
                size: "icon",
                tabIndex: 0,
                "data-autofocus": !0,
                "aria-label": "Close event details",
                onClick: () => n(!1),
                className: (0, w.cn)("size-9 rounded-full", M),
                children: (0, t.jsx)(c.X, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "space-y-5 p-5",
            children: [
              (0, t.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [
                  (0, t.jsx)(R, { actor: e.actor }),
                  (0, t.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, t.jsx)("p", {
                        className: "text-sm font-medium",
                        children: e.actor.name,
                      }),
                      (0, t.jsxs)("time", {
                        dateTime: e.occurredAt,
                        className: "mt-0.5 block text-xs text-muted-foreground",
                        children: [e.day.label, " · ", e.timeLabel],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)(A.AnimatedModalDescription, {
                className: "text-sm leading-relaxed",
                children: [
                  e.actor.name,
                  " ",
                  e.action,
                  " ",
                  (0, t.jsx)("span", {
                    className: "font-medium",
                    children: e.target,
                  }),
                  ".",
                ],
              }),
              e.description &&
                (0, t.jsx)("p", {
                  className: "text-sm leading-relaxed text-muted-foreground",
                  children: e.description,
                }),
              !!e.changes?.length &&
                (0, t.jsx)("div", {
                  className: "overflow-x-auto rounded-xl border border-border",
                  children: (0, t.jsxs)("table", {
                    className: "w-full table-fixed text-left text-xs",
                    children: [
                      (0, t.jsx)("caption", {
                        className: "sr-only",
                        children: "Changed values",
                      }),
                      (0, t.jsx)("thead", {
                        className:
                          "border-b border-border text-muted-foreground",
                        children: (0, t.jsx)("tr", {
                          children: ["Field", "Before", "After"].map((e) =>
                            (0, t.jsx)(
                              "th",
                              {
                                scope: "col",
                                className: "px-2 py-3 font-normal sm:px-3",
                                children: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      }),
                      (0, t.jsx)("tbody", {
                        className: "divide-y divide-border",
                        children: e.changes.map((e, a) =>
                          (0, t.jsxs)(
                            "tr",
                            {
                              children: [
                                (0, t.jsx)("th", {
                                  scope: "row",
                                  className:
                                    "break-words px-2 py-3 align-top font-medium sm:px-3",
                                  children: e.label,
                                }),
                                (0, t.jsx)("td", {
                                  className:
                                    "break-words px-2 py-3 align-top text-muted-foreground sm:px-3",
                                  children: I(e.before),
                                }),
                                (0, t.jsx)("td", {
                                  className:
                                    "break-words px-2 py-3 align-top font-medium sm:px-3",
                                  children: I(e.after),
                                }),
                              ],
                            },
                            `${e.label}-${a}`,
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
              a,
              !!e.metadata?.length &&
                (0, t.jsx)("dl", {
                  className: "grid grid-cols-2 gap-x-4 gap-y-4",
                  children: e.metadata.map((e, a) =>
                    (0, t.jsxs)(
                      "div",
                      {
                        className: "min-w-0",
                        children: [
                          (0, t.jsx)("dt", {
                            className: "text-xs text-muted-foreground",
                            children: e.label,
                          }),
                          (0, t.jsx)("dd", {
                            className: "mt-1 break-words text-sm",
                            children: e.value,
                          }),
                        ],
                      },
                      `${e.label}-${a}`,
                    ),
                  ),
                }),
            ],
          }),
          (0, t.jsxs)("footer", {
            className:
              "flex flex-wrap items-center gap-2 border-t border-border px-5 py-3",
            children: [
              (0, t.jsx)("span", {
                className: "text-xs text-muted-foreground",
                children: "Event ID",
              }),
              (0, t.jsx)("code", {
                className: "min-w-0 flex-1 break-all text-xs",
                children: e.id,
              }),
              (0, t.jsx)(y.MorphicTooltip, {
                content: "copied" === l ? "Copied" : "Copy event ID",
                children: (0, t.jsx)(x.Button, {
                  variant: "ghost",
                  size: "icon",
                  tabIndex: 0,
                  "aria-label": "Copy event ID",
                  onClick: () => void u(),
                  className: (0, w.cn)("size-9 rounded-full", M),
                  children:
                    "copied" === l
                      ? (0, t.jsx)(N.Check, {
                          "aria-hidden": !0,
                          className: "size-4",
                        })
                      : (0, t.jsx)(k.Copy, {
                          "aria-hidden": !0,
                          className: "size-4",
                        }),
                }),
              }),
              (0, t.jsx)("output", {
                "aria-live": "polite",
                className: (0, w.cn)(
                  "error" === l
                    ? "basis-full text-xs text-destructive"
                    : "sr-only",
                ),
                children:
                  "copied" === l
                    ? "Event ID copied."
                    : "error" === l
                      ? "Couldn't copy. Select the ID to copy it manually."
                      : "",
              }),
            ],
          }),
        ],
      })
    );
  }
  function L({
    events: e,
    title: a = "Audit trail",
    headerActions: r,
    renderDetails: s,
    className: n,
  }) {
    let N = (0, m.useId)(),
      k = (0, u.useReducedMotion)(),
      A = (0, m.useRef)(null),
      S = (0, m.useRef)(null),
      C = (0, m.useRef)(null),
      E = (0, m.useRef)(!1),
      [I, R] = (0, m.useState)("all"),
      [P, D] = (0, m.useState)("all"),
      [_, $] = (0, m.useState)(""),
      [V, O] = (0, m.useState)(null),
      [H, U] = (0, m.useState)(!1),
      q = Array.from(new Map(e.map((e) => [e.actor.id, e.actor])).values());
    "all" === P || q.some((e) => `actor:${e.id}` === P) || D("all");
    let W = Array.from(new Set(e.map((e) => e.category))),
      B = _.trim().toLocaleLowerCase(),
      K = e.filter(
        (e) =>
          ("all" === P || `actor:${e.actor.id}` === P) &&
          (!B ||
            [
              e.id,
              e.actor.name,
              e.action,
              e.target,
              e.category,
              e.description,
              ...(e.changes ?? []).flatMap((e) => [e.label, e.before, e.after]),
              ...(e.metadata ?? []).flatMap((e) => [e.label, e.value]),
            ]
              .join(" ")
              .toLocaleLowerCase()
              .includes(B)),
      ),
      F = [
        { value: "all", label: "All", count: K.length },
        ...W.map((e) => ({
          value: `category:${e}`,
          label: e,
          count: K.filter((t) => t.category === e).length,
        })),
      ],
      G = F.some((e) => e.value === I) ? I : "all";
    G !== I && R(G);
    let X = K.filter((e) => "all" === G || `category:${e.category}` === G),
      Q = new Map();
    for (let e of X) {
      let t = Q.get(e.day.id);
      t
        ? t.events.push(e)
        : Q.set(e.day.id, { label: e.day.label, events: [e] });
    }
    function J(e) {
      (U(!E.current), (E.current = !1), R(e));
    }
    return (0, t.jsx)(y.MorphicTooltipProvider, {
      delay: 180,
      children: (0, t.jsxs)("section", {
        ref: A,
        "aria-labelledby": `${N}-title`,
        className: (0, w.cn)(
          "w-full max-w-4xl bg-background p-4 text-foreground sm:p-6",
          n,
        ),
        children: [
          (0, t.jsxs)("header", {
            className: "mb-5 flex items-center justify-between gap-3",
            children: [
              (0, t.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [
                  (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className:
                      "flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground",
                    children: (0, t.jsx)(i.History, { className: "size-4" }),
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("h2", {
                        id: `${N}-title`,
                        className: "text-xl font-medium",
                        children: a,
                      }),
                      (0, t.jsx)("p", {
                        className: "mt-1 text-xs text-muted-foreground",
                        children: "Changes across your workspace",
                      }),
                    ],
                  }),
                ],
              }),
              r,
            ],
          }),
          (0, t.jsxs)(f.Tabs, {
            value: G,
            onValueChange: J,
            variant: "pill",
            children: [
              (0, t.jsxs)("div", {
                className: "mb-5 flex flex-wrap items-center gap-3",
                children: [
                  (0, t.jsx)("div", {
                    className: "max-w-full overflow-x-auto p-1",
                    children: (0, t.jsx)(f.TabsList, {
                      "aria-label": "Filter audit categories",
                      className: "gap-0.5 p-0.5",
                      onKeyDown: (e) => {
                        if (["Enter", " "].includes(e.key)) {
                          E.current = !0;
                          return;
                        }
                        if (
                          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                            e.key,
                          )
                        )
                          return;
                        e.preventDefault();
                        let t = F.findIndex((e) => e.value === G),
                          a =
                            "Home" === e.key
                              ? 0
                              : "End" === e.key
                                ? F.length - 1
                                : (t +
                                    ("ArrowRight" === e.key ? 1 : -1) +
                                    F.length) %
                                  F.length;
                        ((E.current = !0),
                          J(F[a].value),
                          e.currentTarget
                            .querySelectorAll('[role="tab"]')
                            [a]?.focus());
                      },
                      children: F.map((e, a) =>
                        (0, t.jsxs)(
                          f.TabsTrigger,
                          {
                            value: e.value,
                            id: `${N}-category-${a}`,
                            "aria-controls": `${N}-events`,
                            tabIndex: G === e.value ? 0 : -1,
                            className: (0, w.cn)(
                              "h-8 gap-1.5 px-3 py-0 text-xs",
                              M,
                            ),
                            children: [
                              e.label,
                              (0, t.jsx)("span", {
                                className: "tabular-nums text-muted-foreground",
                                children: e.count,
                              }),
                            ],
                          },
                          e.value,
                        ),
                      ),
                    }),
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "flex w-full flex-wrap items-center gap-2 sm:ml-auto sm:w-auto",
                    children: [
                      (0, t.jsxs)(h.AnimatedSelect, {
                        value: P,
                        onValueChange: (e) => {
                          (D(e), U(!1));
                        },
                        children: [
                          (0, t.jsx)(v.AnimatedSelectTrigger, {
                            "aria-label": "Filter audit actors",
                            className: "w-auto min-w-36 text-xs",
                          }),
                          (0, t.jsxs)(b.AnimatedSelectContent, {
                            children: [
                              (0, t.jsx)(g.AnimatedSelectItem, {
                                value: "all",
                                children: "Everyone",
                              }),
                              q.map((e) =>
                                (0, t.jsx)(
                                  g.AnimatedSelectItem,
                                  { value: `actor:${e.id}`, children: e.name },
                                  e.id,
                                ),
                              ),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)(p.Input, {
                        ref: S,
                        type: "search",
                        "aria-label": "Search audit events",
                        placeholder: "Search events…",
                        value: _,
                        onChange: $,
                        onKeyDown: (e) => {
                          "Escape" === e.key &&
                            _ &&
                            (e.preventDefault(), $(""));
                        },
                        leftIcon: (0, t.jsx)(l.Search, { "aria-hidden": !0 }),
                        rightIcon: _
                          ? (0, t.jsx)(y.MorphicTooltip, {
                              content: "Clear search",
                              children: (0, t.jsx)(x.Button, {
                                variant: "ghost",
                                size: "icon",
                                tabIndex: 0,
                                "aria-label": "Clear audit search",
                                onClick: () => {
                                  ($(""), S.current?.focus());
                                },
                                className: (0, w.cn)("size-8 rounded-full", M),
                                children: (0, t.jsx)(c.X, {
                                  "aria-hidden": !0,
                                  className: "size-3.5",
                                }),
                              }),
                            })
                          : void 0,
                        className: "min-w-36 flex-1 sm:w-44 sm:flex-none",
                        classNames: {
                          field:
                            "h-10 rounded-full bg-background ring-0 data-[state=focused]:border-foreground/60",
                          input:
                            "text-xs [&::-webkit-search-cancel-button]:hidden",
                          rightIcon: "right-1",
                        },
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                id: `${N}-events`,
                role: "tabpanel",
                "aria-labelledby": `${N}-category-${F.findIndex((e) => e.value === G)}`,
                className: "max-h-144 overflow-y-auto overscroll-contain px-1",
                children: (0, t.jsx)(
                  d.motion.div,
                  {
                    initial: !k && !!H && { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.1 * !k, ease: j.EASE_OUT },
                    className: "min-h-96",
                    children: X.length
                      ? Array.from(Q, ([e, a]) =>
                          (0, t.jsxs)(
                            "section",
                            {
                              className: "mb-5 last:mb-0",
                              children: [
                                (0, t.jsxs)("h3", {
                                  className:
                                    "flex items-center gap-3 px-3 py-2 text-xs font-medium text-muted-foreground sm:px-4",
                                  children: [
                                    a.label,
                                    (0, t.jsx)("span", {
                                      "aria-hidden": !0,
                                      className: "h-px flex-1 bg-border",
                                    }),
                                    (0, t.jsx)("span", {
                                      className: "tabular-nums",
                                      children: a.events.length,
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("ol", {
                                  className: "divide-y divide-border/60",
                                  children: a.events.map((e) =>
                                    (0, t.jsx)(
                                      z,
                                      {
                                        event: e,
                                        onOpen: () => {
                                          ((C.current = e.id), O(e));
                                        },
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                              ],
                            },
                            e,
                          ),
                        )
                      : (0, t.jsxs)("div", {
                          className:
                            "flex min-h-96 flex-col items-center justify-center gap-3 px-4 text-center",
                          children: [
                            (0, t.jsx)("span", {
                              "aria-hidden": !0,
                              className:
                                "flex size-12 items-center justify-center rounded-full border border-border text-muted-foreground",
                              children: e.length
                                ? (0, t.jsx)(o.SearchX, { className: "size-5" })
                                : (0, t.jsx)(i.History, {
                                    className: "size-5",
                                  }),
                            }),
                            (0, t.jsx)("p", {
                              className: "text-sm font-medium",
                              children: e.length
                                ? "No matching events"
                                : "No activity yet",
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "max-w-xs text-xs text-muted-foreground",
                              children: e.length
                                ? "Try another category, person, or search term."
                                : "Recorded changes will appear here.",
                            }),
                            !!e.length &&
                              (0, t.jsx)(x.Button, {
                                variant: "outline",
                                tabIndex: 0,
                                onClick: function () {
                                  ($(""),
                                    D("all"),
                                    R("all"),
                                    U(!1),
                                    S.current?.focus());
                                },
                                className: (0, w.cn)(
                                  "h-9 rounded-full px-3 text-xs",
                                  M,
                                ),
                                children: "Clear filters",
                              }),
                          ],
                        }),
                  },
                  G,
                ),
              }),
            ],
          }),
          (0, t.jsxs)("output", {
            "aria-live": "polite",
            className: "sr-only",
            children: [
              X.length,
              " matching ",
              1 === X.length ? "event" : "events",
              ".",
            ],
          }),
          V &&
            (0, t.jsx)(
              T,
              {
                event: V,
                details: s?.(V),
                onClose: function () {
                  O(null);
                  let e = C.current;
                  ((C.current = null),
                    requestAnimationFrame(() => {
                      let t = Array.from(
                        A.current?.querySelectorAll("[data-audit-open]") ?? [],
                      );
                      (
                        t.find((t) => t.dataset.auditOpen === e) ??
                        t[0] ??
                        S.current
                      )?.focus({ preventScroll: !0 });
                    }));
                },
              },
              V.id,
            ),
        ],
      }),
    });
  }
  let P = [
      {
        id: "maya",
        name: "Maya Chen",
        avatarUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      {
        id: "leo",
        name: "Leo Martin",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      {
        id: "nina",
        name: "Nina Brooks",
        avatarUrl:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      { id: "automation", name: "Workspace automation", kind: "system" },
    ],
    D = { id: "2026-10-07", label: "Today" },
    _ = { id: "2026-10-06", label: "Yesterday" },
    $ = [
      {
        id: "evt_role_029",
        actor: P[0],
        action: "changed the role for",
        target: "Leo Martin",
        category: "Access",
        icon: (0, t.jsx)(s.KeyRound, {}),
        occurredAt: "2026-10-07T10:42:00+05:30",
        timeLabel: "10:42 AM",
        day: D,
        description:
          "Leo can now edit documents and manage project content in the design workspace.",
        changes: [{ label: "Role", before: "Viewer", after: "Editor" }],
        metadata: [
          { label: "Workspace", value: "Product design" },
          { label: "Source", value: "Web app" },
          { label: "Request", value: "REQ-029" },
          { label: "IP address", value: "192.0.2.24" },
        ],
      },
      {
        id: "evt_publish_028",
        actor: P[2],
        action: "published",
        target: "Getting started guide",
        category: "Content",
        icon: (0, t.jsx)(a.FileText, {}),
        occurredAt: "2026-10-07T10:18:00+05:30",
        timeLabel: "10:18 AM",
        day: D,
        description:
          "The updated setup guide is available to everyone in the workspace.",
        changes: [{ label: "Status", before: "Draft", after: "Published" }],
        metadata: [
          { label: "Collection", value: "Help center" },
          { label: "Revision", value: "12" },
          { label: "Source", value: "Web app" },
        ],
      },
      {
        id: "evt_settings_027",
        actor: P[1],
        action: "updated",
        target: "Workspace settings",
        category: "Workspace",
        icon: (0, t.jsx)(n.Settings2, {}),
        occurredAt: "2026-10-07T09:56:00+05:30",
        timeLabel: "9:56 AM",
        day: D,
        description:
          "Default preferences for new project members were updated.",
        changes: [
          { label: "Default role", before: "Editor", after: "Viewer" },
          { label: "Join requests", before: "Off", after: "On" },
          {
            label: "Project visibility",
            before: "Workspace",
            after: "Private",
          },
        ],
        metadata: [
          { label: "Workspace", value: "Product design" },
          { label: "Source", value: "Web app" },
        ],
      },
      {
        id: "evt_archive_026",
        actor: P[3],
        action: "archived",
        target: "Spring research",
        category: "Workspace",
        icon: (0, t.jsx)(r.Folder, {}),
        occurredAt: "2026-10-07T09:30:00+05:30",
        timeLabel: "9:30 AM",
        day: D,
        description:
          "The project was archived after its completion window. Its documents remain available.",
        changes: [{ label: "Status", before: "Completed", after: "Archived" }],
        metadata: [
          { label: "Source", value: "Scheduled workflow" },
          { label: "Rule", value: "Archive completed projects after 30 days" },
        ],
      },
      {
        id: "evt_invite_025",
        actor: P[0],
        action: "invited",
        target: "Sam Rivera",
        category: "Access",
        icon: (0, t.jsx)(s.KeyRound, {}),
        occurredAt: "2026-10-06T16:32:00+05:30",
        timeLabel: "4:32 PM",
        day: _,
        description: "A new invitation was issued for the release project.",
        changes: [{ label: "Access", before: null, after: "Guest" }],
        metadata: [
          { label: "Project", value: "Autumn release" },
          { label: "Duration", value: "30 days" },
          { label: "Source", value: "Web app" },
        ],
      },
      {
        id: "evt_document_024",
        actor: P[2],
        action: "updated",
        target: "Release checklist",
        category: "Content",
        icon: (0, t.jsx)(a.FileText, {}),
        occurredAt: "2026-10-06T15:10:00+05:30",
        timeLabel: "3:10 PM",
        day: _,
        changes: [
          { label: "Owner", before: "Maya Chen", after: "Nina Brooks" },
          { label: "Due date", before: "Oct 10", after: "Oct 12" },
        ],
        metadata: [
          { label: "Project", value: "Autumn release" },
          { label: "Revision", value: "08" },
        ],
      },
      {
        id: "evt_revoke_023",
        actor: P[3],
        action: "removed expired access to",
        target: "Partner workspace",
        category: "Access",
        icon: (0, t.jsx)(s.KeyRound, {}),
        occurredAt: "2026-10-06T14:05:00+05:30",
        timeLabel: "2:05 PM",
        day: _,
        description:
          "The time-limited workspace permission ended at its scheduled expiry.",
        changes: [{ label: "Permission", before: "Guest", after: null }],
        metadata: [
          { label: "Source", value: "Scheduled workflow" },
          { label: "Policy", value: "Time-limited partner access" },
        ],
      },
    ];
  e.s(
    [
      "AuditTrailPreview",
      0,
      function () {
        return (0, t.jsx)(L, { events: $ });
      },
    ],
    577086,
  );
}
