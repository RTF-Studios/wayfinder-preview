# Ho Ho ... Oh No — Master development checklist
Updated 2026-12-10. Captain = Roy. Fun gameplay is the highest priority.
This checklist consolidates known decisions and pending work; unchecked items are not authorization to implement. Proposed details remain subject to Captain approval. Update status after each build and distinguish source verification from playtesting. Every build handoff must include a targeted playtest checklist.

## 1. Baseline and release discipline
- [x] Preserve immutable [v0.40 gameplay checkpoint](GAMEPLAY-CHECKPOINT.md).
- [x] v0.41 Endless implemented: seeded retries, next challenge, five profiles, level 50 unlock/test bypass, records.
- [x] v0.42 initial modular rendering architecture.
- [x] v0.42c standalone pose lab published; source verified, visual approval pending.
- [ ] Compare every major gameplay change against v0.40; preserve approved physics and fun.
- [ ] Maintain versioned playable GitHub Pages checkpoints; test desktop/mobile and disclose untested behavior.

## 2. Engine architecture (recommended next)
- [ ] Separate independent player state, input, physics, world state, collision/resource resolution, difficulty, theme, avatar, enemies and future multiplayer managers.
- [ ] Stable entity IDs, seeded world generation, per-player animation/equipment, shared-world resource ownership.
- [ ] Refactor without changing gameplay; verify parity before adding mechanics.
- [x] v0.43a initial manager boundaries published and Captain reports gameplay feel and poses acceptable; full technical parity and deeper state separation remain pending.

- [x] v0.43b published: player session, per-round entity IDs, extracted player motion preparation and world platform update. JS syntax and 60 deterministic state samples across levels 1/5/15/30/50 match v0.43a; Captain playtest PASS; independent browser/mobile verification pending. Multiple active players, per-player equipment and full collision/resource separation remain pending.

- [x] v0.43c published: four-entry player registry, independent input/equipment/animation/resource records, extracted collision and resource resolution, exclusive collection ownership. Node syntax and 120 deterministic state/pose samples matched v0.43b across five campaign levels and all five Endless profiles; independent session and exclusive gift claim tests passed. Single-player remains the only active simulation; full multi-player motion, shared resource movement scheduling, networking and browser/mobile playtest remain pending.

## 3. Character rig and animation
- [ ] Captain visual approval of v0.42c: fixed-length bones, articulated ankles, charge crouch with planted feet, correct jump foot orientation, skydive legs close and both arms trailing upward with asynchronous follow-through, both hands rock-and-roll gesture for all character types, landing force drives entire body down toward planted feet followed by rebound/recovery.
- [ ] Verify smooth transitions, foot planting, mixed parts and all seven poses (stand, charge, jump, fall, skydive, landing, celebrate).
- [ ] Integrate approved rig into main game without changing physics.

- [x] v0.43d source published: preserve roll/apex X and existing landing; descending at velocity 9 or higher snaps to horizontal skydiving, legs together and both arms trailing upward with asynchronous flapping. Pose tests passed in both directions; visual playtest pending. Physics unchanged.

- [x] v0.43e published: Captain rejected sideways freefall; revised to front-facing, upright head, raised outward arms, bent spread legs, foreshortened silhouette and slight banking. Syntax verified; visual approval pending. No physics changes.

- [x] v0.43f: replace global vertical squash with full-size parts stacked behind upright head; torso behind head, limbs bent outward/upward, slight banking with counter-rotated head. Syntax and source verification passed; visual approval pending.

- [x] Captain approved v0.43f freefall visually.

- [x] v0.43g minor freefall correction: raised head by 7px, narrowed rear feet to 22px center separation, narrowed knee spacing; mirrored in Outfit Studio v0.2. Syntax and published source verified; Captain visually approved and locked freefall in v0.43g.

## 4. Avatar collection and shop
- [ ] 25 characters: Santa, Christmas Elf, Snowman, Gingerbread Man, Nutcracker, Robot, Alien, Monster, Dinosaur, Skeleton, Ninja, Samurai, Viking, Medieval Knight, Astronaut, Cyberpunk Skater, Pirate, Yeti, Demon, Dragon, Angel, woman CEO, Trump-inspired President, Skydiver, Mr. G teacher (reference received; likeness in studio v0.5). First 20 roster proposed by assistant; five additions requested by Captain.
- [ ] 11 named colors: red, orange, yellow, green, blue, violet, teal, white, black, silver, gold (nine standard + two metallic).
- [ ] Six independent slots: head, torso, left/right arms, left/right legs; 275 outfits, 1,650 items, 150 independent metallic progression paths.
- [ ] Distinct character silhouettes and materials; mix any character/color per slot; no gameplay advantage.
- [ ] Per character AND per part: own all nine standard colors to unlock silver purchase; own silver to unlock gold purchase. No full-outfit prerequisite.
- [ ] Silver/gold metallic highlights, shadows and animated glimmer; premium cost.
- [ ] Preview combinations, show locked items and progression, collection tracker; test shop with 100 gifts or unlimited test currency (unlimited proposed).
- [ ] Pricing provisional: standard 5, silver 25, gold 50 gifts per part; adjust against earning rates. Favorite avatar presets proposed.
- [ ] Preserve existing earned currency and purchases when migrating; bank gifts only on reaching destination per baseline.

