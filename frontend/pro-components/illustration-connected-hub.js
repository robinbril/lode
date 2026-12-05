// Module 959976
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(427430),
    i = e.i(818998);
  e.i(884327);
  var d = e.i(422265),
    l = e.i(460045),
    s = e.i(404251),
    r = e.i(172336);
  let n = [
    {
      id: "illustration-1",
      name: "Illustration 1",
      installSlug: "illustration-connected-hub-1",
      Preview: d.ConnectedHub,
    },
    {
      id: "illustration-2",
      name: "Illustration 2",
      installSlug: "illustration-connected-hub-2",
      Preview: r.ConnectedHubTwo,
    },
    {
      id: "illustration-3",
      name: "Illustration 3",
      installSlug: "illustration-connected-hub-3",
      Preview: s.ConnectedHubThree,
    },
    {
      id: "illustration-4",
      name: "Illustration 4",
      installSlug: "illustration-connected-hub-4",
      Preview: l.ConnectedHubFour,
    },
  ];
  e.s([
    "ConnectedHubPreview",
    0,
    function () {
      return (0, t.jsx)("div", {
        className: "grid w-full gap-x-5 gap-y-8 sm:grid-cols-2",
        children: n.map(({ id: e, installSlug: d, name: l, Preview: s }) =>
          (0, t.jsxs)(
            "section",
            {
              className: "min-w-0",
              children: [
                (0, t.jsx)(s, { className: "w-full rounded-2xl" }),
                (0, t.jsxs)("div", {
                  className: "min-w-0 px-1 pt-3",
                  children: [
                    (0, t.jsx)(a.IllustrationVariantLabel, {
                      installSlug: d,
                      name: l,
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
