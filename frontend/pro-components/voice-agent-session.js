// Module 894965
{
  ("use strict");
  var t = e.i(843476),
    i = e.i(271645),
    n = e.i(510008),
    a = e.i(647163),
    r = e.i(468752);
  function o({
    title: e = "Voice assistant",
    status: s,
    muted: l = !1,
    activity: c,
    analyser: d,
    colors: u = r.SESSION_COLORS,
    orbOptions: m,
    orb: h,
    surface: f = "card",
    showTranscript: p = !0,
    transcript: g,
    error: v,
    onStart: x,
    onEnd: b,
    onMutedChange: y,
    className: w,
  }) {
    let M = (0, i.useId)(),
      j =
        "error" === s
          ? v || "Connection failed. Try again when you’re ready."
          : g ||
            ("idle" === s
              ? "Start a conversation with your agent."
              : "ended" === s
                ? "You can start another conversation anytime."
                : "listening" === s && l
                  ? "Unmute when you’re ready to continue."
                  : "");
    return (0, t.jsxs)("section", {
      "aria-labelledby": M,
      "data-slot": "voice-agent-session",
      "data-status": s,
      className: (0, a.cn)(
        "w-full max-w-md rounded-3xl p-6 text-foreground sm:p-8",
        "card" === f ? "border border-border bg-background" : "bg-transparent",
        w,
      ),
      children: [
        (0, t.jsxs)("header", {
          className: "flex items-center justify-between gap-4",
          children: [
            (0, t.jsx)("h2", {
              id: M,
              className: "text-xl font-medium",
              children: e,
            }),
            (0, t.jsx)(n.AudioLines, {
              "aria-hidden": "true",
              className: "size-4 text-muted-foreground",
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "my-6 flex justify-center",
          children: (0, t.jsx)(r.VoiceAgentOrb, {
            status: s,
            muted: l,
            activity: c,
            analyser: d,
            colors: u,
            orbOptions: m,
            orb: h,
          }),
        }),
        (0, t.jsxs)("div", {
          className: "text-center",
          children: [
            (0, t.jsx)(r.VoiceAgentStatusLabel, {
              status: s,
              muted: l,
              className: "block text-base font-medium",
            }),
            (p || "error" === s) &&
              (0, t.jsx)(r.VoiceAgentTranscript, {
                className:
                  "mx-auto mt-2 min-h-12 max-w-xs text-sm leading-relaxed text-muted-foreground",
                children: j,
              }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "mt-6 flex justify-center",
          children: (0, t.jsx)(r.VoiceAgentControls, {
            status: s,
            muted: l,
            onStart: x,
            onEnd: b,
            onMutedChange: y,
          }),
        }),
      ],
    });
  }
  var s = e.i(465900),
    l = e.i(125672);
  e.s(
    [
      "VoiceAgentSessionPreview",
      0,
      function () {
        let e = (0, s.useVoiceAgentDemo)(),
          [n, a] = (0, i.useState)("halo");
        return (0, t.jsxs)("div", {
          className: "flex w-full flex-col items-center gap-4 p-4",
          children: [
            (0, t.jsx)(o, { ...e, orbOptions: { appearance: n } }),
            (0, t.jsx)(l.VoiceAgentPreviewOptions, {
              appearance: n,
              onAppearanceChange: a,
            }),
            (0, t.jsx)("p", {
              className: "text-xs text-muted-foreground",
              children: "Interactive demo · No microphone access",
            }),
          ],
        });
      },
    ],
    894965,
  );
}
