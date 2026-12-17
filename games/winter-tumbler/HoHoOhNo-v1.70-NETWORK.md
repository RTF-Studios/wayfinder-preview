# Ho Ho Oh No v1.70 — online alpha
## Internet (GitHub Pages)
Open HoHoOhNo-v1.70.html on each device. In Select difficulty / Online Multiplayer, choose Save Santa, Cutthroat, or 2v2 ghost mode and Create room. Give your partner the six-letter code. Join uses the host's selected mode. Both browsers simulate full local physics; only non-colliding remote pose/progress and human gold claims are exchanged. Same initial seed, biome, and difficulty; platforms and CPU actions are intentionally local. No account, rank or wallet changes. Ghost 2v2 together scores two humans against the host's two local CPUs; opposite teams each use their own local CPU ally. Ties are currently ties, not a time tiebreak. Cutthroat ranks human finish times; CPUs are local obstacles. 
## Dedicated Battlegrounds — two-player alpha
On a spare machine choose **Battlegrounds · Dedicated host (2 players)** and create a room. Both actual players join with its room code on their own devices. Keep the host game tab running. It runs combat and physics; both players send input and receive authoritative snapshots. This transport can use the internet relay, but the relay RTT still applies; this mode prioritizes correctness over prediction and is not a guarantee of low latency.
## Optional LAN relay (trusted local network)
1. Place HoHoOhNo-LAN.py beside HoHoOhNo-v1.70.html on the dedicated computer.
2. Install Python 3.10+ and run `python -m pip install "websockets>=14"`.
3. Run `python HoHoOhNo-LAN.py`. Open http://localhost:8765/ on that machine; players open http://HOST-LAN-IP:8765/ on their machines.
4. Choose dedicated host on the spare machine, create a room, and share its code. For multiple independent rooms, open a separate host tab per room. The script is a relay; the host tabs run the simulation.
If direct LAN connections are blocked by school network policy, use the GitHub Pages relay instead. Do not expose this unencrypted, unauthenticated development relay publicly or forward its port to the internet. Public direct hosting needs TLS and proper access controls. LAN music files are not bundled. No 3/4-human gameplay or dedicated climbing yet.
## Validation
- Four two-human ghost modes in two isolated JS game instances with mocked 79 ms each-way relay: local movement, shared deterministic seed and claims, no world snapshots, gold cutoff, disconnect/return offline.
- Three JS game instances, dedicated host with two remote controls at modeled 158 ms RTT: distinct slots, movement, jump edge acknowledgement, match end/rematch/leave.
- Existing player-host Battlegrounds regression harness: connection, movement, jump, combat input/equipment, finish/rematch/leave.
- Real local HTTP and WebSocket relay: HTTP 200, room broadcasts delivered, separate room isolated.
- Chromium executable unavailable in execution environment; no real browser or school-network gameplay pass. Live internet & LAN gameplay latency, combat feel, and longer matches need playtesting.