- [x] Outfit Studio v0.1 published: 25 concept characters, six individually selectable slots, 11 finishes, pose preview and isolated per-slot metallic unlock demo. Source syntax and upload verified; artwork and browser interaction approval pending. Mr. G is a placeholder pending photo; game integration and migration pending.

- [x] Outfit Studio v0.3 distinct-part audit: 25 unique drawing traces per head, torso, arm and leg at identical color/pose; rigid forked Snowman branches, articulated Skeleton bones, themed limb detailing. Visual distinctiveness still requires Captain approval.

- [x] Outfit Studio v0.4 Santa face correction; v0.5 Mr. G reference-based head and teacher shirt/lanyard. Source verified; visual review pending.

- [x] Captain accepts current character concepts as serviceable for now; defer full artwork overhaul. Studio v0.7 improves knight helmet/armor silhouette and thins Mr. G eyebrows and side hair; source verified, refinements not yet visually reviewed.

- [x] Captain approved v0.7 character art, including Mr. G and Knight. v0.44 integrated collection: 1,650 parts, independent purchase/equip, persistent collection, shared legacy wallet, legacy cosmetics preserved, initial Santa defaults, silver/gold prerequisites, preview and cosmetic-only rig rendering. Mock DOM test passed purchase costs, cross-slot isolation, equipment persistence across setup, and rendering; source verified. Browser/playtest and pricing balance pending. Theme-neutral umbrella title may be considered later; Christmas name retained.

- [x] v0.44a fixes v0.44 blocking canvas-selection regression (game renderer was targeting collection canvas); explicit game ID, separate rendered preview, breathing idle and rotating showcase, eight original victory celebrations, persistent purchase/equip, per-player equipped victory emote. Mock DOM verified separate canvas draw calls, wallet debit and persistent equipped emote on setup; real browser playtest pending. Mark v0.44 failed; superseded by v0.44a.

- [x] v0.44b: renamed Skin Studio, removed legacy purchase tabs from victory, four actions (next/restart/studio/menu), desktop Space/R/Q shortcuts, previously owned legacy cosmetics retained in collapsed studio archive. Mock input tests passed; live mobile/desktop playtest pending.

- [x] v0.44c adds 52 choices per hand (including empty), separate hand ownership, preview/purchase/equip, restored prop visibility in victory. Toy blaster is bright blue/yellow with orange tip; toy sword is rounded foam. Props never affect combat or collision. Mock purchase, independent ownership, setup persistence and rendering passed; browser review pending.

## 5. Difficulty manager and campaign
- [ ] Platform shape mix is a difficulty variable: square boxes easier, medium boxes intermediate, wide thin boxes harder, especially with faster rotation. Control shape ratios and spin speed independently; shorter intense climbs favor harder shapes, longer endurance climbs favor easier shapes. Proposed square/medium/wide ratios: easy 75/20/5, medium 45/40/15, hard 25/40/35, extreme 10/30/60; validate by playtesting.
- [ ] Preserve two-act climb then one-shot cookie finale; consumed cookies do not respawn; difficulty-scaled finale across all 50 choices.
- [ ] Increase finale cookie spacing progressively, with level 50 near maximum reachable air-jump distance but some margin; measure actual reach including falling world and gravity. Proposed 90–95% at highest tier, not yet measured.
- [ ] Difficulty 50 varies total distance between 1,000 and 2,000m; shorter climbs dense with challenges and scarce cookies/boxes, longer climbs simpler and more generous. Balance total challenge rather than always forcing 2,000m.
- [ ] Balance distance, platform density/durability, resources, enemy frequency, precision and finale. Display distance before attempt (proposed).
- [ ] Replace campaign/Endless distinction with 50 replayable difficulty choices; random generation on every fresh run, bounded by difficulty and reachability; preserve records and streaks per difficulty. Remove redundant Endless menu; true never-ending alternating platform/cookie mode is a soft pin only.

