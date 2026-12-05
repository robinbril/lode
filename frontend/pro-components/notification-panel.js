// Module 385424
{
  ("use strict");
  var a = e.i(843476),
    t = e.i(762368),
    i = e.i(741120),
    r = e.i(395925),
    s = e.i(271645),
    n = e.i(824524);
  e.i(422626);
  var o = e.i(332021),
    l = e.i(370812),
    d = e.i(279202),
    c = e.i(566595),
    u = e.i(263676),
    m = e.i(784046),
    h = e.i(647163),
    p = e.i(889764);
  let f =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  function x({
    items: e,
    filters: t,
    title: i = "Notifications",
    headerActions: r,
    footer: b,
    query: g,
    onQueryChange: y,
    className: v,
    onMarkAllRead: w,
    ...j
  }) {
    let [N, k] = (0, s.useState)(""),
      [z, A] = (0, s.useState)(null),
      C = (0, s.useRef)(null),
      S = (0, s.useId)(),
      M = g ?? N,
      R = e.filter((e) => !e.read).length;
    function T(e) {
      (void 0 === g && k(e), y?.(e));
    }
    function q() {
      (T(""), C.current?.focus({ preventScroll: !0 }));
    }
    return (0, a.jsx)("section", {
      ref: A,
      "aria-labelledby": `${S}-title`,
      className: (0, h.cn)(
        "flex h-168 w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-background text-foreground",
        v,
      ),
      children: (0, a.jsxs)(o.MorphicTooltipProvider, {
        delay: 180,
        children: [
          (0, a.jsxs)("header", {
            className: "shrink-0 px-4 pt-5 pb-4 sm:px-6 sm:pt-6",
            children: [
              (0, a.jsxs)("div", {
                className: "flex flex-wrap items-center justify-between gap-3",
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex min-w-0 items-center gap-3",
                    children: [
                      (0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground",
                        children: (0, a.jsx)(l.Bell, { className: "size-4" }),
                      }),
                      (0, a.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, a.jsx)("h2", {
                            id: `${S}-title`,
                            className: "truncate text-xl font-medium",
                            children: i,
                          }),
                          (0, a.jsx)("p", {
                            className:
                              "mt-0.5 text-xs tabular-nums text-muted-foreground",
                            children: R
                              ? `${R} unread updates`
                              : "You’re all caught up",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    className: "flex items-center gap-1",
                    children: [
                      r,
                      w &&
                        (0, a.jsxs)(n.Button, {
                          tabIndex: 0,
                          variant: "outline",
                          disabled: !R,
                          className: (0, h.cn)(
                            "h-9 rounded-full px-3 text-xs",
                            f,
                          ),
                          onClick: () => {
                            (z
                              ?.querySelector(
                                '[role="tab"][aria-selected="true"]',
                              )
                              ?.focus({ preventScroll: !0 }),
                              w());
                          },
                          children: [
                            (0, a.jsx)(d.CheckCheck, {
                              "aria-hidden": !0,
                              className: "size-4",
                            }),
                            " Mark all read",
                          ],
                        }),
                    ],
                  }),
                ],
              }),
              (0, a.jsx)(m.Input, {
                rightIcon:
                  M &&
                  (0, a.jsx)(o.MorphicTooltip, {
                    content: "Clear search",
                    children: (0, a.jsx)(n.Button, {
                      tabIndex: 0,
                      variant: "ghost",
                      size: "icon",
                      "aria-label": "Clear search",
                      className: (0, h.cn)("size-9 rounded-full", f),
                      onClick: q,
                      children: (0, a.jsx)(u.X, {
                        "aria-hidden": !0,
                        className: "size-3.5",
                      }),
                    }),
                  }),
                leftIcon: (0, a.jsx)(c.Search, {
                  "aria-hidden": !0,
                  className: "size-4",
                }),
                ref: C,
                type: "search",
                "aria-label": "Search notifications",
                placeholder: "Search updates…",
                value: M,
                onChange: (e) => T(e),
                onKeyDown: (e) => {
                  "Escape" === e.key &&
                    M &&
                    (e.preventDefault(), e.stopPropagation(), q());
                },
                className: "w-full min-w-0 flex-1 mt-5",
                classNames: {
                  input: "text-sm placeholder:text-muted-foreground",
                },
              }),
            ],
          }),
          (0, a.jsx)(p.NotificationFeed, {
            items: e,
            filters: t,
            query: M,
            onClearQuery: q,
            presentation: "panel",
            menuContainer: z,
            ...j,
          }),
          b &&
            (0, a.jsx)("footer", {
              className:
                "shrink-0 border-t border-border px-4 py-3 text-xs text-muted-foreground sm:px-6",
              children: b,
            }),
        ],
      }),
    });
  }
  let b = [
      { id: "action", label: "Needs action" },
      { id: "reviews", label: "Reviews" },
      { id: "system", label: "System" },
    ],
    g = [
      {
        id: "review",
        title: "Review requested",
        description: "Maya shared the revised navigation for your feedback.",
        time: "4m ago",
        category: "reviews",
        read: !1,
        avatarUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=webp&q=80&w=96",
        actionLabel: "Review",
      },
      {
        id: "export",
        title: "Your export is ready",
        description: "The latest project files are ready to download.",
        time: "8m ago",
        category: "system",
        read: !1,
        icon: (0, a.jsx)(t.Download, { className: "size-4" }),
      },
      {
        id: "invite",
        title: "Invitation needs approval",
        description: "Jordan requested access to the design workspace.",
        time: "12m ago",
        category: "action",
        read: !1,
        avatarUrl:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&q=80&w=96",
        actionLabel: "View request",
      },
      {
        id: "comment",
        title: "New comment on your draft",
        description: "Alex left a note on the account menu.",
        time: "26m ago",
        category: "reviews",
        read: !1,
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
      {
        id: "sync",
        title: "Files are up to date",
        description: "All changes have been synced to your workspace.",
        time: "1h ago",
        category: "system",
        read: !0,
        icon: (0, a.jsx)(i.RefreshCw, { className: "size-4" }),
      },
      {
        id: "access",
        title: "Access request approved",
        description: "Sam can now view the project brief.",
        time: "Yesterday",
        category: "action",
        read: !0,
        avatarUrl:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&fm=webp&q=80&w=96",
      },
    ],
    y = {
      review:
        "The navigation draft now includes a simpler account menu and a clearer mobile layout. Maya is looking for feedback on the labels and the order of the main destinations.",
      export:
        "Your export includes the latest design files and project assets. It’s ready to share with your team or save a copy for your next handoff.",
      invite:
        "Jordan requested view access to the design workspace. Review the request before granting access to the project files and team discussions.",
      comment:
        "Alex suggested keeping the account actions together and making the switch-workspace option easier to find. The comment is attached to the latest draft.",
      sync: "All project files are synced. Everyone in the workspace can now see the latest changes without refreshing their local copies.",
      access:
        "Sam’s access request has been approved. They can now read the project brief and follow updates shared with the team.",
    },
    v = g.map((e) => ({
      ...e,
      group: "Yesterday" === e.time ? "Earlier" : "Today",
      details: y[e.id],
    }));
  e.s(
    [
      "NotificationPanelPreview",
      0,
      function () {
        let [e, t] = (0, s.useState)(v),
          [i, l] = (0, s.useState)(""),
          [d, c] = (0, s.useState)("");
        function u(e, a) {
          (t((a) => a.filter((a) => a.id !== e.id)), l(`${a}: ${e.title}`));
        }
        return (0, a.jsx)("div", {
          className: "flex w-full justify-center p-3 sm:p-6",
          children: (0, a.jsx)(x, {
            items: e,
            query: d,
            onQueryChange: c,
            filters: [{ id: "unread", label: "Unread" }, ...b],
            headerActions: (0, a.jsx)(o.MorphicTooltip, {
              content: "Reset demo",
              children: (0, a.jsx)(n.Button, {
                tabIndex: 0,
                variant: "ghost",
                size: "icon",
                className:
                  "size-9 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "aria-label": "Reset demo",
                onClick: () => {
                  (t(v), l(""), c(""));
                },
                children: (0, a.jsx)(r.RotateCcw, {
                  "aria-hidden": !0,
                  className: "size-3.5",
                }),
              }),
            }),
            onReadChange: (e, a) =>
              t((t) => t.map((t) => (t.id === e.id ? { ...t, read: a } : t))),
            onMarkAllRead: () => {
              (t((e) => e.map((e) => ({ ...e, read: !0 }))),
                l("All updates marked as read."));
            },
            onSnooze: (e) => u(e, "Snoozed in this demo"),
            onArchive: (e) => u(e, "Archived"),
            onSelect: (e) => {
              (t((a) => a.map((a) => (a.id === e.id ? { ...a, read: !0 } : a))),
                l(`Opened: ${e.title}`));
            },
            footer: (0, a.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-2",
              children: [
                (0, a.jsx)("output", {
                  children: i || "Updates across your workspace",
                }),
                (0, a.jsxs)("span", {
                  className: "shrink-0 tabular-nums",
                  children: [e.length, " updates"],
                }),
              ],
            }),
          }),
        });
      },
    ],
    385424,
  );
}
