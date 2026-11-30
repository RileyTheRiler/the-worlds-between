# Session 006 — Who got a chair?

Start a coastal charter, take the dry cloth and follow one row. For loans, return the flask at the start of day two. Wait through every unused phase. These are deterministic routes using the default seed.

| After taking cloth | Cloth / flask at ending | Chair 1 | Chair 2 | Chair 3 |
| --- | --- | --- | --- | --- |
| Trade for Alex’s flask | Alex / You | Adrian | Empty | Alex |
| Borrow and keep the cloth | You / Alex | Adrian | Empty | Alex |
| Borrow and buy Adrian’s claim | Adrian / Alex | Empty | Adrian | Alex |
| Same, then sit after returning the flask | Adrian / Alex | You | Adrian | Alex |

Both nights end with brass labels in all four routes. In 0.3.1 the last two routes produce the same ending text despite different occupancy. The 0.3.2 ending reads actual seats and lists everyone standing. The chair claim still appears separately. The simulation and action costs are unchanged. The default charter claim-and-sit route was also inspected in rendered Edge. Automated routes do not measure whether anyone noticed the distinction or wanted to replay.
