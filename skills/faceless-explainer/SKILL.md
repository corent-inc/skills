---
name: faceless-explainer
description: Make a narrated explainer video without a presenter, using Corent for one picture and one clip per scene and a single voice track. Use for YouTube explainers, course clips, or requests like explain this in 30 seconds.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# Explainer without a presenter

You need the topic, who it is for, a length (30 seconds if they do not say), and a budget.

## Before you spend

- Call `get_balance`. `available_cents` is what can be spent.
- Work out the total from today's prices: `list_models` has a price for every model, and `plan` gives the price of one picture or clip for free.
- Show the plan and the total, and wait for a clear yes. Looking, planning and checking are free. Making is not.
- Pass `max_cost_cents` on every paid call: that call's share of the budget. A call that cannot fit is refused before anything runs.
- Corent picks the model. Pass `quality: "best"` only when the user asks for the best, because it costs more. If the user names a model, keep the name in the prompt.

## Steps

1. **Script.** Write it yourself, it is free: about 2.5 words a second and one scene per 5 seconds. Each scene is one spoken sentence and one thing to see. Stay under 1,000 characters when you can, because speech is charged per started block of 1,000. Get a yes on the script.
2. **Stills.** One `generate_image` per scene, `aspect_ratio` `"16:9"`, or `"9:16"` for shorts, in one style. Show objects and simple diagrams, not faces, and no text to read.
3. **Clips.** One `generate_video` per still with `image_url`, `duration_s` 5, a gentle `camera` such as `zoom_in`, and `audio` false. Leave out `aspect_ratio`.
4. **Voice.** `list_voices`, choose a clear one, then one `generate_speech` with the whole script.
5. **Wait.** `get_job` every 10 to 15 seconds until `completed`.
6. **Deliver.** List every clip and the voice track in order with its cost. Corent does not join separate clips, so say they go into any video editor.

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
