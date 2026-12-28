# Contributing

Bug reports, fixes and small improvements to the Corent skills are welcome.

- **Something is broken:** open an issue with the version, what you ran, and what happened. Remove your API key first.
- **A bigger change:** open an issue before you write it, so we can agree on the shape.
- **Your account, a charge or a job:** email [support@corent.tech](mailto:support@corent.tech) instead. Issues are public.
- **A security problem:** follow [SECURITY.md](SECURITY.md).

## Set up

You need Node 20 or newer.

```bash
node scripts/check.mjs
```

Keep a skill short and write it as instructions to the agent. It must show the price and wait for a yes before anything that costs money, and send `max_cost_cents` on every paid call. Do not write prices or long model lists into a skill: they change, and the live list has them.

By sending a change you agree that it is licensed under the license in this repository.
