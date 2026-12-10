# HoHoOhNo! — Multiplayer direction

## Captain-approved design
- Emergent cooperative/competitive survival climb, maximum four players; one ruleset, no separate team modes.
- Each player starts on a separate present.
- Shared climbing world, bumping opponents, competing for and stealing resources.
- One grace death per player: ghost for one second, respawn near top of screen, 0.5 seconds of attack immunity. Second death permanently eliminates; eliminated players spectate survivors.
- Finishers qualify for the shared golden gift pool; split equally among finishers (remainder handling pending). If nobody reaches the sleigh, everyone loses the pool. Last active survivor must still finish for their own eligibility; already secured finishers retain eligibility.
- Independent cosmetic avatar parts remain cosmetic only.
- Fun gameplay is the highest priority.

## Recommended implementation sequence (proposal)
1. Make new code multiplayer-ready: independent player state, shared world state, stable entity IDs, seeded generation, per-player rig and input, consistent collision/resource resolution.
2. Build isolated local multiplayer sandbox with up to four characters and optional CPU opponents. Test competitive mechanics before networking.
3. Add authoritative online server, synchronization and room management later.

Do not change approved single-player physics or the v0.40 checkpoint merely to prepare multiplayer. Multiplayer balance, networking, rewards and exact collision strength remain unapproved implementation details.


## Captain design lock — competitive interaction and natural handicap
- Human and CPU use identical input interface, physics, stamina, collision and resource rules; no future RNG knowledge or privileged movement.
- Shared destructible presents and cookies: leaders get fresh resources and route choice but greater elf pressure; trailers get leftovers and damaged platforms but little/no direct elf pressure. No artificial catch-up boosts.
- Direct elf targeting by current altitude rank among active contestants: 2 players 100/0%; 3 players 70/30/0%; 4 players 50/35/15/0%. Select target at attack preparation; stray attacks may hit anyone. Same treatment for humans and bots.
- Movement-based combat: light bumps, momentum tackles, platform sabotage via existing jump damage, springboard recoil, direct descending stomp as hardest and most punishing move (attacker rebounds, victim driven downward), nearby air jump creates radial knockback away from attacker at normal stamina cost. Brief anti-chain-hit protection proposed; exact tuning pending. Grappling and projectiles experimental/deferred.
- Historical sequence superseded by CPU competency gate below. Preserve solo gameplay and separate solo rankings. Fun is highest priority.

## Captain design lock — December 10, 2026
- Official title: HoHoOhNo! (no spaces or ellipsis). Legacy paths remain for release compatibility.
- Players may cooperate, compete, form alliances or change their minds mid-round; no forced teams or separate coop/competitive rulesets. Shared gold pool rewards eligible sleigh finishers equally. No finisher means no payout. Exact remainder handling and local/online reward accounting pending.
- Grace respawn: one per multiplayer contestant, one-second ghost period, near top of visible screen on viable footing, 0.5 seconds of immunity. Proposed respawn stamina 50 and retained cookie reserves; tune through playtesting. Solo unchanged. Grace respawn supersedes earlier no-artificial-catch-up rule only for this explicit mechanic.
- Defense: S/down halves movement and incoming attack force, drains normal stamina slowly (initial implementation 5/sec), suspends regeneration, breaks at zero; jump cancels defense without reducing jump power. Timing rather than holding. Crossed arms preferred; subtle transparent glass bubble only if pose is insufficient. v0.50c source published, live visual/gameplay testing pending.
- Simulation mode: CPU solo, same physics and four inputs, automatic retries, 1x/2x/4x, session statistics and optional targeting overlay; no human gold/rank/streak changes. v0.50b source published; runtime and success rates unverified.
- NEXT GATE: v0.50d CPU training, before new multiplayer features. Improve jump trajectory prediction, safe route selection, charge/aim, midair recovery, stamina/cookie management, final cookie chain and sleigh approach. Proposed acceptance target 95 wins in 100 randomized Difficulty 1 runs, measured with actual game rules and input-only CPU. Do not claim pass without measured results. Captain reports earlier CPU dies on first jump. Grace lives, shared rewards and physical multiplayer combat remain queued, not implemented.