- [x] Captain playtest PASS v0.44c. v0.45 published variable seeded Level 50/Endless distances 1,000–2,000m, distance-dependent intensity, square/medium/wide mix and spin, route and cookie tuning, finale spacing capped based on measured relative air-jump reach. 250 generated route tests passed; observed range 1,020–1,997m, max adjacent cookie gap 155.7px, two-cookie gap 307.7px, simulated relative rise 273.7px plus pickup radius margins. Campaign retries deterministic. Human playtest and actual route solvability/feel remain pending.

- [x] v0.45a full-curve calibration after Captain feedback at 1/10/25/50: sparse randomized clusters/open gaps, randomized reduced routine cookies, longer and wider finale; bounded long gaps and horizontal reach. 220 generated layouts tested; campaign retries deterministic. Average platform counts (30 seeds) 6.03→4.27, 21.3→15.07, 45.73→36.2, 62.8→50.23 at levels 1/10/25/50; routine cookie counts 0→0, 10.3→7.53, 45.2→16.9, 86.33→15.33. Max two-cookie center gap 336.9px (theoretical reach + pickup margins 353.7px); player playtest required. Enemy behavior, spin formulas and movement physics unchanged.

- [x] v0.45b raises level 1 to 250m and interpolates through 400/550/1125/1650m at 5/10/25/40; preserves 1,000–2,000m Level 50 and Endless. Air dodge lift 13.2→11.8 (−10.6%), horizontal unchanged. Finale spacing recalculated against 227.54px relative rise; 350 seeded layouts checked, maximum two-cookie gap 296.85px vs theoretical 307.54px including pickup margins. Source verified; human playtest pending.

## 6. Enemy studio
- [ ] Later brainstorm: enemy and obstacle roster, distinct telegraphs, counterplay and difficulty gating. Ideas: advanced demolition enemy fires cartoon RPG-like projectile at presents (destroys platforms, not direct player damage); rare flying cookie-eater consumes visible cookies but never spawns or removes cookies in the essential final ascent. Evaluate fairness and theme equivalents before implementation.
- [ ] Strengthen ice: very low traction/retained momentum, no stamina recharge on frozen platforms, charging does not halt sliding, clearer frost warning. Test avoidability and emergency jump viability.
- [ ] Preserve student-discovered ninja hitchhiking: difficult landing on ninja allows upward ride for a random 20–40% of total map height measured as actual climb progress, then ninja deploys parachute and leaves. No automatic mounting assistance. Proposed one allowance per ninja to prevent resetting by remounting; visual warning optional. Proposed early release at cookie finale boundary to preserve finale challenge.
- [ ] Review ninja and frost elf appearance, animation and attacks; see [enemy review](ENEMY-REVIEW.md).
- [ ] Readable silhouettes, anticipation, impact/recovery, fair counterplay, theme variants, difficulty and multiplayer compatibility (proposed criteria).
- [ ] Test enemy changes separately before integration.

## 7. Multiplayer
- [ ] See [multiplayer direction](MULTIPLAYER-DIRECTION.md). Maximum four players, each on separate starting package.
- [ ] Shared world, bumping/pushing, resource competition and stealing, destructible shared platforms.
- [ ] Permanent elimination on death, spectators watch surviving players; last survivor must reach destination, everyone can die/no winner.
- [ ] Independent cosmetic avatars; equal starts; collision strength and rewards require playtesting.
- [ ] Recommended local sandbox with CPU opponents before online networking; authoritative server, rooms and synchronization later. GitHub Pages alone is insufficient for server.
- [ ] Spectator switching, survivor counter, cheering, podium and rewards are proposed, not approved requirements.

- [ ] Resource scaling by player count must be sublinear, not one-to-one. Proposed starting multipliers 1.00/1.35/1.65/1.90 for 1/2/3/4 players; tune cookie and gold separately. Preserve competition.

## 8. Themes, cinematic and content
- [ ] Captain requirement: theme variants must use identical gameplay dimensions, collision geometry, origin/anchor points, pickup radii and timing for corresponding assets. Visual presentation only; platform shapes retain the same difficulty-dependent dimensions across themes. Opening animation, destination, platforms, collectibles, enemies and environment render modularly; player rig and collision stay invariant. Test seeded cross-theme physics parity.
- [ ] Theme manager separates presentation from difficulty and universal mechanics; Christmas first, cargo crates/cargo plane alternative requested.
- [ ] Theme-specific platforms, energy items, destination, enemy art, background, atmosphere, audio; proposed additional themes space, pirate, heaven, cyberpunk, prehistoric, office.
- [ ] Opening cinematic: Santa falls from sleigh among presents, stabilizes skydive, rotates upright, superhero landing on starting present; proposed ~2.5s, skip retries, no gameplay resource/timer impact.
- [ ] Black mystery present: proposed 80% ninja push / 20% double or triple gold, random HP opening threshold, choice to stay or escape.
- [ ] Visual/audio polish; preserve fun and performance.

