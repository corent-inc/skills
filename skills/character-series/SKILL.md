---
name: character-series
description: Keep one character the same across many pictures and clips with Corent. Use when the user wants the same person, mascot or creature again in new places, a comic or story with a recurring character, or a consistent AI presenter.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# One character, many scenes

You need who the character is (age, look, clothes, mood), the scenes, and a budget.

## Before you spend

- Call `get_balance`. `available_cents` is what can be spent.
- Work out the total from today's prices: `list_models` has a price for every model, and `plan` gives the price of one picture or clip for free.
- Show the plan and the total, and wait for a clear yes. Looking, planning and checking are free. Making is not.
- Pass `max_cost_cents` on every paid call: that call's share of the budget. A call that cannot fit is refused before anything runs.
- Corent picks the model. Pass `quality: "best"` only when the user asks for the best, because it costs more. If the user names a model, keep the name in the prompt.

## Steps

1. **Portrait.** One `generate_image` with `aspect_ratio` `"3:4"`: the character alone, full body, plain background, face clear. Show it and change one thing at a time until the user approves. Everything after is built from this picture.
2. **Scenes.** One `generate_image` per scene with `reference_image_urls` set to the portrait. Keep the style words the same every time. If you add a second reference, such as a product, keep the portrait first.
3. **Clips, if wanted.** `generate_video` with `model` `"corent-seedance-2.5"`, `reference_image_urls` set to the portrait, a prompt that names `@Image 1`, `duration_s` 5 and `return_last_frame` true. Do not send `image_url` with references.
4. **Same scene, longer.** Start the next clip from the last one: `image_url` set to the finished job's `last_frame_url`, with no references and no `aspect_ratio`. The action continues without a cut.
5. **Wait.** `get_job` every 10 to 15 seconds until `completed`.
6. **Deliver.** List every result with its cost, and give the user the portrait's link: it brings this character back any time.

Photos of real people are refused as video references. A person made with `generate_image` is accepted, so make the person first. A real person who has been verified works as `asset://<asset id>`; support@corent.tech can verify someone.

For one finished film with several characters and dialogue, use the `make-a-film` skill.

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