## Captain decisions — 2026-12-10
- Private WebRTC host-authoritative lobbies only; no public discovery or accounts. Auto-generated unique active four-digit PIN, join by PIN, expire on host disconnect, rate-limit guesses. Signaling provider undecided; consider relay fallback. Online is for family/home phones, tablets and computers, not school-network deployment. Local classroom tests are controlled by Captain.
- Four contestants maximum across humans and CPUs, independent of device count. Hybrid local/online: any distribution across one to four devices. Host selects difficulty and starts; host disconnect closes room initially.
- Desktop controls WASD, IJKL, arrows, numpad 8/4/5/6 (jump/left/defend/right). Multiple USB keyboards may mitigate rollover; browser sees combined keys. Mobile local multiplayer unavailable.
- Independent camera manager: Split and Focus first, optional Flex Cam (contextual grouping/separation) deferred. Desktop PvAI may choose split or focus; mobile PvAI single human view. Desktop couch and CPU-v-CPU split; mobile CPU-v-CPU single spectator. No camera tether or physics effects. Offscreen opponent indicator proposed. Preserve 480/720 world profiles.
- Round continues after any death or finish until all resolved; only sleigh finishers share rewards. Grace life still pending. v0.50f implements preliminary continuation, stamina/reserve rings, difficulty labels, CPU-v-CPU mode; shared projectile processing and camera corrections pending.
- Immediate priority believable competitive AI, not networking. Solo targets 80/60/45/25/10 percent, approximate. User v0.50e baseline 206/420,104/344,68/322,30/322,11/311. Benchmark 300 per difficulty with fresh-seed validation; tests/benchmark.cjs exists. No cheating or altered human physics. Visible guard attempts, threat awareness, route and recovery decisions. v0.50f solo 11/20 D1, CPU-v-CPU 5/5 rounds with at least one finisher, not individual rates. Full benchmark pending. Separate per-mode/difficulty stats pending.

## Captain update — December 10: progression and comeback design
This section supersedes conflicting earlier respawn and account statements.
- Rubberbanding is a governing design principle: increase pressure on leaders and provide recovery opportunities to struggling players, without guaranteeing outcomes. Fun first.
- v0.50l published: one grace death, ghost up to four seconds, horizontal control, 150px below active leader, no platform prerequisite. Manual UP materializes with free normal air dodge and 100 green stamina; automatic materialization falls with 100 green + 50 yellow reserve. Both lose old cookies and own gold on death, receive 0.5s attack protection. CPU same options; heuristic timing needs playtest. Second death permanent. Source readback and syntax passed; live behavior and complete attack immunity unverified.
- CPU personality direction: persistent randomized aggression, caution, urgency, stamina conservation, cooperation and greed; survival first, opportunistic combat, same inputs/physics. Not implemented.
- Optional persistent player accounts approved; guests remain playable. Private PIN lobbies remain private, no public discovery; accounts for progression, not a mandatory lobby prerequisite.
- Rank category determined solely by initial contestant count (Ones, Twos, Threes, Fours), regardless of human/CPU composition. Separate five difficulty tracks within each category and survival-based wins/losses proposed, not yet approved in detail. CPU-only simulations never affect human progression.
- Supabase organization RTF Game Studio, project HoHoOhNo, ref wbztpxlqpebnmvugoatm, us-west-2, ACTIVE_HEALTHY confirmed via project listing. GitHub Pages remains game host. No credentials in repository. No schema/auth integration created. Free-tier capacity not verified.
- Cloud roadmap: design progression/account tables; security policies and owner isolation; local rank categories; optional login; synchronize gold, cosmetic ownership/loadout and ranks; cross-device tests; private online multiplayer signaling. Prevent duplicate rewards, concurrent-save conflicts and client-forged competitive results; trust model pending. Review current Supabase docs/security before implementation.
- Return to gameplay now. Proposed sequence: validate v0.50l, refine multiplayer/CPU, independent cameras, 3–4 contestants, rank categories, cloud progression, online multiplayer. Preserve earlier releases.
