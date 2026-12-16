# HoHoOhNo — canonical development dispatch

Updated 2026-12-16. Captain GO already granted for all pending tasks below.

## Current versions
- Canonical gameplay source: [v1.38](HoHoOhNo-v1.38.html), verified blob 469231f6ab6fc19924d0594be0efc745da1d8e09.
- Networking prototype: [Relay Test 4](HoHoOhNo-relay-test-4.html). User observed phone-to-PC latency improve from ~500 ms to ~100 ms at 93 ms ping.
- [play.html](play.html) previously verified as v0.97; not canonical.
- [CHANGELOG.md](CHANGELOG.md) currently ends at v0.52. Reconstruct missing release history from version files and Git commits; distinguish verified changes from unknowns. Do not invent history.

## Approved backlog (not implemented)
- [ ] CPU cookie finale softlock: detect exhausted/unreachable cookie route from permanent final present; deliberately fall and use normal respawn/life rules if no viable path. Add general stall safeguard without disrupting normal climbing.
- [ ] Universal damage knockback: victim damage amplifies all external pushes/throws (cage, grapple, smash, bump, spring glove, snowballs, explosions, enemy attacks). Reuse existing multiplier; avoid double scaling; exclude voluntary jumps, movement and air dodges.
- [ ] Cage elf: preserve counter; failed counter at edge throws downward and outward. Preserve stamina and recovery options; suggested initial downward speed 40% terminal before damage scaling, tune by playtest.
- [ ] Regression test and publish separately versioned gameplay fixes.
- [ ] Experimental v1.38-MP1: integrate Relay Test 4 into actual v1.38. PC host, phone/device joins by room code, two humans, difficulty 3, no CPU initially. Host authoritative shared world, physics, combat, enemies, equipment, cookies, stamina and damage. Reuse input prediction/reconciliation, ordered jump edges, remote interpolation and diagnostics. Test two devices; preserve original v1.38 and relay prototype.
- [ ] Reconstruct missing version history from Git commits and versioned files. Do not update or rely on play.html as a canonical link.

## Standing rules
Fun first; CPU should be entertaining to spectate, with occasional risky moves and dramatic recoveries. Keep stable gameplay changes separate from experimental networking. Preserve old releases. Record each new version, changes, tests and limitations in changelog; provide GitHub playable link. Student distribution only at major milestones. Do not claim implementation or tests without evidence.

Activation: Execute the pending Ho Ho Oh No development dispatch. Read this file and changelog first; update checkboxes only after verification.

## Permanent workflow / source of truth
This file is the living development record, not a disposable dispatch. Captain (Roy) sets design priorities and authorizes work; Tank handles specification/QA; Forge implements. GO authorizes agreed work; do not request repeat approval. Record all future proposals here immediately, distinguishing proposed, approved, in progress, blocked, and verified complete. Preserve completed tasks in history. Start each session by reading this file, checking canonical source and pending work. End each session by updating this file with actual changes, tests, blockers and next actions. Prefer targeted edits and lightweight tests; do not generate redundant deliverables. Never claim background work or unverified releases. Use immutable version-specific playable URLs, not play.html. Keep legacy play.html untouched for old links. Student releases only at major milestones.

## Future design roadmap
- Approved: online multiplayer prototype, then validate real-device latency and shared-world correctness before expanding player counts.
- Standing design: solo teaches climbing; battleground teaches combat; nemesis tutorials only in nemesis encounters. Default competitive experience: human vs one AI, random storms, difficulty 3. Verify current implementation before changing.
- Standing design: preserve skill expression, counterplay, readable combat, entertaining CPU risk-taking and recoveries. Fun takes precedence over CPU win rate.
- Future ideas not yet specified or approved for implementation must be recorded here when discussed, with acceptance criteria and status.

## Version history and changelog
Canonical play URL: https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.38.html

| Version | Record |
|---|---|
| v1.38 | Verified source exists; Captain identified as canonical. Detailed changes and test history require reconstruction. |
| Relay Test 4 | Separate network prototype; Captain observed ~100 ms phone-to-PC delay at 93 ms ping, improved from ~500 ms. Not integrated gameplay. |
| v0.97 | Previously inspected legacy play.html label; not current. |
| v0.97c | Historical playtest notes mention grapple/slam range, minimap and cookie-run collision requests; implementation not independently verified. |
| v0.4 | Historical Captain gameplay milestone; detailed verification pending. |

History gap: v0.53 through v1.38 not fully audited. Recover from repository commits and actual files; do not infer shipped changes from requests. For every future release record date, version, source link, commit, changes, tests, known limitations and promotion status. Append verified entries here and synchronize CHANGELOG.md.

### Preserved legacy changelog (verbatim snapshot)

# HoHoOhNo! release history

[Current play link](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/play.html)

Preserve versioned releases; never replace an older released build with a newer version. Record changes, test results and known limitations before updating play.html. Historical entries reconstructed from development notes; older entries are not exhaustive.

| Version | Changes |
|---|---|
| [0.52](HoHoOhNo-v0.52.html) | Mobile single camera, floating joystick, full action zones, reversible layout, optional desktop split except mandatory local PvP; opaque opponents with cyan glow; 5% ambitious route roll, 1/3 finale panic. Syntax and CPU benchmark passed: D1 14/20, D3 12/20, D5 3/20, no timeouts. Device/browser playtest pending. |
| [0.51j](HoHoOhNo-v0.51j.html) | Airborne target retention fixed; competent AI checkpoint. 100 each D1/D3/D5: 89/91/41 wins. |
| [0.51i](HoHoOhNo-v0.51i.html) | Zigzag finale cookies. |
| [0.51h](HoHoOhNo-v0.51h.html) | Solo keyboard aliases. |
| [0.51g](HoHoOhNo-v0.51g.html) | Permanent final present, Ghost Phase landings, split cameras. |
| [0.51e](HoHoOhNo-v0.51e.html) | Compact stamina rings. |
| [0.51d](HoHoOhNo-v0.51d.html) | Obstacle-aware CPU route planning. |
| [0.51c](HoHoOhNo-v0.51c.html) | Black present jump threshold reset. |
| [0.51b](HoHoOhNo-v0.51b.html) | Adaptive jump charge and trap avoidance. |
| [0.51a](HoHoOhNo-v0.51a.html) | Individual finale cookies, Ghost Phase, retry fix. |
| [0.51](HoHoOhNo-v0.51.html) | Independent cameras, threat response and personality traits. |
| 0.50l | Grace respawn and comeback. |
| 0.50k | Contestant-count present durability. |
| 0.50i | Stomp stamina transfer, elf surfing. |
| 0.50h | Spectator speed and skip. |
| 0.49 | Seven difficulty ranks. |
| 0.48b | Five difficulties, paired frost shots. |
| 0.48a | Elf camouflage. |
| 0.48 | Replayable procedural difficulty menu. |
| [0.40](Ho-Ho-Oh-No-Gameplay-Checkpoint-v0.40.html) | Captain-approved gameplay checkpoint. |

Earlier details: DEVELOPMENT-CHECKLIST.md and MULTIPLAYER-DIRECTION.md. Historical links are relative to this repository directory; use GitHub Pages base for playable versions. Browser verification is distinct from source and simulation checks.

