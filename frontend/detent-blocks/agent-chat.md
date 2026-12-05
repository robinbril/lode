# Agent chat — Detent

> A real AI SDK conversation: the answer thinks, reads and streams, the run draws itself beside it, and anything that needs a person waits for a yes where you were typing.

Canonical: https://detentui.com/blocks/agent-chat
Last updated: 2026-12-05

## About

A real AI SDK conversation: the answer thinks, reads and streams, the run draws itself beside it, and anything that needs a person waits for a yes where you were typing.

## Details

- It runs on the AI SDK’s own useChat. Point it at any route that returns toUIMessageStreamResponse() and every part lands where it belongs.
- Reasoning becomes the live thought, tool calls become the steps under it, sources become the citations, and the reply streams without re-wrapping.
- The run beside the thread is a live waterfall of every model call and tool, with real durations the hook measures as parts arrive.
- Tools that need approval stop the run on a dashed line. The prompt box steps aside for the approval card, and money takes a second press that names the amount.
- A no is an answer too: the denial goes back to the model, and it says what it did instead.
- The tools list shows what each one is doing right now, and how long its last call took.
- Below 1024px the run folds into a sheet; on a phone the thread, the composer and the card all fit the width.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Tab | Take the suggestion |
| Enter | Send, or approve |
| Esc | Deny |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/agent-chat
```

## For agents

Prompt to give a coding agent: "Add Detent's Agent chat to this project. Fetch https://detentui.com/blocks/agent-chat.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/agent-chat`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `AgentChat` from `@/components/detent/blocks/chat/AgentChat` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `api` | `string` | `'/api/chat'` | Your AI SDK route: anything that returns toUIMessageStreamResponse(). |
| `assistant` | `string` | `'Detent'` | Who’s working, on the approval card and at the top of the run. |
| `tools` | `Record<string, AgentTool>` |  | The tools on your route, by name: what each says while it runs and when it’s done, and for tools that ask first, their card. |
| `starters` | `string[]` |  | Offered while the thread is empty. |
| `followUps` | `string[]` |  | Offered under a finished answer. Ones already asked drop out. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
