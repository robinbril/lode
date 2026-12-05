// Module 847314
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(271645),
    n = e.i(557529),
    i = e.i(456420);
  let r = {
    name: "columns-3",
    size: 24,
    node: [
      [
        "rect",
        { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
      ],
      ["path", { d: "M9 3v18", key: "fh3hqa" }],
      ["path", { d: "M15 3v18", key: "14nvp0" }],
    ],
    aliases: ["panels-left-right"],
  };
  r.node;
  let s = (0, i.default)(r);
  var l = e.i(406930),
    o = e.i(566595),
    c = e.i(263676),
    d = e.i(88653),
    u = e.i(532181),
    m = e.i(772328),
    p = e.i(824524),
    h = e.i(872289),
    x = e.i(513904);
  e.i(301704);
  var b = e.i(222343),
    g = e.i(237581),
    f = e.i(647163);
  function y(e) {
    return e.label ? e.label : "string" == typeof e.header ? e.header : e.key;
  }
  function v(e, t) {
    if (t.cell) return t.cell(e);
    let a = e[t.key];
    return null == a ? "—" : String(a);
  }
  function j(e, t) {
    if (t.sortValue) return t.sortValue(e);
    let a = e[t.key];
    return "number" == typeof a ? a : String(a ?? "").toLowerCase();
  }
  function w({
    data: e,
    columns: n,
    getRowId: i,
    tabs: r = [],
    defaultTab: k,
    filter: N,
    defaultFilterValues: S,
    search: A,
    defaultVisibleColumns: C,
    defaultSort: T = null,
    mobilePageSize: P = 8,
    emptyState: E = "No results match this view.",
    className: M,
    tableClassName: D,
    onTabChange: L,
    onFilterChange: z,
    onColumnVisibilityChange: O,
  }) {
    let R = (0, m.useReducedMotion)(),
      U = k ?? r[0]?.value ?? "all",
      _ = S ?? N?.options.map((e) => e.value) ?? [],
      I = n.filter((e) => !1 === e.hideable).map((e) => e.key),
      F = Array.from(new Set([...(C ?? n.map((e) => e.key)), ...I])),
      [V, B] = (0, a.useState)(U),
      [$, K] = (0, a.useState)(_),
      [H, q] = (0, a.useState)(F),
      [W, X] = (0, a.useState)(""),
      [G, J] = (0, a.useState)(T),
      [Q, Y] = (0, a.useState)(P),
      Z = (0, a.useMemo)(() => new Set($), [$]),
      ee = (0, a.useMemo)(() => new Set(H), [H]),
      et = (0, a.useMemo)(() => n.filter((e) => ee.has(e.key)), [n, ee]),
      ea = (0, a.useMemo)(() => {
        let t = r.find((e) => e.value === V),
          a = W.trim().toLowerCase();
        return e.filter(
          (e) =>
            (!t?.filter || !!t.filter(e)) &&
            (!N || !!Z.has(N.getValue(e))) &&
            (!a || !A || !!A.getSearchText(e).toLowerCase().includes(a)),
        );
      }, [Z, V, e, N, W, A, r]),
      en = (0, a.useMemo)(() => {
        if (!G) return ea;
        let e = n.find((e) => e.key === G.key);
        return e
          ? [...ea].sort((t, a) => {
              let n = j(t, e),
                i = j(a, e),
                r =
                  "number" == typeof n && "number" == typeof i
                    ? n - i
                    : String(n).localeCompare(String(i), void 0, {
                        numeric: !0,
                        sensitivity: "base",
                      });
              return "asc" === G.direction ? r : -r;
            })
          : ea;
      }, [n, ea, G]),
      ei = et.filter((e) => !e.mobileHidden),
      er = ei[0],
      es = ei.slice(1),
      el = !!(N && Z.size !== N.options.length),
      eo = (e) => {
        (K(e), Y(P), z?.(e));
      },
      ec = Math.min(Math.max(56 * ea.length + 44, 156), 436);
    return (0, t.jsxs)("section", {
      className: (0, f.cn)(
        "w-full overflow-hidden rounded-2xl border border-border bg-background",
        M,
      ),
      children: [
        (0, t.jsx)("header", {
          className: "border-border border-b px-3 pt-3 pb-3 sm:px-4 sm:pt-4",
          children: (0, t.jsxs)("div", {
            className:
              "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
            children: [
              r.length > 0
                ? (0, t.jsx)("div", {
                    className:
                      "-mx-3 overflow-x-auto px-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0",
                    children: (0, t.jsx)(h.Tabs, {
                      value: V,
                      onValueChange: (e) => {
                        (B(e), Y(P), L?.(e));
                      },
                      variant: "pill",
                      children: (0, t.jsx)(h.TabsList, {
                        className: "min-w-max border border-border bg-muted",
                        children: r.map((e) =>
                          (0, t.jsx)(
                            h.TabsTrigger,
                            {
                              value: e.value,
                              className: "min-h-8 px-3 py-1 text-xs sm:text-sm",
                              children: e.label,
                            },
                            e.value,
                          ),
                        ),
                      }),
                    }),
                  })
                : null,
              (0, t.jsxs)("div", {
                className:
                  "flex min-w-0 flex-1 flex-wrap items-center gap-2 lg:max-w-xl lg:justify-end",
                children: [
                  A
                    ? (0, t.jsxs)("label", {
                        className: "relative min-w-0 flex-1 lg:max-w-64",
                        children: [
                          (0, t.jsx)("span", {
                            className: "sr-only",
                            children: "Search table",
                          }),
                          (0, t.jsx)(o.Search, {
                            "aria-hidden": !0,
                            className:
                              "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground",
                          }),
                          (0, t.jsx)("input", {
                            value: W,
                            onChange: (e) => {
                              (X(e.target.value), Y(P));
                            },
                            placeholder: A.placeholder ?? "Search",
                            className:
                              "h-10 w-full rounded-full border border-border bg-background pr-9 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20",
                          }),
                          W
                            ? (0, t.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  (X(""), Y(P));
                                },
                                "aria-label": "Clear search",
                                className:
                                  "absolute top-1/2 right-1.5 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                                children: (0, t.jsx)(c.X, {
                                  className: "size-3.5",
                                }),
                              })
                            : null,
                        ],
                      })
                    : null,
                  N
                    ? (0, t.jsxs)(x.AnimatedDropdown, {
                        children: [
                          (0, t.jsxs)(x.AnimatedDropdownTrigger, {
                            "aria-label": `Filter by ${N.label}`,
                            className:
                              "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-3 font-medium text-sm transition-colors hover:bg-muted/45 data-[state=open]:bg-muted/45",
                            children: [
                              (0, t.jsx)(l.ListFilter, { className: "size-4" }),
                              (0, t.jsx)("span", {
                                className: "hidden sm:inline",
                                children: N.label,
                              }),
                              el
                                ? (0, t.jsx)("span", {
                                    className:
                                      "grid size-5 place-items-center rounded-full bg-primary text-primary-foreground text-xs tabular-nums",
                                    children: Z.size,
                                  })
                                : null,
                            ],
                          }),
                          (0, t.jsxs)(x.AnimatedDropdownContent, {
                            align: "end",
                            className: "w-52",
                            children: [
                              (0, t.jsxs)(x.AnimatedDropdownLabel, {
                                children: ["Filter by ", N.label.toLowerCase()],
                              }),
                              N.options.map((e) =>
                                (0, t.jsx)(
                                  x.AnimatedDropdownCheckboxItem,
                                  {
                                    checked: Z.has(e.value),
                                    onCheckedChange: () => {
                                      var t;
                                      let a;
                                      return (
                                        (t = e.value),
                                        void (
                                          (a = new Set(Z)).has(t)
                                            ? a.delete(t)
                                            : a.add(t),
                                          eo(Array.from(a))
                                        )
                                      );
                                    },
                                    onSelect: (e) => e.preventDefault(),
                                    children: e.label,
                                  },
                                  e.value,
                                ),
                              ),
                              el
                                ? (0, t.jsxs)(t.Fragment, {
                                    children: [
                                      (0, t.jsx)(
                                        x.AnimatedDropdownSeparator,
                                        {},
                                      ),
                                      (0, t.jsx)("button", {
                                        type: "button",
                                        onClick: () =>
                                          eo(N.options.map((e) => e.value)),
                                        className:
                                          "relative z-10 flex min-h-10 w-full items-center rounded-lg px-2.5 text-muted-foreground text-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                                        children: "Reset filters",
                                      }),
                                    ],
                                  })
                                : null,
                            ],
                          }),
                        ],
                      })
                    : null,
                  (0, t.jsxs)(x.AnimatedDropdown, {
                    children: [
                      (0, t.jsxs)(x.AnimatedDropdownTrigger, {
                        "aria-label": "Choose visible columns",
                        className:
                          "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-3 font-medium text-sm transition-colors hover:bg-muted/45 data-[state=open]:bg-muted/45",
                        children: [
                          (0, t.jsx)(s, { className: "size-4" }),
                          (0, t.jsx)("span", {
                            className: "hidden sm:inline",
                            children: "Columns",
                          }),
                        ],
                      }),
                      (0, t.jsxs)(x.AnimatedDropdownContent, {
                        align: "end",
                        className: "w-52",
                        children: [
                          (0, t.jsx)(x.AnimatedDropdownLabel, {
                            children: "Visible columns",
                          }),
                          n.map((e) =>
                            (0, t.jsx)(
                              x.AnimatedDropdownCheckboxItem,
                              {
                                checked: ee.has(e.key),
                                disabled: !1 === e.hideable,
                                onCheckedChange: () =>
                                  ((e) => {
                                    let t = n.find((t) => t.key === e);
                                    if (!t || !1 === t.hideable) return;
                                    let a = new Set(ee);
                                    if (
                                      (a.has(e) ? a.delete(e) : a.add(e),
                                      0 === a.size)
                                    )
                                      return;
                                    let i = n
                                      .map((e) => e.key)
                                      .filter((e) => a.has(e));
                                    (q(i), O?.(i));
                                  })(e.key),
                                onSelect: (e) => e.preventDefault(),
                                children: y(e),
                              },
                              e.key,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)("div", {
          className: "hidden md:block",
          children: (0, t.jsx)(b.DataTable, {
            data: ea,
            columns: et,
            getRowId: i,
            sort: G,
            onSortChange: J,
            rowHeight: 56,
            height: ec,
            emptyState: E,
            className: (0, f.cn)("border-0", D),
          }),
        }),
        (0, t.jsxs)("div", {
          className: "divide-y divide-border md:hidden",
          children: [
            (0, t.jsx)(d.AnimatePresence, {
              initial: !1,
              mode: "popLayout",
              children:
                en.length > 0 && er
                  ? en
                      .slice(0, Q)
                      .map((e, a) =>
                        (0, t.jsxs)(
                          u.motion.article,
                          {
                            layout: !R,
                            initial: !R && { opacity: 0, y: 6 },
                            animate: { opacity: 1, y: 0 },
                            exit: R ? void 0 : { opacity: 0, y: -4 },
                            transition: { duration: 0.2, ease: g.EASE_OUT },
                            className: "bg-background p-4",
                            children: [
                              (0, t.jsx)("div", {
                                className: "min-w-0",
                                children: v(e, er),
                              }),
                              es.length > 0
                                ? (0, t.jsx)("dl", {
                                    className:
                                      "mt-4 grid grid-cols-2 gap-x-4 gap-y-3",
                                    children: es.map((a) =>
                                      (0, t.jsxs)(
                                        "div",
                                        {
                                          className: "min-w-0",
                                          children: [
                                            (0, t.jsx)("dt", {
                                              className:
                                                "mb-1 text-muted-foreground text-xs",
                                              children: y(a),
                                            }),
                                            (0, t.jsx)("dd", {
                                              className: "truncate text-sm",
                                              children: v(e, a),
                                            }),
                                          ],
                                        },
                                        a.key,
                                      ),
                                    ),
                                  })
                                : null,
                            ],
                          },
                          i(e, a),
                        ),
                      )
                  : null,
            }),
            0 !== en.length && er
              ? null
              : (0, t.jsx)("div", {
                  className:
                    "px-4 py-14 text-center text-muted-foreground text-sm",
                  children: E,
                }),
            en.length > Q
              ? (0, t.jsx)("div", {
                  className: "flex justify-center bg-background p-3",
                  children: (0, t.jsxs)(p.Button, {
                    variant: "outline",
                    size: "sm",
                    onClick: () => Y((e) => e + P),
                    children: ["Show", " ", Math.min(P, en.length - Q), "more"],
                  }),
                })
              : null,
          ],
        }),
        (0, t.jsxs)("footer", {
          className:
            "flex items-center justify-between border-border border-t bg-background px-4 py-3 text-muted-foreground text-xs",
          children: [
            (0, t.jsxs)("span", {
              className: "tabular-nums",
              children: [
                ea.length.toLocaleString(),
                " result",
                1 === ea.length ? "" : "s",
              ],
            }),
            (0, t.jsxs)("span", { children: [et.length, " columns visible"] }),
          ],
        }),
      ],
    });
  }
  let k = [
      {
        id: "arc-01",
        company: "Arc Studio",
        contact: "maya@arc.studio",
        channel: "Direct",
        status: "Active",
        plan: "Enterprise",
        seats: 84,
        mrr: 12400,
        renewal: "Sep 24",
      },
      {
        id: "north-02",
        company: "Northstar Labs",
        contact: "jon@northstar.dev",
        channel: "Partner",
        status: "Trial",
        plan: "Scale",
        seats: 32,
        mrr: 4800,
        renewal: "Oct 02",
      },
      {
        id: "kin-03",
        company: "Kin Systems",
        contact: "nora@kin.systems",
        channel: "Product-led",
        status: "Active",
        plan: "Scale",
        seats: 46,
        mrr: 7200,
        renewal: "Oct 11",
      },
      {
        id: "mono-04",
        company: "Mono Works",
        contact: "eli@mono.works",
        channel: "Direct",
        status: "Paused",
        plan: "Starter",
        seats: 8,
        mrr: 890,
        renewal: "Oct 18",
      },
      {
        id: "field-05",
        company: "Field Notes",
        contact: "ava@fieldnotes.co",
        channel: "Product-led",
        status: "Active",
        plan: "Scale",
        seats: 29,
        mrr: 3650,
        renewal: "Nov 01",
      },
      {
        id: "orbit-06",
        company: "Orbit Finance",
        contact: "noah@orbit.finance",
        channel: "Partner",
        status: "Trial",
        plan: "Enterprise",
        seats: 61,
        mrr: 9100,
        renewal: "Nov 08",
      },
      {
        id: "plume-07",
        company: "Plume AI",
        contact: "lena@plume.ai",
        channel: "Direct",
        status: "Active",
        plan: "Enterprise",
        seats: 105,
        mrr: 15800,
        renewal: "Nov 19",
      },
      {
        id: "form-08",
        company: "Form & Co.",
        contact: "milo@form.co",
        channel: "Product-led",
        status: "Paused",
        plan: "Starter",
        seats: 12,
        mrr: 1200,
        renewal: "Dec 03",
      },
      {
        id: "signal-09",
        company: "Signal House",
        contact: "sara@signal.house",
        channel: "Partner",
        status: "Active",
        plan: "Scale",
        seats: 38,
        mrr: 5900,
        renewal: "Dec 12",
      },
    ],
    N = { Active: "success", Trial: "info", Paused: "warning" };
  function S({ account: e }) {
    return (0, t.jsxs)("div", {
      className: "flex min-w-0 items-center gap-3",
      children: [
        (0, t.jsx)("span", {
          className:
            "grid size-9 shrink-0 place-items-center rounded-full bg-primary font-medium text-primary-foreground text-xs",
          children: e.company
            .split(" ")
            .map((e) => e[0])
            .join("")
            .slice(0, 2),
        }),
        (0, t.jsxs)("span", {
          className: "min-w-0",
          children: [
            (0, t.jsx)("span", {
              className: "block truncate font-medium text-sm",
              children: e.company,
            }),
            (0, t.jsx)("span", {
              className: "block truncate text-muted-foreground text-xs",
              children: e.contact,
            }),
          ],
        }),
      ],
    });
  }
  e.s(
    [
      "ResponsiveDataTablePreview",
      0,
      function () {
        let e = (0, a.useMemo)(
            () => [
              {
                key: "company",
                header: "Account",
                label: "Account",
                sortable: !0,
                hideable: !1,
                width: "30%",
                cell: (e) => (0, t.jsx)(S, { account: e }),
              },
              {
                key: "status",
                header: "Status",
                sortable: !0,
                width: "110px",
                cell: (e) =>
                  (0, t.jsx)(n.AnimatedBadge, {
                    status: N[e.status],
                    size: "sm",
                    contentKey: e.status,
                    children: e.status,
                  }),
              },
              { key: "plan", header: "Plan", sortable: !0, width: "120px" },
              {
                key: "seats",
                header: "Seats",
                sortable: !0,
                width: "90px",
                cell: (e) =>
                  (0, t.jsx)("span", {
                    className: "tabular-nums",
                    children: e.seats,
                  }),
              },
              {
                key: "mrr",
                header: "MRR",
                sortable: !0,
                align: "right",
                width: "120px",
                cell: (e) =>
                  (0, t.jsxs)("span", {
                    className: "font-medium tabular-nums",
                    children: ["$", e.mrr.toLocaleString()],
                  }),
              },
              {
                key: "renewal",
                header: "Renewal",
                width: "110px",
                align: "right",
              },
            ],
            [],
          ),
          i = (0, a.useMemo)(
            () => [
              { value: "all", label: "All accounts" },
              {
                value: "direct",
                label: "Direct",
                filter: (e) => "Direct" === e.channel,
              },
              {
                value: "partner",
                label: "Partner",
                filter: (e) => "Partner" === e.channel,
              },
              {
                value: "product-led",
                label: "Product-led",
                filter: (e) => "Product-led" === e.channel,
              },
            ],
            [],
          );
        return (0, t.jsx)("div", {
          className: "w-full p-2 sm:p-5",
          children: (0, t.jsx)(w, {
            data: k,
            columns: e,
            getRowId: (e) => e.id,
            tabs: i,
            filter: {
              label: "Status",
              options: [
                { value: "Active", label: "Active" },
                { value: "Trial", label: "Trial" },
                { value: "Paused", label: "Paused" },
              ],
              getValue: (e) => e.status,
            },
            search: {
              placeholder: "Search accounts",
              getSearchText: (e) => `${e.company} ${e.contact} ${e.plan}`,
            },
            defaultSort: { key: "mrr", direction: "desc" },
            defaultVisibleColumns: [
              "company",
              "status",
              "plan",
              "seats",
              "mrr",
              "renewal",
            ],
          }),
        });
      },
    ],
    847314,
  );
}
