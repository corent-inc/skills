# Corent skills

Skills that teach Claude Code, Cursor, Codex and other coding agents to work with [Corent](https://corent.tech), one API for every AI model: 1000+ models from 50+ labs for image, video, voice and text, on one key. They follow the open [Agent Skills](https://agentskills.io) format.

| Skill | What the agent can do with it |
|---|---|
| [`corent-api`](skills/corent-api/SKILL.md) | Add images, video, films, voice or chat to your app, with price limits, webhooks and safe keys |
| [`make-a-film`](skills/make-a-film/SKILL.md) | One sentence to a finished film with characters, dialogue and sound |
| [`product-ugc-reel`](skills/product-ugc-reel/SKILL.md) | A vertical creator-style reel for one product |
| [`character-series`](skills/character-series/SKILL.md) | One character, the same in every scene |
| [`storyboard-to-clip`](skills/storyboard-to-clip/SKILL.md) | A numbered storyboard to pictures and clips |
| [`ad-variations`](skills/ad-variations/SKILL.md) | Many versions of one ad picture |
| [`faceless-explainer`](skills/faceless-explainer/SKILL.md) | A narrated explainer without a presenter |

## Install

**Any agent**, with the open [skills](https://github.com/vercel-labs/skills) installer. It finds your agents and asks where to put them:

```bash
npx skills add corent-inc/skills
```

**Claude Code**, as a plugin:

```text
/plugin marketplace add corent-inc/skills
/plugin install corent@corent
```

**By hand:** copy the folders inside `skills/` to where your agent looks.

| Agent | In one project | For every project |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.agents/skills/` or `.cursor/skills/` | `~/.agents/skills/` or `~/.cursor/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |

## Give the agent a key

Create one at [corent.tech/dashboard/api-keys](https://corent.tech/dashboard/api-keys). Make it a separate key with a daily spending limit.

- `corent-api` writes code that reads the key from `CORENT_API_KEY`.
- The six recipes use the [Corent connector](https://github.com/corent-inc/corent-mcp). In Claude Code: `claude mcp add --transport http corent https://mcp.corent.tech/mcp`

## Then ask

- "Add image generation to this app with Corent. Keep each picture under 20 cents."
- "Make a 30 second film about a baker who finds a treasure map."
- "Turn this product photo into a reel for TikTok, under five dollars."

Every recipe plans first, shows the price, and waits for your yes before it spends anything.

## Links

[Docs](https://corent.tech/docs) · [Examples](https://github.com/corent-inc/corent-examples) · [Guides and OpenAPI file](https://github.com/corent-inc/docs) · [Pricing](https://corent.tech/pricing)

Questions: [support@corent.tech](mailto:support@corent.tech). MIT licensed, see [LICENSE](LICENSE).
