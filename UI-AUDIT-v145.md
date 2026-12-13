# v14.5 — final exchange presentation

- Existing v14.4 browser checks succeeded. Latest pre-change Pages deployment succeeded (e4163f9).
- For local and solo battles, render the final exchange before committing the existing result. Keep the arena and contact sound active for a bounded presentation hold, with gameplay buttons disabled. Score, records and rewards still commit immediately; the result sound plays after the hold.
- Reduced motion and hidden documents skip the hold. Online timing/protocol is deliberately unchanged; guest/host synchronization needs separate testing.
- Browser regression checks now wait for result presentation and check hold state, disabled buttons, timing bounds and effect cleanup. Actual visual review, real multiplayer and fresh CI are still required.
- No changes to artwork, damage, RNG, balance, progression or save format.
