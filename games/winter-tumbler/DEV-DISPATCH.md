# HoHoOhNo — canonical development dispatch

Updated 2026-12-16. Captain GO already granted for all pending tasks below.

## Current versions
- Canonical gameplay source: [v1.38](HoHoOhNo-v1.38.html), verified blob 469231f6ab6fc19924d0594be0efc745da1d8e09.
- Networking prototype: [Relay Test 4](HoHoOhNo-relay-test-4.html). User observed phone-to-PC latency improve from ~500 ms to ~100 ms at 93 ms ping.
- Legacy play.html (v0.97) deleted 2026-12-16; never recreate as canonical link.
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
This file is the living development record, not a disposable dispatch. Captain (Roy) sets design priorities and authorizes work; Tank handles specification/QA; Forge implements. GO authorizes agreed work; do not request repeat approval. Record all future proposals here immediately, distinguishing proposed, approved, in progress, blocked, and verified complete. Preserve completed tasks in history. Start each session by reading this file, checking canonical source and pending work. End each session by updating this file with actual changes, tests, blockers and next actions. Prefer targeted edits and lightweight tests; do not generate redundant deliverables. Never claim background work or unverified releases. Use immutable version-specific playable URLs, not play.html. Legacy play.html deleted with Captain approval on 2026-12-16. Student releases only at major milestones.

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


### Historical changelog (synchronized snapshot)

# HoHoOhNo! release history

[Canonical v1.38 play link](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.38.html)

Preserve versioned releases; never replace an older released build with a newer version. Record changes, test results and known limitations before promoting a version-specific release. Historical entries reconstructed from development notes; older entries are not exhaustive.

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

## Recovered Git commit records (2026-12-16 audit)
Commit messages are historical evidence, not independent gameplay test results. Search coverage is incomplete.

