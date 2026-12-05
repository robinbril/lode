// Module 979592
{
  ("use strict");
  var t = e.i(843476),
    o = e.i(856423),
    a = e.i(456420);
  let s = {
    name: "telescope",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44",
          key: "k4qptu",
        },
      ],
      ["path", { d: "m13.56 11.747 4.332-.924", key: "19l80z" }],
      ["path", { d: "m16 21-3.105-6.21", key: "7oh9d" }],
      [
        "path",
        {
          d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z",
          key: "m7xp4m",
        },
      ],
      ["path", { d: "m6.158 8.633 1.114 4.456", key: "74o979" }],
      ["path", { d: "m8 21 3.105-6.21", key: "1fvxut" }],
      ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }],
    ],
  };
  s.node;
  let n = (0, a.default)(s);
  var i = e.i(271645);
  e.i(346631);
  var r = e.i(272722),
    l = e.i(240669);
  let c = [
    { id: "research", label: "Research", icon: (0, t.jsx)(n, {}) },
    { id: "knowledge", label: "Knowledge", icon: (0, t.jsx)(o.BookOpen, {}) },
  ];
  e.s(
    [
      "AgentChatCreditsPreview",
      0,
      function () {
        let [e, o] = (0, i.useState)("ready"),
          a = (0, i.useRef)([]);
        return (
          (0, i.useEffect)(
            () => () => {
              a.current.forEach((e) => {
                window.clearTimeout(e);
              });
            },
            [],
          ),
          (0, t.jsx)("div", {
            className:
              "flex min-h-[38rem] w-full items-center justify-center px-4 pt-56 pb-14 sm:px-8",
            children: (0, t.jsx)(r.AgentChatCredits, {
              slots: {
                input: (0, t.jsx)(l.AgentComposerInput, {}),
                toolbar: (0, t.jsx)(l.AgentComposerToolbar, {}),
                attachments: (0, t.jsx)(l.AgentComposerAttachments, {}),
              },
              status: e,
              onSubmit: function (e) {
                (console.info("Credits composer submitted", e),
                  a.current.forEach((e) => {
                    window.clearTimeout(e);
                  }),
                  o("streaming"),
                  (a.current = [window.setTimeout(() => o("ready"), 2200)]));
              },
              onStop: () => o("ready"),
              onFilesSelected: () => {},
              onVoiceClick: () => {},
              defaultSearchEnabled: !0,
              sources: c,
              defaultSourceIds: ["research", "knowledge"],
              onUpgradeClick: () => {},
              onDismissClick: () => {},
            }),
          })
        );
      },
    ],
    979592,
  );
}
