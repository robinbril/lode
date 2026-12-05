// Module 877994
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(867927),
    a = e.i(487738),
    i = e.i(456420);
  let r = {
    name: "grid-2x2",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "M3 12h18", key: "1i2n21" }],
      [
        "rect",
        { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" },
      ],
    ],
    aliases: ["grid-2-x-2"],
  };
  r.node;
  let s = (0, i.default)(r),
    l = {
      name: "hard-drive",
      size: 24,
      node: [
        ["path", { d: "M10 16h.01", key: "1bzywj" }],
        [
          "path",
          {
            d: "M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
            key: "18tbho",
          },
        ],
        ["path", { d: "M21.946 12.013H2.054", key: "zqlbp7" }],
        ["path", { d: "M6 16h.01", key: "1pmjb7" }],
      ],
    };
  l.node;
  let o = (0, i.default)(l);
  var d = e.i(882505),
    c = e.i(566595),
    u = e.i(725981),
    m = e.i(263676),
    f = e.i(532181),
    h = e.i(772328),
    p = e.i(271645),
    x = e.i(824524),
    g = e.i(784046),
    v = e.i(872289);
  e.i(345538);
  var b = e.i(997659),
    y = e.i(356352),
    j = e.i(852141),
    w = e.i(939597),
    k = e.i(237581),
    N = e.i(647163),
    S = e.i(829600),
    z = e.i(575780),
    C = e.i(693819),
    A = e.i(226091),
    M = e.i(726067),
    I = e.i(648119),
    D = e.i(515281),
    L = e.i(786563),
    R = e.i(759659),
    $ = e.i(513904);
  let E = "2026-09-08T08:00:00Z";
  function U(e, t, n, a, i = !1) {
    return {
      id: e,
      parentId: t,
      name: n,
      content: a,
      starred: i,
      kind: "file",
      mimeType: "text/plain",
      size: new TextEncoder().encode(a).length,
      modifiedAt: E,
    };
  }
  let T = [
    {
      id: "documents",
      parentId: null,
      name: "Documents",
      kind: "folder",
      size: 0,
      modifiedAt: E,
    },
    {
      id: "design",
      parentId: null,
      name: "Design assets",
      kind: "folder",
      size: 0,
      modifiedAt: E,
      starred: !0,
    },
    {
      id: "projects",
      parentId: null,
      name: "Projects",
      kind: "folder",
      size: 0,
      modifiedAt: E,
    },
    U(
      "brief",
      null,
      "Project brief.md",
      "# A place for good work\n\nBuild a shared workspace that keeps the team focused.\n\n## Goals\n- Make important files easy to find\n- Keep feedback with the work\n- Give every project a clear next step\n\n## Next steps\nReview the scope together and choose a starting point.",
      !0,
    ),
    U(
      "budget",
      null,
      "Launch budget.csv",
      "Category,Planned,Spent\nDesign,2400,1850\nDevelopment,6800,4200\nContent,1200,680\nMarketing,1800,940",
    ),
    U(
      "notes",
      null,
      "Meeting notes.txt",
      "Team sync\n\nDesign review is ready for feedback.\nContent updates are in progress.\nThe next milestone is the first working prototype.\n\nAction items\n- Share the revised brief\n- Review the product flow\n- Schedule a follow-up",
      !0,
    ),
    U(
      "guide",
      "documents",
      "Getting started.md",
      "# Welcome to the workspace\n\nAdd your files, group them in folders, and star anything you return to often.\n\nUploads in this demo remain in your browser session.",
    ),
    U(
      "voice",
      "design",
      "Writing guidelines.md",
      "# Writing guidelines\n\nKeep it clear.\nUse familiar words.\nLead with what the reader needs.\nMake the next step easy to find.",
    ),
    U(
      "checklist",
      "projects",
      "Launch checklist.txt",
      "Launch checklist\n\n[ ] Review the experience\n[ ] Check small screens\n[ ] Verify accessibility\n[ ] Publish the release notes",
    ),
  ];
  function F(e) {
    return e < 1024
      ? `${e} B`
      : e < 1048576
        ? `${(e / 1024).toFixed(1)} KB`
        : `${(e / 1048576).toFixed(1)} MB`;
  }
  function P(e, t) {
    let n = new Set(t.map((e) => e.name.toLowerCase()));
    if (!n.has(e.toLowerCase())) return e;
    let a = e.lastIndexOf("."),
      i = a > 0 ? e.slice(0, a) : e,
      r = a > 0 ? e.slice(a) : "",
      s = 2;
    for (; n.has(`${i} (${s})${r}`.toLowerCase());) s++;
    return `${i} (${s})${r}`;
  }
  function B({ entry: e, className: n }) {
    let a =
      "folder" === e.kind
        ? M.Folder
        : e.mimeType?.startsWith("image/")
          ? z.FileImage
          : e.name.endsWith(".csv")
            ? C.FileSpreadsheet
            : void 0 !== e.content
              ? A.FileText
              : S.File;
    return (0, t.jsx)(a, {
      className: (0, N.cn)("size-5", n),
      "aria-hidden": "true",
    });
  }
  function V({
    entry: e,
    list: n,
    childCount: a,
    onOpen: i,
    onStar: r,
    onRename: s,
    onDelete: l,
  }) {
    let o = "folder" === e.kind;
    return (0, t.jsxs)("article", {
      className: (0, N.cn)(
        "relative min-w-0",
        n
          ? "flex items-center gap-3 border-b border-border/60 py-3"
          : "rounded-2xl border border-border/60 bg-background p-4",
      ),
      children: [
        (0, t.jsxs)("div", {
          className: (0, N.cn)(
            "relative min-w-0 text-left has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
            n
              ? "flex flex-1 items-center gap-3 rounded-full"
              : "block w-full rounded-xl",
          ),
          children: [
            n || o
              ? (0, t.jsx)("span", {
                  className: (0, N.cn)(
                    "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted",
                    !n && "mb-4",
                  ),
                  children: (0, t.jsx)(B, { entry: e }),
                })
              : (0, t.jsx)("div", {
                  className:
                    "mb-4 flex h-32 items-center justify-center overflow-hidden rounded-xl bg-muted/50",
                  children:
                    e.mimeType?.startsWith("image/") && e.sourceUrl
                      ? (0, t.jsx)("img", {
                          src: e.sourceUrl,
                          alt: "",
                          className: "size-full object-cover",
                        })
                      : e.content
                        ? (0, t.jsxs)("div", {
                            "aria-hidden": "true",
                            className:
                              "h-24 w-4/5 overflow-hidden rounded-lg bg-background p-3 text-xs leading-5 text-muted-foreground",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "mb-2 block h-1 w-8 rounded-full bg-accent/40",
                              }),
                              (0, t.jsx)("p", {
                                className: "whitespace-pre-wrap",
                                children: e.content.slice(0, 220),
                              }),
                            ],
                          })
                        : (0, t.jsx)("span", {
                            className:
                              "flex size-12 items-center justify-center rounded-full bg-background",
                            children: (0, t.jsx)(B, { entry: e }),
                          }),
                }),
            (0, t.jsxs)("div", {
              className: (0, N.cn)("min-w-0", !n && "pr-8"),
              children: [
                (0, t.jsx)("h3", {
                  title: e.name,
                  className: (0, N.cn)(
                    "truncate font-medium",
                    "text-xl font-medium",
                  ),
                  children: e.name,
                }),
                (0, t.jsx)("p", {
                  className: "mt-1 text-xs text-muted-foreground",
                  children: o
                    ? `${a} ${1 === a ? "item" : "items"}`
                    : F(e.size),
                }),
              ],
            }),
            (0, t.jsx)(x.Button, {
              variant: "plain",
              type: "button",
              "aria-label": `Open ${e.name}`,
              onClick: i,
              whileHover: void 0,
              whileTap: void 0,
              className:
                "absolute inset-0 size-full cursor-pointer outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
            }),
          ],
        }),
        e.starred &&
          (0, t.jsx)(L.Star, {
            className: (0, N.cn)(
              "size-3.5 shrink-0 fill-current text-muted-foreground",
              !n && "absolute right-5 top-5",
            ),
            "aria-label": "Starred",
          }),
        (0, t.jsxs)($.AnimatedDropdown, {
          children: [
            (0, t.jsx)($.AnimatedDropdownTrigger, {
              asChild: !0,
              children: (0, t.jsx)(x.Button, {
                variant: "ghost",
                size: "icon",
                "aria-label": `Actions for ${e.name}`,
                className: (0, N.cn)(
                  "size-9 shrink-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                  !n && "absolute bottom-3 right-2 rounded-full h-9",
                ),
                children: (0, t.jsx)(I.MoreHorizontal, { className: "size-4" }),
              }),
            }),
            (0, t.jsxs)($.AnimatedDropdownContent, {
              align: "end",
              className: "w-48 rounded-2xl shadow-none",
              children: [
                (0, t.jsxs)($.AnimatedDropdownItem, {
                  onSelect: i,
                  children: ["Open ", o ? "folder" : "preview"],
                }),
                (0, t.jsxs)($.AnimatedDropdownItem, {
                  onSelect: r,
                  children: [
                    (0, t.jsx)(L.Star, { className: "size-4" }),
                    e.starred ? "Unstar" : "Add to starred",
                  ],
                }),
                (0, t.jsxs)($.AnimatedDropdownItem, {
                  onSelect: s,
                  children: [
                    (0, t.jsx)(D.Pencil, { className: "size-4" }),
                    "Rename",
                  ],
                }),
                (0, t.jsxs)($.AnimatedDropdownItem, {
                  onSelect: l,
                  destructive: !0,
                  children: [
                    (0, t.jsx)(R.Trash2, { className: "size-4" }),
                    "Delete",
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var O = e.i(762368),
    H = e.i(18643);
  function W({ dialog: e, onClose: n, onSave: a }) {
    let [i, r] = (0, p.useState)("rename" === e.mode ? e.entry.name : ""),
      [s, l] = (0, p.useState)(""),
      o = "new-folder" !== e.mode ? e.entry : null,
      d = "preview" === e.mode;
    return (0, t.jsxs)(H.AnimatedModal, {
      open: !0,
      onOpenChange: (e) => {
        e || n();
      },
      panelClassName: d
        ? "max-w-2xl rounded-3xl p-5 sm:p-7"
        : "max-w-sm rounded-2xl p-5",
      backdropClassName: "backdrop-blur-sm",
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-start justify-between gap-4",
          children: [
            (0, t.jsxs)("div", {
              className: "min-w-0",
              children: [
                (0, t.jsx)(H.AnimatedModalTitle, {
                  className: "break-words text-xl font-medium",
                  children: d
                    ? o?.name
                    : "rename" === e.mode
                      ? "Rename item"
                      : "New folder",
                }),
                (0, t.jsx)(H.AnimatedModalDescription, {
                  className: "mt-2 text-sm text-muted-foreground",
                  children:
                    d && o
                      ? `${F(o.size)} \xb7 File preview`
                      : "Give it a name that’s easy to find.",
                }),
              ],
            }),
            (0, t.jsx)(x.Button, {
              size: "icon",
              variant: "ghost",
              onClick: n,
              "aria-label": "Close dialog",
              className:
                "size-9 shrink-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
              children: (0, t.jsx)(m.X, { className: "size-4" }),
            }),
          ],
        }),
        d && o
          ? (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("div", {
                  className:
                    "mt-6 max-h-96 overflow-auto rounded-2xl bg-background p-4",
                  children:
                    o.mimeType?.startsWith("image/") && o.sourceUrl
                      ? (0, t.jsx)("img", {
                          src: o.sourceUrl,
                          alt: o.name,
                          className: "mx-auto max-h-80 object-contain",
                        })
                      : void 0 !== o.content
                        ? (0, t.jsx)("pre", {
                            className:
                              "whitespace-pre-wrap break-words font-mono text-sm leading-6",
                            children: o.content,
                          })
                        : (0, t.jsxs)("div", {
                            className:
                              "flex min-h-48 flex-col items-center justify-center gap-4",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "flex size-12 items-center justify-center rounded-full bg-muted",
                                children: (0, t.jsx)(B, { entry: o }),
                              }),
                              (0, t.jsx)("p", {
                                className: "text-sm text-muted-foreground",
                                children:
                                  "Preview isn’t available for this file type.",
                              }),
                            ],
                          }),
                }),
                (0, t.jsx)("div", {
                  className: "mt-5 flex justify-end",
                  children: (0, t.jsxs)(x.Button, {
                    onClick: function () {
                      if (!o) return;
                      let e = void 0 !== o.content && !o.sourceUrl,
                        t =
                          o.sourceUrl ??
                          (e
                            ? URL.createObjectURL(
                                new Blob([o.content ?? ""], {
                                  type: o.mimeType ?? "text/plain",
                                }),
                              )
                            : null);
                      if (!t) return;
                      let n = document.createElement("a");
                      ((n.href = t),
                        (n.download = o.name),
                        (n.rel = "noopener noreferrer"),
                        (n.target = "_blank"),
                        document.body.appendChild(n),
                        n.click(),
                        n.remove(),
                        e && setTimeout(() => URL.revokeObjectURL(t), 1e3));
                    },
                    disabled: !o.sourceUrl && void 0 === o.content,
                    className:
                      "focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                    children: [
                      (0, t.jsx)(O.Download, { className: "size-4" }),
                      "Download file",
                    ],
                  }),
                }),
              ],
            })
          : (0, t.jsxs)("form", {
              className: "mt-4",
              onSubmit: (e) => {
                e.preventDefault();
                let t = a(i);
                t && l(t);
              },
              children: [
                (0, t.jsx)("label", {
                  className: "text-sm font-medium",
                  htmlFor: "file-entry-name",
                  children: "Name",
                }),
                (0, t.jsx)(g.Input, {
                  id: "file-entry-name",
                  value: i,
                  onChange: (e) => r(e),
                  maxLength: 120,
                  className: "mt-2 w-full",
                  classNames: { input: "px-4 text-sm" },
                }),
                (0, t.jsx)("p", {
                  role: "alert",
                  className: "mt-2 text-xs text-destructive",
                  children: s,
                }),
                (0, t.jsxs)("div", {
                  className: "mt-4 flex justify-end gap-2",
                  children: [
                    (0, t.jsx)(x.Button, {
                      variant: "ghost",
                      onClick: n,
                      type: "button",
                      className: "rounded-full h-9",
                      children: "Cancel",
                    }),
                    (0, t.jsx)(x.Button, {
                      type: "submit",
                      className:
                        "focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                      children:
                        "rename" === e.mode ? "Save name" : "Create folder",
                    }),
                  ],
                }),
              ],
            }),
      ],
    });
  }
  let K = [
    { id: "files", label: "All files" },
    { id: "starred", label: "Starred" },
    { id: "recent", label: "Recent" },
  ];
  function q({ initialEntries: e = T, onEntriesChange: i, className: r }) {
    let [l, S] = (0, p.useState)(() => [...e]),
      z = (0, p.useRef)(l),
      [C, A] = (0, p.useState)(null),
      [M, I] = (0, p.useState)("files"),
      [D, L] = (0, p.useState)(""),
      [R, $] = (0, p.useState)("name"),
      [E, U] = (0, p.useState)("grid"),
      [B, O] = (0, p.useState)(null),
      [H, _] = (0, p.useState)([]),
      [G, Z] = (0, p.useState)(""),
      [X, Q] = (0, p.useState)(!1),
      [Y, J] = (0, p.useState)(!1),
      ee = (0, p.useRef)(null),
      et = (0, p.useRef)(0),
      en = (0, p.useRef)(new Set()),
      ea = (0, p.useRef)(!1),
      ei = (0, p.useRef)(!0),
      er = (0, p.useId)(),
      es = (0, h.useReducedMotion)();
    function el(e) {
      ((z.current = e), S(e), i?.(e));
    }
    function eo(e) {
      (A(e), I("files"), L(""));
    }
    (0, p.useEffect)(
      () => (
        (ei.current = !0),
        () => {
          for (let e of ((ei.current = !1), en.current)) URL.revokeObjectURL(e);
          en.current.clear();
        }
      ),
      [],
    );
    let ed = [],
      ec = new Set(),
      eu = C;
    for (; eu && !ec.has(eu);) {
      ec.add(eu);
      let e = l.find((e) => e.id === eu);
      if (!e) break;
      (ed.unshift(e), (eu = e.parentId));
    }
    let em = l
        .filter(
          (e) =>
            ("starred" === M
              ? e.starred
              : "recent" === M
                ? "file" === e.kind
                : e.parentId === C) &&
            e.name.toLowerCase().includes(D.trim().toLowerCase()),
        )
        .sort((e, t) =>
          e.kind !== t.kind
            ? "folder" === e.kind
              ? -1
              : 1
            : "recent" === M || "recent" === R
              ? t.modifiedAt.localeCompare(e.modifiedAt)
              : e.name.localeCompare(t.name),
        ),
      ef = l.filter((e) => "file" === e.kind);
    async function eh(e) {
      if (ea.current) return;
      ((ea.current = !0), Q(!0), Z(""));
      let t = Math.max(0, e.length - 20),
        n = [];
      for (let a of Array.from(e).slice(0, 20)) {
        if (a.size > 0x1900000) {
          t++;
          continue;
        }
        try {
          let e =
            (a.type.startsWith("text/") ||
              /\.(md|csv|json|txt)$/i.test(a.name)) &&
            a.size <= 1048576
              ? await a.text()
              : void 0;
          if (!ei.current) return;
          let t = URL.createObjectURL(a);
          (en.current.add(t),
            n.push({
              id: crypto.randomUUID(),
              parentId: C,
              name: P(a.name, [
                ...z.current.filter((e) => e.parentId === C),
                ...n,
              ]),
              kind: "file",
              size: a.size,
              mimeType: a.type,
              content: e,
              sourceUrl: t,
              modifiedAt: new Date().toISOString(),
            }));
        } catch {
          t++;
        }
      }
      if (ei.current) {
        if (n.length) {
          let e =
              C && z.current.some((e) => e.id === C && "folder" === e.kind)
                ? C
                : null,
            t = [...z.current];
          for (let a of n)
            t.push({
              ...a,
              parentId: e,
              name: P(
                a.name,
                t.filter((t) => t.parentId === e),
              ),
            });
          (el(t), eo(e));
        }
        (Z(
          `${n.length} ${1 === n.length ? "file" : "files"} added locally.${t ? ` ${t} skipped; limit 20 files, 25 MB each.` : ""}`,
        ),
          (ea.current = !1),
          Q(!1));
      }
    }
    return (0, t.jsx)("section", {
      className: (0, N.cn)(
        "w-full bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16",
        r,
      ),
      children: (0, t.jsxs)("div", {
        className: "mx-auto max-w-6xl",
        children: [
          (0, t.jsxs)("header", {
            className: "flex flex-wrap items-start justify-between gap-5",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("p", {
                    className: "text-sm text-muted-foreground",
                    children: "Your workspace, organized",
                  }),
                  (0, t.jsx)("h2", {
                    className: "mt-3 tracking-tight text-xl font-medium",
                    children: "Files",
                  }),
                  (0, t.jsx)("p", {
                    className: "mt-3 text-sm text-muted-foreground",
                    children: "A home for the work you want to keep close.",
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "flex gap-2",
                children: [
                  (0, t.jsxs)(x.Button, {
                    variant: "outline",
                    disabled: X,
                    onClick: () => O({ mode: "new-folder" }),
                    className:
                      "focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                    children: [
                      (0, t.jsx)(a.FolderPlus, { className: "size-4" }),
                      "New folder",
                    ],
                  }),
                  (0, t.jsxs)(x.Button, {
                    disabled: X,
                    onClick: () => ee.current?.click(),
                    className:
                      "focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                    children: [
                      (0, t.jsx)(u.Upload, { className: "size-4" }),
                      X ? "Adding files…" : "Upload files",
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("input", {
            ref: ee,
            type: "file",
            multiple: !0,
            "aria-label": "Upload files",
            className: "hidden",
            onChange: (e) => {
              (e.target.files && eh(e.target.files), (e.target.value = ""));
            },
          }),
          (0, t.jsxs)("div", {
            className: "mt-8 flex flex-wrap items-center justify-between gap-4",
            children: [
              (0, t.jsx)(v.Tabs, {
                value: M,
                onValueChange: (e) => {
                  (I(e), L(""));
                },
                variant: "underline",
                children: (0, t.jsx)(v.TabsList, {
                  "aria-label": "File views",
                  className: "gap-4",
                  children: K.map((e, n) =>
                    (0, t.jsx)(
                      v.TabsTrigger,
                      {
                        id: `${er}-${e.id}`,
                        value: e.id,
                        "aria-controls": `${er}-content`,
                        tabIndex: M === e.id ? 0 : -1,
                        className:
                          "h-9 min-h-9 rounded-full focus-visible:ring-2 focus-visible:ring-ring",
                        onKeyDown: (e) => {
                          let t = n;
                          if ("ArrowRight" === e.key) t = (n + 1) % K.length;
                          else if ("ArrowLeft" === e.key)
                            t = (n - 1 + K.length) % K.length;
                          else if ("Home" === e.key) t = 0;
                          else {
                            if ("End" !== e.key) return;
                            t = K.length - 1;
                          }
                          (e.preventDefault(),
                            I(K[t].id),
                            L(""),
                            document
                              .getElementById(`${er}-${K[t].id}`)
                              ?.focus());
                        },
                        children: e.label,
                      },
                      e.id,
                    ),
                  ),
                }),
              }),
              (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  (0, t.jsx)(g.Input, {
                    rightIcon:
                      D &&
                      (0, t.jsx)(x.Button, {
                        variant: "plain",
                        type: "button",
                        onClick: () => L(""),
                        "aria-label": "Clear search",
                        className:
                          "absolute right-2 top-2 flex size-6 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ring",
                        children: (0, t.jsx)(m.X, { className: "size-3" }),
                      }),
                    leftIcon: (0, t.jsx)(c.Search, {
                      "aria-hidden": !0,
                      className: "size-4",
                    }),
                    value: D,
                    onChange: (e) => L(e),
                    "aria-label": "Search files",
                    placeholder: "Search files…",
                    className: "w-48 sm:w-56",
                    classNames: { input: "pl-9 pr-8 text-sm" },
                  }),
                  (0, t.jsx)("div", {
                    className: "flex rounded-full bg-muted/60 p-1",
                    children: [
                      { id: "grid", icon: s },
                      { id: "list", icon: d.List },
                    ].map(({ id: e, icon: n }) =>
                      (0, t.jsx)(
                        x.Button,
                        {
                          size: "icon",
                          variant: "ghost",
                          "aria-label": `${e} view`,
                          "aria-pressed": E === e,
                          onClick: () => U(e),
                          className: (0, N.cn)(
                            "size-9 focus-visible:ring-2 focus-visible:ring-ring rounded-full h-9",
                            E === e &&
                              "bg-background text-foreground rounded-full h-9",
                          ),
                          children: (0, t.jsx)(n, { className: "size-4" }),
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "mt-6 flex flex-wrap items-center justify-between gap-3",
            children: [
              (0, t.jsxs)("nav", {
                "aria-label": "Folder path",
                className: "flex min-w-0 flex-wrap items-center gap-1 text-sm",
                children: [
                  (0, t.jsx)(x.Button, {
                    variant: "ghost",
                    onClick: () => eo(null),
                    className: "px-2 text-sm rounded-full h-9",
                    children: "My files",
                  }),
                  "files" === M &&
                    ed.map((e) =>
                      (0, t.jsxs)(
                        "span",
                        {
                          className: "flex min-w-0 items-center gap-1",
                          children: [
                            (0, t.jsx)(n.ChevronRight, {
                              className: "size-3.5 text-muted-foreground",
                            }),
                            (0, t.jsx)(x.Button, {
                              variant: "ghost",
                              onClick: () => eo(e.id),
                              className: "max-w-48 px-2 rounded-full h-9",
                              children: (0, t.jsx)("span", {
                                className: "truncate",
                                children: e.name,
                              }),
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                ],
              }),
              (0, t.jsxs)(b.AnimatedSelect, {
                value: "recent" === M ? "recent" : R,
                disabled: "recent" === M,
                onValueChange: $,
                children: [
                  (0, t.jsx)(w.AnimatedSelectTrigger, {
                    "aria-label": "Sort files",
                    className: "w-auto min-w-40",
                  }),
                  (0, t.jsxs)(y.AnimatedSelectContent, {
                    align: "end",
                    minWidth: 192,
                    children: [
                      (0, t.jsx)(j.AnimatedSelectItem, {
                        value: "name",
                        children: "Name: A to Z",
                      }),
                      (0, t.jsx)(j.AnimatedSelectItem, {
                        value: "recent",
                        children: "Last modified",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            role: "tabpanel",
            id: `${er}-content`,
            "aria-labelledby": `${er}-${M}`,
            onDragEnter: (e) => {
              e.dataTransfer.types.includes("Files") &&
                (e.preventDefault(), et.current++, J(!0));
            },
            onDragOver: (e) => {
              e.dataTransfer.types.includes("Files") && e.preventDefault();
            },
            onDragLeave: () => {
              ((et.current = Math.max(0, et.current - 1)), et.current || J(!1));
            },
            onDrop: (e) => {
              (e.preventDefault(),
                (et.current = 0),
                J(!1),
                eh(e.dataTransfer.files));
            },
            className: (0, N.cn)(
              "relative mt-4 min-h-80 rounded-2xl",
              Y && "ring-2 ring-accent ring-offset-4 ring-offset-background",
            ),
            children: [
              (0, t.jsx)("div", {
                className: "space-y-8",
                children: [
                  {
                    label: "Folder",
                    items: em.filter((e) => "folder" === e.kind),
                  },
                  {
                    label: "Files",
                    items: em.filter((e) => "file" === e.kind),
                  },
                ]
                  .filter((e) => e.items.length > 0)
                  .map((e) =>
                    (0, t.jsxs)(
                      "section",
                      {
                        "aria-label": e.label,
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "mb-4 text-muted-foreground text-xl font-medium",
                            children: e.label,
                          }),
                          (0, t.jsx)("div", {
                            className:
                              "grid" === E
                                ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                                : "space-y-1",
                            children: e.items.map((e) =>
                              (0, t.jsx)(
                                f.motion.div,
                                {
                                  initial: !es && { opacity: 0, y: 5 },
                                  animate: { opacity: 1, y: 0 },
                                  transition: {
                                    duration: 0.18 * !es,
                                    ease: k.EASE_OUT,
                                  },
                                  children: (0, t.jsx)(V, {
                                    entry: e,
                                    list: "list" === E,
                                    childCount: l.filter(
                                      (t) => t.parentId === e.id,
                                    ).length,
                                    onOpen: () =>
                                      "folder" === e.kind
                                        ? eo(e.id)
                                        : O({ mode: "preview", entry: e }),
                                    onStar: () =>
                                      el(
                                        z.current.map((t) =>
                                          t.id === e.id
                                            ? { ...t, starred: !t.starred }
                                            : t,
                                        ),
                                      ),
                                    onRename: () =>
                                      O({ mode: "rename", entry: e }),
                                    onDelete: () =>
                                      (function (e) {
                                        let t = new Set([e.id]),
                                          n = !0;
                                        for (; n;)
                                          for (let e of ((n = !1), z.current))
                                            e.parentId &&
                                              t.has(e.parentId) &&
                                              !t.has(e.id) &&
                                              (t.add(e.id), (n = !0));
                                        let a = z.current.filter((e) =>
                                          t.has(e.id),
                                        );
                                        (_(a),
                                          el(
                                            z.current.filter(
                                              (e) => !t.has(e.id),
                                            ),
                                          ),
                                          Z(
                                            `${e.name} deleted${a.length > 1 ? ` with ${a.length - 1} nested items` : ""}.`,
                                          ));
                                      })(e),
                                  }),
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      },
                      e.label,
                    ),
                  ),
              }),
              !em.length &&
                (0, t.jsxs)("div", {
                  className:
                    "flex min-h-80 flex-col items-center justify-center text-center",
                  children: [
                    (0, t.jsx)("span", {
                      className:
                        "flex size-12 items-center justify-center rounded-full bg-muted",
                      children: (0, t.jsx)(c.Search, { className: "size-5" }),
                    }),
                    (0, t.jsx)("h3", {
                      className: "mt-4 text-xl font-medium",
                      children: D
                        ? "No matching files"
                        : "starred" === M
                          ? "Keep your favorites close"
                          : "A fresh space for your files",
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-2 text-sm text-muted-foreground",
                      children: D
                        ? "Try a different name or clear your search."
                        : "starred" === M
                          ? "Star a file or folder from its action menu."
                          : "Drop files here or use Upload files to get started.",
                    }),
                  ],
                }),
              Y &&
                (0, t.jsxs)("div", {
                  className:
                    "pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-background/95",
                  children: [
                    (0, t.jsx)(u.Upload, {
                      className: "size-8 text-muted-foreground",
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-4 text-xl font-medium",
                      children: "Drop files to add them",
                    }),
                    (0, t.jsx)("p", {
                      className: "mt-2 text-sm text-muted-foreground",
                      children: "Up to 20 files · 25 MB each",
                    }),
                  ],
                }),
            ],
          }),
          (0, t.jsxs)("footer", {
            className:
              "mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground",
            children: [
              (0, t.jsxs)("span", {
                className: "inline-flex items-center gap-2",
                children: [
                  (0, t.jsx)(o, { className: "size-3.5" }),
                  ef.length,
                  " files ·",
                  " ",
                  F(ef.reduce((e, t) => e + t.size, 0)),
                ],
              }),
              (0, t.jsx)("span", {
                children: "Files stay in this browser session.",
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "mt-3 flex min-h-9 items-center gap-3",
            children: [
              (0, t.jsx)("output", {
                className: "text-sm text-muted-foreground",
                children: G,
              }),
              H.length > 0 &&
                (0, t.jsx)(x.Button, {
                  variant: "ghost",
                  className: "text-sm rounded-full h-9",
                  onClick: () => {
                    let e = new Set(z.current.map((e) => e.id)),
                      t = new Set([...e, ...H.map((e) => e.id)]),
                      n = [...z.current];
                    for (let a of H) {
                      if (e.has(a.id)) continue;
                      let i =
                        a.parentId && t.has(a.parentId) ? a.parentId : null;
                      n.push({
                        ...a,
                        parentId: i,
                        name: P(
                          a.name,
                          n.filter((e) => e.parentId === i),
                        ),
                      });
                    }
                    (el(n), _([]), Z("Deleted items restored."));
                  },
                  children: "Undo delete",
                }),
            ],
          }),
          B &&
            (0, t.jsx)(
              W,
              {
                dialog: B,
                onClose: () => O(null),
                onSave: function (e) {
                  let t = e.trim();
                  if (
                    !t ||
                    t.includes("/") ||
                    t.includes("\\") ||
                    Array.from(t).some((e) => 32 > e.charCodeAt(0))
                  )
                    return "Enter a name without slashes or control characters.";
                  let n = B?.mode === "rename" ? B.entry : null,
                    a = n ? n.parentId : C;
                  return z.current.some(
                    (e) =>
                      e.parentId === a &&
                      e.id !== n?.id &&
                      e.name.toLowerCase() === t.toLowerCase(),
                  )
                    ? "There’s already an item with that name here."
                    : (n
                        ? el(
                            z.current.map((e) =>
                              e.id === n.id
                                ? {
                                    ...e,
                                    name: t,
                                    modifiedAt: new Date().toISOString(),
                                  }
                                : e,
                            ),
                          )
                        : (el([
                            ...z.current,
                            {
                              id: crypto.randomUUID(),
                              parentId: a,
                              name: t,
                              kind: "folder",
                              size: 0,
                              modifiedAt: new Date().toISOString(),
                            },
                          ]),
                          I("files"),
                          L("")),
                      O(null),
                      Z(n ? "Name updated." : "Folder created."),
                      null);
                },
              },
              "new-folder" === B.mode
                ? "new-folder"
                : `${B.mode}-${B.entry.id}`,
            ),
        ],
      }),
    });
  }
  e.s(
    [
      "FileManagerPreview",
      0,
      function () {
        return (0, t.jsx)(q, {});
      },
    ],
    877994,
  );
}
