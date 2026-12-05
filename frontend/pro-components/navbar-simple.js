// Module 287613
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(271645);
  e.i(571535);
  var s = e.i(469705);
  e.s([
    "NavbarSimplePreview",
    0,
    function () {
      let e = (0, r.useRef)(null);
      return (0, t.jsxs)("div", {
        ref: e,
        className: "relative h-[28rem] w-full overflow-y-auto bg-background",
        children: [
          (0, t.jsx)(s.NavbarSimple, { scrollContainerRef: e }),
          (0, t.jsxs)("div", {
            className: "mx-auto max-w-4xl px-6 pt-20 pb-12",
            children: [
              (0, t.jsx)("p", {
                className:
                  "font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]",
                children: "Product workspace",
              }),
              (0, t.jsx)("h2", {
                className:
                  "mt-3 max-w-xl font-semibold text-3xl text-foreground tracking-tight sm:text-4xl",
                children: "A simple header that stays out of the way.",
              }),
              (0, t.jsx)("p", {
                className:
                  "mt-4 max-w-lg text-muted-foreground text-sm leading-6",
                children:
                  "Scroll this preview to see the transparent navigation settle into a lightly blurred surface.",
              }),
              (0, t.jsx)("div", {
                className: "mt-12 grid gap-3 sm:grid-cols-3",
                children: [
                  "Overview",
                  "Activity",
                  "Members",
                  "Automations",
                  "Reports",
                  "Settings",
                ].map((e) =>
                  (0, t.jsx)(
                    "div",
                    {
                      className:
                        "flex h-24 items-end rounded-xl border border-border/45 p-4 text-muted-foreground text-xs",
                      children: e,
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      });
    },
  ]);
}
