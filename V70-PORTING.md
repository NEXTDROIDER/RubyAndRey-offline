# v70 porting status

## Current state

The repository currently contains legacy version directories for:
- v59 Android arm64 and iOS;
- v64 Android arm64;
- v65 iOS.

There is no verified v70 Android/iOS implementation in the repository at this point. The existing v64/v65 offsets, packet IDs, object layouts and home-data serializers are not evidence of v70 compatibility.

## Required work

- [ ] Identify the exact v70 client build and platform/ABI.
- [ ] Record the native library build identity (do not reuse offsets from another build).
- [ ] Implement and review v70 native offsets.
- [ ] Audit message IDs and ByteStream/Message layouts.
- [ ] Implement a v70 home-data serializer based on a documented, authorized schema.
- [ ] Add a v70 config template and migration defaults.
- [ ] Add build-time validation that rejects incomplete version targets.
- [ ] Run local offline smoke tests and capture logs for login, home screen, profile and one offline battle.

## Important

Never fill missing offsets with guesses. A wrong function pointer can crash the target process. Until the v70 data and tests exist, the port remains explicitly marked **in progress**.
