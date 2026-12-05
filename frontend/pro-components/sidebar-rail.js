// Module 310365
{
  ("use strict");
  var i = e.i(843476),
    t = e.i(375775),
    a = e.i(856423),
    n = e.i(226091),
    r = e.i(726067),
    l = e.i(779266),
    s = e.i(118635),
    o = e.i(223664),
    d = e.i(871091),
    c = e.i(218469),
    u = e.i(248105),
    m = e.i(77071),
    p = e.i(566595),
    f = e.i(250832),
    b = e.i(263676),
    h = e.i(532181),
    x = e.i(772328),
    v = e.i(271645),
    g = e.i(858325),
    y = e.i(824524),
    w = e.i(784046),
    j = e.i(617391);
  e.i(422626);
  var N = e.i(332021),
    S = e.i(237581),
    k = e.i(957618),
    M = e.i(647163);
  let A = [
      {
        id: "workspace",
        label: "Workspace",
        icon: s.House,
        groups: [
          {
            label: "Pinned",
            items: [
              { id: "brand-notes", label: "Brand notes", icon: r.Folder },
              {
                id: "website-refresh",
                label: "Website refresh",
                icon: r.Folder,
              },
            ],
          },
          {
            label: "Projects",
            items: [{ id: "fieldwork", label: "Fieldwork", icon: r.Folder }],
          },
          {
            label: "Recent",
            items: [
              { id: "launch-direction", label: "Launch direction" },
              { id: "research-notes", label: "Research notes" },
              { id: "campaign-outline", label: "Campaign outline" },
              { id: "a-few-good-ideas", label: "A few good ideas" },
              { id: "onboarding-checklist", label: "Onboarding checklist" },
              { id: "friday-recap", label: "Friday recap" },
            ],
          },
        ],
      },
      {
        id: "library",
        label: "Library",
        icon: o.Layers2,
        groups: [
          {
            label: "Collections",
            items: [
              { id: "references", label: "References", icon: a.BookOpen },
              { id: "saved-pages", label: "Saved pages", icon: n.FileText },
              { id: "assets", label: "Assets", icon: r.Folder },
            ],
          },
        ],
      },
      {
        id: "activity",
        label: "Activity",
        icon: l.History,
        groups: [
          {
            label: "Updates",
            items: [
              { id: "this-week", label: "This week", icon: l.History },
              {
                id: "shared-with-you",
                label: "Shared with you",
                icon: n.FileText,
              },
              { id: "archive", label: "Archive", icon: r.Folder },
            ],
          },
        ],
      },
      {
        id: "settings",
        label: "Settings",
        icon: f.Settings2,
        groups: [
          {
            label: "Workspace",
            items: [
              { id: "preferences", label: "Preferences", icon: f.Settings2 },
              { id: "members", label: "Members", icon: s.House },
              { id: "connections", label: "Connections", icon: o.Layers2 },
            ],
          },
        ],
      },
    ],
    C =
      "size-9 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring";
  function R({
    workspaceName: e = "Canvas",
    sections: a = A,
    defaultItemId: n = "launch-direction",
    onItemSelect: r,
    onCreate: l,
    account: s = { name: "Alex Morgan", initials: "AM" },
    onAccountClick: o,
    panelHeader: f,
    railFooter: z,
    workspaceHeader: P,
    children: E,
    expanded: T,
    setExpanded: L,
    setHovered: O,
    setFocused: F,
    toggleRef: I,
  }) {
    let B = (0, g.useAnimatedSidebar)(),
      _ = (0, k.useHoverCapable)(),
      H = (0, x.useReducedMotion)(),
      [U, G] = (0, v.useState)(a[0]?.id),
      [D, K] = (0, v.useState)(n),
      [q, W] = (0, v.useState)(""),
      [Y, $] = (0, v.useState)(!1),
      V = (0, v.useRef)(null),
      X = (0, v.useRef)(null),
      Z = (0, v.useRef)(null),
      J = (0, v.useId)(),
      Q = a.find((e) => e.id === U) ?? a[0],
      ee = a
        .flatMap((e) => e.groups.flatMap((e) => e.items))
        .find((e) => e.id === D),
      ei = (Q?.groups ?? [])
        .map((e) => ({
          ...e,
          items: e.items.filter((e) =>
            e.label.toLowerCase().includes(q.trim().toLowerCase()),
          ),
        }))
        .filter((e) => e.items.length > 0);
    function et() {
      Z.current && clearTimeout(Z.current);
    }
    function ea() {
      (et(), O(!1), F(!1));
    }
    function en() {
      (et(), L(!T));
    }
    return (
      (0, v.useEffect)(
        () => () => {
          Z.current && clearTimeout(Z.current);
        },
        [],
      ),
      (0, v.useEffect)(() => {
        Y && V.current?.focus({ preventScroll: !0 });
      }, [Y]),
      (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsxs)(h.motion.div, {
            initial: !1,
            animate: { width: !B.isMobile && T ? "21.5rem" : "4rem" },
            transition: H ? { duration: 0 } : S.SPRING_PANEL,
            "data-rail-state": T ? "expanded" : "collapsed",
            "data-peeking": !T && B.open ? "true" : "false",
            className: "relative z-20 h-full shrink-0 max-md:w-16!",
            onPointerEnter: (e) => {
              (et(), _ && "mouse" === e.pointerType && !B.isMobile && O(!0));
            },
            onPointerLeave: () => {
              (et(), (Z.current = setTimeout(() => O(!1), 140)));
            },
            onFocusCapture: (e) => {
              !B.isMobile &&
                e.target.matches(":focus-visible") &&
                (et(), F(!0));
            },
            onBlurCapture: (e) => {
              e.currentTarget.contains(e.relatedTarget) || F(!1);
            },
            onKeyDown: (e) => {
              "Escape" !== e.key ||
                T ||
                B.isMobile ||
                (e.preventDefault(),
                I.current?.focus({ preventScroll: !0 }),
                ea());
            },
            children: [
              (0, i.jsxs)("nav", {
                "aria-label": "Workspace areas",
                className:
                  "relative z-30 flex h-full w-16 flex-col items-center gap-4 bg-background py-4",
                children: [
                  a.map((e) => {
                    let t = e.icon,
                      a = Q?.id === e.id;
                    return (0, i.jsx)(
                      N.MorphicTooltip,
                      {
                        content: e.label,
                        side: "right",
                        disabled: B.isMobile,
                        children: (0, i.jsx)(y.Button, {
                          variant: "ghost",
                          size: "icon",
                          "aria-label": e.label,
                          "aria-current": a ? "page" : void 0,
                          "aria-controls": B.isMobile ? void 0 : J,
                          "aria-expanded":
                            a && (B.isMobile ? B.openMobile : B.open),
                          onClick: (i) => {
                            if ((et(), G(e.id), W(""), e.id !== Q?.id)) {
                              let i = e.groups[0]?.items[0];
                              i && (K(i.id), r?.(i, e));
                            }
                            B.isMobile
                              ? ((B.triggerRef.current = i.currentTarget),
                                B.setOpenMobile(!0))
                              : L(!0);
                          },
                          className: (0, M.cn)(
                            C,
                            a && "bg-muted text-foreground",
                          ),
                          children: (0, i.jsx)(t, {
                            "aria-hidden": "true",
                            className: "size-5",
                            strokeWidth: 1.7,
                          }),
                        }),
                      },
                      e.id,
                    );
                  }),
                  (0, i.jsx)("div", {
                    "data-slot": "sidebar-rail-footer",
                    className: "mt-auto",
                    children:
                      void 0 === z
                        ? (0, i.jsx)(N.MorphicTooltip, {
                            content: s.name,
                            side: "right",
                            disabled: B.isMobile,
                            children: (0, i.jsx)(y.Button, {
                              variant: "ghost",
                              size: "icon",
                              "aria-label": `Account: ${s.name}`,
                              onClick: o,
                              className: (0, M.cn)(
                                C,
                                "border border-border text-xs text-foreground",
                              ),
                              children: s.initials,
                            }),
                          })
                        : z,
                  }),
                ],
              }),
              (0, i.jsxs)(g.AnimatedSidebar, {
                id: J,
                ariaLabel: `${e} navigation`,
                collapsible: "offcanvas",
                className:
                  "w-76 rounded-2xl border border-border bg-background shadow-none md:absolute md:inset-y-2 md:left-16 md:w-auto md:border-0",
                panelClassName: (0, M.cn)(
                  "static h-full rounded-2xl border border-border shadow-none",
                  !T && B.open && "bg-popover",
                ),
                children: [
                  (0, i.jsxs)(g.AnimatedSidebarHeader, {
                    className: "gap-3 p-4 pb-2",
                    children: [
                      (0, i.jsxs)("div", {
                        className: "flex items-center gap-1",
                        children: [
                          (0, i.jsx)("div", {
                            "data-slot": "sidebar-rail-panel-header",
                            className: "min-w-0 flex-1",
                            children:
                              void 0 === f
                                ? (0, i.jsx)("h2", {
                                    className: "truncate text-xl font-medium",
                                    children: e,
                                  })
                                : f,
                          }),
                          (0, i.jsx)(N.MorphicTooltip, {
                            content: "Search navigation",
                            side: "bottom",
                            disabled: B.isMobile,
                            children: (0, i.jsx)(y.Button, {
                              variant: "ghost",
                              size: "icon",
                              "aria-label": "Search navigation",
                              "aria-expanded": Y,
                              ref: X,
                              onClick: () => {
                                ($(!Y), Y && W(""));
                              },
                              className: C,
                              children: (0, i.jsx)(p.Search, {
                                "aria-hidden": "true",
                                className: "size-4",
                              }),
                            }),
                          }),
                          (0, i.jsx)(N.MorphicTooltip, {
                            content: T
                              ? "Collapse navigation"
                              : "Keep navigation open",
                            side: "bottom",
                            className: "hidden md:inline-flex",
                            disabled: B.isMobile,
                            children: (0, i.jsx)(y.Button, {
                              variant: "ghost",
                              size: "icon",
                              "aria-label": T
                                ? "Collapse navigation"
                                : "Keep navigation open",
                              "aria-pressed": T,
                              onClick: en,
                              className: C,
                              children: T
                                ? (0, i.jsx)(c.PanelLeftClose, {
                                    "aria-hidden": "true",
                                    className: "size-4",
                                  })
                                : (0, i.jsx)(u.PanelLeftOpen, {
                                    "aria-hidden": "true",
                                    className: "size-4",
                                  }),
                            }),
                          }),
                          (0, i.jsx)(g.AnimatedSidebarClose, {
                            className:
                              "size-9 rounded-full text-muted-foreground hover:bg-muted md:hidden",
                            children: (0, i.jsx)(b.X, {
                              "aria-hidden": "true",
                              className: "size-4",
                            }),
                          }),
                        ],
                      }),
                      Y
                        ? (0, i.jsx)(w.Input, {
                            "aria-label": "Filter navigation",
                            ref: V,
                            value: q,
                            onChange: (e) => W(e),
                            onKeyDown: (e) => {
                              "Escape" === e.key &&
                                (e.stopPropagation(),
                                $(!1),
                                W(""),
                                X.current?.focus());
                            },
                            placeholder: "Find a page…",
                            className: "w-full",
                            classNames: { input: "px-3 text-sm" },
                          })
                        : null,
                      (0, i.jsxs)(y.Button, {
                        variant: "ghost",
                        onClick: () => {
                          (K("new-page"),
                            l?.(),
                            B.setOpenMobile(!1),
                            T ||
                              B.isMobile ||
                              (I.current?.focus({ preventScroll: !0 }), ea()));
                        },
                        className:
                          "h-9 justify-start rounded-full px-2 text-foreground",
                        children: [
                          (0, i.jsx)(m.Plus, {
                            "aria-hidden": "true",
                            className: "size-4",
                          }),
                          "New page",
                        ],
                      }),
                    ],
                  }),
                  (0, i.jsxs)(g.AnimatedSidebarContent, {
                    className: "gap-5 px-2 pb-5 pt-3",
                    children: [
                      ei.map((e) =>
                        (0, i.jsxs)(
                          g.AnimatedSidebarGroup,
                          {
                            className: "gap-2 p-0",
                            children: [
                              (0, i.jsx)(g.AnimatedSidebarGroupLabel, {
                                className:
                                  "px-3 text-xs font-medium text-muted-foreground",
                                children: e.label,
                              }),
                              (0, i.jsx)(g.AnimatedSidebarGroupContent, {
                                children: (0, i.jsx)(j.SharedLayoutBg, {
                                  as: "ul",
                                  inset: 0,
                                  pillClassName: "rounded-full bg-muted/70",
                                  pillContainerClassName:
                                    "inset-y-auto top-0 h-9",
                                  className:
                                    "flex w-full min-w-0 list-none flex-col gap-0.5",
                                  children: e.items.map((e) => {
                                    let t = e.icon;
                                    return (0, i.jsx)(
                                      g.AnimatedSidebarMenuItem,
                                      {
                                        children: (0, i.jsx)(
                                          g.AnimatedSidebarMenuButton,
                                          {
                                            icon: t
                                              ? (0, i.jsx)(t, {
                                                  "aria-hidden": "true",
                                                  className: "size-4",
                                                  strokeWidth: 1.7,
                                                })
                                              : void 0,
                                            isActive: e.id === D,
                                            onSelect: () => {
                                              Q &&
                                                (K(e.id),
                                                r?.(e, Q),
                                                !T &&
                                                  !B.isMobile &&
                                                  (I.current?.focus({
                                                    preventScroll: !0,
                                                  }),
                                                  ea()));
                                            },
                                            className:
                                              "rounded-full font-normal [&>span]:rounded-full",
                                            children: e.label,
                                          },
                                        ),
                                      },
                                      e.id,
                                    );
                                  }),
                                }),
                              }),
                            ],
                          },
                          e.label,
                        ),
                      ),
                      0 === ei.length
                        ? (0, i.jsx)("output", {
                            className:
                              "px-3 py-4 text-sm text-muted-foreground",
                            children: "No pages found.",
                          })
                        : null,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, i.jsxs)("div", {
            className: "relative flex min-w-0 flex-1 flex-col",
            children: [
              (0, i.jsxs)("header", {
                className: "flex h-16 shrink-0 items-center gap-3 px-4 sm:px-6",
                children: [
                  (0, i.jsx)(N.MorphicTooltip, {
                    content: T ? "Collapse navigation" : "Expand navigation",
                    side: "bottom",
                    disabled: B.isMobile,
                    children: (0, i.jsx)(y.Button, {
                      ref: I,
                      variant: "ghost",
                      size: "icon",
                      "aria-label":
                        T && !B.isMobile
                          ? "Collapse navigation"
                          : "Expand navigation",
                      "aria-controls": B.isMobile ? void 0 : J,
                      "aria-expanded": B.isMobile ? B.openMobile : T,
                      onClick: (e) => {
                        B.isMobile
                          ? ((B.triggerRef.current = e.currentTarget),
                            B.setOpenMobile(!B.openMobile))
                          : en();
                      },
                      className: C,
                      children: (0, i.jsx)(d.PanelLeft, {
                        "aria-hidden": "true",
                        className: "size-4",
                      }),
                    }),
                  }),
                  (0, i.jsx)("div", {
                    "data-slot": "sidebar-rail-workspace-header",
                    className: "flex min-w-0 flex-1 items-center gap-3",
                    children:
                      void 0 === P
                        ? (0, i.jsxs)(i.Fragment, {
                            children: [
                              (0, i.jsx)("span", {
                                className:
                                  "hidden text-sm text-muted-foreground lg:inline",
                                children: Q?.label,
                              }),
                              (0, i.jsx)("span", {
                                "aria-hidden": "true",
                                className:
                                  "hidden text-sm text-muted-foreground/50 lg:inline",
                                children: "/",
                              }),
                              (0, i.jsx)("p", {
                                className:
                                  "min-w-0 truncate text-sm font-medium",
                                children:
                                  "new-page" === D
                                    ? "Untitled page"
                                    : (ee?.label ?? "Workspace"),
                              }),
                            ],
                          })
                        : P,
                  }),
                ],
              }),
              (0, i.jsx)("div", {
                className:
                  "min-h-0 flex-1 overflow-auto p-4 pt-6 sm:p-8 sm:pt-8",
                children:
                  E ??
                  (0, i.jsxs)("div", {
                    className:
                      "grid h-full place-content-center gap-3 text-center",
                    children: [
                      (0, i.jsx)("span", {
                        className:
                          "mx-auto grid size-10 place-items-center rounded-full border border-border text-muted-foreground",
                        children: (0, i.jsx)(t.ArrowUpRight, {
                          "aria-hidden": "true",
                          className: "size-5",
                        }),
                      }),
                      (0, i.jsx)("h3", {
                        className: "text-xl font-medium",
                        children: ee?.label ?? "Your next idea starts here",
                      }),
                      (0, i.jsx)("p", {
                        className: "max-w-xs text-sm text-muted-foreground",
                        children:
                          "Keep your projects, pages, and references close.",
                      }),
                    ],
                  }),
              }),
            ],
          }),
        ],
      })
    );
  }
  e.s([
    "SidebarRail",
    0,
    function ({
      defaultExpanded: e = !0,
      expanded: t,
      onExpandedChange: a,
      className: n,
      ...r
    }) {
      let [l, s] = (0, v.useState)(e),
        [o, d] = (0, v.useState)(!1),
        [c, u] = (0, v.useState)(!1),
        m = (0, v.useRef)(null),
        p = t ?? l;
      function f(e) {
        (e || m.current?.focus({ preventScroll: !0 }),
          void 0 === t && s(e),
          a?.(e),
          d(!1),
          u(!1));
      }
      return (0, i.jsx)("div", {
        className: (0, M.cn)("w-full p-2 sm:p-3", n),
        children: (0, i.jsx)(N.MorphicTooltipProvider, {
          children: (0, i.jsx)(g.AnimatedSidebarProvider, {
            open: p || o || c,
            onOpenChange: f,
            style: {
              "--sidebar-width": "17rem",
              "--sidebar-width-mobile": "19rem",
            },
            className:
              "relative h-[720px] min-h-0 overflow-hidden rounded-2xl border border-border bg-background",
            children: (0, i.jsx)(R, {
              ...r,
              expanded: p,
              setExpanded: f,
              setHovered: d,
              setFocused: u,
              toggleRef: m,
            }),
          }),
        }),
      });
    },
  ]);
}
