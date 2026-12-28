---
name: product-ugc-reel
description: Make a vertical, creator-style reel for one product with Corent, with stills that keep the product the same, a clip from each still, and one voice track. Use when the user wants a TikTok, Reels or Shorts video for a product.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# Product reel

You need a picture of the product, one line on who it is for and what to say, and a budget. `upload_image` turns a local file into a link.

## Before you spend

- Call `get_balance`. `available_cents` is what can be spent.
- Work out the total from today's prices: `list_models` has a price for every model, and `plan` gives the price of one picture or clip for free.
- Show the plan and the total, and wait for a clear yes. Looking, planning and checking are free. Making is not.
- Pass `max_cost_cents` on every paid call: that call's share of the budget. A call that cannot fit is refused before anything runs.
- Corent picks the model. Pass `quality: "best"` only when the user asks for the best, because it costs more. If the user names a model, keep the name in the prompt.

## Steps

1. **Shot list.** Four vertical shots: hook, product in use, the benefit, what to do next. One line of narration each, under 1,000 characters in all, because speech is charged per started block of 1,000.
2. **Stills.** One `generate_image` per shot with `reference_image_urls` set to the product picture, `aspect_ratio` `"9:16"` and `style` `"photorealistic"`. Show them and get a yes before you make clips.
3. **Exact labels.** If a logo or label must be perfect, use `inpaint_image` with a mask that is black over the product and white everywhere else. Everything under the black part keeps its pixels.
4. **Clips.** One `generate_video` per approved still with `image_url` set to the still, `duration_s` 5 and `audio` false. Leave out `aspect_ratio`: the clip keeps the still's shape. If the product must stay exact while it turns, use `model` `"corent-seedance-2.5"` with `reference_image_urls` and name it `@Image 1` in the prompt. Never send that together with `image_url`.
5. **Voice.** `list_voices`, let the user choose, then one `generate_speech` with the whole script.
6. **Wait.** `get_job` every 10 to 15 seconds until `completed`. A clip takes 1 to 5 minutes and is in `videos[0].url`.
7. **Deliver.** List every still, clip and the voice track in order, each with its cost. Corent does not join separate clips, so say they go into any video editor.

Photos of real people are refused as video references. A person made with `generate_image` is accepted, so make the person first. A real person who has been verified works as `asset://<asset id>`; support@corent.tech can verify someone.

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
