// Module 296226
{
  ("use strict");
  var t = e.i(843476),
    r = e.i(532181),
    a = e.i(772328),
    n = e.i(271645),
    i = e.i(647163),
    s = e.i(88653),
    l = e.i(824524),
    o = e.i(237581),
    d = e.i(387652);
  let u = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } },
    c = {
      hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.5, ease: o.EASE_OUT },
      },
    },
    m = { opacity: 0, y: 10, filter: "blur(4px)" },
    p = { duration: 0.15, ease: o.EASE_IN },
    f = {
      enter: { opacity: 0, y: 6, filter: "blur(4px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.25, ease: o.EASE_OUT },
      },
      exit: {
        opacity: 0,
        y: -6,
        filter: "blur(4px)",
        transition: { duration: 0.12, ease: o.EASE_IN },
      },
    },
    h = { type: "spring", stiffness: 140, damping: 26, mass: 0.6 },
    x = {
      duration: 3.6,
      ease: "easeInOut",
      repeat: 1 / 0,
      repeatType: "mirror",
    },
    g = { transformBox: "fill-box", transformOrigin: "50% 100%" },
    y = {
      idle: {
        left: { rotate: -7, x: -7, y: 2 },
        right: { rotate: 7, x: 7, y: 2 },
        front: { rotate: 0, x: 0, y: 0, scale: 1 },
      },
      over: {
        left: { rotate: -20, x: -24, y: -2 },
        right: { rotate: 20, x: 24, y: -2 },
        front: { rotate: 0, x: 0, y: -8, scale: 1.05 },
      },
      invalid: {
        left: { rotate: -3, x: -3, y: 3 },
        right: { rotate: 3, x: 3, y: 3 },
        front: { rotate: -4, x: 0, y: 2, scale: 0.98 },
      },
    };
  function v({ className: e }) {
    return (0, t.jsxs)(t.Fragment, {
      children: [
        (0, t.jsx)("path", {
          d: "M8 0h28l16 16v42a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6Z",
          className: (0, i.cn)("fill-background transition-colors", e),
          strokeWidth: "1.5",
        }),
        (0, t.jsx)("path", {
          d: "M36 0v10a6 6 0 0 0 6 6h10",
          className: (0, i.cn)("fill-none transition-colors", e),
          strokeWidth: "1.5",
        }),
      ],
    });
  }
  function b({ mode: e }) {
    let s = (0, a.useReducedMotion)(),
      l = (0, n.useRef)(null),
      u = (0, d.useInView)(l, { amount: 0.4 }),
      c = y[e],
      m = s ? { duration: 0 } : "over" === e ? o.SPRING_BOUNCE : o.SPRING_SWAP,
      p =
        "invalid" === e
          ? "stroke-amber-500"
          : "over" === e
            ? "stroke-foreground/50"
            : "stroke-border",
      f =
        "invalid" === e ? "stroke-amber-500/60" : "stroke-muted-foreground/40",
      h = !s && "idle" === e && u;
    return (0, t.jsxs)(r.motion.svg, {
      ref: l,
      viewBox: "-14 -14 116 96",
      className: "h-24 w-28 overflow-visible",
      "aria-hidden": "true",
      animate: h ? { y: [-3, 3] } : { y: 0 },
      transition: h ? x : { duration: 0.3 },
      children: [
        (0, t.jsx)(r.motion.g, {
          style: g,
          initial: !1,
          animate: c.left,
          transition: m,
          children: (0, t.jsxs)("g", {
            transform: "translate(10 6)",
            children: [
              (0, t.jsx)(v, { className: p }),
              (0, t.jsx)("circle", {
                cx: "17",
                cy: "30",
                r: "4",
                className: (0, i.cn)("fill-none", f),
              }),
              (0, t.jsx)("path", {
                d: "M10 50l10-10 7 7 6-5 9 8",
                className: (0, i.cn)("fill-none", f),
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          }),
        }),
        (0, t.jsx)(r.motion.g, {
          style: g,
          initial: !1,
          animate: c.right,
          transition: m,
          children: (0, t.jsxs)("g", {
            transform: "translate(26 6)",
            children: [
              (0, t.jsx)(v, { className: p }),
              (0, t.jsx)("path", {
                d: "M10 28h32M10 38h32M10 48h32M24 22v32",
                className: (0, i.cn)("fill-none", f),
                strokeWidth: "1.5",
                strokeLinecap: "round",
              }),
            ],
          }),
        }),
        (0, t.jsx)(r.motion.g, {
          style: g,
          initial: !1,
          animate: c.front,
          transition: m,
          children: (0, t.jsxs)("g", {
            transform: "translate(18 10)",
            children: [
              (0, t.jsx)(v, { className: p }),
              (0, t.jsx)("path", {
                d: "M10 24h20M10 32h30M10 40h24",
                className: (0, i.cn)("fill-none", f),
                strokeWidth: "1.5",
                strokeLinecap: "round",
              }),
              (0, t.jsx)("circle", {
                cx: "27",
                cy: "53",
                r: "7",
                className: (0, i.cn)(
                  "transition-colors",
                  "invalid" === e
                    ? "fill-amber-500/15"
                    : "over" === e
                      ? "fill-foreground"
                      : "fill-muted",
                ),
              }),
              (0, t.jsx)("path", {
                d:
                  "invalid" === e
                    ? "M24 50l6 6M30 50l-6 6"
                    : "M27 57v-7M24 52.5l3-3 3 3",
                className: (0, i.cn)(
                  "fill-none transition-colors",
                  "invalid" === e
                    ? "stroke-amber-600 dark:stroke-amber-400"
                    : "over" === e
                      ? "stroke-background"
                      : "stroke-muted-foreground",
                ),
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          }),
        }),
      ],
    });
  }
  function k({
    state: e,
    labels: d,
    hint: u,
    invalidMessage: c,
    accept: m,
    multiple: p,
    disabled: h,
    inputRef: x,
    rootProps: g,
    inputProps: y,
    onOpen: v,
  }) {
    let j = (0, a.useReducedMotion)(),
      w = (0, n.useId)(),
      M = e.kind,
      N = "over" === M ? d.dragOver : "invalid" === M ? c : d.idle;
    return (0, t.jsxs)(r.motion.div, {
      ...g,
      role: "button",
      tabIndex: h ? -1 : 0,
      "aria-label": d.dropzoneLabel,
      "aria-describedby": w,
      "aria-disabled": h || void 0,
      onClick: (e) => {
        e.target !== x.current && v();
      },
      animate: { scale: j || "over" !== M ? 1 : 1.015 },
      transition: j ? { duration: 0 } : o.SPRING_PANEL,
      className: (0, i.cn)(
        "group relative flex cursor-pointer flex-col items-center rounded-3xl border border-dashed px-6 pt-9 pb-7 text-center outline-none transition-colors duration-200",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "idle" === M && "border-border hover:border-foreground/30",
        "over" === M && "border-foreground/50 bg-foreground/[0.03]",
        "invalid" === M &&
          "cursor-not-allowed border-amber-500/50 bg-amber-500/5",
        h && "pointer-events-none opacity-60",
      ),
      children: [
        (0, t.jsx)("input", {
          ref: x,
          type: "file",
          accept: m || void 0,
          multiple: p,
          tabIndex: -1,
          "aria-hidden": "true",
          className: "sr-only",
          ...y,
        }),
        (0, t.jsx)(b, { mode: M }),
        (0, t.jsx)("div", {
          className:
            "relative mt-5 flex h-7 w-full items-center justify-center overflow-hidden",
          children: (0, t.jsx)(s.AnimatePresence, {
            mode: "popLayout",
            initial: !1,
            children: (0, t.jsx)(
              r.motion.p,
              {
                variants: j ? void 0 : f,
                initial: !j && "enter",
                animate: "show",
                exit: j ? { opacity: 0 } : "exit",
                className: (0, i.cn)(
                  "font-medium text-base",
                  "invalid" === M
                    ? "text-amber-700 dark:text-amber-300"
                    : "text-foreground",
                ),
                children: N,
              },
              N,
            ),
          }),
        }),
        (0, t.jsx)("p", {
          id: w,
          className: "mt-1 text-muted-foreground text-sm",
          children: u,
        }),
        (0, t.jsxs)("div", {
          className:
            "mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2",
          children: [
            (0, t.jsx)(l.Button, {
              type: "button",
              variant: "secondary",
              tabIndex: -1,
              "aria-hidden": "true",
              onClick: (e) => {
                (e.stopPropagation(), v());
              },
              className: "h-9 px-4 text-sm",
              children: d.browse,
            }),
            (0, t.jsx)("span", {
              className: "text-muted-foreground text-xs",
              children: d.pasteHint,
            }),
          ],
        }),
      ],
    });
  }
  var j = e.i(328523),
    w = e.i(21357),
    M = e.i(395925),
    N = e.i(759659),
    z = e.i(263676);
  function E({ item: e, labels: n, handlers: i }) {
    let o = (0, a.useReducedMotion)(),
      d = (function (e, t, r) {
        let a = {
            key: "pause",
            slot: "toggle",
            label: t.pause,
            icon: j.Pause,
            run: () => r.onPause(e.id),
          },
          n = {
            key: "resume",
            slot: "toggle",
            label: t.resume,
            icon: w.Play,
            run: () => r.onResume(e.id),
          },
          i = {
            key: "retry",
            slot: "toggle",
            label: t.retry,
            icon: M.RotateCcw,
            run: () => r.onRetry(e.id),
          },
          s = {
            key: "cancel",
            slot: "dismiss",
            label: t.cancel,
            icon: z.X,
            run: () => r.onRemove(e.id),
          },
          l = {
            key: "remove",
            slot: "dismiss",
            label: t.remove,
            icon: "done" === e.status ? N.Trash2 : z.X,
            run: () => r.onRemove(e.id),
          };
        switch (e.status) {
          case "queued":
          case "uploading":
            return [a, s];
          case "paused":
            return [n, s];
          case "failed":
            return [i, l];
          case "done":
            return [l];
        }
      })(e, n, i);
    return (0, t.jsx)("div", {
      className: "relative z-10 flex shrink-0 items-center",
      children: (0, t.jsx)(s.AnimatePresence, {
        mode: "popLayout",
        initial: !1,
        children: d.map((a) => {
          let n = a.icon;
          return (0, t.jsx)(
            l.Button,
            {
              type: "button",
              size: "icon",
              variant: "ghost",
              "aria-label": `${a.label}: ${e.name}`,
              title: a.label,
              onClick: a.run,
              initial: !o && { opacity: 0, scale: 0.6 },
              animate: { opacity: 1, scale: 1 },
              exit: o
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.6, transition: { duration: 0.12 } },
              className: "text-muted-foreground hover:text-foreground",
              children: (0, t.jsx)(s.AnimatePresence, {
                mode: "popLayout",
                initial: !1,
                children: (0, t.jsx)(
                  r.motion.span,
                  {
                    initial: !o && { opacity: 0, rotate: -45 },
                    animate: { opacity: 1, rotate: 0 },
                    exit: { opacity: 0, transition: { duration: 0.1 } },
                    className: "flex",
                    children: (0, t.jsx)(n, {
                      className: "size-4",
                      "aria-hidden": "true",
                    }),
                  },
                  a.key,
                ),
              }),
            },
            a.slot,
          );
        }),
      }),
    });
  }
  var $ = e.i(829600),
    R = e.i(750516),
    A = e.i(575780),
    C = e.i(456420);
  let S = {
    name: "file-music",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35",
          key: "5ad7z2",
        },
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["path", { d: "M8 20v-7l3 1.474", key: "1ggyb9" }],
      ["circle", { cx: "6", cy: "20", r: "2", key: "j7wjp0" }],
    ],
  };
  S.node;
  let T = (0, C.default)(S);
  var P = e.i(693819),
    L = e.i(226091);
  let U = {
    name: "file-video-camera",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2",
          key: "jrl274",
        },
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      [
        "path",
        {
          d: "m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157",
          key: "17aeo9",
        },
      ],
      [
        "rect",
        { width: "7", height: "6", x: "3", y: "16", rx: "1", key: "s27ndx" },
      ],
    ],
    aliases: ["file-video-2"],
  };
  U.node;
  let F = (0, C.default)(U),
    O = {
      title: "Add files to this project",
      description:
        "Drop in briefs, photos, and exports. Uploads keep running while you work.",
      idle: "Drag files here",
      hint: (e) => `Images, PDFs, docs, CSV, or ZIP up to ${e}`,
      dragOver: "Drop to upload",
      browse: "Browse files",
      pasteHint: "or paste an image",
      dropzoneLabel: "Upload files. Press Enter to choose files.",
      queued: "Waiting",
      paused: "Paused",
      failed: "Failed",
      done: "Uploaded",
      pause: "Pause upload",
      resume: "Resume upload",
      cancel: "Cancel upload",
      retry: "Retry upload",
      remove: "Remove file",
      preview: "Preview",
      of: "of",
      left: "left",
      closePreview: "Close preview",
      tooLarge: (e) => `Larger than ${e}`,
      wrongType: "This file type is not supported",
      tooMany: (e) => `Only ${e} files per upload`,
      uploadFailed: "Connection dropped",
      announceAdded: (e) => `${e} ${1 === e ? "file" : "files"} added`,
      announceDone: (e) => `${e} uploaded`,
      announceFailed: (e, t) => `${e} failed: ${t}`,
      announceRejected: (e, t) => `${e} skipped: ${t}`,
    },
    I = "image/*,.pdf,.doc,.docx,.txt,.md,.csv,.xls,.xlsx,.zip",
    D = [
      {
        id: "sample-living-room",
        name: "living-room-final.webp",
        size: 248e4,
        type: "image/webp",
        status: "done",
        progress: 1,
        previewUrl:
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&fm=webp&q=84&w=1200",
      },
      {
        id: "sample-brief",
        name: "spring-campaign-brief.pdf",
        size: 635e4,
        type: "application/pdf",
        status: "paused",
        progress: 0.42,
      },
      {
        id: "sample-forecast",
        name: "q3-forecast.csv",
        size: 84e4,
        type: "text/csv",
        status: "failed",
        progress: 0.63,
        error: "Connection dropped",
      },
    ];
  function W(e) {
    if (e < 1024) return `${e} B`;
    let t = ["KB", "MB", "GB"],
      r = e / 1024,
      a = 0;
    for (; r >= 1024 && a < t.length - 1;) ((r /= 1024), (a += 1));
    return `${r.toFixed(r >= 100 ? 0 : 1)} ${t[a]}`;
  }
  function B(e) {
    return (
      e.type.startsWith("image/") ||
      /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(e.name)
    );
  }
  function _({ item: e, className: r }) {
    let a,
      [s, l] = (0, n.useState)(!1);
    if (e.previewUrl && !s)
      return (0, t.jsx)("img", {
        src: e.previewUrl,
        alt: "",
        onError: () => l(!0),
        className: (0, i.cn)(
          "size-10 shrink-0 rounded-xl border border-border object-cover",
          r,
        ),
      });
    let o =
      ((a = e.name.toLowerCase()),
      B(e)
        ? A.FileImage
        : e.type.startsWith("video/")
          ? F
          : e.type.startsWith("audio/")
            ? T
            : /\.(csv|xlsx?|numbers)$/.test(a)
              ? P.FileSpreadsheet
              : /\.(zip|rar|7z|tar|gz)$/.test(a)
                ? R.FileArchive
                : /\.(pdf|docx?|txt|md|rtf)$/.test(a) ||
                    e.type.startsWith("text/")
                  ? L.FileText
                  : $.File);
    return (0, t.jsx)("span", {
      className: (0, i.cn)(
        "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
        r,
      ),
      children: (0, t.jsx)(o, { className: "size-4", "aria-hidden": "true" }),
    });
  }
  let q = {
    queued: "bg-foreground/40",
    uploading: "bg-foreground",
    paused: "bg-muted-foreground/50",
    failed: "bg-rose-500",
    done: "bg-emerald-500",
    overall: "bg-foreground",
  };
  function V({ value: e, status: n = "overall", label: s, className: l }) {
    let o = (0, a.useReducedMotion)(),
      d = Math.min(1, Math.max(0, e));
    return (0, t.jsx)("div", {
      role: "progressbar",
      "aria-label": s,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(100 * d),
      className: (0, i.cn)("h-1.5 overflow-hidden rounded-full bg-muted", l),
      children: (0, t.jsx)(r.motion.div, {
        initial: !1,
        animate: { scaleX: d },
        transition: o ? { duration: 0 } : h,
        className: (0, i.cn)(
          "h-full origin-left rounded-full transition-colors duration-300",
          q[n],
        ),
      }),
    });
  }
  var H = e.i(71715);
  function G({ label: e }) {
    let n = (0, a.useReducedMotion)();
    return (0, t.jsxs)("span", {
      className:
        "flex items-center gap-1.5 text-emerald-700 text-xs dark:text-emerald-300",
      children: [
        (0, t.jsxs)("svg", {
          viewBox: "0 0 20 20",
          className: "size-5",
          "aria-hidden": "true",
          children: [
            (0, t.jsx)(r.motion.circle, {
              cx: "10",
              cy: "10",
              r: "9",
              className: "fill-emerald-500/15",
              initial: !n && { scale: 0.4, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: { duration: 0.3, ease: o.EASE_OUT },
              style: { transformOrigin: "50% 50%" },
            }),
            (0, t.jsx)(r.motion.path, {
              d: "M6 10.4l2.6 2.6L14 7.5",
              className: "fill-none stroke-emerald-600 dark:stroke-emerald-400",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              initial: !n && { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: { duration: 0.35, delay: 0.12, ease: o.EASE_OUT },
            }),
          ],
        }),
        (0, t.jsx)("span", {
          className: "sr-only sm:not-sr-only",
          children: e,
        }),
      ],
    });
  }
  function X({ item: e, labels: n }) {
    let i,
      l = (0, a.useReducedMotion)(),
      o = Math.round(100 * e.progress);
    switch (e.status) {
      case "uploading":
        i = (0, t.jsx)(H.NumberTicker, {
          value: o,
          suffix: "%",
          duration: 0.45,
          startOnView: !1,
          animateOnMount: !1,
          className: "font-mono text-foreground text-xs",
        });
        break;
      case "queued":
        i = (0, t.jsx)("span", {
          className: "text-muted-foreground text-xs",
          children: n.queued,
        });
        break;
      case "paused":
        i = (0, t.jsxs)("span", {
          className: "font-mono text-muted-foreground text-xs tabular-nums",
          children: [n.paused, " · ", o, "%"],
        });
        break;
      case "failed":
        i = (0, t.jsx)("span", {
          className:
            "rounded-full border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 text-rose-700 text-xs dark:text-rose-300",
          children: n.failed,
        });
        break;
      case "done":
        i = (0, t.jsx)(G, { label: n.done });
    }
    return (0, t.jsx)("span", {
      className: "relative flex h-6 shrink-0 items-center justify-end",
      children: (0, t.jsx)(s.AnimatePresence, {
        mode: "popLayout",
        initial: !1,
        children: (0, t.jsx)(
          r.motion.span,
          {
            variants: l ? void 0 : f,
            initial: !l && "enter",
            animate: "show",
            exit: l ? { opacity: 0 } : "exit",
            className: "flex items-center",
            children: i,
          },
          e.status,
        ),
      }),
    });
  }
  function K({ item: e, labels: n, delay: s, handlers: d, onPreview: u }) {
    let c = (0, a.useReducedMotion)() ?? !1,
      f = !!(e.previewUrl && u),
      h = "failed" === e.status;
    return (0, t.jsxs)(r.motion.li, {
      layout: !c && "position",
      initial: !c && m,
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: { opacity: 0, transition: c ? { duration: 0 } : p },
      transition: c
        ? { duration: 0 }
        : {
            layout: o.SPRING_LAYOUT,
            opacity: { duration: 0.3, delay: s, ease: o.EASE_OUT },
            y: { duration: 0.45, delay: s, ease: o.EASE_OUT },
            filter: { duration: 0.35, delay: s, ease: o.EASE_OUT },
          },
      className: (0, i.cn)(
        "relative flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors",
        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        f && "hover:bg-foreground/[0.03]",
      ),
      children: [
        (0, t.jsx)(_, { item: e }),
        (0, t.jsxs)("div", {
          className: "min-w-0 flex-1",
          children: [
            (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-3",
              children: [
                f
                  ? (0, t.jsx)(l.Button, {
                      type: "button",
                      variant: "plain",
                      whileHover: void 0,
                      whileTap: void 0,
                      onClick: () => u?.(e),
                      "aria-label": `${n.preview}: ${e.name}`,
                      className:
                        "min-w-0 truncate text-left font-medium text-foreground text-sm after:absolute after:inset-0 after:rounded-2xl focus-visible:ring-0 focus-visible:ring-offset-0",
                      children: e.name,
                    })
                  : (0, t.jsx)("p", {
                      className:
                        "min-w-0 truncate font-medium text-foreground text-sm",
                      children: e.name,
                    }),
                (0, t.jsx)(X, { item: e, labels: n }),
              ],
            }),
            (0, t.jsx)(V, {
              value: e.progress,
              status: e.status,
              label: e.name,
              className: "mt-2",
            }),
            (0, t.jsx)("p", {
              className: (0, i.cn)(
                "mt-1.5 truncate font-mono text-xs tabular-nums",
                h
                  ? "text-rose-700 dark:text-rose-300"
                  : "text-muted-foreground",
              ),
              children: h
                ? `${W(e.size)} \xb7 ${e.error ?? n.uploadFailed}`
                : (function (e, t) {
                    let r = W(e.size),
                      a = W(Math.round(e.progress * e.size));
                    switch (e.status) {
                      case "uploading": {
                        if (!e.speed) return `${a} ${t.of} ${r}`;
                        let n = (function (e) {
                          if (!Number.isFinite(e) || e <= 0) return "";
                          if (e < 60) return `${Math.max(1, Math.round(e))}s`;
                          let t = Math.floor(e / 60);
                          return `${t}m ${Math.round(e % 60)}s`;
                        })(((1 - e.progress) * e.size) / e.speed);
                        return `${a} ${t.of} ${r} \xb7 ${W(Math.round(e.speed))}/s${n ? ` \xb7 ${n} ${t.left}` : ""}`;
                      }
                      case "paused":
                        return `${a} ${t.of} ${r}`;
                      default:
                        return r;
                    }
                  })(e, n),
            }),
          ],
        }),
        (0, t.jsx)(E, { item: e, labels: n, handlers: d }),
      ],
    });
  }
  function Z({
    items: e,
    labels: r,
    batchIndex: a,
    handlers: n,
    onPreview: i,
  }) {
    return 0 === e.length
      ? null
      : (0, t.jsx)("div", {
          className: "mt-2 pb-1",
          children: (0, t.jsx)("ul", {
            className: "flex flex-col",
            children: (0, t.jsx)(s.AnimatePresence, {
              children: e.map((e) =>
                (0, t.jsx)(
                  K,
                  {
                    item: e,
                    labels: r,
                    delay: (a.get(e.id) ?? 0) * 0.045,
                    handlers: n,
                    onPreview: i,
                  },
                  e.id,
                ),
              ),
            }),
          }),
        });
  }
  let Y = {
    ".pdf": ["application/pdf"],
    ".doc": ["application/msword"],
    ".docx": [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
    ".txt": ["text/plain"],
    ".md": ["text/markdown", "text/x-markdown"],
    ".csv": ["text/csv", "application/vnd.ms-excel"],
    ".xls": ["application/vnd.ms-excel"],
    ".xlsx": [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ],
    ".zip": ["application/zip", "application/x-zip-compressed"],
    ".json": ["application/json"],
    ".png": ["image/png"],
    ".jpg": ["image/jpeg"],
    ".jpeg": ["image/jpeg"],
    ".webp": ["image/webp"],
    ".gif": ["image/gif"],
    ".svg": ["image/svg+xml"],
  };
  function J(e, t, r) {
    if (0 === e.length) return !0;
    let a = t.toLowerCase(),
      n = r?.toLowerCase();
    return e.some((e) =>
      e.startsWith(".")
        ? n
          ? n.endsWith(e)
          : (Y[e]?.includes(a) ?? !1)
        : e.endsWith("/*")
          ? a.startsWith(e.slice(0, -1))
          : a === e,
    );
  }
  var Q = e.i(18643);
  function ee({ item: e, labels: r, onClose: a }) {
    let [i, s] = (0, n.useState)(e);
    return (
      (0, n.useEffect)(() => {
        e && s(e);
      }, [e]),
      (0, t.jsx)(Q.AnimatedModal, {
        open: !!e,
        onOpenChange: (e) => !e && a(),
        onExitComplete: () => s(null),
        panelClassName: "max-w-2xl p-2",
        children: i
          ? (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("div", {
                  className: "overflow-hidden rounded-xl border border-border",
                  children: (0, t.jsx)("img", {
                    src: i.previewUrl,
                    alt: i.name,
                    className: "max-h-[70dvh] w-full object-contain",
                  }),
                }),
                (0, t.jsxs)("div", {
                  className: "flex items-center gap-3 px-3 pt-3 pb-2",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        (0, t.jsx)(Q.AnimatedModalTitle, {
                          className: "truncate font-medium text-sm",
                          children: i.name,
                        }),
                        (0, t.jsxs)(Q.AnimatedModalDescription, {
                          className:
                            "font-mono text-muted-foreground text-xs tabular-nums",
                          children: [
                            W(i.size),
                            i.type ? ` \xb7 ${i.type}` : "",
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)(l.Button, {
                      type: "button",
                      size: "icon",
                      variant: "ghost",
                      "aria-label": r.closePreview,
                      onClick: a,
                      children: (0, t.jsx)(z.X, {
                        className: "size-4",
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                }),
              ],
            })
          : null,
      })
    );
  }
  var et = e.i(847541);
  function er({ entries: e }) {
    let n = (0, a.useReducedMotion)();
    return (0, t.jsx)(s.AnimatePresence, {
      initial: !1,
      children:
        e.length > 0
          ? (0, t.jsx)(
              r.motion.ul,
              {
                initial: n ? { opacity: 0 } : { opacity: 0, y: -4 },
                animate: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.25, ease: o.EASE_OUT },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.15, ease: o.EASE_IN },
                },
                className:
                  "mt-2 flex flex-col gap-1 rounded-2xl border border-amber-500/25 bg-amber-500/5 px-4 py-3",
                children: e.map((e) =>
                  (0, t.jsxs)(
                    "li",
                    {
                      className:
                        "flex min-w-0 items-center gap-2 text-amber-700 text-xs dark:text-amber-300",
                      children: [
                        (0, t.jsx)(et.CircleAlert, {
                          className: "size-3.5 shrink-0",
                          "aria-hidden": "true",
                        }),
                        (0, t.jsxs)("span", {
                          className: "min-w-0 truncate",
                          children: [
                            (0, t.jsx)("span", {
                              className: "font-medium",
                              children: e.name,
                            }),
                            " · ",
                            e.reason,
                          ],
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
              },
              e[0]?.id,
            )
          : null,
    });
  }
  function ea() {
    return new DOMException("Upload aborted", "AbortError");
  }
  function en(e) {
    return Array.from(e.dataTransfer.types).includes("Files");
  }
  function ei(e) {
    return {
      type: e.file?.type ?? "",
      status: "queued",
      progress: 0,
      speed: 0,
      ...e,
    };
  }
  function es({
    accept: e = I,
    maxSize: s = 0x1900000,
    maxFiles: l = 8,
    upload: o,
    concurrency: d = 3,
    onComplete: m,
    onRemove: p,
    labels: f,
    initialFiles: h = [],
    disabled: x = !1,
    className: g,
  }) {
    let y = { ...O, ...f },
      v = (0, a.useReducedMotion)(),
      b = (0, n.useId)(),
      j = (0, n.useRef)(null),
      [w] = (0, n.useState)(() =>
        (function ({
          failAt: e = 2,
          failMessage: t = "Connection dropped",
        } = {}) {
          let r = new Map(),
            a = 0,
            n = new Set();
          return (i, { onProgress: s, signal: l, resumeFrom: o }) => {
            let d = `${i.name}:${i.size}`;
            r.has(d) || ((a += 1), r.set(d, a));
            let u = r.get(d) === e && !n.has(d),
              c = 9e5 + (i.size % 7) * 25e4,
              m = Math.ceil(
                Math.min(8e3, Math.max(1600, (i.size / c) * 1e3)) / 120,
              );
            return new Promise((e, r) => {
              if (l.aborted) return r(ea());
              let a = Math.round(o * m),
                c = window.setInterval(() => {
                  let l = 0.18 * Math.sin(1.7 * (a += 1) + i.size),
                    o = Math.min(1, (a + l) / m);
                  if (u && o >= 0.58) {
                    (window.clearInterval(c), n.add(d), r(Error(t)));
                    return;
                  }
                  (s(Math.max(0, o)),
                    a >= m && (window.clearInterval(c), s(1), e()));
                }, 120);
              l.addEventListener(
                "abort",
                () => {
                  (window.clearInterval(c), r(ea()));
                },
                { once: !0 },
              );
            });
          };
        })({ failMessage: y.uploadFailed }),
      ),
      [M, N] = (0, n.useState)(""),
      [z, E] = (0, n.useState)([]),
      [$, R] = (0, n.useState)(null),
      A = (0, n.useRef)(new Map(h.map((e, t) => [e.id, t]))),
      C = (0, n.useRef)(y);
    C.current = y;
    let S = (0, n.useCallback)((e) => {
        let t = C.current;
        N(
          "done" === e.kind
            ? t.announceDone(e.item.name)
            : t.announceFailed(e.item.name, e.reason),
        );
      }, []),
      T = (function ({
        initialFiles: e,
        upload: t,
        concurrency: r = 3,
        fallbackError: a,
        onEvent: i,
        onComplete: s,
        onRemove: l,
      }) {
        let [o, d] = (0, n.useState)(() => e.map(ei)),
          u = (0, n.useRef)(new Map()),
          c = (0, n.useRef)(new Set()),
          m = (0, n.useRef)(!1),
          p = (0, n.useRef)(0),
          f = (0, n.useRef)(void 0),
          h = (0, n.useRef)({
            upload: t,
            onEvent: i,
            onComplete: s,
            onRemove: l,
          });
        h.current = { upload: t, onEvent: i, onComplete: s, onRemove: l };
        let x = (0, n.useCallback)((e, t) => {
            d((r) => r.map((r) => (r.id === e ? { ...r, ...t } : r)));
          }, []),
          g = (0, n.useCallback)(
            async (e) => {
              let t = new AbortController();
              u.current.set(e.id, t);
              let { signal: r } = t,
                n =
                  e.file ??
                  new File([new Uint8Array(e.size)], e.name, { type: e.type }),
                i = { time: performance.now(), loaded: e.progress * e.size },
                s = 0;
              try {
                if (
                  (await h.current.upload(n, {
                    signal: r,
                    resumeFrom: e.progress,
                    onProgress: (t) => {
                      if (r.aborted) return;
                      let a = performance.now(),
                        n = Math.min(1, Math.max(0, t)) * e.size,
                        l = (a - i.time) / 1e3;
                      if (l > 0.05) {
                        let e = Math.max(0, n - i.loaded) / l;
                        ((s = s ? 0.7 * s + 0.3 * e : e),
                          (i = { time: a, loaded: n }));
                      }
                      x(e.id, { progress: n / e.size || 0, speed: s });
                    },
                  }),
                  r.aborted)
                )
                  return;
                let t = { ...e, status: "done", progress: 1 };
                (x(e.id, { status: "done", progress: 1, speed: 0 }),
                  (m.current = !0),
                  h.current.onEvent?.({ kind: "done", item: t }));
              } catch (n) {
                if (r.aborted) return;
                let t = n instanceof Error && n.message ? n.message : a;
                (x(e.id, { status: "failed", error: t, speed: 0 }),
                  (m.current = !0),
                  h.current.onEvent?.({ kind: "failed", item: e, reason: t }));
              } finally {
                u.current.get(e.id) === t && u.current.delete(e.id);
              }
            },
            [x, a],
          );
        ((0, n.useEffect)(() => {
          let e = u.current.size,
            t = [];
          for (let a of o) {
            if (e >= r) break;
            "queued" !== a.status ||
              u.current.has(a.id) ||
              (t.push(a), (e += 1));
          }
          if (0 === t.length) return;
          let a = new Set(t.map((e) => e.id));
          for (let e of (d((e) =>
            e.map((e) => (a.has(e.id) ? { ...e, status: "uploading" } : e)),
          ),
          t))
            g(e);
        }, [o, r, g]),
          (0, n.useEffect)(() => {
            if (
              !m.current ||
              o.some((e) => "queued" === e.status || "uploading" === e.status)
            )
              return;
            m.current = !1;
            let e = o.filter((e) => "done" === e.status);
            e.length && h.current.onComplete?.(e);
          }, [o]),
          (0, n.useEffect)(() => {
            window.clearTimeout(f.current);
            let e = u.current,
              t = c.current;
            return () => {
              f.current = window.setTimeout(() => {
                for (let t of e.values()) t.abort();
                for (let e of t) URL.revokeObjectURL(e);
              }, 0);
            };
          }, []));
        let y = (0, n.useCallback)((e) => {
            let t = e.map((e) => {
              let t;
              return (
                (p.current += 1),
                B(e) && ((t = URL.createObjectURL(e)), c.current.add(t)),
                {
                  id: `upload-${Date.now().toString(36)}-${p.current}`,
                  name: e.name,
                  size: e.size,
                  type: e.type,
                  status: "queued",
                  progress: 0,
                  speed: 0,
                  previewUrl: t,
                  file: e,
                }
              );
            });
            return (d((e) => [...e, ...t]), t);
          }, []),
          v = (0, n.useCallback)((e) => {
            let t = new Set(e);
            for (let t of e) (u.current.get(t)?.abort(), u.current.delete(t));
            for (let r of (d((e) => {
              for (let r of e)
                t.has(r.id) &&
                  r.previewUrl &&
                  c.current.delete(r.previewUrl) &&
                  URL.revokeObjectURL(r.previewUrl);
              return e.filter((e) => !t.has(e.id));
            }),
            e))
              h.current.onRemove?.(r);
          }, []),
          b = (0, n.useCallback)(
            (e) => {
              (u.current.get(e)?.abort(),
                u.current.delete(e),
                x(e, { status: "paused", speed: 0 }));
            },
            [x],
          ),
          k = (0, n.useCallback)((e) => x(e, { status: "queued" }), [x]);
        return {
          items: o,
          addFiles: y,
          pause: b,
          resume: k,
          retry: (0, n.useCallback)(
            (e) => x(e, { status: "queued", progress: 0, error: void 0 }),
            [x],
          ),
          remove: (0, n.useCallback)((e) => v([e]), [v]),
        };
      })({
        initialFiles: h,
        upload: o ?? w,
        concurrency: d,
        fallbackError: y.uploadFailed,
        onEvent: S,
        onComplete: m,
        onRemove: p,
      }),
      P = (0, n.useMemo)(
        () =>
          (e ?? "")
            .split(",")
            .map((e) => e.trim().toLowerCase())
            .filter(Boolean),
        [e],
      ),
      L = Math.max(0, l - T.items.length),
      U = W(s),
      F = (e) =>
        "type" === e
          ? y.wrongType
          : "size" === e
            ? y.tooLarge(U)
            : y.tooMany(l),
      { addFiles: D } = T,
      _ = (e) => {
        let { accepted: t, rejected: r } = (function (e, t) {
            let r = [],
              a = [];
            for (let n of e) {
              let e =
                (J(t.accept, n.type, n.name)
                  ? n.size > t.maxSize
                    ? "size"
                    : null
                  : "type") ?? (r.length >= t.remaining ? "count" : null);
              e ? a.push({ file: n, reason: e }) : r.push(n);
            }
            return { accepted: r, rejected: a };
          })(e, { accept: P, maxSize: s, remaining: L }),
          a = D(t);
        for (let [e, t] of a.entries()) A.current.set(t.id, e);
        let n = r.map(({ file: e, reason: t }, r) => ({
          id: `${Date.now()}-${r}`,
          name: e.name,
          reason: F(t),
        }));
        E(n);
        let i = [
          a.length ? y.announceAdded(a.length) : "",
          ...n.map((e) => y.announceRejected(e.name, e.reason)),
        ].filter(Boolean);
        i.length && N(i.join(". "));
      };
    (0, n.useEffect)(() => {
      if (0 === z.length) return;
      let e = window.setTimeout(() => E([]), 6e3);
      return () => window.clearTimeout(e);
    }, [z]);
    let q = (function ({ accept: e, remaining: t, disabled: r, onFiles: a }) {
      let [i, s] = (0, n.useState)({ kind: "idle" }),
        l = (0, n.useRef)(0),
        o = (0, n.useRef)(null),
        d = (0, n.useCallback)(() => {
          r || o.current?.click();
        }, [r]),
        u = (0, n.useCallback)(
          (a) => {
            if (r || !en(a)) return;
            (a.preventDefault(), (l.current += 1));
            let n = (function (e, t) {
              let r = e.filter((e) => "file" === e.kind);
              if (0 === r.length) return null;
              if (r.length > t.remaining) return "count";
              let a = r.filter((e) => e.type);
              return a.length > 0 && a.every((e) => !J(t.accept, e.type))
                ? "type"
                : null;
            })(
              Array.from(a.dataTransfer.items ?? []).map((e) => ({
                kind: e.kind,
                type: e.type,
              })),
              { accept: e, remaining: t },
            );
            s(n ? { kind: "invalid", reason: n } : { kind: "over" });
          },
          [e, t, r],
        ),
        c = (0, n.useCallback)(
          (e) => {
            !r &&
              en(e) &&
              (e.preventDefault(),
              (e.dataTransfer.dropEffect =
                "invalid" === i.kind ? "none" : "copy"));
          },
          [r, i.kind],
        ),
        m = (0, n.useCallback)((e) => {
          en(e) &&
            ((l.current = Math.max(0, l.current - 1)),
            0 === l.current && s({ kind: "idle" }));
        }, []),
        p = (0, n.useCallback)(
          (e) => {
            if (
              !en(e) ||
              (e.preventDefault(), (l.current = 0), s({ kind: "idle" }), r)
            )
              return;
            let t = Array.from(e.dataTransfer.files);
            t.length && a(t);
          },
          [r, a],
        ),
        f = (0, n.useCallback)(
          (e) => {
            e.target === e.currentTarget &&
              ("Enter" === e.key || " " === e.key) &&
              (e.preventDefault(), d());
          },
          [d],
        );
      return {
        state: i,
        inputRef: o,
        open: d,
        rootProps: {
          onDragEnter: u,
          onDragOver: c,
          onDragLeave: m,
          onDrop: p,
          onKeyDown: f,
        },
        inputProps: {
          onChange: (0, n.useCallback)(
            (e) => {
              let t = Array.from(e.target.files ?? []);
              ((e.target.value = ""), t.length && a(t));
            },
            [a],
          ),
        },
      };
    })({ accept: P, remaining: L, disabled: x, onFiles: _ });
    !(function (e, t, r = !0) {
      let a = (0, n.useRef)(t);
      ((a.current = t),
        (0, n.useEffect)(() => {
          if (r)
            return (
              document.addEventListener("paste", t),
              () => document.removeEventListener("paste", t)
            );
          function t(t) {
            var r;
            let n = document.activeElement,
              i = e.current?.contains(n) ?? !1,
              s = !n || n === document.body;
            if (
              (!i && !s) ||
              ((r = t.target) instanceof HTMLElement &&
                (r.isContentEditable ||
                  "INPUT" === r.tagName ||
                  "TEXTAREA" === r.tagName))
            )
              return;
            let l = Array.from(t.clipboardData?.files ?? []);
            if (0 === l.length) return;
            t.preventDefault();
            let o = new Date()
              .toISOString()
              .slice(0, 19)
              .replace(/[-:]/g, "")
              .replace("T", "-");
            a.current(
              l.map((e, t) => {
                let r;
                return /^image\.\w+$/i.test(e.name) || !e.name
                  ? new File(
                      [e],
                      `pasted-${o}${t ? `-${t + 1}` : ""}.${"jpeg" === (r = e.type.split("/")[1] ?? "png") ? "jpg" : r.replace("+xml", "")}`,
                      { type: e.type, lastModified: e.lastModified },
                    )
                  : e;
              }),
            );
          }
        }, [e, r]));
    })(j, _, !x);
    let V = {
        onPause: T.pause,
        onResume: T.resume,
        onRetry: T.retry,
        onRemove: T.remove,
      },
      H = T.items.find((e) => e.id === $ && e.previewUrl) ?? null,
      G = "invalid" === q.state.kind ? F(q.state.reason) : "";
    return (0, t.jsxs)(r.motion.section, {
      ref: j,
      initial: !v && "hidden",
      animate: "show",
      variants: u,
      "aria-labelledby": b,
      className: (0, i.cn)(
        "w-full bg-background px-4 py-12 font-sans text-foreground sm:px-8 sm:py-16",
        g,
      ),
      children: [
        (0, t.jsxs)("div", {
          className: "mx-auto w-full max-w-2xl",
          children: [
            (0, t.jsxs)(r.motion.header, {
              variants: c,
              children: [
                (0, t.jsx)("h2", {
                  id: b,
                  className: "font-medium text-4xl tracking-tight",
                  children: y.title,
                }),
                (0, t.jsx)("p", {
                  className: "mt-2 text-muted-foreground text-sm sm:text-base",
                  children: y.description,
                }),
              ],
            }),
            (0, t.jsxs)(r.motion.div, {
              variants: c,
              className:
                "mt-8 rounded-3xl border border-border bg-background p-2 sm:p-3",
              children: [
                (0, t.jsx)(k, {
                  state: q.state,
                  labels: y,
                  hint: y.hint(U),
                  invalidMessage: G,
                  accept: e,
                  multiple: l > 1,
                  disabled: x,
                  inputRef: q.inputRef,
                  rootProps: q.rootProps,
                  inputProps: q.inputProps,
                  onOpen: q.open,
                }),
                (0, t.jsx)(er, { entries: z }),
                (0, t.jsx)(Z, {
                  items: T.items,
                  labels: y,
                  batchIndex: A.current,
                  handlers: V,
                  onPreview: (e) => R(e.id),
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("output", {
          "aria-live": "polite",
          className: "sr-only",
          children: M,
        }),
        (0, t.jsx)(ee, { item: H, labels: y, onClose: () => R(null) }),
      ],
    });
  }
  e.s(
    [
      "FileUploadPreview",
      0,
      function () {
        return (0, t.jsx)(es, { initialFiles: D });
      },
    ],
    296226,
  );
}
