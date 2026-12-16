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
- [ ] Repair version index and changelog; update play pointer only after verified release.

## Standing rules
Fun first; CPU should be entertaining to spectate, with occasional risky moves and dramatic recoveries. Keep stable gameplay changes separate from experimental networking. Preserve old releases. Record each new version, changes, tests and limitations in changelog; provide GitHub playable link. Student distribution only at major milestones. Do not claim implementation or tests without evidence.

Activation: Execute the pending Ho Ho Oh No development dispatch. Read this file and changelog first; update checkboxes only after verification.
