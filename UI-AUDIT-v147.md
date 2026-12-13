# v14.7 — joint pivot and pose continuity

- v14.6 Browser UI checks passed; latest Pages deployment (including follow-up docs) passed.
- Correct SVG joint transform reference boxes to the authored 100x100 viewBox, across lobby and battle. Previous battle-only fill-box rule interpreted the same absolute origin relative to a limb's own bounds.
- Retain existing character shapes and per-character angles. Distinguish secondary tail/foliage motion and head response; match recovery to the species body plan. Pause idle during an attack and compose joint keyframes around the current idle pose; release idle on completion/cancellation.
- Browser checks inspect computed pivots and frame timing and capture three pose phases at actual battle scale (390/1280). These are controlled joint-only screenshots, not a full live combat recording or evidence of higher artistic quality. No fresh browser results yet.
- No new art assets, combat logic, online protocol, progression or save changes. Full new character concept work and human review remain outstanding.
