// Module 214292
{
  ("use strict");
  var a = e.i(843476),
    t = e.i(456420);
  let i = {
    name: "frame",
    size: 24,
    node: [
      ["line", { x1: "22", x2: "2", y1: "6", y2: "6", key: "15w7dq" }],
      ["line", { x1: "22", x2: "2", y1: "18", y2: "18", key: "1ip48p" }],
      ["line", { x1: "6", x2: "6", y1: "2", y2: "22", key: "a2lnyx" }],
      ["line", { x1: "18", x2: "18", y1: "2", y2: "22", key: "8vb6jd" }],
    ],
  };
  i.node;
  let n = (0, t.default)(i),
    l = {
      name: "hand",
      size: 24,
      node: [
        ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1fvzgz" }],
        [
          "path",
          { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "1kc0my" },
        ],
        [
          "path",
          { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8", key: "10h0bg" },
        ],
        [
          "path",
          {
            d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
            key: "1s1gnw",
          },
        ],
      ],
    };
  l.node;
  let s = (0, t.default)(l);
  var r = e.i(615227),
    o = e.i(701679),
    c = e.i(505311),
    d = e.i(341987);
  let h = {
    name: "type",
    size: 24,
    node: [
      ["path", { d: "M12 4v16", key: "1654pz" }],
      ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
      ["path", { d: "M9 20h6", key: "s66wpe" }],
    ],
  };
  h.node;
  let u = (0, t.default)(h);
  var y = e.i(271645),
    p = e.i(824524);
  e.i(422626);
  var x = e.i(332021),
    m = e.i(647163);
  let k = [
    { id: "select", label: "Move", shortcut: "V", icon: o.MousePointer2 },
    { id: "hand", label: "Pan the canvas", shortcut: "H", icon: s },
    { id: "frame", label: "Frame", shortcut: "F", icon: n },
    { id: "pen", label: "Pen", shortcut: "P", icon: c.PenTool },
    { id: "text", label: "Text", shortcut: "T", icon: u },
    {
      id: "comment",
      label: "Leave a comment",
      shortcut: "C",
      icon: r.MessageCircle,
    },
  ];
  function b({ label: e, shortcut: t }) {
    return (0, a.jsxs)("span", {
      className: "inline-flex items-center gap-2 whitespace-nowrap",
      children: [
        e,
        (0, a.jsx)("kbd", {
          className:
            "rounded-full bg-background/15 px-1.5 font-mono text-background/70 text-xs",
          children: t,
        }),
      ],
    });
  }
  e.s(
    [
      "MorphicTooltipPreview",
      0,
      function () {
        let [e, t] = (0, y.useState)("select");
        return (0, a.jsx)(x.MorphicTooltipProvider, {
          children: (0, a.jsxs)("div", {
            className:
              "flex items-center gap-1 rounded-full border border-border bg-background p-1",
            children: [
              k.map(({ id: i, label: n, shortcut: l, icon: s }) =>
                (0, a.jsx)(
                  x.MorphicTooltip,
                  {
                    content: (0, a.jsx)(b, { label: n, shortcut: l }),
                    children: (0, a.jsx)(p.Button, {
                      variant: "ghost",
                      size: "icon",
                      "aria-label": n,
                      "aria-pressed": e === i,
                      "aria-keyshortcuts": l,
                      onClick: () => t(i),
                      className: (0, m.cn)(
                        "size-9",
                        e === i && "bg-muted text-foreground hover:bg-muted",
                      ),
                      children: (0, a.jsx)(s, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    }),
                  },
                  i,
                ),
              ),
              (0, a.jsx)("span", {
                "aria-hidden": "true",
                className: "mx-1 h-5 w-px bg-border",
              }),
              (0, a.jsx)(x.MorphicTooltip, {
                content: "Share with your team",
                children: (0, a.jsxs)(p.Button, {
                  size: "sm",
                  className: "h-9 gap-1.5 px-4 text-sm",
                  children: [
                    (0, a.jsx)(d.Share2, {
                      className: "size-3.5",
                      "aria-hidden": "true",
                    }),
                    "Share",
                  ],
                }),
              }),
            ],
          }),
        });
      },
    ],
    214292,
  );
}
