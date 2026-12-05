// Module 664914
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(271645),
    o = e.i(748456),
    r = e.i(593285),
    l = e.i(603698),
    a = e.i(647163);
  let s = (0, i.forwardRef)(function (
    { preset: e, paused: i = !1, className: s },
    n,
  ) {
    return (0, t.jsx)(r.StudioRenderer, {
      ref: n,
      media: null,
      generator: e.generator,
      colors: e.colors,
      settings: { ...l.DEFAULT_STUDIO_SETTINGS, ...e.settings },
      activeEffects: e.activeEffects ?? o.DEFAULT_ACTIVE_EFFECTS,
      effectAmounts: { ...o.DEFAULT_EFFECT_AMOUNTS, ...e.effectAmounts },
      pixelSettings: { ...o.DEFAULT_PIXEL_SETTINGS, ...e.pixelSettings },
      ditherAlgorithm: e.ditherAlgorithm ?? "bayer4",
      animation: { ...o.DEFAULT_ANIMATION, ...e.animation },
      effectsVisible: !0,
      paused: i,
      className: (0, a.cn)("absolute inset-0", s),
    });
  });
  s.displayName = "StudioBackground";
  let n = {
    version: 3,
    generator: "mesh-gradient",
    colors: ["#07101a", "#176b87", "#f3d7a2"],
    settings: {
      speed: 24,
      scale: 54,
      detail: 68,
      distortion: 46,
      glow: 48,
      grain: 12,
      contrast: 108,
    },
  };
  e.s(
    [
      "StudioBackgroundPreview",
      0,
      function () {
        return (0, t.jsx)("div", {
          className:
            "relative h-[min(65vh,32rem)] min-h-80 w-full overflow-hidden rounded-2xl bg-black",
          children: (0, t.jsx)(s, { preset: n }),
        });
      },
    ],
    664914,
  );
}
