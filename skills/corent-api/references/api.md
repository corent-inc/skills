# API reference

JSON in and out. JSON field names are below; Python uses the same names and JavaScript uses camelCase. A field that is not listed for an endpoint does not exist: do not invent one.

## Every paid call

| Field | |
|---|---|
| `max_cost_cents` | The most it may cost. Always send it |
| `quality` | `"best"` for the top model. Leave out for the default |
| `model` | An exact name from `GET /v1/models`. Leave out and Corent picks |
| `customer_id` | Your own user's id, for a bill per user |

Images, videos, speech and chat take all four. The image tools (upscale, remove background, edit) take only `max_cost_cents` and `customer_id`. A film takes no `model`.

Send an `Idempotency-Key` header with any unique text when you call without a kit, so a retry returns the first job. Answers carry `meta.cost_cents`, `meta.model` and `meta.unsupported_options`.

## Make

| Endpoint | Fields |
|---|---|
| `POST /v1/images/generate` | `prompt`, `aspect_ratio` (1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3) or `width` and `height`, `style` (photorealistic, artistic, anime, logo, text_focused, cinematic), `n` 1 to 10, `reference_image_urls` up to 16, `source_image_url` with `strength`, `negative_prompt`, `seed`, `output_format`, `transparent`, `enhance_prompt`, `async`, `webhook_url`, `webhook_secret` |
| `POST /v1/videos/generate` | `prompt`, `duration_s`, `resolution` (720p, 1080p, 4k), `aspect_ratio`, `image_url`, `end_image_url`, `camera`, `audio`, `return_last_frame`, `reference_image_urls`, `reference_video_urls`, `reference_audio_urls`, `task` (auto, reference, edit, extend), `negative_prompt`, `seed`, `fps`, `output_format`, `enhance_prompt`, `webhook_url`, `webhook_secret` |
| `POST /v1/audio/speech` | `text` up to 5,000 characters, `voice_id` from `GET /v1/voices`, `language`, `speed`, `stability`, `similarity`, `style`, `output_format` |
| `POST /v1/chat/completions` | OpenAI fields, plus the four above |
| `POST /v1/films/plan` | `brief`, `duration_s` 10 to 120, `aspect_ratio`, `resolution`, `language`. Free |
| `POST /v1/films` | `plan_id`, or a `brief` with the same fields as the plan. `max_cost_cents` (required), `webhook_url`, `webhook_secret` |
| `POST /v1/images/upscale`, `/remove-background` | `image_url`, `max_cost_cents` |
| `POST /v1/images/edit` | `image_url`, `mask_url` (white is made again, black is kept), `prompt` |
| `POST /v1/images/generate/batch`, `/v1/videos/generate/batch` | `items` up to 50, each with its own `max_cost_cents` |
| `POST /v1/uploads` | A form with `file`, up to 25 MB. Free. The answer's `url` works in every field above |

## Follow

| Endpoint | |
|---|---|
| `GET /v1/jobs/{id}` | `status` ends as completed, failed or cancelled. Results are in `images[]`, `videos[]` or `audio[]`, each with a `url` |
| `GET /v1/jobs/{id}/stream` | The same as server-sent events |
| `POST /v1/jobs/{id}/cancel` | A video that already started is charged |
| `GET /v1/films/{film_id}` | Finished film in `video_url` |
| `GET /v1/batches/{id}` | How many are done |

Images usually answer 200 with the result. A slow one, `async` or a webhook answers 202 with an id. Videos always answer 202.

## Look up, free

`GET /v1/models` and `GET /v1/status` need no key. `GET /v1/voices`, `GET /v1/account/balance`, `GET /v1/account/usage?customer_id=` and `GET /v1/requests` do. `POST /v1/intent` with `intent` prices a request in plain words without making it.

## Rules that trip people up

- With `image_url`, leave out `aspect_ratio`.
- `image_url` and `end_image_url` cannot be mixed with any `reference_*` field.
- Video references need `corent-seedance-2.5` or `corent-seedance-2.6`, and the prompt names them `@Image 1`, `@Video 1`, `@Audio 1`.
- `task` `edit` keeps the clip's length, so leave out `duration_s`.
- Photos of real people are refused as video references. A person made with Corent is accepted.
- Chat needs `max_tokens`. A streamed answer is not kept: repeating its `Idempotency-Key` gets a 409, never a second charge.

## Errors

`{"error": {"code", "message", "type"}, "detail"}`. Show `error.message`.

| | |
|---|---|
| 400 | Wrong request, or nothing fits under `max_cost_cents` |
| 401, 403 | Key missing or not allowed to do this |
| 402 | Not enough balance |
| 409 | `Idempotency-Key` used before for something else |
| 422 | A field did not validate, or the prompt is not allowed |
| 429 | Wait the seconds in `Retry-After` |
| 502, 503 | Try again in a moment |

Kit errors: `InvalidRequestError`, `InsufficientBalanceError`, `RateLimitedError`, `GenerationFailedError`, all under `CorentError`.
