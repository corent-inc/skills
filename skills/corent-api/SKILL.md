---
name: corent-api
description: Write code that makes images, videos, films, speech and chat with the Corent API, one key for 1000+ AI models. Use when the user mentions Corent, corent-sdk, the corent Python package or api.corent.tech, or wants to add AI image, video, voice or text to an app and has a Corent key.
license: MIT
compatibility: Needs a Corent API key in CORENT_API_KEY and network access. Python 3.9+ or Node 20+ for the kits.
---

# Build with the Corent API

One API for every AI model. The app says what it wants and Corent picks the model, or the app names one.

- Address: `https://api.corent.tech`, with `Authorization: Bearer $CORENT_API_KEY`.
- Python: `pip install corent`. JavaScript: `npm install corent-sdk`, Node 20 or newer. Prefer these over plain requests: they wait for jobs, retry safely and prevent double charges.
- Every endpoint and field: [references/api.md](references/api.md). Webhooks: [references/webhooks.md](references/webhooks.md). The full machine-readable list is at `https://api.corent.tech/openapi.json`, and live models with prices are at `https://api.corent.tech/v1/models`, no key needed.

## Rules

1. **Price limit on every paid call.** `max_cost_cents` in Python and JSON, `maxCostCents` in JavaScript. A call that cannot fit is refused before anything runs.
2. **The key stays on the server.** Read it from `CORENT_API_KEY`. Never put it in a browser, a mobile app, a URL or a commit. A web app needs its own endpoint that checks who is asking and then calls Corent.
3. **Do not spend while you build.** Test with mocks. Ask the user before you run anything that makes something, and say what it can cost.
4. **Do not guess model names or prices.** Read `/v1/models`. Leave `model` out unless the user wants a certain one: a named model is never replaced.
5. **Videos and films take minutes.** Never make a web request wait for one. Start it, keep the id, and use a webhook or check the job later.
6. **Keep results.** Copy finished files to the app's own storage if they must stay.

## Python

```python
import os
from corent import Corent, InvalidRequestError

client = Corent(os.environ["CORENT_API_KEY"])

image = client.images.generate("a lighthouse at dusk", aspect_ratio="16:9", max_cost_cents=20)
clip = client.videos.generate("slow push in, waves rolling", image_url=image.url, duration_s=5, max_cost_cents=150)
voice = client.speech.generate("Welcome to Corent.", max_cost_cents=20)
answer = client.text.generate("Name three uses for a paperclip.", max_cost_cents=10)
print(image.url, clip.url, voice.url, answer.text, image.cost_cents + clip.cost_cents)

# In a web app: start it, save job.id, finish later.
job = client.videos.generate("a paper boat at sea", max_cost_cents=150, wait=False)
print(client.jobs.get(job.id).status)

try:
    client.videos.generate("a city at night", max_cost_cents=1)
except InvalidRequestError as refused:
    print("Refused, nothing charged:", refused)
```

## JavaScript

```js
import { Corent, InvalidRequestError } from "corent-sdk";

const client = new Corent(process.env.CORENT_API_KEY);

const image = await client.images.generate("a lighthouse at dusk", { aspectRatio: "16:9", maxCostCents: 20 });
const clip = await client.videos.generate("slow push in, waves rolling", { imageUrl: image.url, durationS: 5, maxCostCents: 150 });
const voice = await client.speech.generate("Welcome to Corent.", { maxCostCents: 20 });
const answer = await client.text.generate("Name three uses for a paperclip.", { maxCostCents: 10 });
console.log(image.url, clip.url, voice.url, answer.text, image.costCents + clip.costCents);

// In a web app: start it, save job.id, finish later.
const job = await client.videos.generate("a paper boat at sea", { maxCostCents: 150, wait: false });
console.log((await client.jobs.get(job.id)).status);

try {
  await client.videos.generate("a city at night", { maxCostCents: 1 });
} catch (error) {
  if (!(error instanceof InvalidRequestError)) throw error;
  console.log("Refused, nothing charged:", error.message);
}
```

## Chat with the OpenAI client

Set the base URL to `https://api.corent.tech/v1` and the model to `corent`, or a name from `/v1/models`. Always set `max_tokens`, because the price limit is worked out on it.

```python
from openai import OpenAI

chat = OpenAI(base_url="https://api.corent.tech/v1", api_key=os.environ["CORENT_API_KEY"])
reply = chat.chat.completions.create(
    model="corent", max_tokens=200, messages=[{"role": "user", "content": "Say hello."}],
    extra_body={"max_cost_cents": 10},
)
print(reply.choices[0].message.content)
```

## Common jobs

| The user wants | Do this |
|---|---|
| The same product or person again | `reference_image_urls` on images. On video, `model` `corent-seedance-2.5` with `reference_image_urls`, and `@Image 1` in the prompt |
| A picture that moves | `image_url` on video. Leave out `aspect_ratio` |
| A longer scene | `return_last_frame`, then that frame as the next clip's `image_url` |
| A story with dialogue | `client.films.plan(...)` is free. Show the price, then `client.films.create(...)` |
| Many at once | `client.batches.images([...])`, up to 50 |
| A local file as input | `client.upload("photo.png")`, then its `url` |
| A bill per customer | `customer_id` on every call, then `client.usage(customer_id=...)` |
| The best possible result | `quality="best"`. It costs more, so say so |

## Check your work

- Every paid call has a price limit.
- No key in client code, logs or the repository.
- 402 (no balance), 429 (wait `Retry-After`) and failed jobs are handled, with a message a person understands.
- A webhook checks its signature before it trusts the body.
