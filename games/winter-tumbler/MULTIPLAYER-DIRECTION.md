# Ho Ho ... Oh No — Multiplayer direction

## Captain-approved design
- Future competitive survival climb, maximum four players.
- Each player starts on a separate present.
- Shared climbing world, bumping opponents, competing for and stealing resources.
- Permanent round elimination on death; eliminated players spectate survivors.
- Last survivor must still reach the sleigh to win; all players may die with no winner.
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
- Next: v0.50 two independent contestants on existing 480-wide map, then v0.51 input-only CPU, v0.52 competitive interactions, v0.53 720-wide three/four contestant map. Preserve solo gameplay and separate solo rankings. Fun is highest priority.
