# Image-generation model registry

Only models actually confirmed through the authenticated Kling AI MCP connector
(`who_am_i` call, 2026-12-15) are listed here. Nothing from fal.ai, OpenRouter, or
any other provider is included — see "Not verified" at the bottom for why.

**Provider for everything below:** Kling AI (single MCP connector, OAuth-authenticated,
`status: connected`). Kling proxies some of these models from their original vendors
(Google, OpenAI) rather than hosting all of them itself — "provider" below is who
actually built the model, "access path" is how this project reaches it.

## Verified, empirically used this session

| Model identifier | Access path | Max resolution | Text→image | Image→image | Reference images | Transparency | Output format | Cost (observed) |
|---|---|---|---|---|---|---|---|---|
| `gemini-3-pro-image` (Google, aka "Nano Banana Pro") | Kling `image_to_image` | 4K (1k/2k/4k tiers) | Yes | Yes | Yes, up to 2 (`image_1`,`image_2`) | **Not supported** — no transparent-background parameter exposed; falls back to a solid background from the prompt | PNG (confirmed: all 10 downloads were RGB PNG, no alpha) | **20 credits per 1-image/2k/1:1 generation — but only reliably so from the sphere batch onward.** The tool's own `creditsConsumed` field cannot be trusted on its own: the first 5-card batch claimed 100 total but the real deduction (verified by direct balance check before/after) was only 19. Every generation since (hero environment: 2 credits at 21:9; all 6 spheres: 20 credits each at 1:1) has had its claimed figure match the real deduction exactly. Always verify the real balance directly — never trust the field alone. |
| `kling-image-v4_0` ("Kling Image 4.0") | Kling `image_to_image` | 2k/4k/8k tiers | Yes | Yes (up to 10 refs) | Yes, up to 10 | Not tested (opaque RGBA container observed — alpha channel present but fully opaque, no real transparency) | PNG, RGBA container but fully opaque | **2 credits** for one 21:9/2k generation (hero environment background), verified directly. Only used once this session; don't assume this rate holds at other resolutions or aspect ratios. |
| `gpt-image-2.5` (OpenAI) | Kling `image_to_image` | 1k/2k/4k tiers | Yes | Yes (up to 10 refs) | Yes, up to 10 | Unknown, not tested | Unknown, not tested | **Schema exposes no price at all** — only that the `quality` tier (medium/high/xhigh) "affects pricing," with no number given anywhere. Checked but not used this session for exactly that reason; don't quote a cost for this model without a real test generation and balance check. |

Commercial usage conditions: **not stated anywhere in the tool's own schema or
responses** — Kling's dashboard (kling.ai) is the only place that would say, and I
haven't checked it. Don't treat generated art as cleared for commercial reuse until
you've confirmed that yourself.

Files can be saved locally: **yes, confirmed** — all 5 project illustrations were
downloaded as local PNGs via their result URLs (which expire 24h after generation).

## Listed by Kling, never actually generated with (so cost/format/transparency below are from the schema only, not tested)

| Model identifier | Vendor | Max resolution | Text→image | Image→image | Notes |
|---|---|---|---|---|---|
| `gpt-image-2` | OpenAI | 4K | Yes | Yes (up to 10 refs) | `quality` tier affects price; no transparency flag exposed here |
| `gemini-3.1-flash-image` ("Nano Banana 2") | Google | 4K | Yes | Yes (up to 10 refs) | Faster/cheaper tier of the Pro model above |
| `kling-image-v3_0_omni` | Kling (native) | 2k | Yes | Yes | |
| `kling-image-o1` | Kling (native) | 2k | Yes | Yes | |
| `kling-image-v3_0` | Kling (native) | 2k | Yes | Yes | |
| `kling-image-v2_1` | Kling (native) | 2k | Yes | Yes (subject/scene/style refs) | |

## Not verified at all — requested but not found anywhere in this session

"GPT Image 2.6/2.5 Sunburst", the FLUX family (Max/Pro/Klein), Seedream 5.0 Pro,
Recraft V4 Pro, Ideogram 4, BRIA background removal, Recraft background removal,
Recraft Crisp Upscale, Real-ESRGAN, SAM 2.

**Why:** none of these appear in Kling's own model list, and the fal.ai connector
the user registered was not visible in this session's connector list
(`session_connectors_status` call, 2026-12-15) — it may need a session restart to
appear, or the registration didn't complete. Reporting specs for these would be
guessing, which this registry deliberately avoids.

## Recommended use (based only on what's verified above)

For this project's remaining asset needs (textile drape, architectural portal layer,
hero environments — all of which need true alpha transparency), `gemini-3-pro-image`
through Kling **cannot** deliver true cutouts. Until a model that actually supports
transparency is verified, the working plan is: generate on the obsidian fallback
background (as done for all 5 showcase cards) and let CSS masking do the integration
work, rather than waiting on an unverified capability.
