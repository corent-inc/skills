---
name: storyboard-to-clip
description: Turn a numbered storyboard or shot list into pictures and then one clip per shot with a matching camera move, using Corent. Use when the user already knows their shots and wants them made.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# Storyboard to clips

You need the shots, one line each with what is in frame and what moves, a style if there is one, and a budget.

## Before you spend

- Call `get_balance`. `available_cents` is what can be spent.
- Work out the total from today's prices: `list_models` has a price for every model, and `plan` gives the price of one picture or clip for free.
- Show the plan and the total, and wait for a clear yes. Looking, planning and checking are free. Making is not.
- Pass `max_cost_cents` on every paid call: that call's share of the budget. A call that cannot fit is refused before anything runs.
- Corent picks the model. Pass `quality: "best"` only when the user asks for the best, because it costs more. If the user names a model, keep the name in the prompt.

## Steps

1. **Repeat the shots** as a table: number, frame, movement, seconds (5 unless told otherwise), and the spoken line if any.
2. **Stills.** One `generate_image` per shot with `aspect_ratio` `"16:9"` and the same style. When a person or object comes back, pass the first approved still in `reference_image_urls`. Get a yes on the stills before you make clips.
3. **Clips.** One `generate_video` per still with `image_url`, `duration_s`, and a `camera` value that fits: `static`, `pan_left`, `pan_right`, `zoom_in`, `zoom_out`, `orbit_left`, `orbit_right`, `tilt_up` or `tilt_down`. Leave out `aspect_ratio`. To move from one still to the next, also pass `end_image_url`.
4. **Continuous action.** Ask for `return_last_frame`, then use that `last_frame_url` as the next clip's `image_url`. No still is needed for it.
5. **Changes.** `edit_video` changes something in a finished clip and `extend_video` makes it longer. Both charge for the source clip as well.
6. **Voice.** If there are lines: `list_voices`, then one `generate_speech` with the whole script.
7. **Wait.** `get_job` every 10 to 15 seconds until `completed`. `cancel_job` stops one; a clip that already started is charged.
8. **Deliver.** List every link in shot order with its cost. Corent does not join separate clips, so say they go into any video editor.

Photos of real people are refused as video references. A person made with `generate_image` is accepted, so make the person first. A real person who has been verified works as `asset://<asset id>`; support@corent.tech can verify someone.

For one finished film with several characters and dialogue, use the `make-a-film` skill.

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