## 9. Release and ancillary work
- [ ] Android/mobile testing; potential Play Store packaging (Capacitor proposed), offline single-player, no ads/IAP/accounts initially proposed.
- [ ] CS Wayfinder 2110201 v0.40 download added on GitHub; browser download and Drive copy still unverified/pending (separate teaching task).

## 10. Captain design lock — 2026-12-10 (approved; implementation pending)
- [ ] Two map-generation profiles only: 1–2 players use current 480-wide map and normal 150 HP presents; 3–4 players share 720-wide map and 300 HP presents (2× durability). No special third map for three players. Each profile has independently tuned horizontal spawning, platform quantities, cookie quantities and safe route coverage. One/three players have more room than two/four; scarcity should drive competition without mass early deaths. Resource scaling remains sublinear; actual quantities require playtesting.
- [ ] Multiplayer: 2–4 contestants, human or AI; player chooses whether vacant lobby slots are filled by bots or left empty. Shared resources, bumping, separate starting packages and elimination/spectating retained.
- [ ] All difficulties use bounded procedural variation across distance, layout, resource availability, encounter profiles and enemy frequency. Preserve the learned, fun attack patterns; inverse frequency/aggression coupling is a soft pin, not scheduled. Difficulty controls the range, not a fixed handcrafted map. Replay any enjoyable difficulty to earn treasures. Track streaks by difficulty.
- [ ] Retain Christmas identity, sleigh, presents and cookies; prioritize randomized background variety. Full environment reskins deferred; if revived, identical gameplay dimensions and mechanics remain mandatory.
- [ ] Story intro: rebellious overworked elves tip the sleigh mid-flight, throwing Santa off; elves then try to prevent his return. Green elf uniforms with red accents, adorable but angry expressions; flying attacker visibly an elf, mask off at side and quick mask-on animation before attack. Subtle mid-flight one-time redirect, avoid overt solution telegraphs. Frequency scales with difficulty; active attackers make one attack and depart, later difficulties allow a 50% chance of a second attack. Trap boxes exempt. Captain praised pacing at 1/10/25. Keep these patterns stable.
- [ ] Next development: unified difficulty manager/menu, removal of legacy Endless entry, replay and per-difficulty records, bounded procedural variance; preserve current movement, enemy attacks, cosmetics and saves. Follow with two-profile world generation validation, then local AI multiplayer before networking. No gameplay build authorized by this pin update.

## Working order
Recommended: architecture parity → rig approval → avatar art/shop → difficulty → enemies → local multiplayer → themes/cinematic/polish → online/release. Captain may reprioritize. Preserve older builds. No gameplay implementation is authorized by this checklist alone.

- [x] v0.48 published: unified replayable difficulty menu, no legacy Endless entry; same-difficulty fresh climb after victory, same-seed retry, bounded distance/layout/resource/encounter variation at every difficulty, per-difficulty persistent wins/streak/best/meters and legacy Endless record migration to difficulty 50. Syntax and simulated DOM verified; 200 generated maps and exact seeded retries at 1/10/25/50 passed; streak reset on abandoned active attempt and same-difficulty replay passed. Browser executable unavailable; Captain gameplay/mobile validation pending. Next: two map-generation profiles.

- [x] v0.48a: side elves lean inward, theme-owned camouflage tint 60% idle to 20% over 24 frames, hold 18 frames, full color on launch; frost exclamation removed. Isolated sprite compositing preserves background and attack simulation. Published source readback matched; browser/visual testing pending. Retreat tint not implemented yet.

- [x] v0.48b: five visible difficulty profiles (3,8,20,35,50 internally), average distances 300/450/650/900/1200m ±20%; new independent streak records, old records retained separately, cosmetics untouched. Frost elves throw paired shots 36 frames apart, alternating hand pose, two or four shots per encounter. Source readback verified; gameplay and browser validation pending. Test all five distances, paired throws, retry and saves.

- [x] v0.49: seven ranks per difficulty, last six outcomes (60%), streak capped at six (25%), prior rating (15%), bounded win +3–22 and loss −3–10 except endpoints, persistent peak rank, menu and result displays. Existing wins/streaks preserved; ratings start fresh. Abandoning started rounds counts as loss; no inactivity decay. Cosmetic rewards deferred. Source readback verified; browser/playtest pending.

- v0.50/v0.50a experimental shared-world local and CPU modes; WASD/arrows, touch defense, jump priority, half movement and existing direct attack impulses. CPU uses setControl only; heuristic platform selection and threat response. Source readback verified, runtime and bot competence unverified. Known provisional first-elimination round end, P1 camera, projectile advancement needs shared-world refactor; combat, leader targeting, spectator, items and wide map pending.
