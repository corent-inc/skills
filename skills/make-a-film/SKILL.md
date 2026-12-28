---
name: make-a-film
description: Turn one sentence into one finished film with characters, spoken dialogue and sound, using Corent. Use when the user wants a story, a parody, a trailer or a short film, has several characters, or wants anything longer than about 30 seconds.
license: MIT
compatibility: Needs the Corent connector (https://mcp.corent.tech/mcp) or a Corent API key, and network access.
---

# Make a film

You need the film in one sentence, a length from 10 to 120 seconds (30 if they do not say), and a budget. Corent writes the script, makes each character once, shoots every scene with them, checks the result and joins it.

1. **Plan.** Call `plan_film` with `brief` in the user's own words, `duration_s`, and `aspect_ratio` `"9:16"` for a phone or `"16:9"` for anything else. Planning is free.
2. **Show.** Give the title, each character in one line, each scene in one line with its dialogue, the length, and `estimated_cost_cents` as dollars. The plan is kept for 24 hours.
3. **Ask.** Call `get_balance` and check that `available_cents` covers it. Do not go on without a clear yes. To make it cheaper, plan again: shorter, fewer characters, or 720p.
4. **Make.** Call `make_film` with the `plan_id` and `max_cost_cents` equal to the price the user agreed to. The charge never goes above it. Keep the `film_id`.
5. **Wait.** Call `get_film` about once a minute. It takes 15 to 30 minutes for a 50 second film. Say the stage in one plain sentence, such as "shooting scene 3 of 8". Do not paste the raw answer.
6. **Deliver.** Give `video_url`, the title, the length and `cost_cents` as dollars. If `quality_notes` has something in it, say it in one sentence. If it failed, explain `error_message` in plain words and offer to plan it again.

If the user changes their mind, `cancel_film` stops it. What was already made is charged, never more than the estimate.

| `status` | Say |
|---|---|
| `queued` | Waiting to start |
| `writing` | Writing the script |
| `casting` | Creating the characters |
| `shooting` | Shooting the scenes |
| `checking` | Checking each scene |
| `editing` | Joining the scenes |

No connector? The `corent-api` skill has the same calls for Python, JavaScript and curl.
