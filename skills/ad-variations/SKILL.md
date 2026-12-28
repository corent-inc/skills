---
name: ad-variations
description: Make many versions of one ad picture with Corent, keeping the product the same when a product photo is given. Use for creative testing, A/B sets, or when the user asks for ten options.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# Ad variations

You need the idea in a sentence or two, how many versions (6 if they do not say, 50 at most), and a product picture if there is one.

## Before you spend

- Call `get_balance`. `available_cents` is what can be spent.
- Work out the total from today's prices: `list_models` has a price for every model, and `plan` gives the price of one picture or clip for free.
- Show the plan and the total, and wait for a clear yes. Looking, planning and checking are free. Making is not.
- Pass `max_cost_cents` on every paid call: that call's share of the budget. A call that cannot fit is refused before anything runs.
- Corent picks the model. Pass `quality: "best"` only when the user asks for the best, because it costs more. If the user names a model, keep the name in the prompt.

## Steps

1. **Vary on purpose.** Choose what changes: place, angle, time of day, audience, mood. Write one prompt per version. Use the same `aspect_ratio` for all, `"1:1"` for a feed or `"9:16"` for stories. Keep text out of the pictures and add headlines in an editor.
2. **Make them.**
   - No product picture: one `generate_image_batch` with every prompt as an item and `max_cost_cents` on each. Follow it with `get_batch`, then `get_job` for each result.
   - With a product picture: one `generate_image` per version with `reference_image_urls`. Batch items cannot carry references. If the label must be exact, use `inpaint_image` with a mask that is black over the product and white elsewhere.
3. **Review.** Show a numbered list with each link and its prompt. Make a favourite again with one change.
4. **Motion, if wanted.** `generate_video` with `image_url` set to a winner and `duration_s` 5. Give the price and get a new yes first: a clip costs several times more than a picture.
5. **Deliver.** List every link with its cost. `list_media` finds them again later.

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
