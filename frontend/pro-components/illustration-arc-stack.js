// Module 863418
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(427430),
    i = e.i(818998);
  e.i(884327);
  var d = e.i(576313);
  let s = [
    {
      id: "illustration-1",
      name: "Illustration 1",
      installSlug: "illustration-arc-stack-1",
      Preview: e.i(728159).ArcStackImages,
    },
    {
      id: "illustration-2",
      name: "Illustration 2",
      installSlug: "illustration-arc-stack-2",
      Preview: d.ArcStackConnectors,
    },
  ];
  e.s([
    "ArcStackPreview",
    0,
    function () {
      return (0, t.jsx)("div", {
        className: "grid w-full gap-x-5 gap-y-8 sm:grid-cols-2",
        children: s.map(({ id: e, installSlug: d, name: s, Preview: l }) =>
          (0, t.jsxs)(
            "section",
            {
              className: "min-w-0",
              children: [
                (0, t.jsx)(l, { className: "w-full rounded-2xl" }),
                (0, t.jsxs)("div", {
                  className: "min-w-0 px-1 pt-3",
                  children: [
                    (0, t.jsx)(a.IllustrationVariantLabel, {
                      installSlug: d,
                      name: s,
                    }),
                    (0, t.jsx)(i.InstallCommand, { slug: d }),
                  ],
                }),
              ],
            },
            e,
          ),
        ),
      });
    },
  ]);
}
