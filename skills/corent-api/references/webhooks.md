# Webhooks

Send `webhook_url` (https) and `webhook_secret` (a long random string you keep) with an image, video, film or batch request. When the work ends, Corent sends a `POST` with the same body as `GET /v1/jobs/{id}`. A film sends the body of `GET /v1/films/{film_id}`.

The `X-Corent-Signature` header is `t=<unix seconds>,v1=<hex>`. `v1` is the HMAC-SHA256 of `<t>.<body>` with the secret. Without a `webhook_secret` there is no signature, so always send one.

Rules for the receiver:

1. Read the raw bytes and check the signature before parsing. Parsing first and serialising again changes the bytes.
2. Refuse a `t` more than 300 seconds away.
3. Compare in constant time.
4. Answer 2xx within 10 seconds, then do slow work. There are up to three attempts, a few seconds apart.
5. Handle each `id` once: the same result can arrive twice.
6. If a delivery is lost, read the job. The result is still there.

```python
import hashlib
import hmac
import time


def is_from_corent(body: bytes, header: str, secret: str) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    stamp, received = parts.get("t", ""), parts.get("v1", "")
    if not stamp.isdecimal() or abs(time.time() - int(stamp)) > 300:
        return False
    expected = hmac.new(secret.encode(), stamp.encode() + b"." + body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected.encode(), received.encode())
```

```js
import { createHmac, timingSafeEqual } from "node:crypto";

/** body is a Buffer with the bytes as they arrived. */
function isFromCorent(body, header, secret) {
  const parts = Object.fromEntries(String(header).split(",").map((p) => p.split(/=(.*)/s).slice(0, 2)));
  const age = Math.abs(Date.now() / 1000 - Number(parts.t));
  if (!parts.t || !parts.v1 || !(age <= 300)) return false;
  const expected = createHmac("sha256", secret).update(`${parts.t}.`).update(body).digest();
  const received = Buffer.from(parts.v1, "hex");
  return received.length === expected.length && timingSafeEqual(received, expected);
}
```

In Next.js read `Buffer.from(await request.arrayBuffer())`. In Express use `express.raw({ type: "application/json" })` on that route. In FastAPI use `await request.body()`.
