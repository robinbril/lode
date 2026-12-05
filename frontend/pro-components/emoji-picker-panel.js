// Module 665358
{
  ("use strict");
  var i = e.i(843476),
    t = e.i(271645);
  e.i(694586);
  var r = e.i(306466);
  e.s([
    "EmojiPickerPanelPreview",
    0,
    function () {
      let [e, s] = (0, t.useState)([]);
      return (0, i.jsxs)("div", {
        className: "flex flex-col items-center gap-4",
        children: [
          (0, i.jsx)("div", {
            className:
              "overflow-hidden rounded-3xl border border-border bg-background",
            children: (0, i.jsx)(r.EmojiPicker, {
              autoFocus: !1,
              onSelect: (e) => s((i) => [...i, e].slice(-12)),
            }),
          }),
          (0, i.jsx)("p", {
            "aria-live": "polite",
            className: "h-7 text-xl tracking-wide",
            children:
              e.join("") ||
              (0, i.jsx)("span", {
                className: "text-sm text-muted-foreground",
                children: "Pick a few emoji",
              }),
          }),
        ],
      });
    },
  ]);
}