- 2026-12-11 — [23ecac9a](https://github.com/RTF-Studios/wayfinder-preview/commit/23ecac9a5f11c9411208c86cfb728cb4ec95ba3a): Publish HoHoOhNo! v0.55b
- 2026-12-11 — [383c3a54](https://github.com/RTF-Studios/wayfinder-preview/commit/383c3a541d1f3648e4cbf73a9cebb3ad599afac2): Publish HoHoOhNo! v0.55a
- 2026-12-11 — [d9fdb60f](https://github.com/RTF-Studios/wayfinder-preview/commit/d9fdb60fb9e14962b51f735c508719326ae0199c): HoHoOhNo! v0.55a: Nemesis excluded from conventional abilities
- 2026-12-11 — [f7759d2f](https://github.com/RTF-Studios/wayfinder-preview/commit/f7759d2f289ca0598ff05355e932bd9f9a8aab9c): Publish HoHoOhNo v0.52 to permanent play link
- 2026-12-11 — [04dc848a](https://github.com/RTF-Studios/wayfinder-preview/commit/04dc848a297fbe1e0a31ca5fdb6a3a1c9a0b4dae): Update Santa Jump demo download to HoHoOhNo! v0.52
- 2026-12-10 — [532dd9cd](https://github.com/RTF-Studios/wayfinder-preview/commit/532dd9cd68547a8e544844639a8b3bf1397f2a30): HoHoOhNo! v0.50e side clearance then landing waypoint CPU
- 2026-12-10 — [af4a9427](https://github.com/RTF-Studios/wayfinder-preview/commit/af4a9427bb1aa28bef71aeb01fc039f7be8c5af0): HoHoOhNo! v0.50b trajectory planning and solo CPU simulation
- 2026-12-11 — [ee8979e6](https://github.com/RTF-Studios/wayfinder-preview/commit/ee8979e64dc935f128c6c2e19366bbe8c17a3375): HoHoOhNo! v0.55b ability visibility, safe mount, tutorials and respawn
- 2026-12-15 — [62ae254b](https://github.com/RTF-Studios/wayfinder-preview/commit/62ae254bc3520f03318b8fff94433588ea8690be): Release HoHoOhNo v1.27: treasure odds, grace hearts and contested arena healing
- 2026-12-10 — [d4764bc6](https://github.com/RTF-Studios/wayfinder-preview/commit/d4764bc61675ae601f18efe80e92b86446e2bd50): HoHoOhNo! v0.50d input-only CPU route and air-jump planning
- 2026-12-10 — [36816d37](https://github.com/RTF-Studios/wayfinder-preview/commit/36816d373398adcd0016fc873676160f4406dd24): Lock HoHoOhNo! emergent multiplayer, grace life, defense and CPU training priorities
- 2026-12-10 — [f9d7b98b](https://github.com/RTF-Studios/wayfinder-preview/commit/f9d7b98baa048e56aa4d26f4a8ed37b01a5f8944): HoHoOhNo! v0.50c timed stamina defense and crossed-arm guard pose
- 2026-12-08 — [77976c85](https://github.com/RTF-Studios/wayfinder-preview/commit/77976c853393b39f973429d2a7b41de1634c631f): Archive Winter Tumbler v0.40
- 2026-12-08 — [9a8eb313](https://github.com/RTF-Studios/wayfinder-preview/commit/9a8eb3130c3880726a26a683ceefcb3a44cbf8d5): Archive Winter Tumbler v0.39
- 2026-12-08 — [2fc15033](https://github.com/RTF-Studios/wayfinder-preview/commit/2fc1503374a4402cb89009d227cac9d8cd9e30ca): Archive Winter Tumbler v0.38
- 2026-12-08 — [05f744ea](https://github.com/RTF-Studios/wayfinder-preview/commit/05f744ea390ec8cc6c267d7f1b1c7862a8e33b22): Archive Winter Tumbler v0.37
- 2026-12-08 — [a0f1af75](https://github.com/RTF-Studios/wayfinder-preview/commit/a0f1af750bb4f6af31bb2febcab7bec68c6352e3): Archive Winter Tumbler v0.36
- 2026-12-08 — [3d9aab56](https://github.com/RTF-Studios/wayfinder-preview/commit/3d9aab5603e370033b474a38edd974334cd86803): Archive Winter Tumbler v0.35
- 2026-12-08 — [c27970d4](https://github.com/RTF-Studios/wayfinder-preview/commit/c27970d465076f8cfcf5b569534a1dedc0100773): Archive Winter Tumbler v0.34
- 2026-12-08 — [5193973d](https://github.com/RTF-Studios/wayfinder-preview/commit/5193973d707b94e1592825e7f3628cc042423045): Archive Winter Tumbler v0.33
- 2026-12-08 — [24eee704](https://github.com/RTF-Studios/wayfinder-preview/commit/24eee704e01309287b3e0ea2f46db990e94dab92): Archive Winter Tumbler v0.32
- 2026-12-08 — [a4734a32](https://github.com/RTF-Studios/wayfinder-preview/commit/a4734a3288f6621badd4849eabb1ceeafff934f8): Archive Winter Tumbler v0.31
- 2026-12-08 — [1de75c4b](https://github.com/RTF-Studios/wayfinder-preview/commit/1de75c4b4fc3f2791dab3915f7f295381b1ac3ef): Archive Winter Tumbler v0.30
- 2026-12-08 — [0d0ecf5b](https://github.com/RTF-Studios/wayfinder-preview/commit/0d0ecf5be5570a08f57b5637271320c6016a06a7): Archive Winter Tumbler v0.29
- 2026-12-08 — [b50710f7](https://github.com/RTF-Studios/wayfinder-preview/commit/b50710f79836200ea5be943dc076d76a4a519fed): Archive Winter Tumbler v0.28
- 2026-12-08 — [0010d7c3](https://github.com/RTF-Studios/wayfinder-preview/commit/0010d7c331b98f9c3a76043f75bce33b5cd0e756): Archive Winter Tumbler v0.27
- 2026-12-08 — [cb83d056](https://github.com/RTF-Studios/wayfinder-preview/commit/cb83d056c0eca432a853c5e29055c3e280ef252e): Archive Winter Tumbler v0.26
- 2026-12-08 — [c87a2956](https://github.com/RTF-Studios/wayfinder-preview/commit/c87a29562ccc33398fc9cac438a8c74b16be222e): Archive Winter Tumbler v0.25
- 2026-12-08 — [5b858959](https://github.com/RTF-Studios/wayfinder-preview/commit/5b8589595d5095254a498151e32639f7c6bafc8f): Archive Winter Tumbler v0.24
- 2026-12-08 — [33c9ab7f](https://github.com/RTF-Studios/wayfinder-preview/commit/33c9ab7f3b26c09ac29d7ab48901b3ccb17d30ea): Archive Winter Tumbler v0.23
- 2026-12-08 — [fa0c3c72](https://github.com/RTF-Studios/wayfinder-preview/commit/fa0c3c72fda75ffff38fa0ff33593ea62d2e7f08): Archive Winter Tumbler v0.22
- 2026-12-08 — [2e67ff8e](https://github.com/RTF-Studios/wayfinder-preview/commit/2e67ff8e727323ac6fa3856afabd8f6a157b43ea): Archive Winter Tumbler v0.21
- 2026-12-08 — [e4ce798c](https://github.com/RTF-Studios/wayfinder-preview/commit/e4ce798c9e28c4e39e290cb98994fa5d59f51452): Archive Winter Tumbler v0.20
- 2026-12-14 — [43340068](https://github.com/RTF-Studios/wayfinder-preview/commit/43340068e0855c58322c4db78d7a13b7598ebcf7): Publish Winter Tumbler v0.97 combat pass
- 2026-12-14 — [4b735d8e](https://github.com/RTF-Studios/wayfinder-preview/commit/4b735d8e2f6fc882e05061056a3bc4d007bbf40d): Save Winter Tumbler v0.97 combat pass
- 2026-12-08 — [9e0afd48](https://github.com/RTF-Studios/wayfinder-preview/commit/9e0afd48c6c910e840c0ae17e724a1a849b2cf34): Winter Tumbler v0.17: ninja elf rivals
- 2026-12-08 — [6ac01d36](https://github.com/RTF-Studios/wayfinder-preview/commit/6ac01d36dc387aaa0dfa7f23a92e19e0b2bd0469): Add Winter Tumbler v0.1 playable platformer
- 2026-12-08 — [f9c15c02](https://github.com/RTF-Studios/wayfinder-preview/commit/f9c15c028e1c1682ba791d7f80c0b8201b0836d1): Winter Tumbler v0.20: 50 selectable procedural stages
- 2026-12-08 — [59bac899](https://github.com/RTF-Studios/wayfinder-preview/commit/59bac899ceaa8fb04d79d34f2a4e90b24fdfdd24): Winter Tumbler v0.19: wider lateral platform spacing
- 2026-12-08 — [dec22755](https://github.com/RTF-Studios/wayfinder-preview/commit/dec22755b0a320a260556e0dd9e47e2fea597e7d): Winter Tumbler v0.16: rotated gift polygon collisions
- 2026-12-08 — [cef69f4e](https://github.com/RTF-Studios/wayfinder-preview/commit/cef69f4e31638a8540a13ddf12f86964fd5ee930): Winter Tumbler v0.15: narrow foot collision box
- 2026-12-08 — [159e88cb](https://github.com/RTF-Studios/wayfinder-preview/commit/159e88cbcb186b896905b71c0979d90129dd8e83): Winter Tumbler v0.12: alternating single-cookie gaps
- 2026-12-08 — [e74878ec](https://github.com/RTF-Studios/wayfinder-preview/commit/e74878ecea9ec96d44a933e2bc34be3664ab7132): Winter Tumbler v0.14: velocity-based death and recovery
- 2026-12-08 — [992684a0](https://github.com/RTF-Studios/wayfinder-preview/commit/992684a078b14a7df54c143eb32b4c1d00697be0): Winter Tumbler v0.7: off-route golden gift challenges
- 2026-12-08 — [353a5a04](https://github.com/RTF-Studios/wayfinder-preview/commit/353a5a0465c18168048ec59cd79227493f1c8972): Winter Tumbler v0.2: sparse endless fixed-difficulty climb
- 2026-12-08 — [4c73bec2](https://github.com/RTF-Studios/wayfinder-preview/commit/4c73bec259c542fbcee38529d64fb9df1ef1ac9c): Winter Tumbler v0.11: reusable platforms and successful-stage banking
- 2026-12-08 — [27e59a40](https://github.com/RTF-Studios/wayfinder-preview/commit/27e59a40ce58b921b4b5097254fc0a9bae530d73): Winter Tumbler v0.10: sleigh finish and modular cosmetic shop
- 2026-12-08 — [1ce20be0](https://github.com/RTF-Studios/wayfinder-preview/commit/1ce20be0817f782015ea5cce6f1f54ad66c8ee69): Winter Tumbler v0.3: rest stops, gold and skin shop
- 2026-12-14 — [13d0a3c3](https://github.com/RTF-Studios/wayfinder-preview/commit/13d0a3c30400bd22dcf81b00d9ac6b16861032d4): Winter Tumbler v0.89: recover CPU from blocked jump routes and finale falls
- 2026-12-08 — [e6c187ef](https://github.com/RTF-Studios/wayfinder-preview/commit/e6c187efee9ac8ec59b1d6118ede70df0c768430): Winter Tumbler v0.13: long skinny tumbling presents and render fix
- 2026-12-08 — [7706396e](https://github.com/RTF-Studios/wayfinder-preview/commit/7706396e4eb92d8e94f05c6cab4e319bd2b6960f): Winter Tumbler v0.9: cookie-chain routes and sparse rest platforms
- 2026-12-08 — [da4f441e](https://github.com/RTF-Studios/wayfinder-preview/commit/da4f441ed9b010bd3fe42d753670580f96ab7b49): Winter Tumbler v0.8: staggered solid platforms and strategic cookie chains
- 2026-12-08 — [e2b626eb](https://github.com/RTF-Studios/wayfinder-preview/commit/e2b626eb62bf81e154644be3db00c5083b0987ab): Winter Tumbler v0.6: golden gift collectibles and skydiving death animation
- 2026-12-08 — [050ab644](https://github.com/RTF-Studios/wayfinder-preview/commit/050ab644dc0bc07f43e16ce5407712e92fbf8989): Winter Tumbler v0.5: rescue gifts and spend them in shop
- 2026-12-08 — [b4ba9034](https://github.com/RTF-Studios/wayfinder-preview/commit/b4ba9034b5c6c2a49b4511ee542ee6b6baa99627): Winter Tumbler v0.4: storm, tumbling gifts and two-cookie bank
- 2026-12-08 — [e776164b](https://github.com/RTF-Studios/wayfinder-preview/commit/e776164bb6693fd93f619da9b17d416f61e6a11a): Winter Tumbler v0.18: cookie-only air jumps and directional collision fix
- 2026-12-16 — [6224f904](https://github.com/RTF-Studios/wayfinder-preview/commit/6224f9042ddc9722ec1dc0aad02c8da0fe5f2a93): Document canonical v1.38 and approved pending development work
- 2026-12-16 — [46f75201](https://github.com/RTF-Studios/wayfinder-preview/commit/46f75201e44acbee30f94605271225d61191021f): v1.38 explicit special boost ascent collision exemptions including pogo and firework dismount
- 2026-12-15 — [8848495b](https://github.com/RTF-Studios/wayfinder-preview/commit/8848495b43f47796be7d9a08ea7a85b383d6482c): Add v1.23 standalone PeerJS connectivity lab (preserve v1.22)
- 2026-12-15 — [9a6c87fe](https://github.com/RTF-Studios/wayfinder-preview/commit/9a6c87fe4136224eee223e05d021081ac6185600): v1.22 snowball freeze and bounded knockback
- 2026-12-15 — [4f6b1010](https://github.com/RTF-Studios/wayfinder-preview/commit/4f6b10109ae70234d91f1ec3367f99ad15aac22b): v1.21 stronger dynamic foreground storms in Battlegrounds
- 2026-12-15 — [f7128e79](https://github.com/RTF-Studios/wayfinder-preview/commit/f7128e79c8a4ba9956dd68415a97555b6a71dac0): v1.19 cached particle propulsion effects for boosts
- 2026-12-15 — [c7659207](https://github.com/RTF-Studios/wayfinder-preview/commit/c7659207d021adfa8386c82d76a729678b85a103): v1.09 passive scuffle damage and arm flailing
- 2026-12-15 — [d2b29682](https://github.com/RTF-Studios/wayfinder-preview/commit/d2b29682c030e213caa5f79eae7199ac856b997d): v1.07a jetpack impact damage below pogo bounce
- 2026-12-15 — [9b075c00](https://github.com/RTF-Studios/wayfinder-preview/commit/9b075c00872960488e0e72ae5fc3292ed3d7b578): v1.07 universal damage and equipment combat pass
- 2026-12-15 — [8efee2d4](https://github.com/RTF-Studios/wayfinder-preview/commit/8efee2d4ae14a9ae7a1137568523df633ddac167): Release v1.28: persisted adaptive climbing and arena difficulty
- 2026-12-15 — [b406321d](https://github.com/RTF-Studios/wayfinder-preview/commit/b406321d6e49776f852926834d7856c0cce5a8ee): v1.11 global tutorial toggle and individual persistent dismissal
- 2026-12-16 — [de85439a](https://github.com/RTF-Studios/wayfinder-preview/commit/de85439afda6c31bb137880965719b38d01939be): v1.37 restore upward obstacle collision regression while preserving swept landings
- 2026-12-16 — [3ba42faa](https://github.com/RTF-Studios/wayfinder-preview/commit/3ba42faa2d036713c66ec655f8d599e8babde496): v1.34 final climb loot boundary and safe Nemesis/tutorial resume
- 2026-12-16 — [03020434](https://github.com/RTF-Studios/wayfinder-preview/commit/030204341828993141d7455b2850eaffbd75389f): Release v1.32: solid descending platform contacts and clean finish banner
- 2026-12-15 — [fdbfd87a](https://github.com/RTF-Studios/wayfinder-preview/commit/fdbfd87a506d208ea5332fd6d2c76f7a90f84813): v1.24: active elf target ranks and spawn milestone rebasing
- 2026-12-15 — [889fe0a3](https://github.com/RTF-Studios/wayfinder-preview/commit/889fe0a347c424ef607389c3cf9ff41b02a6bd43): v1.23b: explicit STUN configuration and privacy-safe ICE diagnostics
- 2026-12-15 — [aa2356fc](https://github.com/RTF-Studios/wayfinder-preview/commit/aa2356fcee4cfbf5709d6e8f648442abe18ab1d5): v1.18 universal damage scaling and easier finale cookie spacing
- 2026-12-15 — [4b6c4e06](https://github.com/RTF-Studios/wayfinder-preview/commit/4b6c4e06b315aacc364becb46d55f49bfda61aad): v1.16 high velocity storm particles and bounded reactive precipitation
- 2026-12-15 — [295189c0](https://github.com/RTF-Studios/wayfinder-preview/commit/295189c09a73ee1fc09609b07e26e5cdcb9d914f): v1.14 climbing treasure scaling and local human bounty transfers
- 2026-12-15 — [37c923aa](https://github.com/RTF-Studios/wayfinder-preview/commit/37c923aae81b80c4122378af51fbb5e5bf14215f): v1.13 biome tinted lightning backlighting and transient silhouette layer
- 2026-12-15 — [05c211f1](https://github.com/RTF-Studios/wayfinder-preview/commit/05c211f1f9c996c47b29e29f4445d7f5ce987960): v1.08 four-direction arena KO and distance edge indicators
- 2026-12-15 — [f694c92c](https://github.com/RTF-Studios/wayfinder-preview/commit/f694c92c132b1797fc12cebc8ab596a65f06a1ee): v1.05: multiplayer Nemesis eligibility and deterministic debris metadata cache
- 2026-12-16 — [a95d5d65](https://github.com/RTF-Studios/wayfinder-preview/commit/a95d5d65e634841803dcce9aa6f2f24e9410e8d3): Release v1.33: sideways ice slips, tumble pose and solid platform landings
- 2026-12-15 — [56303bb9](https://github.com/RTF-Studios/wayfinder-preview/commit/56303bb9cfe6203e7d79b14c108490f207c77f2e): Release v1.30: personal sleigh victory celebrations before spectator or results
- 2026-12-15 — [aec9c9a5](https://github.com/RTF-Studios/wayfinder-preview/commit/aec9c9a59e2efe9c51d25819350b288bd1f2aa99): v1.26: per-player cookie finale checkpoint retry with remaining life
- 2026-12-15 — [42656ad0](https://github.com/RTF-Studios/wayfinder-preview/commit/42656ad0e3f13b43138d5ef9317680cd1179566a): v1.20 arena storm scenery, round-level Nemesis roll, reset difficulty
- 2026-12-15 — [fb444778](https://github.com/RTF-Studios/wayfinder-preview/commit/fb4447783e17ab482c1b1219de0b30c73d16512f): v1.15 distinct biome foreground obstruction, longer lightning, reset global difficulty
- 2026-12-15 — [98fa849b](https://github.com/RTF-Studios/wayfinder-preview/commit/98fa849ba5f9f5d110d377b492c1211e7ba95b1c): v1.02 optional per-frame performance recorder and local JSON export
- 2026-12-16 — [d7cff92d](https://github.com/RTF-Studios/wayfinder-preview/commit/d7cff92df9eca5bf18191d6f1cad3b509aa30269): v1.36 movement-only damage-scaled ice slips with jump and stop control
- 2026-12-15 — [36151bd6](https://github.com/RTF-Studios/wayfinder-preview/commit/36151bd692f9ba06c7933c09437df8f163c395d8): Release Ho Ho Oh No v1.31: Battlegrounds winner ceremony and applause
- 2026-12-15 — [315546d7](https://github.com/RTF-Studios/wayfinder-preview/commit/315546d7cea60f955835403c9eac75dced5a8181): v1.25: pair first two climb rows for three or four contestants
- 2026-12-15 — [887ce3b7](https://github.com/RTF-Studios/wayfinder-preview/commit/887ce3b75d6f339866977899bad8a6ba7da63c03): v1.17 compact stamina and damage display, layered haze across every biome
- 2026-12-15 — [1b7505c0](https://github.com/RTF-Studios/wayfinder-preview/commit/1b7505c0a28aa794d49cf56bb197ad0ff5addad0): Release v1.29: staggered randomized launch podiums for 3 and 4 player climbs
- 2026-12-15 — [a1568db4](https://github.com/RTF-Studios/wayfinder-preview/commit/a1568db4774a392ff6c56623c954f2676bb0ff62): v1.12 atmospheric lighting, foreground cloud banks, reduced flashes and cached distant artwork
- 2026-12-15 — [353a1e52](https://github.com/RTF-Studios/wayfinder-preview/commit/353a1e52f686ef943f19be4aa6909fd0f9d0809f): v1.03 first optimization pass: cached fog textures and exact collision broad phase
- 2026-12-16 — [ae17b3cd](https://github.com/RTF-Studios/wayfinder-preview/commit/ae17b3cd0f4b082c7f0982ad7bf572896c782f92): v1.35 bypass avatar body raster cache and reduce arena weather occlusion by one third
- 2026-12-15 — [8559a214](https://github.com/RTF-Studios/wayfinder-preview/commit/8559a214bd33466d65e0fdd5680f5e73a4434056): v1.10 lock developer settings, zero initial gifts, repeatable developer credits, public account reset
- 2026-12-15 — [a2450d62](https://github.com/RTF-Studios/wayfinder-preview/commit/a2450d62c0a4e7f81b678862e420c70ca7ac6b58): v1.06 Nemesis per-bot rolls in both climbing modes and cooperative AI targeting
- 2026-12-15 — [2e93cb07](https://github.com/RTF-Studios/wayfinder-preview/commit/2e93cb0716e54b1b027c57dbe6f357fce67e89c8): v1.04 cache static costume artwork and local collision vertices; memoize deterministic storm hashes
- 2026-12-15 — [c8048ef4](https://github.com/RTF-Studios/wayfinder-preview/commit/c8048ef4b52d0af90967c8a54e59af42f0b67146): v1.01 collision geometry cache, allocation reduction, culling, performance HUD and rideable supply balloon
- 2026-12-09 — [4447d768](https://github.com/RTF-Studios/wayfinder-preview/commit/4447d7681fce2afc0e33ef2f6eb7c456d18a5321): Lower Santa beard and restore visible eyes
- 2026-12-13 — [6be9da28](https://github.com/RTF-Studios/wayfinder-preview/commit/6be9da282a2d0de1e06850a9cf125584677c4d3f): Offer Santa Jump or Flappy Christmas and remove playable demo
- 2026-12-14 — [15a6a979](https://github.com/RTF-Studios/wayfinder-preview/commit/15a6a979e7ebe413101ebc7740e3990db97bc6dd): Add v0.88 Save Santa and Race to the Sleigh competitive build
- 2026-12-08 — [a70f9409](https://github.com/RTF-Studios/wayfinder-preview/commit/a70f9409a4026901ccabd06b087aa7085ed4f11f): v0.27: Santa aerial stunts and superhero impacts
- 2026-12-08 — [68607ff7](https://github.com/RTF-Studios/wayfinder-preview/commit/68607ff7f5b50994ad54775c3c846d7634bb0c60): CS winter studio: reusable Santa Jump project guide and blueprint
- 2026-12-10 — [a1f66ac3](https://github.com/RTF-Studios/wayfinder-preview/commit/a1f66ac398d9c8aec43be32d1b0a7321fdd892ea): Add full script visuals and strong nesting guides to Santa Jump project
- 2026-12-08 — [0f64dbd4](https://github.com/RTF-Studios/wayfinder-preview/commit/0f64dbd4f3eb3752d2d62d74eb4048071098f303): Teach UML, introduce Santa Jump, improve starter artwork and sequence scripts
- 2026-12-10 — [e161ba9d](https://github.com/RTF-Studios/wayfinder-preview/commit/e161ba9db694c8e3420f644bdb52228f442839fc): Align Santa Jump guide with approved playable teacher reference and corrected starter art
- 2026-12-08 — [e357d719](https://github.com/RTF-Studios/wayfinder-preview/commit/e357d719e92e192c654a08545d162ec2150b3e27): Add animated cloud, rain and wind atmosphere to Santa Jump guide and starter
- 2026-12-10 — [c0243748](https://github.com/RTF-Studios/wayfinder-preview/commit/c024374877baa8eb0f5fc8daa010b796acbe05f9): Replace CS Santa Jump block diagrams with actual TurboWarp SVG exports and clarify pseudocode nesting
- 2026-12-08 — [89e91e91](https://github.com/RTF-Studios/wayfinder-preview/commit/89e91e91f08be4f582c6a55545a0a15f51270733): Revise Santa Jump project guide, embedded code-free starter and corrected CS log key
- 2026-12-16 — [3d916998](https://github.com/RTF-Studios/wayfinder-preview/commit/3d91699893e59c9b1103f856eb3ee97c0c2dcb10): Standalone Supabase secure WebSocket relay connectivity prototype
- 2026-12-16 — [42918811](https://github.com/RTF-Studios/wayfinder-preview/commit/429188117c6aa050060a230a2e011141057e4222): Relay phase 2 four-player host-authoritative platformer prediction and diagnostics
- 2026-12-16 — [e5fbd488](https://github.com/RTF-Studios/wayfinder-preview/commit/e5fbd4884c5fe1db3af24eb81b239c8c353a25d6): Relay test 2 six-letter case-insensitive rooms and heartbeat diagnostics
- 2026-12-16 — [996c1c66](https://github.com/RTF-Studios/wayfinder-preview/commit/996c1c6690ff5907161897bbfae4798aa4d9fa22): Relay 4 latest input state and reliable jump edges with host queue diagnostics

## Current canonical release
[v1.38](HoHoOhNo-v1.38.html) — source verified; detailed change history pending audit. Relay Test 4 is separate. Mutable play.html retired 2026-12-16. See [DEV-DISPATCH.md](DEV-DISPATCH.md) for roadmap and workflow.

## Forward logging protocol
Record each idea immediately with status, date, rationale, acceptance criteria and dependencies. Preserve rejected/deferred ideas and completed work. Each release records exact version, immutable URL, commit, changes, tests, limitations and next steps. Update this record and CHANGELOG.md together; never promote untested builds as stable.

## 2026-12-16 — Challenge redesign (proposed, awaiting design approval)
Captain playtest: difficulties 4 and 5 now too easy; excessive presents and alternate climbing methods remove satisfying frustration. Starting extra presents are cluttered. Requested direction: creative challenge rather than global difficulty inflation; approximately one present per starting row, stagger rows while retaining surplus fallback rows. Investigate platform density and equipment bypass frequency before tuning.
Proposed ideas (not yet approved): procedural challenge sections (zigzag, long reach, crumbling staircase, safe/risky fork, recovery trap), alternating tension and relief, difficulty scaling through pattern frequency and complexity, selective durability and equipment balance. Preserve fun recovery mechanics and avoid arbitrary difficulty inflation. Acceptance: less starting clutter, meaningful route decisions, D4/D5 feel challenging again without unavoidable gaps or excessive punishment; verify by playtest. No gameplay changes made.

## 2026-12-16 — Moving present routes (Captain proposal; awaiting GO)
Prefer dynamic horizontal platform anchors over artificial global difficulty inflation. Like camel/cow movement, each present spawn belongs to a continuous back-and-forth gliding route extending briefly beyond both screen edges. D1 very slow through D5 challenging; vary speeds and phases. Preserve tumbling, HP, break and respawn; route clock continues even while absent, replacement uses current anchor position. Starting area approximately one present per staggered row with surplus fallback rows. Proposed engineering safeguards: carry grounded players with platform displacement, use moving geometry for collision and CPU future landing prediction, ensure reachable routes and avoid unavoidable offscreen waits, keep special finale/sleigh anchors unchanged initially pending playtest. Test all difficulties, respawns, CPU, multiplayer determinism and edge behavior. Exact speeds and special-platform exceptions not approved yet. No gameplay changes made. Earlier challenge pattern proposals remain optional, not approved.

### Captain refinement — moving present flight cycles
Supersedes deterministic back-and-forth routes: once fully offscreen, each route independently rolls 50/50 to reenter from the same edge (reverse direction) or opposite edge (repeat direction). Horizontal speed follows difficulty pace plus bounded randomness; add gentle vertical oscillation/drift around the row anchor. Preserve route state while the physical present is broken; respawn at current route position without resetting movement. Keep visible crossings predictable; proposed speed reroll only at offscreen transitions, seeded host-authoritative randomness for multiplayer, bounded vertical drift to preserve reachable row spacing. Exact ranges and offscreen dwell time remain tuning decisions. Awaiting GO; no gameplay implementation yet.

### Captain refinement — difficulty-controlled motion
Global difficulty directly scales three independent platform motion parameters: horizontal crossing speed (with bounded per-crossing randomness), vertical oscillation frequency, and vertical oscillation amplitude. D1 slow and shallow; D5 faster horizontal travel, faster vertical cycles and larger vertical excursions. Preserve smooth continuous motion, 50/50 offscreen reentry, persistent route clocks through destruction/respawn, and reachable climbing opportunities. Exact curves/ranges to be tuned through playtesting; do not substitute generic difficulty inflation. Pending implementation.

## 2026-12-16 — v1.39 experimental playtest
[Play v1.39](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.39.html) · commit 475d36d024df15152a1667b01cafb6f4c9aede1f. Captain GO granted. Implemented moving row presents, 50/50 offscreen reentry, horizontal speeds .65/1.15/1.8/2.6/3.5 px per tick with ±20% randomness, vertical amplitudes 3/7/12/19/27 px and frequencies .012/.018/.026/.036/.047 rad per tick; regeneration copies route state and advances while absent. Removed extra side-by-side presents on first two generated rows, preserved launch podiums and stationary finale. Syntax compilation passed; browser/device gameplay, CPU prediction, rider edge behavior and reachability unverified. CPU planner not yet adapted; existing pending fixes and multiplayer remain outstanding. v1.38 remains stable canonical until Captain approves promotion.

## 2026-12-16 — Reactive weightless platform physics (proposed)
Captain requests collision resolution between presents and other physical objects, with weightless drifting reactions. Maintain designated moving route as reference; add independent physical displacement and velocity, soft damped recovery toward route. Standing riders cause gradual downward displacement; landing and jumping impart downward impulses; unloaded platforms slowly recover vertically. Proposed: soft mass-weighted collision separation and momentum exchange, angular reactions, bounded displacement, no energy accumulation or jitter; preserve rider carry, existing durability and respawn route state. Audit environmental objects and special platforms separately; avoid collision effects on collectibles and visual-only debris. Tune through playtest; no implementation authorized yet for this refinement.

## 2026-12-16 — v1.40 experimental weightless platform physics
Captain GO. [Play v1.40](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.40.html), commit 8b60b19aaf0f7977655ed8a65dea682980dffe55. Added rider-count downward load, landing/departure impulses inferred from rider count changes, damped vertical return, bounded offsets (-45/+100 px), soft mass-weighted present separation and angular deflection, environmental objects acting as immovable collision partners. Broad phase sorted by vertical position; approximate bounding extents rather than exact rigid body contacts. Syntax check passed; actual browser gameplay, performance, rider carry, jump-specific impulses, environmental reciprocal response and CPU prediction unverified or incomplete. Special stationary platforms excluded. v1.38 remains stable; v1.40 latest experimental. Other backlog remains pending.

## 2026-12-16 — Restore regeneration animation (pending Captain GO)
Captain playtest v1.40: retain original flying-in/reappearing animation when a destroyed present regenerates. Restore visual approach from offscreen, tumble and scale-up, smoothly tracking the replacement's continuously advancing glide route. No collision until materialization; avoid visual snap at handoff. Normal offscreen crossing/reentry remains distinct from destruction regeneration. Hold implementation during ongoing playtest.

## 2026-12-16 — Spawn deck declutter (pending GO)
Captain requests elimination of all extra presents in spawn deck. Preserve only necessary player launch supports; remove surplus opening platforms, use staggered single-present opening rows. Audit staggered launch setup and all player counts; preserve safe starts. Exact launch support layout to be verified. Hold during playtest.

## 2026-12-16 — v1.41 experimental
Captain GO for regeneration animation and spawn deck cleanup. Commit 0f5166f30b52d5c5137e6d4ec59036fc9695b61b; [play](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.41.html). Restored existing incoming animation for gliding replacements by removing render exclusion; removed unoccupied staggered launch platforms; first four normal rows exclude width-funded extras, which resume later. JS syntax passed. Browser playtest, moving-target animation handoff, launch reachability and all player counts unverified. Other backlog unchanged.

## 2026-12-16 — Lower general present density (pending GO)
Captain requests 10–20% fewer presents across all difficulties. Proposed midpoint 15% reduction via average normal row spacing multiplier 1/0.85 (~1.176), preserving difficulty progression, launch supports, finale cookie chain and movement settings. Audit reachability with drifting platforms; actual counts vary with rounding and level length. Hold until GO.

## 2026-12-16 — Spawn clutter persists (reopened, pending GO)
Captain reports starting area still bloated after v1.41. Prior spawn cleanup insufficient in playtest. Audit all setup and runtime generation paths, not only staggered launch pairs. Target one necessary launch support per player and one present per staggered opening row, no surplus recovery or parallel presents in opening area. Combine with global density reduction; verify actual opening counts and reachability across modes. Cause not yet verified.

## 2026-12-16 — Moving launch supports and seamless intro (pending GO)
Captain requests launch presents drift like regular presents, and intro plays every game. Climbing intro should lead directly into Santa slamming into his actual moving launch present, reactive dip/rock, impact crouch and stand-up, then transfer control seamlessly without position/camera reset. Proposed synchronized multiplayer handoff after all participants land; include retries, preserve arena-specific starts unless Captain specifies otherwise. Ensure moving target tracking and safe landing, avoid pre-control damage or offscreen loss. Combine with spawn clutter and density work. No implementation yet.

## 2026-12-16 — Intro scope correction (pending GO)
Supersedes multiplayer intro proposal: no cutscenes in local or online multiplayer unless Nemesis joins. Human multiplayer starts directly with synchronized controls on moving launch supports. Single-human climbing games, including CPU opponents and retries, play full landing intro every round (interpretation of local/online multiplayer distinction). Nemesis exception retained; online timing should be host-authoritative. No implementation yet.

## 2026-12-16 — v1.42 experimental
Commit e16b91acf50ff0e0b80aca91915d1a5e3580817b; [play](https://rtf-studios.github.io/wayfinder-preview/games/winter-tumbler/HoHoOhNo-v1.42.html). Normal row gap /0.85; width-funded extras suppressed first eight rows. Launch supports glide, initial phase zero, inward direction. Automatic 58-tick in-world landing sequence with impact and land pose, input gated; local human multiplayer skips; Nemesis arrival takes precedence. Removed automatic one-time story modal from level selection; replay remains. Full sleigh departure shot not implemented in this sequence; online multiplayer not integrated. Syntax passed, browser runtime and actual density/route reachability, spawn clutter, intro animation and multiplayer fairness unverified. Intro advances gliding platforms only; other stream entities do not advance during intro, possible alignment issue. Other backlog unchanged.

## 2026-12-16 — Momentum-only platform displacement (pending GO)
Captain corrects v1.40 weight model: no continuous downward load from standing or charging in effectively zero gravity. Actual landing and jump-off events impart visible downward impulses, proportional to relative impact/jump strength (proposed). Accumulate displacement with hard maximum below moving route; Captain suggests 40m, clarify/tune against game units (10px/m, so literal 400px may be excessive). When unoccupied, recover smoothly toward oscillating route in about one second; no excessive rebound. Preserve collisions and horizontal motion. Replace rider-count approximation with actual event hooks, avoid departure impulses from forced detachment. No code changes yet.

## 2026-12-16 — Displacement cap clarification (pending GO)
Captain delegates numerical cap; purpose is to prevent platforms becoming unusable. Initial tuning proposed +40px (4m) maximum total downward physical offset including collision effects, gentle landing 5–10px, hard landing 15–25px, small jump 5–8px, full charge 15–20px, approximately one-second unloaded recovery. Reduce cap locally if needed for route reachability; test combined oscillation, drift and physical displacement, particularly after density reduction. Numbers provisional, gameplay usability takes priority. No implementation yet.

## 2026-12-16 — Soundtrack asset policy (approved, awaiting assets)
Captain authorizes bitrate/encoding optimization for size and performance, requires original supplied audio retained unchanged for future re-encoding. Archive masters separately from game-ready derivatives; record source, encoding and usage rights. Initial proposed target 96–128 kbps stereo MP3 or comparable Opus, tune by listening and compatibility. Load tracks as needed; preserve offline distribution capability and separate music/SFX controls. No audio assets received or processed yet.

## 2026-12-16 — Continuous soundtrack (approved, implementation pending)
Six normal tracks: Festive Urgency and Track 2, Christmas Espionage and Track 2, Silent Night, Active Duty and Track 2. Random initial menu track; continuous shuffled playback across menu and normal battles, no restart on state changes. Reuse current track skip, mute and volume controls. The Villain's Christmas is exclusive to Nemesis encounters: pause normal track and preserve exact playback position, immediately play boss theme, resume previous track at saved position when encounter ends. Proposed loop boss theme if needed, preserve mute/volume, reserve skip during boss encounter for normal playlist only (pending confirmation). Intro-specific cue remains undecided; another track expected tomorrow. Preserve original masters, optimize derivatives; permanent archive and integration pending. No gameplay code changed.

### Shuffle-loop refinement (approved)
Use a shuffled bag of all normal tracks, consume each exactly once per cycle by completion or player skip, then reshuffle and repeat indefinitely. Avoid immediate repeats across cycle boundaries (implementation default). Preserve bag order, current track and playback position across menu, battles, deaths, level transitions and Nemesis interruptions. Nemesis track excluded from bag. Implementation pending.
