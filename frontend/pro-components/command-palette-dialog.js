// Module 431424
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(856423),
    i = e.i(566595),
    s = e.i(271645),
    o = e.i(824524);
  e.i(477644);
  var r = e.i(9150),
    d = e.i(420953),
    l = e.i(989219),
    n = e.i(765190);
  e.s([
    "CommandPaletteDialogPreview",
    0,
    function () {
      let [e, c] = (0, s.useState)("");
      return (0, t.jsxs)("div", {
        className:
          "flex min-h-80 w-full flex-col items-center justify-center gap-3 p-6",
        children: [
          (0, t.jsxs)(d.CommandPalette, {
            items: n.SAMPLE_COMMANDS,
            shortcut: "/",
            defaultRecent: ["projects", "invite"],
            onSelect: (e) => c(e.label),
            children: [
              (0, t.jsxs)(l.CommandPaletteTrigger, {
                className: "w-full max-w-xs",
                children: [
                  (0, t.jsx)(i.Search, {
                    "aria-hidden": !0,
                    className: "size-4 text-muted-foreground",
                  }),
                  (0, t.jsx)("span", {
                    className: "flex-1 text-left text-muted-foreground",
                    children: "Search or jump to…",
                  }),
                  (0, t.jsx)(r.CommandKbd, { keys: ["⌘", "/"] }),
                ],
              }),
              (0, t.jsx)(l.CommandPaletteDialogContent, {
                emptyAction: (0, t.jsxs)(o.Button, {
                  variant: "outline",
                  size: "sm",
                  className: "h-8 px-3 text-xs",
                  children: [
                    (0, t.jsx)(a.BookOpen, {
                      "aria-hidden": !0,
                      className: "size-3.5",
                    }),
                    "Search the docs",
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)("output", {
            className: "min-h-4 text-muted-foreground text-xs",
            children: e ? `Ran: ${e}` : "",
          }),
        ],
      });
    },
  ]);
}
