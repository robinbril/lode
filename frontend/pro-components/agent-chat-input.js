// Module 509122
{
  ("use strict");
  var a = e.i(843476),
    t = e.i(452330),
    s = e.i(456420);
  let i = {
    name: "file-search",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6",
        },
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["circle", { cx: "11.5", cy: "14.5", r: "2.5", key: "1bq0ko" }],
      ["path", { d: "M13.3 16.3 15 18", key: "2quom7" }],
    ],
  };
  i.node;
  let d = (0, s.default)(i);
  var n = e.i(269846),
    l = e.i(927735),
    o = e.i(271645);
  e.i(346631);
  var r = e.i(908950),
    c = e.i(240669);
  let h = [
      {
        id: "code-review",
        label: "Code review",
        description: "Review unstaged changes or compare against a branch",
        icon: (0, a.jsx)(t.Code2, { className: "size-4" }),
      },
      {
        id: "context",
        label: "Context scan",
        description: "Read files, docs, and recent project changes",
        icon: (0, a.jsx)(d, { className: "size-4" }),
      },
      {
        id: "fork",
        label: "Fork plan",
        description: "Create a branch-safe implementation plan",
        icon: (0, a.jsx)(n.GitBranch, { className: "size-4" }),
      },
      {
        id: "feedback",
        label: "Feedback",
        description: "Turn notes into targeted code changes",
        icon: (0, a.jsx)(l.MessageSquareText, { className: "size-4" }),
      },
    ],
    p = [
      {
        id: "gpt-5.5",
        label: "GPT-5.5",
        description: "Best for deep agent work",
      },
      {
        id: "gpt-5.5-mini",
        label: "GPT-5.5 Mini",
        description: "Fast everyday edits",
      },
      {
        id: "claude-sonnet",
        label: "Claude Sonnet",
        description: "Long-context review",
      },
    ],
    u = [{ id: "research", text: "research" }];
  e.s(
    [
      "AgentChatInputPreview",
      0,
      function () {
        let [e, t] = (0, o.useState)(""),
          [s, i] = (0, o.useState)("ready");
        return (0, a.jsx)("div", {
          className:
            "flex min-h-[18rem] w-full max-w-3xl flex-col justify-end px-4",
          children: (0, a.jsx)(r.AgentChatInput, {
            slots: {
              input: (0, a.jsx)(c.AgentComposerInput, {}),
              toolbar: (0, a.jsx)(c.AgentComposerToolbar, {}),
              attachments: (0, a.jsx)(c.AgentComposerAttachments, {}),
            },
            value: e,
            onValueChange: t,
            status: s,
            onSubmit: function (e) {
              (console.info("Agent chat input submitted", e),
                i("submitted"),
                window.setTimeout(() => {
                  i("streaming");
                }, 500),
                window.setTimeout(() => {
                  i("ready");
                }, 1800));
            },
            onStop: () => i("ready"),
            models: p,
            skills: h,
            defaultQueuedMessages: u,
            onQueuedMessageSteer: () => {},
            onQueuedMessageEdit: () => {},
            placeholder: "Ask for follow-up changes",
            className: "max-w-full text-base [&_button]:text-sm",
            classNames: {
              textarea: "min-h-16 !text-base leading-6",
              toolbar: "[&_button]:text-base",
            },
          }),
        });
      },
    ],
    509122,
  );
}
