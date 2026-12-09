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
