// Module 562947
{
  ("use strict");
  var i = e.i(843476),
    t = e.i(395925),
    s = e.i(271645),
    n = e.i(824524);
  e.i(986378);
  var o = e.i(407490);
  let a = () => new Promise((e) => window.setTimeout(e, 1400));
  e.s([
    "InvoicePreview",
    0,
    function () {
      let [e, l] = (0, s.useState)(0);
      return (0, i.jsxs)("div", {
        className: "flex w-full flex-col items-center gap-4 px-4 py-10",
        children: [
          (0, i.jsx)(o.Invoice, {
            replayKey: e,
            onPay: a,
            onDownload: () => {},
          }),
          (0, i.jsxs)(n.Button, {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: () => l((e) => e + 1),
            className: "h-8 px-3 text-xs",
            children: [
              (0, i.jsx)(t.RotateCcw, {
                className: "size-3.5",
                "aria-hidden": "true",
              }),
              "Replay",
            ],
          }),
        ],
      });
    },
  ]);
}
