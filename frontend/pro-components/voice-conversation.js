// Module 255093
{
  ("use strict");
  var t = e.i(843476),
    n = e.i(271645),
    i = e.i(510008),
    a = e.i(638292),
    s = e.i(401788),
    r = e.i(928310),
    o = e.i(532181),
    l = e.i(676662),
    d = e.i(887652),
    c = e.i(772328),
    u = e.i(591994),
    h = e.i(895420),
    g = e.i(9982),
    m = e.i(824524),
    f = e.i(237581),
    p = e.i(647163);
  let x = {
      idle: "Ready when you are",
      connecting: "Connecting…",
      listening: "Listening to you",
      thinking: "Thinking…",
      speaking: "Speaking",
      ended: "Conversation ended",
      error: "Unable to connect",
    },
    v = Array.from({ length: 21 }, (e, t) => t);
  function k({ index: e, energy: n, phase: i }) {
    let a = (0, h.useTransform)(() => {
        let t = Math.sin(((e + 1) / (v.length + 1)) * Math.PI),
          a =
            0.65 +
            0.22 * Math.sin(i.get() - 0.42 * e) +
            0.13 * Math.sin(0.63 * i.get() + 0.31 * e);
        return n.get() * (8 + 27 * t) * a;
      }),
      s = (0, h.useTransform)(a, (e) => 44 - e),
      r = (0, h.useTransform)(a, (e) => 44 + e);
    return (0, t.jsx)(o.motion.line, {
      x1: 7 + 10 * e,
      x2: 7 + 10 * e,
      y1: s,
      y2: r,
      stroke: "currentColor",
      strokeWidth: 5,
      strokeLinecap: "round",
    });
  }
  function y({ level: e, audible: i, busy: a }) {
    let s = (0, c.useReducedMotion)(),
      r = (0, u.useSpring)(0, f.SPRING_PANEL),
      o = (0, d.useMotionValue)(0);
    return (
      (0, n.useEffect)(() => {
        let t = i ? e : 0.12 * !!a;
        s ? r.jump(0.15 * (t > 0)) : r.set(t);
      }, [e, i, a, s, r]),
      (0, l.useAnimationFrame)((e, t) => {
        s ||
          (!i && !a && 0.001 > r.get()) ||
          o.set(o.get() + Math.min(t, 40) * (a ? 0.0018 : 0.004));
      }),
      (0, t.jsx)("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 214 88",
        className: "h-22 w-56 overflow-visible text-foreground",
        children: v.map((e) =>
          (0, t.jsx)(k, { index: e, energy: r, phase: o }, e),
        ),
      })
    );
  }
  let M =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  function j({
    status: e,
    muted: o = !1,
    level: l = 0,
    title: d = "Voice conversation",
    transcript: c,
    error: u,
    onStart: h,
    onEnd: f,
    onMutedChange: v,
    className: k,
  }) {
    let b = (0, n.useId)(),
      N = "listening" === e || "thinking" === e || "speaking" === e,
      w = Number.isFinite(l) ? Math.max(0, Math.min(1, l)) : 0,
      C = "speaking" === e || ("listening" === e && !o),
      A = o && "listening" === e ? "Microphone muted" : x[e];
    return (0, t.jsxs)("section", {
      "aria-labelledby": b,
      className: (0, p.cn)(
        "w-full max-w-sm rounded-3xl border border-border bg-background p-5 text-foreground",
        k,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            (0, t.jsx)("h2", {
              id: b,
              className: "text-xl font-medium",
              children: d,
            }),
            (0, t.jsx)(i.AudioLines, {
              className: "size-4 text-muted-foreground",
              "aria-hidden": "true",
            }),
          ],
        }),
        (0, t.jsx)("div", {
          "aria-hidden": "true",
          className: "flex h-28 items-center justify-center gap-1.5",
          children: (0, t.jsx)(y, {
            level: w,
            audible: C,
            busy: "connecting" === e || "thinking" === e,
          }),
        }),
        (0, t.jsxs)("div", {
          className: "text-center",
          children: [
            (0, t.jsx)("output", {
              className: "block text-sm font-medium",
              children: A,
            }),
            (0, t.jsx)("div", {
              className:
                "mt-2 flex min-h-12 items-start justify-center text-sm leading-relaxed text-muted-foreground",
              children:
                "error" === e
                  ? u || "Please try again."
                  : c ||
                    ("idle" === e
                      ? "Talk through an idea, one thought at a time."
                      : "ended" === e
                        ? "Start again whenever you’re ready."
                        : "Take your time. I’m here."),
            }),
          ],
        }),
        (0, t.jsx)("div", {
          className: "mt-4 flex items-center justify-center gap-3",
          children:
            N || "connecting" === e
              ? (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(m.Button, {
                      type: "button",
                      variant: "outline",
                      size: "icon",
                      className: (0, p.cn)("size-9 rounded-full h-9", M),
                      disabled: !N,
                      "aria-label": o ? "Unmute microphone" : "Mute microphone",
                      "aria-pressed": o,
                      onClick: () => v(!o),
                      children: (0, t.jsx)(g.ActionSwapIcon, {
                        value: o ? "muted" : "unmuted",
                        children: o
                          ? (0, t.jsx)(s.MicOff, {
                              "aria-hidden": "true",
                              className: "size-4",
                            })
                          : (0, t.jsx)(a.Mic, {
                              "aria-hidden": "true",
                              className: "size-4",
                            }),
                      }),
                    }),
                    (0, t.jsxs)(m.Button, {
                      type: "button",
                      className: (0, p.cn)("gap-2 px-4 rounded-full h-9", M),
                      onClick: f,
                      children: [
                        (0, t.jsx)(r.PhoneOff, {
                          className: "size-4",
                          "aria-hidden": "true",
                        }),
                        "connecting" === e ? "Cancel" : "End chat",
                      ],
                    }),
                  ],
                })
              : (0, t.jsxs)(m.Button, {
                  type: "button",
                  className: (0, p.cn)("gap-2 px-4 rounded-full h-9", M),
                  onClick: h,
                  children: [
                    (0, t.jsx)(a.Mic, {
                      className: "size-4",
                      "aria-hidden": "true",
                    }),
                    "idle" === e ? "Start talking" : "Start again",
                  ],
                }),
        }),
      ],
    });
  }
  e.s(
    [
      "VoiceConversationPreview",
      0,
      function () {
        let [e, i] = (0, n.useState)("idle"),
          [a, s] = (0, n.useState)(!1),
          [r, o] = (0, n.useState)(0);
        return (
          (0, n.useEffect)(() => {
            if (a && "listening" === e) return;
            let t = {
              connecting: "listening",
              listening: "thinking",
              thinking: "speaking",
              speaking: "listening",
            }[e];
            if (!t) return;
            let n = setTimeout(
              () => i(t),
              "connecting" === e ? 900 : "thinking" === e ? 1600 : 5e3,
            );
            return () => clearTimeout(n);
          }, [e, a]),
          (0, n.useEffect)(() => {
            if ("speaking" !== e && ("listening" !== e || a)) return void o(0);
            let t = performance.now(),
              n = setInterval(() => {
                let e = (performance.now() - t) / 1e3;
                o(0.42 + 0.2 * Math.sin(2.8 * e) + 0.12 * Math.sin(6.2 * e));
              }, 50);
            return () => clearInterval(n);
          }, [e, a]),
          (0, t.jsxs)("div", {
            className: "flex w-full flex-col items-center gap-4 p-4",
            children: [
              (0, t.jsx)(j, {
                status: e,
                muted: a,
                level: r,
                onStart: () => {
                  (s(!1), i("connecting"));
                },
                onEnd: () => i("ended"),
                onMutedChange: s,
                transcript:
                  "listening" === e
                    ? "“Help me turn this idea into a first draft.”"
                    : "thinking" === e
                      ? "Finding a good place to start…"
                      : "speaking" === e
                        ? "“Of course. What’s the one thing you want it to do?”"
                        : void 0,
              }),
              (0, t.jsx)("p", {
                className: "text-xs text-muted-foreground",
                children: "Interactive demo · No microphone access",
              }),
            ],
          })
        );
      },
    ],
    255093,
  );
}
