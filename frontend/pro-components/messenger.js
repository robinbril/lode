// Module 837158
{
  ("use strict");
  var t = e.i(843476),
    a = e.i(624006),
    i = e.i(532181),
    s = e.i(772328),
    n = e.i(271645),
    r = e.i(237581),
    l = e.i(647163),
    o = e.i(689664),
    d = e.i(279202),
    c = e.i(24071),
    m = e.i(474544),
    u = e.i(575387),
    x = e.i(438583),
    h = e.i(88653),
    p = e.i(824524);
  e.i(694586);
  var f = e.i(540583);
  let g = {
      single: "rounded-3xl",
      first: "rounded-3xl rounded-br-md",
      middle: "rounded-3xl rounded-r-md",
      last: "rounded-3xl rounded-tr-md",
    },
    y = {
      single: "rounded-3xl",
      first: "rounded-3xl rounded-bl-md",
      middle: "rounded-3xl rounded-l-md",
      last: "rounded-3xl rounded-tl-md",
    },
    b = "❤️";
  function j({
    message: e,
    mine: a,
    position: o,
    appear: d = !0,
    onReactionsChange: c,
  }) {
    let m = (0, s.useReducedMotion)(),
      [u, x] = (0, n.useState)(0),
      p = e.reactions ?? [],
      v = (a ? g : y)[o];
    return (0, t.jsxs)(i.motion.div, {
      initial: !!d && (m ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }),
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.3, ease: r.EASE_OUT },
      style: { originX: +!!a, originY: 1 },
      className: (0, l.cn)("flex flex-col", a ? "items-end" : "items-start"),
      children: [
        (0, t.jsxs)("div", {
          onDoubleClick: () => {
            let e = p.find((e) => e.emoji === b)
              ? p
                  .map((e) =>
                    e.emoji === b
                      ? {
                          ...e,
                          mine: !e.mine,
                          count: e.count + (e.mine ? -1 : 1),
                        }
                      : e,
                  )
                  .filter((e) => e.count > 0)
              : [...p, { emoji: b, count: 1, mine: !0 }];
            (e.some((e) => e.emoji === b && e.mine) && x((e) => e + 1), c(e));
          },
          className: "relative max-w-[80%] select-none",
          children: [
            e.image
              ? (0, t.jsx)("img", {
                  src: e.image.src,
                  alt: e.image.alt,
                  draggable: !1,
                  className: (0, l.cn)(
                    "block aspect-4/3 w-64 border border-border object-cover",
                    v,
                  ),
                })
              : (0, t.jsx)("p", {
                  className: (0, l.cn)(
                    "px-4 py-2 text-sm text-pretty",
                    v,
                    a
                      ? "bg-foreground text-background"
                      : "bg-muted text-foreground",
                  ),
                  children: e.text,
                }),
            (0, t.jsx)(h.AnimatePresence, {
              children: u
                ? (0, t.jsx)(
                    i.motion.span,
                    {
                      "aria-hidden": "true",
                      className:
                        "pointer-events-none absolute inset-0 grid place-items-center text-3xl",
                      initial: m ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
                      animate: m
                        ? { opacity: [0, 1, 0] }
                        : {
                            opacity: [0, 1, 1, 0],
                            scale: [0.4, 1.3, 1, 1.1],
                            y: [0, 0, 0, -12],
                          },
                      transition: {
                        duration: 0.8,
                        times: [0, 0.3, 0.6, 1],
                        ease: r.EASE_OUT,
                      },
                      onAnimationComplete: () => x(0),
                      children: b,
                    },
                    u,
                  )
                : null,
            }),
          ],
        }),
        (0, t.jsx)(h.AnimatePresence, {
          initial: !1,
          children: p.length
            ? (0, t.jsx)(i.motion.div, {
                initial: m ? { opacity: 0 } : { opacity: 0, y: -4 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0 },
                transition: { duration: m ? 0.15 : 0.25, ease: r.EASE_OUT },
                children: (0, t.jsx)(f.EmojiReactions, {
                  reactions: p,
                  onReactionsChange: c,
                  className: (0, l.cn)("pt-1.5", a && "justify-end"),
                }),
              })
            : null,
        }),
      ],
    });
  }
  function v({ person: e, size: a = "md", showStatus: i = !1, className: s }) {
    return (0, t.jsxs)("span", {
      className: (0, l.cn)("relative inline-flex shrink-0", s),
      children: [
        (0, t.jsx)("img", {
          src: e.avatar,
          alt: "",
          draggable: !1,
          className: (0, l.cn)(
            "rounded-full object-cover",
            "xs" === a ? "size-4" : "sm" === a ? "size-7" : "size-10",
          ),
        }),
        i && e.online
          ? (0, t.jsx)("span", {
              "aria-hidden": "true",
              className:
                "absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-background",
            })
          : null,
      ],
    });
  }
  function k({ className: e }) {
    let a = (0, s.useReducedMotion)();
    return (0, t.jsx)("span", {
      "aria-hidden": "true",
      className: (0, l.cn)("inline-flex items-center gap-1", e),
      children: [0, 1, 2].map((e) =>
        (0, t.jsx)(
          i.motion.span,
          {
            className: "size-1.5 rounded-full bg-current",
            animate: a
              ? { opacity: [0.35, 1, 0.35] }
              : { y: [0, -3, 0], opacity: [0.5, 1, 0.5] },
            transition: {
              duration: 0.9,
              repeat: 1 / 0,
              ease: "easeInOut",
              delay: 0.15 * e,
            },
          },
          e,
        ),
      ),
    });
  }
  let N = { sending: m.Clock, sent: o.Check, delivered: d.CheckCheck };
  function w({
    conversation: e,
    meId: a,
    typing: l,
    labels: o,
    onBack: d,
    onCall: m,
    onVideo: f,
    onReactionsChange: g,
  }) {
    let y = (0, s.useReducedMotion)(),
      b = (0, n.useRef)(null),
      S = (0, n.useRef)(!1),
      [C] = (0, n.useState)(() => new Set(e.messages.map((e) => e.id))),
      { person: A, messages: E } = e,
      z = E.findLast((e) => e.from === a),
      R = E.findLast((e) => e.from === a && "seen" === e.status),
      M = z && "seen" !== z.status ? z : null,
      I = M?.status ? N[M.status] : null;
    return (
      (0, n.useLayoutEffect)(() => {
        let e = b.current;
        e &&
          (e.scrollTo({
            top: e.scrollHeight,
            behavior: y || !S.current ? "auto" : "smooth",
          }),
          (S.current = !0));
      }, [E.length, l, y]),
      (0, t.jsxs)("section", {
        "aria-label": A.name,
        className: "flex min-h-0 min-w-0 flex-1 flex-col",
        children: [
          (0, t.jsxs)("header", {
            className:
              "flex shrink-0 items-center gap-3 border-b border-border px-3 py-3 sm:px-4",
            children: [
              (0, t.jsx)(p.Button, {
                variant: "ghost",
                size: "icon",
                "aria-label": o.back,
                onClick: d,
                className: "@3xl:hidden",
                children: (0, t.jsx)(c.ChevronLeft, {
                  className: "size-4",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsx)(v, { person: A, showStatus: !0 }),
              (0, t.jsxs)("div", {
                className: "min-w-0 flex-1",
                children: [
                  (0, t.jsx)("p", {
                    className: "truncate text-sm font-medium",
                    children: A.name,
                  }),
                  (0, t.jsx)("p", {
                    className:
                      "flex h-4 items-center gap-1.5 text-xs text-muted-foreground",
                    children: l
                      ? (0, t.jsxs)("span", {
                          className:
                            "flex items-center gap-1.5 text-sky-600 dark:text-sky-400",
                          children: [(0, t.jsx)(k, {}), o.typing],
                        })
                      : A.online
                        ? o.online
                        : o.offline,
                  }),
                ],
              }),
              (0, t.jsx)(p.Button, {
                variant: "ghost",
                size: "icon",
                "aria-label": o.call,
                onClick: m,
                children: (0, t.jsx)(u.Phone, {
                  className: "size-4",
                  "aria-hidden": "true",
                }),
              }),
              (0, t.jsx)(p.Button, {
                variant: "ghost",
                size: "icon",
                "aria-label": o.video,
                onClick: f,
                children: (0, t.jsx)(x.Video, {
                  className: "size-4",
                  "aria-hidden": "true",
                }),
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            ref: b,
            className:
              "min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-5",
            children: [
              (0, t.jsx)("p", {
                className: "mb-4 text-center text-xs text-muted-foreground",
                children: o.today,
              }),
              (0, t.jsxs)("ol", {
                "aria-live": "polite",
                className: "flex flex-col",
                children: [
                  E.map((e, s) => {
                    let n,
                      l,
                      d,
                      c = e.from === a,
                      m =
                        ((n = E[s].from),
                        (l = E[s - 1]?.from === n),
                        (d = E[s + 1]?.from === n),
                        l && d
                          ? "middle"
                          : d
                            ? "first"
                            : l
                              ? "last"
                              : "single"),
                      u = "middle" === m || "last" === m;
                    return (0, t.jsxs)(
                      "li",
                      {
                        className: u ? "mt-1" : "mt-4 first:mt-0",
                        children: [
                          (0, t.jsx)(j, {
                            message: e,
                            mine: c,
                            position: m,
                            appear: !C.has(e.id),
                            onReactionsChange: (t) => g(e.id, t),
                          }),
                          (0, t.jsx)(h.AnimatePresence, {
                            initial: !1,
                            children:
                              e.id === R?.id
                                ? (0, t.jsxs)(
                                    i.motion.div,
                                    {
                                      initial: y
                                        ? { opacity: 0 }
                                        : { opacity: 0, scale: 0.4 },
                                      animate: { opacity: 1, scale: 1 },
                                      exit: {
                                        opacity: 0,
                                        transition: {
                                          duration: 0.12,
                                          ease: r.EASE_IN,
                                        },
                                      },
                                      transition: y
                                        ? { duration: 0.15 }
                                        : r.SPRING_BOUNCE,
                                      style: { originX: 1 },
                                      title: o.seen,
                                      className: "mt-1 flex justify-end",
                                      children: [
                                        (0, t.jsx)(v, {
                                          person: A,
                                          size: "xs",
                                        }),
                                        (0, t.jsx)("span", {
                                          className: "sr-only",
                                          children: o.seen,
                                        }),
                                      ],
                                    },
                                    "seen",
                                  )
                                : null,
                          }),
                          e.id === M?.id && I
                            ? (0, t.jsx)("p", {
                                className:
                                  "mt-1 flex items-center justify-end gap-1 text-xs text-muted-foreground",
                                children: (0, t.jsx)(h.AnimatePresence, {
                                  mode: "popLayout",
                                  initial: !1,
                                  children: (0, t.jsxs)(
                                    i.motion.span,
                                    {
                                      initial: y
                                        ? { opacity: 0 }
                                        : { opacity: 0, y: 4 },
                                      animate: { opacity: 1, y: 0 },
                                      exit: {
                                        opacity: 0,
                                        transition: {
                                          duration: 0.1,
                                          ease: r.EASE_IN,
                                        },
                                      },
                                      transition: {
                                        duration: 0.2,
                                        ease: r.EASE_OUT,
                                      },
                                      className: "flex items-center gap-1",
                                      children: [
                                        (0, t.jsx)(I, {
                                          className: "size-3",
                                          "aria-hidden": "true",
                                        }),
                                        "delivered" === M.status
                                          ? o.delivered
                                          : "sending" === M.status
                                            ? o.sending
                                            : o.sent,
                                      ],
                                    },
                                    M.status,
                                  ),
                                }),
                              })
                            : null,
                        ],
                      },
                      e.id,
                    );
                  }),
                  (0, t.jsx)(h.AnimatePresence, {
                    initial: !1,
                    children: l
                      ? (0, t.jsxs)(
                          i.motion.li,
                          {
                            initial: y
                              ? { opacity: 0 }
                              : { opacity: 0, y: 10, scale: 0.9 },
                            animate: { opacity: 1, y: 0, scale: 1 },
                            exit: {
                              opacity: 0,
                              transition: { duration: 0.12, ease: r.EASE_IN },
                            },
                            transition: { duration: 0.25, ease: r.EASE_OUT },
                            style: { originX: 0 },
                            className: "mt-4 flex items-end gap-2",
                            children: [
                              (0, t.jsx)("span", {
                                className: "sr-only",
                                children: `${A.name} ${o.typing}`,
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "rounded-3xl bg-muted px-4 py-3 text-muted-foreground",
                                children: (0, t.jsx)(k, {}),
                              }),
                            ],
                          },
                          "typing",
                        )
                      : null,
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }
  var S = e.i(96892),
    C = e.i(64801),
    A = e.i(920360),
    E = e.i(784046),
    z = e.i(115517);
  function R({ labels: e, onSend: a, onAttach: o }) {
    let d = (0, s.useReducedMotion)(),
      [c, m] = (0, n.useState)(""),
      u = (0, n.useRef)(null),
      x = c.trim().length > 0;
    return (0, t.jsxs)("form", {
      onSubmit: (e) => {
        (e.preventDefault(), x && (a(c), m("")));
      },
      className: "flex shrink-0 items-center gap-2 border-t border-border p-3",
      children: [
        (0, t.jsx)(p.Button, {
          variant: "ghost",
          size: "icon",
          "aria-label": e.attach,
          onClick: o,
          className: "shrink-0",
          children: (0, t.jsx)(C.Paperclip, {
            className: "size-4",
            "aria-hidden": "true",
          }),
        }),
        (0, t.jsx)(E.Input, {
          ref: u,
          "aria-label": e.placeholder,
          placeholder: e.placeholder,
          value: c,
          onChange: m,
          autoComplete: "off",
          className: "min-w-0 flex-1",
          classNames: {
            field:
              "h-10 bg-background ring-0 focus-within:border-foreground/60",
            input: "text-sm",
            rightIcon: "[&_button]:size-8",
          },
          rightIcon: (0, t.jsx)(z.EmojiPickerPopover, {
            side: "top",
            align: "end",
            onSelect: (e) => {
              (m((t) => `${t}${e}`), u.current?.focus());
            },
            trigger: (0, t.jsx)(p.Button, {
              variant: "ghost",
              size: "icon",
              "aria-label": e.emoji,
              children: (0, t.jsx)(A.Smile, {
                className: "size-4",
                "aria-hidden": "true",
              }),
            }),
          }),
        }),
        (0, t.jsx)(i.motion.span, {
          animate: d ? void 0 : { scale: x ? 1 : 0.9 },
          transition: r.SPRING_BOUNCE,
          className: "inline-flex shrink-0",
          children: (0, t.jsx)(p.Button, {
            type: "submit",
            size: "icon",
            variant: x ? "primary" : "outline",
            "aria-label": e.send,
            disabled: !x,
            className: (0, l.cn)(
              "transition-colors",
              !x && "disabled:opacity-100 text-muted-foreground",
            ),
            children: (0, t.jsx)(S.ArrowUp, {
              className: "size-4",
              "aria-hidden": "true",
            }),
          }),
        }),
      ],
    });
  }
  let M = {
      title: "Messages",
      search: "Search messages",
      online: "Online",
      offline: "Last seen recently",
      typing: "typing",
      you: "You",
      placeholder: "Write a message",
      send: "Send message",
      emoji: "Add emoji",
      attach: "Attach a file",
      call: "Start a call",
      video: "Start a video call",
      back: "Back to conversations",
      sending: "Sending",
      sent: "Sent",
      delivered: "Delivered",
      seen: "Seen",
      today: "Today",
      unread: (e) => `${e} unread`,
      likeHint: "Double-click a message to like it",
    },
    I = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&crop=faces&fm=webp&q=80&w=96&h=96`,
    P = (e) =>
      `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&fm=webp&q=80&w=640`,
    T = {
      id: "me",
      name: "Alex Rivera",
      avatar: I("1472099645785-5658abf4ff4e"),
      online: !0,
    },
    L = [
      {
        id: "c-maya",
        person: {
          id: "maya",
          name: "Maya Chen",
          avatar: I("1544005313-94ddf0286df2"),
          online: !0,
        },
        unread: 2,
        messages: [
          {
            id: "m1",
            from: "me",
            text: "Did you make it up to the ridge?",
            time: "8:52 AM",
            status: "seen",
          },
          {
            id: "m2",
            from: "maya",
            text: "Just before sunrise. Worth every step.",
            time: "9:04 AM",
          },
          {
            id: "m3",
            from: "maya",
            image: {
              src: P("1506905925346-21bda4d32df4"),
              alt: "Mountain peaks above a sea of clouds at sunrise",
            },
            time: "9:04 AM",
            reactions: [{ emoji: "😍", count: 1, mine: !1 }],
          },
          {
            id: "m4",
            from: "maya",
            text: "Saving you a spot for next weekend?",
            time: "9:05 AM",
          },
        ],
        replies: [
          "Yes! Bring the good thermos this time ☕",
          "Leaving at 4:30. I'll pick you up.",
          "Perfect, see you then 🙌",
        ],
      },
      {
        id: "c-jonas",
        person: {
          id: "jonas",
          name: "Jonas Weber",
          avatar: I("1539571696357-5a69c17a67c6"),
          online: !0,
        },
        unread: 1,
        messages: [
          {
            id: "m1",
            from: "jonas",
            text: "Pushed the new onboarding flow to staging",
            time: "Yesterday",
          },
          {
            id: "m2",
            from: "me",
            text: "Looks great. The progress bar feels so much calmer now.",
            time: "Yesterday",
            status: "seen",
          },
          {
            id: "m3",
            from: "jonas",
            text: "Can you review the copy before standup?",
            time: "8:30 AM",
          },
        ],
        replies: ["Thanks, you're the best", "I'll ship it after lunch then"],
      },
      {
        id: "c-elena",
        person: {
          id: "elena",
          name: "Elena Ruiz",
          avatar: I("1524504388940-b1c1722653e1"),
        },
        messages: [
          {
            id: "m1",
            from: "elena",
            text: "The tile samples arrived 🎉",
            time: "Mon",
          },
          {
            id: "m2",
            from: "me",
            text: "Send pics when you can!",
            time: "Mon",
            status: "seen",
          },
          {
            id: "m3",
            from: "elena",
            image: {
              src: P("1600566753086-00f18fb6b3ea"),
              alt: "A bright living room with an open wooden staircase",
            },
            time: "Mon",
          },
        ],
        replies: [
          "Right? The oak stairs sold me",
          "Install is booked for the 28th",
        ],
      },
      {
        id: "c-marcus",
        person: {
          id: "marcus",
          name: "Marcus Bell",
          avatar: I("1506794778202-cad84cf45f1d"),
        },
        messages: [
          {
            id: "m1",
            from: "marcus",
            text: "Table for four at 7?",
            time: "Sun",
          },
          {
            id: "m2",
            from: "me",
            text: "Booked. See you there",
            time: "Sun",
            status: "seen",
          },
        ],
        replies: ["Legend. Drinks are on me"],
      },
      {
        id: "c-grace",
        person: {
          id: "grace",
          name: "Grace Lin",
          avatar: I("1531123897727-8f129e1688ce"),
          online: !0,
        },
        messages: [
          {
            id: "m1",
            from: "grace",
            text: "Sending the deck tonight",
            time: "Fri",
          },
        ],
        replies: ["Got it, thank you!"],
      },
    ];
  var U = e.i(566595);
  function _({
    conversations: e,
    activeId: a,
    typing: o,
    meId: d,
    labels: c,
    onSelect: m,
    className: u,
  }) {
    let x = (0, s.useReducedMotion)(),
      [f, g] = (0, n.useState)(""),
      y = f.trim().toLocaleLowerCase(),
      b = e.filter(
        (e) =>
          !y ||
          e.person.name.toLocaleLowerCase().includes(y) ||
          e.messages.some((e) => e.text?.toLocaleLowerCase().includes(y)),
      );
    return (0, t.jsxs)("aside", {
      className: (0, l.cn)("flex min-h-0 flex-col", u),
      children: [
        (0, t.jsxs)("div", {
          className: "shrink-0 p-4 pb-3",
          children: [
            (0, t.jsx)("h2", {
              className: "text-xl font-medium",
              children: c.title,
            }),
            (0, t.jsx)(E.Input, {
              type: "search",
              "aria-label": c.search,
              placeholder: c.search,
              value: f,
              onChange: g,
              leftIcon: (0, t.jsx)(U.Search, { "aria-hidden": "true" }),
              className: "mt-3",
              classNames: {
                field:
                  "h-10 bg-background ring-0 focus-within:border-foreground/60",
                input: "text-sm [&::-webkit-search-cancel-button]:hidden",
              },
            }),
          ],
        }),
        (0, t.jsx)("ul", {
          className:
            "min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2",
          children: b.map((e) => {
            let s = e.id === a,
              n = e.unread ?? 0,
              u = e.messages.at(-1);
            return (0, t.jsxs)(
              i.motion.li,
              {
                layout: !x && "position",
                transition: r.SPRING_LAYOUT,
                className:
                  "relative rounded-2xl has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                children: [
                  s
                    ? (0, t.jsx)(i.motion.span, {
                        layoutId: x ? void 0 : "messenger-active-row",
                        transition: r.SPRING_LAYOUT,
                        className: "absolute inset-0 rounded-2xl bg-muted",
                      })
                    : null,
                  (0, t.jsxs)(p.Button, {
                    variant: "plain",
                    "aria-current": s ? "true" : void 0,
                    "aria-label": `${e.person.name}${n ? `, ${c.unread(n)}` : ""}`,
                    onClick: () => m(e.id),
                    className:
                      "relative flex w-full items-center gap-3 p-2.5 text-left focus-visible:ring-0 focus-visible:ring-offset-0",
                    children: [
                      (0, t.jsx)(v, { person: e.person, showStatus: !0 }),
                      (0, t.jsxs)("span", {
                        className: "min-w-0 flex-1",
                        children: [
                          (0, t.jsxs)("span", {
                            className:
                              "flex items-baseline justify-between gap-2",
                            children: [
                              (0, t.jsx)("span", {
                                className: (0, l.cn)(
                                  "truncate text-sm",
                                  n ? "font-medium" : "",
                                ),
                                children: e.person.name,
                              }),
                              (0, t.jsx)("span", {
                                className:
                                  "shrink-0 text-xs text-muted-foreground",
                                children: u?.time,
                              }),
                            ],
                          }),
                          (0, t.jsxs)("span", {
                            className:
                              "mt-0.5 flex items-center justify-between gap-2",
                            children: [
                              o[e.id]
                                ? (0, t.jsxs)("span", {
                                    className:
                                      "flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400",
                                    children: [(0, t.jsx)(k, {}), c.typing],
                                  })
                                : (0, t.jsx)("span", {
                                    className: (0, l.cn)(
                                      "truncate text-xs",
                                      n
                                        ? "text-foreground"
                                        : "text-muted-foreground",
                                    ),
                                    children: (function (e, t, a) {
                                      let i = e.messages.at(-1);
                                      if (!i) return "";
                                      let s = i.text ?? "📷 Photo";
                                      return i.from === t
                                        ? `${a.you}: ${s}`
                                        : s;
                                    })(e, d, c),
                                  }),
                              (0, t.jsx)(h.AnimatePresence, {
                                initial: !1,
                                children: n
                                  ? (0, t.jsx)(
                                      i.motion.span,
                                      {
                                        initial: x
                                          ? { opacity: 0 }
                                          : { scale: 0 },
                                        animate: { scale: 1, opacity: 1 },
                                        exit: x
                                          ? { opacity: 0 }
                                          : {
                                              scale: 0,
                                              transition: {
                                                duration: 0.15,
                                                ease: r.EASE_IN,
                                              },
                                            },
                                        transition: r.SPRING_BOUNCE,
                                        className:
                                          "grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-sky-500 px-1.5 font-mono text-xs text-white tabular-nums",
                                        children: n,
                                      },
                                      "unread",
                                    )
                                  : null,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              e.id,
            );
          }),
        }),
      ],
    });
  }
  function B() {
    return new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }
  function O({
    conversations: e = L,
    me: o = T,
    labels: d,
    live: c = !0,
    onSend: m,
    onCall: u,
    onVideo: x,
    onAttach: h,
    className: p,
  }) {
    let f = { ...M, ...d },
      g = (0, s.useReducedMotion)(),
      y = (0, n.useId)(),
      [b, j] = (0, n.useState)("thread"),
      {
        conversations: v,
        activeId: k,
        typing: N,
        select: S,
        send: C,
        setReactions: A,
      } = (function ({ initial: e, meId: t, live: a, onSend: i }) {
        let [s, r] = (0, n.useState)(() =>
            e.map((e, t) => (0 === t ? { ...e, unread: 0 } : e)),
          ),
          [l, o] = (0, n.useState)(e[0]?.id ?? ""),
          [d, c] = (0, n.useState)({}),
          m = (0, n.useRef)(l),
          u = (0, n.useRef)({}),
          x = (0, n.useRef)(new Set()),
          h = (0, n.useRef)(0);
        ((0, n.useEffect)(() => {
          m.current = l;
        }, [l]),
          (0, n.useEffect)(() => {
            let e = x.current;
            return () => {
              for (let t of e) clearTimeout(t);
            };
          }, []));
        let p = (0, n.useCallback)((e, t) => {
            let a = setTimeout(() => {
              (x.current.delete(a), t());
            }, e);
            x.current.add(a);
          }, []),
          f = (0, n.useCallback)(
            (e, t, a) =>
              r((i) =>
                i.map((i) =>
                  i.id === e
                    ? {
                        ...i,
                        messages: i.messages.map((e) =>
                          e.id === t ? { ...e, ...a } : e,
                        ),
                      }
                    : i,
                ),
              ),
            [],
          ),
          g = (0, n.useCallback)(
            (e, t, a = !1) =>
              r((i) => {
                let s = i.find((t) => t.id === e);
                return s
                  ? [
                      {
                        ...s,
                        messages: [...s.messages, t],
                        unread: a ? (s.unread ?? 0) + 1 : s.unread,
                      },
                      ...i.filter((t) => t.id !== e),
                    ]
                  : i;
              }),
            [],
          ),
          y = (0, n.useCallback)((e) => {
            (o(e),
              r((t) => t.map((t) => (t.id === e ? { ...t, unread: 0 } : t))));
          }, []),
          b = (0, n.useCallback)(
            (e) => {
              let n = m.current,
                r = s.find((e) => e.id === n);
              if (!r || !e.trim()) return;
              h.current += 1;
              let l = `out-${h.current}`;
              if (
                (g(n, {
                  id: l,
                  from: t,
                  text: e.trim(),
                  time: B(),
                  status: a ? "sending" : "sent",
                }),
                i?.(n, e.trim()),
                !a)
              )
                return;
              (p(350, () => f(n, l, { status: "sent" })),
                p(900, () => f(n, l, { status: "delivered" })),
                p(1700, () => f(n, l, { status: "seen" })));
              let o = u.current[n] ?? 0,
                d = r.replies?.[o];
              d &&
                ((u.current[n] = o + 1),
                p(2100, () => c((e) => ({ ...e, [n]: !0 }))),
                p(3e3 + 28 * d.length, () => {
                  (c((e) => ({ ...e, [n]: !1 })),
                    (h.current += 1),
                    g(
                      n,
                      {
                        id: `in-${h.current}`,
                        from: r.person.id,
                        text: d,
                        time: B(),
                      },
                      m.current !== n,
                    ));
                }));
            },
            [g, s, p, a, t, i, f],
          );
        return {
          conversations: s,
          activeId: l,
          typing: d,
          select: y,
          send: b,
          setReactions: (0, n.useCallback)(
            (e, t, a) => f(e, t, { reactions: a }),
            [f],
          ),
        };
      })({ initial: e, meId: o.id, live: c, onSend: m }),
      E = v.find((e) => e.id === k);
    return (0, t.jsx)("section", {
      "aria-label": f.title,
      className: (0, l.cn)(
        "@container w-full bg-muted/40 px-3 py-6 text-foreground sm:px-6 sm:py-10 dark:bg-muted/20",
        p,
      ),
      children: (0, t.jsx)(a.LayoutGroup, {
        id: y,
        children: (0, t.jsxs)(i.motion.div, {
          initial: !g && { opacity: 0, y: 12, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.5, ease: r.EASE_OUT },
          className:
            "mx-auto flex h-160 max-w-5xl overflow-hidden rounded-3xl border border-border bg-background",
          children: [
            (0, t.jsx)(_, {
              conversations: v,
              activeId: k,
              typing: N,
              meId: o.id,
              labels: f,
              onSelect: (e) => {
                (S(e), j("thread"));
              },
              className: (0, l.cn)(
                "w-full border-border @3xl:flex @3xl:w-72 @3xl:shrink-0 @3xl:border-r",
                "thread" === b && "hidden",
              ),
            }),
            (0, t.jsxs)("div", {
              className: (0, l.cn)(
                "min-w-0 flex-1 flex-col @3xl:flex",
                "thread" === b ? "flex" : "hidden",
              ),
              children: [
                E
                  ? (0, t.jsx)(
                      i.motion.div,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { duration: 0.2, ease: r.EASE_OUT },
                        className: "flex min-h-0 flex-1 flex-col",
                        children: (0, t.jsx)(w, {
                          conversation: E,
                          meId: o.id,
                          typing: !!N[E.id],
                          labels: f,
                          onBack: () => j("list"),
                          onCall: u ? () => u(E.id) : void 0,
                          onVideo: x ? () => x(E.id) : void 0,
                          onReactionsChange: (e, t) => A(E.id, e, t),
                        }),
                      },
                      E.id,
                    )
                  : null,
                (0, t.jsx)(R, {
                  labels: f,
                  onSend: C,
                  onAttach: h ? () => h(k) : void 0,
                }),
              ],
            }),
          ],
        }),
      }),
    });
  }
  e.s(
    [
      "MessengerPreview",
      0,
      function () {
        return (0, t.jsx)(O, {});
      },
    ],
    837158,
  );
}
