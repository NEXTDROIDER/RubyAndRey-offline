# Ruby & Rey v70 — Android arm64

This directory is a **porting scaffold**, not a working v70 offset map.

Do not copy values from v64 or another build into this target. Native addresses and object layouts must be verified against the exact v70 Android arm64 build before the runtime can be enabled.

## Current state

- Target: Brawl Stars v70, Android arm64
- Offset map: unavailable / unverified
- Runtime activation: blocked
- v64 compatibility: not assumed

## Enabling the target

1. Obtain authorized v70 build metadata and validate the exact ABI/build identity.
2. Record each required offset in `port-status.json` only after independent verification.
3. Set `verified` to `true` only when every required field is populated and reviewed.
4. Run `npm run check:v70`.
5. Add the runtime version module only after the check passes.

The checker intentionally fails while this target is incomplete. This prevents a v70 build from silently reusing incompatible v64 offsets.
