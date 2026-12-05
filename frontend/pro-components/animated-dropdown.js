// Module 450186
{
  ("use strict");
  var n = e.i(843476),
    t = e.i(876561),
    i = e.i(370812),
    d = e.i(856423),
    a = e.i(75233),
    r = e.i(551757),
    s = e.i(716327),
    o = e.i(235056),
    l = e.i(508734),
    c = e.i(870387),
    m = e.i(386247),
    p = e.i(434322),
    h = e.i(569644),
    x = e.i(142757),
    u = e.i(456420);
  let j = {
    name: "newspaper",
    size: 24,
    node: [
      ["path", { d: "M15 18h-5", key: "95g1m2" }],
      ["path", { d: "M18 14h-8", key: "sponae" }],
      [
        "path",
        {
          d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",
          key: "39pd36",
        },
      ],
      [
        "rect",
        { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" },
      ],
    ],
  };
  j.node;
  let w = (0, u.default)(j);
  var A = e.i(515281),
    D = e.i(250832),
    y = e.i(759659),
    v = e.i(765649),
    I = e.i(271645),
    k = e.i(824524),
    f = e.i(513904);
  let g = [
    { value: "draft", label: "Draft" },
    { value: "review", label: "In review" },
    { value: "published", label: "Published" },
  ];
  e.s(
    [
      "AnimatedDropdownPreview",
      0,
      function () {
        let [e, u] = (0, I.useState)(!0),
          [j, b] = (0, I.useState)("draft"),
          C = g.find((e) => e.value === j) ?? g[0];
        return (0, n.jsx)("div", {
          className:
            "flex min-h-[480px] w-full items-center justify-center p-6",
          children: (0, n.jsxs)("div", {
            className: "flex flex-wrap items-center justify-center gap-3",
            children: [
              (0, n.jsxs)(f.AnimatedDropdown, {
                children: [
                  (0, n.jsx)(f.AnimatedDropdownTrigger, {
                    asChild: !0,
                    children: (0, n.jsxs)(k.Button, {
                      variant: "outline",
                      pressScale: 1,
                      whileHover: { scale: 1 },
                      className:
                        "group min-w-52 justify-between bg-background px-3.5",
                      children: [
                        (0, n.jsxs)("span", {
                          className: "inline-flex min-w-0 items-center gap-2.5",
                          children: [
                            (0, n.jsx)("span", {
                              className:
                                "grid size-6 shrink-0 place-items-center rounded-md bg-muted",
                              children: (0, n.jsx)(a.Building2, {
                                "aria-hidden": !0,
                                className: "size-3.5 text-muted-foreground",
                              }),
                            }),
                            (0, n.jsx)("span", {
                              className: "truncate",
                              children: "Acme workspace",
                            }),
                          ],
                        }),
                        (0, n.jsx)(s.ChevronDown, {
                          "aria-hidden": !0,
                          className:
                            "size-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180",
                        }),
                      ],
                    }),
                  }),
                  (0, n.jsxs)(f.AnimatedDropdownContent, {
                    align: "end",
                    className: "min-w-72",
                    showArrow: !0,
                    children: [
                      (0, n.jsx)(f.AnimatedDropdownLabel, {
                        children: "Workspace",
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownGroup, {
                        children: [
                          (0, n.jsxs)(f.AnimatedDropdownItem, {
                            children: [
                              (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                children: (0, n.jsx)(v.UserRound, {}),
                              }),
                              (0, n.jsxs)(f.AnimatedDropdownItemText, {
                                children: [
                                  "Profile",
                                  (0, n.jsx)(
                                    f.AnimatedDropdownItemDescription,
                                    {
                                      children:
                                        "Personal details and preferences",
                                    },
                                  ),
                                ],
                              }),
                              (0, n.jsx)(f.AnimatedDropdownShortcut, {
                                children: "⌘P",
                              }),
                            ],
                          }),
                          (0, n.jsxs)(f.AnimatedDropdownItem, {
                            children: [
                              (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                children: (0, n.jsx)(c.CreditCard, {}),
                              }),
                              (0, n.jsxs)(f.AnimatedDropdownItemText, {
                                children: [
                                  "Billing",
                                  (0, n.jsx)(
                                    f.AnimatedDropdownItemDescription,
                                    {
                                      children:
                                        "Plan, invoices, and payment methods",
                                    },
                                  ),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, n.jsx)(f.AnimatedDropdownSeparator, {}),
                      (0, n.jsxs)(f.AnimatedDropdownCheckboxItem, {
                        checked: e,
                        onCheckedChange: (e) => u(!0 === e),
                        onSelect: (e) => e.preventDefault(),
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Activity notifications",
                          }),
                          (0, n.jsx)(i.Bell, {
                            "aria-hidden": !0,
                            className: "size-4 shrink-0 text-muted-foreground",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownSub, {
                        children: [
                          (0, n.jsxs)(f.AnimatedDropdownSubTrigger, {
                            children: [
                              (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                children: (0, n.jsx)(h.FolderOpen, {}),
                              }),
                              (0, n.jsx)(f.AnimatedDropdownItemText, {
                                children: "Open recent",
                              }),
                            ],
                          }),
                          (0, n.jsxs)(f.AnimatedDropdownSubContent, {
                            className: "min-w-52",
                            children: [
                              (0, n.jsx)(f.AnimatedDropdownLabel, {
                                children: "Recent projects",
                              }),
                              (0, n.jsxs)(f.AnimatedDropdownItem, {
                                children: [
                                  (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                    children: (0, n.jsx)(p.FileCode2, {}),
                                  }),
                                  (0, n.jsx)(f.AnimatedDropdownItemText, {
                                    children: "Project Alpha",
                                  }),
                                ],
                              }),
                              (0, n.jsxs)(f.AnimatedDropdownItem, {
                                children: [
                                  (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                    children: (0, n.jsx)(p.FileCode2, {}),
                                  }),
                                  (0, n.jsx)(f.AnimatedDropdownItemText, {
                                    children: "Project Beta",
                                  }),
                                ],
                              }),
                              (0, n.jsxs)(f.AnimatedDropdownItem, {
                                children: [
                                  (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                                    children: (0, n.jsx)(m.Ellipsis, {}),
                                  }),
                                  (0, n.jsx)(f.AnimatedDropdownItemText, {
                                    children: "More projects",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, n.jsx)(f.AnimatedDropdownSeparator, {}),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(o.CircleHelp, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Help center",
                          }),
                          (0, n.jsx)(f.AnimatedDropdownShortcut, {
                            children: "?",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        disabled: !0,
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(D.Settings2, {}),
                          }),
                          (0, n.jsxs)(f.AnimatedDropdownItemText, {
                            children: [
                              "Enterprise controls",
                              (0, n.jsx)(f.AnimatedDropdownItemDescription, {
                                children: "Available on Enterprise",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(r.CheckCircle2, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Mark all as reviewed",
                          }),
                        ],
                      }),
                      (0, n.jsx)(f.AnimatedDropdownSeparator, {}),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        destructive: !0,
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            className: "text-current",
                            children: (0, n.jsx)(y.Trash2, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Delete workspace",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, n.jsxs)(f.AnimatedDropdown, {
                children: [
                  (0, n.jsx)(f.AnimatedDropdownTrigger, {
                    asChild: !0,
                    children: (0, n.jsx)(k.Button, {
                      "aria-label": "Open actions",
                      variant: "outline",
                      size: "icon",
                      pressScale: 1,
                      whileHover: { scale: 1 },
                      className: "bg-background",
                      children: (0, n.jsx)(m.Ellipsis, {
                        "aria-hidden": !0,
                        className: "size-4",
                      }),
                    }),
                  }),
                  (0, n.jsxs)(f.AnimatedDropdownContent, {
                    align: "end",
                    className: "min-w-48",
                    children: [
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(A.Pencil, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Rename",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(l.Copy, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Duplicate",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(t.Archive, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Archive",
                          }),
                        ],
                      }),
                      (0, n.jsx)(f.AnimatedDropdownSeparator, {}),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        destructive: !0,
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            className: "text-current",
                            children: (0, n.jsx)(y.Trash2, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Delete",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, n.jsxs)(f.AnimatedDropdown, {
                children: [
                  (0, n.jsx)(f.AnimatedDropdownTrigger, {
                    asChild: !0,
                    children: (0, n.jsxs)(k.Button, {
                      variant: "outline",
                      pressScale: 1,
                      whileHover: { scale: 1 },
                      className:
                        "group min-w-40 justify-between bg-background px-3.5",
                      children: [
                        (0, n.jsxs)("span", {
                          className: "inline-flex items-center gap-2",
                          children: [
                            (0, n.jsx)("span", {
                              "aria-hidden": !0,
                              className: "size-1.5 rounded-full bg-foreground",
                            }),
                            C.label,
                          ],
                        }),
                        (0, n.jsx)(s.ChevronDown, {
                          "aria-hidden": !0,
                          className:
                            "size-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180",
                        }),
                      ],
                    }),
                  }),
                  (0, n.jsxs)(f.AnimatedDropdownContent, {
                    className: "min-w-48",
                    children: [
                      (0, n.jsx)(f.AnimatedDropdownLabel, {
                        children: "Status",
                      }),
                      (0, n.jsx)(f.AnimatedDropdownRadioGroup, {
                        value: j,
                        onValueChange: b,
                        children: g.map((e) =>
                          (0, n.jsx)(
                            f.AnimatedDropdownRadioItem,
                            {
                              value: e.value,
                              onSelect: (e) => e.preventDefault(),
                              children: (0, n.jsx)(f.AnimatedDropdownItemText, {
                                children: e.label,
                              }),
                            },
                            e.value,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, n.jsxs)(f.AnimatedDropdown, {
                children: [
                  (0, n.jsx)(f.AnimatedDropdownTrigger, {
                    asChild: !0,
                    children: (0, n.jsx)("button", {
                      type: "button",
                      className:
                        "inline-flex h-9 items-center rounded-full px-3 font-medium text-foreground text-sm transition-colors hover:bg-muted data-[state=open]:bg-muted",
                      children: "Resources",
                    }),
                  }),
                  (0, n.jsxs)(f.AnimatedDropdownContent, {
                    className: "min-w-48",
                    children: [
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(d.BookOpen, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Documentation",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(w, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Changelog",
                          }),
                        ],
                      }),
                      (0, n.jsxs)(f.AnimatedDropdownItem, {
                        children: [
                          (0, n.jsx)(f.AnimatedDropdownItemIcon, {
                            children: (0, n.jsx)(x.LifeBuoy, {}),
                          }),
                          (0, n.jsx)(f.AnimatedDropdownItemText, {
                            children: "Support",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      },
    ],
    450186,
  );
}
