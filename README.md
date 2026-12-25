# Ruby & Rey Offline

Ruby & Rey Offline is the community fork maintained by NEXTDROIDER.

**Target game version:** Brawl Stars v70  
**Current port status:** groundwork only — v70 runtime compatibility is not yet verified.

## Project

This repository contains an offline-client Frida agent and version-specific native offsets and packet serializers. The existing checked-in implementation targets older game builds (v59/v64 and a partial v65 iOS target). Those offsets and message layouts must not be assumed to work on v70.

## Build

Install Node.js and dependencies:

```sh
npm install
```

Build a target for a version that has a complete implementation:

```sh
npm run build -- --gmv=64 --device=android
```

The v70 target is intentionally not advertised as buildable yet. See [V70 porting status](V70-PORTING.md).

## v70 compatibility requirements

A real v70 port needs verified version-specific data for each supported platform/ABI:
- native library build identity and architecture;
- function and structure offsets;
- message identifiers and serialization layouts;
- home-data schema and game resource/config compatibility;
- device-side smoke tests against the exact v70 build.

Do not copy old offsets forward or label an older binary as v70.

## Safety and scope

This project is for local offline experimentation. It does not provide online matchmaking, server impersonation, account access, or anti-cheat bypass functionality.

## Upstream attribution

This fork retains the upstream GPL-3.0-or-later license. The original project credits Natesworks and Banaanae; player-profile work by kubune; and contributions from the Royale Brawl, libgud and SMP projects. See the source history and LICENSE for applicable notices.
