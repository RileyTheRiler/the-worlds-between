# Session 008 — assigned seating scripted comparison

External review identified unreachable assigned ratification and automatic release erasing the protected seat. Base main e4ce12ffdaac1c0344b5ceea1931d7c097716b31, version 0.3.3, CI 46522558138 passed.

Reproduce with charter, seed 1: Take Chair 2; Place Chair 2 at quiet; Post assigned seating rule; wait through dusk. Original engine reconstructed locally from the recovery bundle and verified by its Git blob hash cd37502ed552eec4aa669842fad5c818b078f1d1. Miriam sits quietly but declines the assigned vote; only player and Adrian support; no ratification. She frees Chair 2 at dusk, sits again and the first tide is Reserved.

Candidate identical route: Miriam supports while seated in quiet; 3 votes ratify before dusk; she keeps Chair 2 reserved and remains seated throughout both dusk rounds; first tide Partitioned. Both premises tested locally through simulation commands. A proposal without a quiet seat fails; explicit askRelease remains consent-based and removes reservation; later shared vote removes it. This is a scripted mechanical comparison, not a human playtest. Existing loan and trade routes remain under regression tests.

Known limits: more choices may not make the experience entertaining. Standing voluntarily versus freeing a claim remains a future design distinction; this patch suppresses only the automatic release of the protected quiet seat. Whole-engine formatting deferred to a separate formatting-only change. UI inspection revealed other possible focus/long-list issues; do not claim an accessibility audit. Human evidence absent; M0 open.
