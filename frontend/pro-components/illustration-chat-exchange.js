// Module 670811
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(427430),
    i = e.i(818998);
  e.i(884327);
  var d = e.i(28234),
    l = e.i(526171),
    s = e.i(242184);
  let r = [
    {
      id: "illustration-1",
      name: "Illustration 1",
      installSlug: "illustration-chat-exchange",
      Preview: l.ChatExchange,
    },
    {
      id: "illustration-2",
      name: "Illustration 2",
      installSlug: "illustration-ai-composer",
      Preview: d.AiComposer,
    },
    {
      id: "illustration-3",
      name: "Illustration 3",
      installSlug: "illustration-prompt-roller",
      Preview: s.PromptRoller,
    },
  ];
  e.s([
    "ChatExchangePreview",
    0,
    function () {
      return (0, t.jsx)("div", {
        className: "grid w-full gap-x-5 gap-y-8 sm:grid-cols-2",
        children: r.map(({ id: e, installSlug: d, name: l, Preview: s }) =>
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
