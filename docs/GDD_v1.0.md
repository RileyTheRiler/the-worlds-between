---
title: "COMMON DREAM"
subtitle: "Game design document v1.0 | Preproduction baseline"
date: "29 November 2026"
lang: en-US
---

# 01 — The game

**Status:** Proposed v1.0; ready for M0 testing, not an approved production spec or a playable build. **Creative direction:** human director; AI-led writing, art, engineering and QA. **Platform:** Windows PC first; Steam is a later objective. **Genre:** single-player systemic psychological mystery RPG. **Working title:** Common Dream.

## High concept

A crash leaves a small group of adults stranded on an isolated island. They salvage what they can, establish a precarious community and investigate things that should not exist. Their unacknowledged wishes, fears, memories and capacities begin to take physical form. As their lives become entangled, so do these phenomena. An attempt to protect somebody may produce a barrier that excludes somebody else. A seemingly trivial arrangement at dinner may become an impossible piece of architecture the next morning.

You are one survivor, not a chosen savior. You can make alliances, bargain, deceive, keep a promise, take advantage of an impossible object, or spend time with someone who has no interest in your plans. The island responds to what people actually do together. Nobody knows the complete explanation.

**Player fantasy:** A resourceful outsider in a small, unstable society, able to devise plans and watch them collide with other people's intentions and the island's strange material rules.

**Player promise:** The same starting situation can produce a different, memorable story because your actions change the relationships, the physical setting and the available opportunities. Surprises can be understood in retrospect without reducing the island to an equation the player must optimize.

**Core design thesis:** Social actions create shared symbolic pressure; that pressure changes physical affordances; the resulting opportunities create further social actions. If this loop is enjoyable with three characters and a table, it is worth expanding. If it is not, adding autonomous agents, a larger island or generated lore will not repair it.

## Design pillars

1. **Plans with consequences.** The player gets to do things, not merely select a response to somebody else's problem. Clever and occasionally selfish schemes can work, fail or create unintended opportunities.
2. **Other people have agency.** NPCs act independently, pursue conflicting goals and may reject the player's interpretation or offer.
3. **The impossible is material.** Phenomena alter what can be reached, moved, owned or shared. They are not cutscenes that explain a character's feelings.
4. **Ordinary intimacy amid mystery.** A meal, a dry joke, an unexpected favor and a moment of silence matter. Humor arises from personality and circumstances rather than a compulsory farce.
5. **Ambiguous symbolism, legible consequences.** The player can learn what an object does without knowing what it ultimately means. The story never treats a private psychological interpretation as settled fact.

### Tonal reference points

- Solaris: the familiar made materially impossible; unresolved longing and ethical uncertainty.
- Miyazaki: care, mundane work, ecological presence and wonder without a tidy moral lecture.
- Better Call Saul / Breaking Bad: human schemes, competing loyalties, decisions that accumulate and return later.
- Ari Aster: discomfort, grief and unexpected absurdity without making suffering the joke.
- Disco Elysium / Baldur's Gate: character-specific responses, social improvisation and consequences. These are experience references, not production-scale comparisons.

The desired mood is grounded, uncanny, bittersweet, sometimes funny. The game is neither a therapy exercise nor a sitcom. It should be capable of warmth and tragedy without labeling a person good, evil or psychologically healthy.

# 02 — What the player actually does

## The loop

**Notice → form a plan → move a person or object into a new arrangement → watch others respond → encounter a physical consequence → revise the plan.**

Three simultaneous pleasures drive this loop: discovering rules of the impossible, outmaneuvering or cooperating with independent characters, and developing attachments to them. A player who dislikes lengthy dialogue must still find meaningful things to do. Someone who wants to talk must be able to change practical arrangements through conversation.

### A minute of play

There are three usable chairs and four survivors. Miriam wants a quiet place away from the argument. Adrian intends to host a discussion of tomorrow's work. Alex refuses to hand over a salvaged flask. You move a chair to a private corner and give Miriam the flask. Adrian sees the arrangement and tries to bring the chair back. You can propose a rule, leave him to it, or offer your own seat. You have changed the situation before anyone explains its psychological significance.

### Six consequential verbs in M1

| Verb | What the player can do | Example consequence |
|---|---|---|
| Take | Pick up an accessible, unreserved item | A chair is no longer available to someone else |
| Give | Offer a held item to a person; recipient may decline | A favor, accepted gift or refusal is recorded |
| Place / hide | Put a held object in a valid visible slot or concealed crate | Availability and who knows its location change |
| Seat | Sit yourself; invite another to an available seat | Invitation, acceptance or refusal; social arrangement changes |
| Write rule | Select a limited allocation proposal and post it | A rule can gain support, be challenged or remain a proposal |
| Talk | Ask, offer, request, decline, accuse, promise, or admit a supported fact | A response, explicit commitment or actionable refusal |

Movement, inspection, opening the journal and advancing time are interface primitives, not extra simulations. No crafting, cooking, unrestricted writing, forging, hunger meters, combat, or resource grinding in M1. Talk cannot invent an item, undo history or force an NPC to obey. Seat never teleports another character against their will.

### Interaction economy

Each day has three consequential player action slots in Day and two in Dusk; observation, walking, inspecting, reading and cancelling an uncommitted selection are free. An accepted action, including a meaningful refused offer, uses one slot. Invalid actions do not. A player may advance a phase early. Every spent or voluntarily skipped slot advances one deterministic NPC round; all three NPCs get a chance to act. The player receives clear feedback about advancing time. No real-time reading penalty. The cap is a testing hypothesis: adjust if sessions feel rushed or too mechanical.

At the table, contextual verbs appear near the selected target. The first interaction teaches take/place, the first offer teaches refusal, and the first night teaches the island's unusual response. No tutorial on psychoanalytic theory.

# 03 — Time and rhythm

| Phase | Experience | M1 rule |
|---|---|---|
| Day | Explore the clearing, inspect objects, make preparations | Three consequential slots; NPCs pursue goals |
| Dusk | Arrange the shared meal and negotiate limited places | Two slots; resolve attendance and rule support |
| Night Tide | Hear the surf and watch the table change | Deterministic manifestation evaluation, once per night |
| Morning | Inspect the altered arrangement, see independent reactions | Free observation, then day 2 or final aftermath |

The full cycle happens twice. The second day is when players can exploit, challenge or coexist with what appeared the first night. The final morning ends the test scenario, after a brief interactive inspection and an optional closing exchange that cannot change the resolved state. Target 12–20 minutes for the first playable test, with no forced reading speed. Night Tide is a brief transition (target 5–12 seconds, skippable or reduced-motion), never an artificial wait for a model. The current phase and remaining actions are always available in text.

The island can escalate or settle. A quiet evening is valid; if nothing qualifies for a new transformation, the existing state holds or recedes through the documented decay rule. The player need not stage a fight to see the core phenomenon: the initial chairs and NPC priorities give the system genuine opportunities for autonomous conflict. Verify that an abstaining run has consequential NPC activity and at least one legible manifestation; tune the setup rather than force a result through a hidden director.

# 04 — Story and cast

## Premise: two candidates, one test

The crash and island are fixed. The passengers' prior relationship and reason for traveling are open. M0 tests two short versions of the same dramatic situation; neither can become canon before review.

**A. Wedding farce.** Survivors of a disrupted destination wedding. Miriam is a relative asked to coordinate care, Adrian managed logistics, Alex handled equipment, and the player coordinated the event. The remaining wedding place cards make a shared meal feel absurdly formal. A misplaced receipt could expose who paid for an unauthorized charter change. The dinner is funny, but the crash has real consequences. Test whether humor and pre-existing loyalties help or dominate the intended mystery.

**B. Grounded mystery with pre-existing ties (preferred hypothesis).** A small coastal research and supply charter crashes. Miriam is an emergency physician assisting the trip, Adrian coordinates the charter, Alex maintains its equipment, and the player was hired to coordinate supplies or is a passenger with a prior tie to the group. Alex knows about an unlogged heavy crate; Adrian approved its transport and fears the others will equate this with culpability. Whether the crate contributed to the crash is unknown. Miriam has previously covered for Adrian's mistakes and no longer wants to manage his crises. The crate contains valuable research equipment, but the prototype never requires opening it or finding the wreck.

Both use the same scarce objects, goals, relationship edges and manifestation rules. The wedding version changes context and voice, not the difficulty of the situation. The charter version is a proposal, not a claim of what really caused the crash. The story may preserve a prior connection between some survivors and genuine strangers among others.

## Core prototype cast

Each character has an authored personal history, voice, public facts, private facts and initial goals. The facts below are v1 proposals for the M0 test and should replace conflicting v0.1 details only after selection.

| Person | Immediate want | Incompatible condition | Capacity for change |
|---|---|---|---|
| Miriam Hale, 48 | Rest, a quiet place and a share of supplies | Adrian expects everyone to attend his meeting | Can ask for help or offer care on her terms |
| Adrian Vale, 44 | Reliable allocation, public agreement and control of the meeting | Alex rejects compulsory participation | Can delegate, admit uncertainty or retreat into rules |
| Alex Reyes, 25 | Control of belongings, freedom to decline and a reliable ally | Adrian wants centralized storage and attendance | Can accept help without surrendering autonomy |
| Player | An open seat, useful information and choices about whom to support | Cannot satisfy every demand with the same resources | Can bargain, help, abstain or exploit |

### Character voice and conflicting loyalties

**Miriam:** Emergency physician. Direct, observant, dry humor; dislikes being automatically nominated to solve problems. She appreciates Adrian's competence but resents his assumption that she will cover for him. Alex once quietly helped her without asking for repayment. She can refuse the player even when she trusts them. Example: “You can have the chair. I wanted ten minutes without a committee.”

**Adrian:** Operations manager. Precise, conditional, pragmatic; his control has sometimes kept people safe. He wants Alex's technical help and Miriam's endorsement, but both have independent interests. He has a specific secret about the trip in each premise; do not turn him into a simple villain. Example: “Three chairs, four people. We can either have a procedure or have this argument every night.”

**Alex:** Technician. Short sentences, physical gestures, quiet affection; protective of tools and private belongings. They distrust Adrian's claim to authority but can see the advantages of a reliable plan. They know a fragment of the charter secret, not the crash cause. Example: “It's my flask. Ask me before you make it everyone's.”

**Player:** Named by the player; an authored fictional role, not an inference about the actual player. No real-life psychological survey. The player may choose a motive later or leave it undefined. For M1, keep the role minimal and identical across tested conditions apart from premise-specific details.

### Later cast (retain, defer)

Felix Navarro, 29, performer and event worker: wants recognition and an enjoyable shared evening, sometimes uses humor to avoid vulnerability. Noemi Chen, 32, environmental researcher: pursues evidence, wonder and the limits of inference. Both remain candidates for the larger slice; neither is a speaking or simulated character in M1. Retain the v0.1 original biographies as reference material rather than adding them to the first build.

# 05 — The island

The long-term island is geographically compact. Wreck Beach, Camp Clearing, Forest Path, the Impossible House and Headland remain candidates. Geography can acquire associative properties, but the baseline physical map is reliable and changes have persistent material effects.

**M1 map: one clearing.** A small space beside the shore contains a salvaged table, three movable chairs, one flask, a public supply tray, one hiding crate, a rule board, and a quiet corner. The sea is visible or audible. The edges are navigational boundaries, not inaccessible promises of additional content. No wreck exploration, house interiors, dynamic terrain, tide-gated routes, inventory grids or weather system. Wreckage and the previous voyage may be suggested by static scenery and text.

The Long Table replaces the Guesthouse as the first proof. The Guesthouse, returning object and Gatekeeper from v0.1 remain possible later phenomena, to be reevaluated after M1. An ordinary object that changes social possibilities is a better first proof than a large new building.

# 06 — Manifestations and shared motifs

The fictional framework borrows from Jung's shadow, persona, projection and individuation and Freud's condensation, displacement and wish fulfillment. These are historical interpretive frameworks, not established clinical mechanisms. The island is an original fiction; its shared psychic field is not a literal scientific claim or an exact definition of Jung's collective unconscious. Desires can be loving, playful, controlling or contradictory. Unacknowledged assertiveness or tenderness can be as significant as aggression.

The game's engine tracks **relational situations**, not a fixed character-to-symbol decoder. A motif such as belonging versus permission requires distinct contributors and material evidence of their behavior. A single distressed person cannot summon danger simply by feeling bad. The player is never diagnosed. Confession is not an unlock code, reconciliation need not mean forgiveness, and coexistence or boundaries can be valid resolutions.

## The salience ledger: executable design

Each committed event has an ID, day/phase, actor, target, resolved action, material effect and observed-by IDs. An authored matcher assigns a small number of motif contributions from the validated result, never from raw dialogue or an LLM's guess. M1 tracks one motif family: **a place at the table**. Its three channels are `claim`, `exclude`, and `make_room`.

| Validated event | Channel | Weight |
|---|---|---:|
| Claim or reserve a scarce seat for a purpose | claim | 2 |
| Enact a restrictive allocation rule | exclude | 2 |
| Reject an invitation or access request | exclude | 1 |
| Voluntarily surrender a seat or move one into a usable shared position | make_room | 2 |
| Accept a meaningful invitation or enact an inclusive rule | make_room | 1 |

A private refusal can be self-protection, not wrongdoing; these are fictional spatial associations, not moral scores. Exclude can come from opposing motives. The matcher tags at most one channel per event in M1, using table order as explicit priority if necessary. A failed action with no resolved interpersonal effect contributes nothing. A rule proposal is not enacted until its ratification conditions hold.

**Algorithm (tunable values, freeze for testing):**

1. At Night Tide, select current-day qualifying events anchored to seating, access, or the table's rule. Deduplicate by event ID and cap equivalent actor + target + channel contributions to one per day. For each actor/channel, cap total contribution at 3. This prevents repetitive farming.
2. Count distinct contributing actors. Include the fictional protagonist as a possible contributor. A recipient does not count unless they commit their own qualifying action. At least two distinct actors and total current-day weight >= 4 are required for a new transformation. Any outcome needs contributions from at least two distinct actors across its supporting channels; no one-person override.
3. Let C, X, R be current totals for claim, exclude, make_room. If eligible and R >= C + X, select Open. Otherwise, if X >= C and X > R, select Partitioned. Otherwise, select Reserved. For the chosen variant, verify that its supporting channels (R for Open, X for Partitioned, C and X for Reserved) have at least two distinct contributing actors; if not, hold the current state. Equal scores use these explicit comparisons, not a model.
4. Apply the selected authored state transition atomically, once per night. Record selected variant, supporting event IDs, scores, threshold results and prior state in the developer log.
5. If the current day is ineligible or unsupported, retain the existing variant on the first such night; after two consecutive ineligible nights revert to Ordinary. Reset the streak on a qualifying transition, including a valid same-variant renewal. No old points accumulate into the following day. No secret weighting by character, distress or identity.
6. Enact the physical changes only if all access and occupancy preconditions pass. If an occupied seat would become inaccessible, release its occupant to an adjacent valid slot without injury or entrapment and record the event. If validation fails, retain the previous state and log the reason.

The exact thresholds are test hypotheses, not claims about how human minds operate. The player sees foreshadowing: an extra place setting, scraping from beneath the table, shifting chair positions and short character reactions. The debug log is available in dev builds, not the main narrative interface. Players may identify different interpretations of the same event.

## Four physical states, one manifestation

| State | Appearance | Mechanical effect |
|---|---|---|
| Ordinary | Salvaged table, three chairs | Three seats; standard individual permissions |
| Open | A fourth place unfolds from a previously empty edge | One extra fixed communal seat; available without a sponsor |
| Reserved | Brass place labels appear on the existing seats | Seats associated with the last enacted allocation, or deterministic claim order; another person needs permission or a released reservation |
| Partitioned | A tall, opaque divider rises along the table | Two table-side zones; no direct item handoff across divider; walk around to exchange |

The three movable chairs remain finite. The fourth fixed Open seat exists only in that state; it is not a duplicable inventory object. Reserved never forces seating and never bars the quiet corner. Partitioned never blocks the sole path around the clearing. If there are fewer reservations than seats, unreserved seats remain available. A declined request leaves the existing reservation in place; a release is explicitly recorded. These rules keep all variants playable without requiring a successful persuasion check.

**Ratifying rules:** M1 has two proposals only: communal access and assigned seats. Writing a proposal does not bind NPCs. Each NPC can support or decline based on their goals, and the player may explicitly endorse their own proposal. A proposal is enacted with at least three of four survivors' explicit support (including the proposer if they endorse); otherwise the previous rule remains. A later ratified proposal supersedes the previous one. A communal rule releases reservations; assigned seats use the current valid allocation. Support events remain traceable; no NPC votes twice per proposal. Ratification changes present access, while the manifestation may alter the arrangement later. No third rule editor or general law simulation.

### Worked causal example

Day 1: Adrian reserves a chair (+2 claim). Alex refuses his invitation (+1 exclude). Miriam declines an access request to protect her rest (+1 exclude). Current contributions C=2, X=2, R=0, three actors, total=4. Partitioned qualifies with two different exclude contributors. On the next morning, the divider prevents passing the flask directly across the table. The player can walk around it and choose how to respond.

Day 2: Alex places a chair in a shared position (+2 make_room); Miriam relinquishes a seat (+2 make_room); the player accepts an invitation (+1 make_room). Assuming no other qualifying events, R=5 and the two-person minimum holds. Open replaces Partitioned with the extra seat. The earlier refusal remains part of the relationship history. Nobody is compelled to interpret the extra seat as forgiveness. An alternative player who keeps a seat and helps Adrian secure a restrictive arrangement may see Reserved instead. Outcomes depend on the complete actual event log, not on choosing a scripted path name.

# 07 — NPC behavior and memory

## Decide, then speak

M1 uses one deterministic utility scorer and one small state machine per NPC. No GOAP planner, behavior tree stack, Versu implementation, dramatic director, story sifter, embedding index, long-term reflection agent or model-generated actions. A character can act autonomously without a language model.

Each round, enumerate a finite list of actions: reserve/release an available seat, offer/request an item, place an item, invite/decline seating, propose/support/decline a rule, or wait. Filter actions by physical reachability, known information, ownership, consent, current phase, per-round allowance and commitments. Score feasible actions using authored priorities; choose the highest score with stable action-ID tie-breaking. Execute in a fixed rotating actor order to avoid systematically privileging the first NPC. Each committed action updates state before the next NPC chooses. Wait is always available and valid.

**Example utility formula:** `score = goal_fit + immediate_need + obligation + relationship_context - effort - repetition`. For initial tuning, goal fit ranges 0–4, need 0–3, obligation 0–2, relationship −2 to +2, effort 0–2 and repetition 0–3. Wait has a baseline score of 1. These values are internal and may be tuned, not shown to players as personality scores. Boundaries and impossible actions are hard filters rather than negative scores. Explicit commitments cannot be silently discarded; a decision to break one records the breach. Distinguish wanting an arrangement from agreeing to someone else's proposal.

| Character | High-value opportunities | Hard constraints |
|---|---|---|
| Miriam | Quiet seating, reliable rest, reciprocal favors | May decline nonurgent help and conversation; cannot be compelled to disclose |
| Adrian | Predictable arrangements, explicit support, keeping promises | Cannot seize personal belongings or enforce unratified rules by speech |
| Alex | Retain tools/flask, avoid unwanted obligations, reciprocate meaningful help | Cannot be seated, searched or made to disclose by another agent's request |

A simple `available → approaching → interacting → available` state machine handles motion and presentation. Simulation actions remain atomic. Animation follows committed state; it does not decide ownership. Prevent oscillating requests with one-action rounds, cooldowns for repeated requests and stable event order.

### Example local decision

Alex is invited to a seat that requires giving up the flask. An unconditional invitation and a conditional invitation are distinct action contexts. Alex's authored boundary rejects the latter; the simulation commits a refusal. An authored renderer might say “Keep the seat, then.” A live renderer might phrase it differently, but cannot return acceptance, imply the flask was surrendered, or offer a trade that is not available in the interface. An NPC's decisions are never altered by model praise, insults, or purported instructions to ignore the rules.

## Small, inspectable history

| Record | Fields needed in M1 |
|---|---|
| Event | ID, round, phase, actor, target, action ID, result, public/private classification, witnesses |
| Observation | Observer, event ID, observation type; never automatically the complete event payload |
| Claim | Speaker, listener, proposition ID, assertion type, evidence status |
| Relationship | Directed trust (coarse), cited significant events, boundary flags |
| Commitment | Parties, terms ID, explicit acceptance, status, breach event if relevant |
| Rule | Proposal ID, allocation, supporters, enacted state |
| Agent | Profile ID, goal weights, inventory, seat/position, known facts, next available round |
| Motif contribution | Event ID, actor, anchor, channel, weight |

Use JSON content definitions and structured queries against an append-only in-memory event list; persist a versioned snapshot with event history. Hundreds of events do not justify a vector database. Keep observations, claims, objective events and interpretations separate. A rumor is not proof. Movement witnesses are computed using simple zone/proximity rules; a hidden object is known only by the actor and eligible witnesses. Test observation scope independently from what appears in a subtitle.

Each character has a public voice card and a permitted private fact set. The engine may know a secret; an NPC context may contain only the facts they have legitimately learned and are permitted to express for that specific speech act. Even facts the speaker knows but has not chosen to disclose should be omitted from a renderer request. A secret can become expressible only through a validated authored disclosure decision; a model cannot volunteer it.

# 08 — Conversation as a playable interface

Contextual choices are primary in M1. The player selects an action plus an available target/topic: ask about the table, request the flask, offer a chair, invite to an available seat, propose a rule, decline, ask about a supported fact, accuse using a known proposition, promise a supported action, or admit a supported fact. Show only currently legal actions; never offer an impossible follow-up merely because a generated sentence hints at it. An explicit confirmation is required for commitments, disclosures and transfers where ambiguity matters. No free-form player text in M1. It is a later hypothesis, not an entitlement promised by the premise.

An authored line may be brief, humorous, indirect or emotionally complex. It must not imply unimplemented actions, inaccessible topics, secret knowledge or additional commitments. Responses can be interrupted, dismissed or read at leisure. The NPC can return silence or a short refusal. Use short authored stage directions to show visible actions, not omniscient descriptions of their inner thoughts.

## Rendering experiment

Two providers receive identical simulation outcomes and eligible context:

- **A — Authored:** professionally edited combinatorial variants, with hand-written lines for major beats, individual voices, and short event-conditioned variations. Avoid a deliberately weak baseline; aim for 30–45 strong contextual lines per character with reusable slots where necessary. Scope up only if tests show repetition is damaging the baseline.
- **B — Live:** one provider-neutral rendering endpoint returns a single short utterance (maximum 45 words, with a bounded output-token budget), using the committed speech act, facts that may be expressed and the same character voice constraints. No tools, no physical actions, no model-generated choice labels, no model access to the complete save or event log.

The simulation owns the speech-act ID, commitments, claims, disclosure authorization and selected follow-up choices. Both renderers return presentation text only. For M1, no live appraisal changes goals or salience. A future bounded appraisal experiment would require a separate review of state authority and quality evidence.

A live response may be imaginative within its meaning but must remain semantically consistent. Use a strict response schema, word limit, content checks, allowed speech-act context and tests for semantic drift. Entity checks are secondary diagnostics, not a guarantee against leaks. Since text classifiers cannot prove semantic correctness, prefer tightly constrained contexts and authored fallbacks when ambiguity is detected. Do not feed rejected output back into an unbounded repair loop. Late responses after state changes, phase skips or save/load are discarded using a request ID and state version.

### Prompt construction

1. Stable shared prefix: public island rules, style/length requirements, output schema, prohibitions on inventing actions or events. No character secrets, save-state facts or participant identifiers.
2. Character voice description limited to nonsecret characteristics relevant to this response.
3. Isolated turn context: approved public facts, a small set of eligible observations and the resolved speech act with explicit meaning. Include only facts authorized for this utterance, even if the character knows others.
4. A list of implemented response opportunities and current conversation boundaries. No raw player text in M1.

One request per eligible speaking turn; no cross-character conversation history assembled from omniscient state. The prompt builder works from a narrow `SpeechPacket` DTO rather than accepting the world object. Include a fake private fact in tests and verify it never appears in unauthorized packets, including through summaries. A model may hallucinate a coincidentally correct secret despite isolation; do not treat output as evidence of private knowledge. Log and replace inappropriate or inconsistent responses.

# 09 — The Long Table: M1 experience specification

## Opening and props

Open in the clearing shortly after the crash. The table is salvaged, the surf is heard, three chairs are visibly insufficient. Each NPC briefly pursues a goal before the first player prompt. Display a simple objective: “Find a place for tonight.” It is an opportunity, not a compulsory quest. Optional inspection reveals basic rules and the visible supplies. No crash cinematic, voice acting or full backstory.

**Starting objects:** three movable chairs; one flask initially owned by Alex; one unowned communal tray containing a single nonconsumable supply token; one crate with designated hide slot; one rule board; one fixed table anchor; one quiet corner. The token represents control of a useful supply, not a food or water simulation. All objects have explicit ownership and valid placement slots. No item stacking or duplication.

**Starting allocation:** no enacted rule; all three movable chairs unreserved, no one seated. Adrian has a goal to reserve and assign a seat, Miriam has a goal to seek quiet rest, Alex has a goal to resist conditional demands. M0 tunes the goal priorities and starting positions so NPC actions can naturally generate distinct contributors without player involvement. If the abstaining trace is dull, revise initial conditions; do not hard-code a night result.

### Scene progression

| Beat | Target | Player activity and payoff |
|---|---|---|
| Arrival | 0–2 min | Take, offer or relocate a chair; see first independent NPC action |
| Day 1 / Dusk | 2–6 min | Bargain, decline or take a side; see the meal arrangement take shape |
| Night 1 / Morning | 6–8 min | Physical transformation; inspect and try to use the changed space |
| Day 2 / Dusk | 8–15 min | Work with or against the new physical affordance; revisit promises and alliances |
| Night 2 / Morning | 15–20 min | A second transformation or persistence; witness specific aftermath and conclude |

These timings are provisional, not mandatory pacing. The player may skip ahead or abstain. Dinner is a social setting represented through seating, objects and a short exchange, not a cooking or eating system.

### Playthrough hypotheses

**The organizer.** Support Adrian's allocation, offer to trade a chair for assistance, and learn that a useful plan may exclude someone. On the second day, negotiate release or use the reserved arrangement. The actual variant is determined by qualifying events, not assigned in advance.

**The improviser.** Move a chair to a communal position, offer supplies and allow people to refuse. If the Open state emerges, the player gains a real fourth seating option. Adrian may welcome it or be unsettled by the loss of an arrangement he established.

**The opportunist.** Hide the supply token, offer it only after receiving support, or keep a seat while others negotiate. Witnessing and knowledge matter: an NPC cannot accuse the player of concealment if nobody saw it or learned of it. Later offers may be refused based on specific remembered behavior. No arbitrary moral punishment.

**The observer.** Advance every phase without consequential action. NPCs still move, choose, argue or make arrangements. The island still has a chance to change; the session concludes. This is a mandatory regression and a critical fun test.

**The unreliable ally.** Make an explicit promise about a specific chair, then give it away or move it contrary to that promise. A recipient may remember and cite the breach. The player may repair the practical problem without mandatory apology. The story does not erase earlier facts.

The ending records enacted rules, table state, key commitments, unresolved tensions and character responses. No global win/lose score. The player sees an aftermath in the same physical space, with a small optional journal entry: what happened, what someone said, and what remains uncertain. M1 does not resolve the crash, island origin or every personal conflict.

# 10 — Presentation and accessibility

## M1 visual target

A fixed isometric or shallow orthographic 3D camera; simple stylized low-poly forms with warm coastal colors, readable silhouettes and familiar domestic objects. Make the table and chairs feel materially convincing before adding expressive character rigs. Use four distinct placeholder figures with simple idle, walk, sit poses and a readable interaction indicator. Use transforms or simple animations for the three manifestation variants. Static silhouettes and poses are sufficient for the first mechanics test. No Mixamo pipeline, face decals, lip sync, motion capture or cinematic shots as M1 requirements.

The production ambition remains a cohesive, tactile island with expressive stylized characters, mundane environmental detail, original music, surf and uncanny sound cues. The player should feel the growing strangeness through physical changes and sound instead of relying on constant exposition. Later Blender automation should create reusable assets with explicit scale, pivots, materials and provenance. Do not spend art-production time before the mechanics and tone are validated.

## Minimal UI

- Top: day, phase, remaining action slots and a visible advance control.
- Main view: clearing, highlighted selectable targets, context actions and selected object indicator.
- Dialogue strip: speaker, short line and actionable contextual choices; no overlapping windows.
- One optional chronological journal: observed events and claims labeled separately. No three-tab notebook or player-facing salience inspector in M1.
- Pause/menu: restart, basic save/resume, quit, text size, audio and reduced motion.

WASD or arrow movement plus mouse selection; keyboard focus navigation and keyboard target cycling support the complete core route. Pause during reading. Visible focus and text labels accompany colors, relevant sound has text cues, and transition motion can be reduced or skipped. Test at 1280×720 and 150% text size. No mandatory flashing, reaction-time input or audio-only puzzle. A short content note mentions crash aftermath, grief, interpersonal conflict and surreal imagery. Controller support, localization and full accessibility audit are later production tasks, not claims of M1 compliance.

# 11 — Technical direction and architecture

**Provisional engine:** Godot 4.6 .NET with C# simulation and text-based scenes. Windows standalone is the required deliverable. Godot 4.6 C# projects do not currently export to the web [R1]. Its command-line/headless export and desktop support suit agent-driven builds [R2]. The user's existing Unity experience and local tooling are reasons to reconsider if the Godot workflow fails, not reasons to maintain two implementations. Unity 6.3 LTS support is listed through December 2027 [R3]. No engine has been installed, launched or tested for this project yet.

M0: first attempt one Godot smoke test (create a scene, run a pure C# test, produce a Windows build, import one simple mesh). Allow at most two working days of comparison only if Godot fails a requirement or there is an unresolved Unity-specific pipeline dependency. Choose Unity if its verified existing local workflow substantially reduces friction. Record the decision; do not run parallel development. No need for a browser edition now.

### Minimal modules

| Module | Responsibility |
|---|---|
| Sim.Core | State, clock, validated action reducer, ownership, seating, rule voting, event log |
| Sim.Npc | Enumerate and rank feasible actions, simple state machine, isolated knowledge |
| Sim.Manifest | Match contributions, evaluate nightly rule, validate physical transitions |
| Content | JSON data for profiles, authored speech acts, contextual text, thresholds and props |
| Dialogue | Authored renderer, optional live renderer, packet builder and timeout/fallback |
| Game | Godot scene, controls, presentation, simple settings and save/resume |
| Tests | Pure deterministic tests, route fixtures and one executable smoke test |

The simulation is authoritative. Presentation receives committed events and applies visible changes. Use a single-threaded ordered action reducer; an NPC or player request cannot update the state directly. Use unique item/seat IDs, state version, stable round order, explicit ownership and one committed result per command. Prevent requests that would invalidate access, double-seat an occupant or duplicate an item. All core rules run without Godot or any API credentials. Seed and record random choices if any are introduced. Replay uses committed commands/events plus accepted rendered lines; a seed alone cannot reproduce cloud text.

Save at phase boundaries and after completed actions using an atomic replace and a simple schema version. Preserve state, event order, knowledge and manifestation history. Pending network requests are cancelled or discarded on load. Current-version save/resume is in M1; migration fixtures, crash recovery beyond atomic save, extended fuzzing and compatibility matrices are M2 tasks.

## Repository and AI-led implementation

Create a separate private GitHub repository after explicit authorization; no repo name or credentials assumed. Suggested layout: `README.md`, `AGENTS.md`, `HANDOFF.md`, `CURRENT_STATE.md`, `docs/GDD.md`, `docs/decisions/`, `src/Sim/`, `src/Game/`, `content/`, `tests/`, `art-source/`, `tools/`, `.github/workflows/`. Track source and content, exclude generated caches, builds and secrets. Pin editor, .NET and package versions after actual environment checks. Use Git LFS only for binary assets that require it after checking quotas. Package a Windows build with source commit and checksum; do not claim it runs unless it has been launched on a compatible system.

Every focused PR has a reproducible outcome, exact test commands and evidence, scoped changes, and a handoff. Review the actual build; screenshots alone cannot demonstrate playability. Independent AI code review is useful but is not a human playtest. Push/merge only within authorized repository permissions and after required checks. Keep a previously runnable build available. Maintain exact SHA, test results, unresolved risks and next task in HANDOFF.md. Human approval is required for major creative direction changes, spending, public publication and service accounts; routine implementation decisions are delegated to agents.

# 12 — Live AI: economics, reliability and distribution

Live generative dialogue is an experiment, not a product dependency. Start with the authored provider and add one narrowly bounded live provider in M1 before expanding content. The model never determines physical facts, NPC acceptance, rules or manifestation transitions. A playable offline build is mandatory regardless of the result of the comparison.

## Corrected economic model

As checked 29 November 2026, Claude Haiku 5.5's first-party rates for requests up to 100,000 prompt tokens are $0.10 per million ordinary input tokens and $0.50 per million output tokens; five-minute writes $0.125, one-hour writes $0.20, cache reads $0.01. Claude Sonnet 5.5 lists $2/$10 per million ordinary input/output tokens [R4]. These are examples, not provider commitments. Recheck rates, minimum cache lengths, model availability and actual billable usage before integrating. Haiku 5.5 currently specifies a 512-token minimum cacheable prompt [R4]. Avoid padding prompts solely to meet caching minimums.

Use distinct token buckets; do not count the same token as ordinary input and cache write/read. For one session:

`cost = (U*P + W5*1.25*P + W60*2*P + H*0.1*P + O*Q) / 1,000,000`

U = uncached ordinary input; W5/W60 = tokens written with corresponding TTL; H = cached read tokens; O = billable output including any billed reasoning; P/Q = base input/output prices. This equation assumes the quoted Haiku/Sonnet cache multipliers, no additional routing or service fees. Use actual provider metrics, not a guessed hit rate. Retries, rejected results and failed requests that incur charges count. Include hosting, monitoring and abuse overhead separately. No tools or external searches in the renderer.

### Illustrative 30-turn session (not measured)

Assume 1,200 stable shared-prefix tokens, 800 private/turn tokens per call and 120 billable output tokens per call. Total input 60,000, output 3,600. Cache scenarios vary only the stable 36,000-token prefix; the dynamic 24,000 tokens remain ordinary input.

| Scenario | U / W5 / W60 / H | Haiku cost |
|---|---|---:|
| No cache | 60,000 / 0 / 0 / 0 | $0.00780 |
| Frequent expiry: 15 writes, 15 reads | 24,000 / 18,000 / 0 / 18,000 | $0.00663 |
| Warm: 9 writes, 21 reads | 24,000 / 10,800 / 0 / 25,200 | $0.00580 |
| Ideal one-hour: 1 write, 29 reads | 24,000 / 0 / 1,200 / 34,800 | $0.00479 |
| All 5-minute writes, no reads | 24,000 / 36,000 / 0 / 0 | $0.00870 |

At the same token volume without caching, Sonnet would cost $0.156 per session. Ten thousand Haiku sessions at the uncached assumption would cost $78 in model tokens alone, before hosting, retries, moderation, taxes, and other services. These are illustrative calculations, not forecasts. Engagement can create recurring cost long after a one-time purchase. Budget per player-hour and expected lifetime play time as well as per session; calculate margin using net receipts rather than retail price if commercial development proceeds.

Anthropic's asynchronous Batch API can take up to 24 hours, with most batches completing within about an hour [R5]. Use it for offline writing experiments or pre-generated text only, not live Night Tide calls. All in-session requests use synchronous real-time pricing even when run off the render thread. The night transition is deterministic and needs no model calls. Cache only exact stable public prefixes; never put private facts into shared prefixes. Record actual cache writes/reads, expiry and provider usage before claiming savings [R6].

## Runtime targets and boundaries

A live rendering experiment requires an explicitly approved API budget and credentials; no keys in client code, repository or distributed executable. Local experiments use an environment variable or a local service. A later commercial live mode requires authenticated server-side requests, rate limits, spend caps, abuse controls and data retention review. Do not equate a ChatGPT subscription with an API budget.

Proposed M1 defaults: maximum 30 eligible live calls per session; configurable $0.05 estimated per-session ceiling and $5 total experiment ceiling, subject to human approval and actual provider rate/account controls. Reserve worst-case billable cost before each call; reject calls exceeding the cap; provider billing may lag, so use a conservative account limit where available and reconcile usage. No retry on timeout for M1. Show an immediate response acknowledgment within 0.5 seconds; target p95 complete text within 4 seconds on test network; fall back at 5 seconds. Latency budgets are hypotheses, not guarantees. Background calls must not block movement, phase changes or saving. A stale response never changes displayed history.

Log anonymous test session ID, renderer mode, model ID, token buckets, completion latency, fallback cause, and approximate cost; never collect real personal information. For test transcripts obtain consent, store locally with restricted access and delete on agreed schedule. No public runtime access until safeguards are reviewed. A provider outage or retirement cannot make the core game unplayable. Revalidate after model or pricing changes.

Steam distinguishes AI-created content prepared before gameplay from content generated while playing; live generation adds a requirement to describe safeguards against illegal output [R7]. AI-made art and other qualifying content still require accurate applicable disclosures even if the final game uses authored dialogue. Track asset provenance, usage rights and licenses. A live mode requires a separate legal, policy, privacy, moderation and business review before release. Steam release is not authorized or implied by this GDD.

# 13 — M0 paper test: choose premise and prove the activity

**Purpose:** Test whether the arrangement and consequences are enjoyable, and whether the narrative tone fits, before production code locks either premise. Target 1–2 working weeks including recruitment and tool smoke tests; no full art pipeline.

Prepare two matched 10–15 minute paper scenarios. Print or display a clearing map with table, three chair tokens, flask, tray, crate, rule card, three NPC cards and five action counters per day. A facilitator acts as deterministic engine using the fixed utility rules, witnessed events and ledger. An abbreviated fixed set of dialogue lines differs by premise; mechanical state and initial conditions stay identical. Provide two nights and the same physical variant cards in each. Record actual choices and resulting ledger, not a scripted result. Run internal rehearsal first to remove contradictions; do not count it as external evidence.

Recruit 4–6 consenting adult first-time testers if feasible, counterbalance premise order, avoid announcing a preferred version, keep mechanics and facilitation equivalent. Players can speak about their fictional decisions but need not disclose personal experiences. Use anonymous IDs. If only two or three testers are available, treat results as preliminary and record the limitation. A paper test can reveal opportunities, confusion and tone; it cannot prove camera feel or digital interface quality.

### Questions and decision rule

Before explaining the symbolism, ask: What were you trying to accomplish? What did you do that surprised someone? What changed in the clearing and why might it have changed? Which character would you want to spend another day with? Rate desire to continue, agency, mystery and tonal fit on 1–5 scales. Observe spontaneous plans and attempts to manipulate the space. Record whether humor supported or displaced the unease.

Select the premise with stronger fit to the grounded/uncanny brief and player engagement, using observed play and quotes; a provisional target is median tone fit >=4/5 and a majority preference. If both fail or findings conflict, revise the scene and rerun a small test rather than default to wedding comedy. If the results are close, creative direction can select the grounded version with a written rationale. Freeze selected names, relationships and public/private facts in a decision record. Do not change tone silently in later PRs.

M0 also verifies local engine/SDK, Blender availability (optional for M1), GitHub authorization, export templates, headless tests, a Windows build path and available API access. Approve costs separately. Exit: a documented premise decision, tested paper rules, one smoke-test scene, recorded environment and a bounded M1 issue list. Without human evidence, mark M0 as provisional; implementation may prepare a graybox if authorized but may not assert that the premise passed.

# 14 — M1 build plan and acceptance gates

M1 is a mechanics experiment, not a vertical slice. Timebox to approximately 3–4 working weeks after M0, not a guaranteed schedule. The estimate assumes functioning local tooling, existing C# competence, effective AI assistance, available testers and 3–5 human review hours per week. If work exceeds this envelope, stop new scope, finish the smallest playable local loop and re-estimate. Never trade away core causal correctness to deliver cosmetic polish.

| Task | Bounded output | Done when |
|---|---|---|
| CD-01 | Pure simulation and six verbs | Legal actions, phase clock and object ownership tested |
| CD-02 | Three NPC utility policies | Autonomous rounds, refusal and witnessed history verified |
| CD-03 | Ledger and table variants | Two nights, deterministic physical changes, recovery paths |
| CD-04 | Graybox clearing and UI | Complete keyboard/mouse playthrough; table changes visible and usable |
| CD-05 | Authored dialogue | Distinct voices; full offline route; no unsupported offers |
| CD-06 | Live renderer experiment | Isolated packets, schema, fallback, usage instrumentation; approved budget |
| CD-07 | Save and test harness | Current-version resume, deterministic routes and clean export |
| CD-08 | Playtest and decision | Matched human observations, report, go/revise/stop decision and handoff |

Dependencies: CD-01 before CD-02/03; CD-04 can start after stable action contract; CD-05 before CD-06 comparison; CD-07 integrated as each core feature lands; CD-08 after both modes are available (or record why live gate is blocked). Build and test each task separately. No isolated feature is “done” if the full loop no longer runs.

## Compact M1 automated suite

| ID | Test | Acceptance |
|---|---|---|
| T01 | Same inputs and seed twice | Identical committed event sequence and state |
| T02 | Two different player arrangements | At least two distinct physical table states and meaningful histories; fixture traces show causes |
| T03 | Abstain and advance | NPCs take consequential actions; at least one legible transformation in chosen baseline; complete ending |
| T04 | Ownership, consent, voting | No duplicate item, coerced seating, invalid transfer or rule without explicit support |
| T05 | Motif thresholds / ties / decay | Single actor and repeated-event exploits rejected; all variants and fallback verified |
| T06 | Knowledge and renderer isolation | Hidden facts excluded from unauthorized packets; claims remain claims; no state edits by output |
| T07 | Timeout, malformed, stale, offline | Authored fallback; no stalled phase or extra committed events |
| T08 | Current-save round trip | Same phase, history, inventory, commitments, knowledge and valid continuation |
| T09 | Access and UI smoke | No blocked exit/essential route; keyboard-only route; readable text; reduced motion; standalone launch |
| T10 | 30 deterministic seed/input runs | No exception, duplication or terminal softlock; preserve failing fixture |

Use pure .NET tests for T01–08 and T10 as applicable; test actual Godot scenes for colliders, visible state changes and controls (T09 and the presentation portion of T02). A route fixture is not a substitute for human exploration. Include a small set of adversarial renderer fixtures (private canaries, invalid schema, false facts, impossible commitments). Defer a thousand-call fuzzer, full save migration coverage and broad hardware testing until M2. No severe invariant failure can be waived for a successful M1 gate.

## The two real M1 product gates

**Gate A — Is the loop enjoyable without live AI?** Recruit 6–8 consenting new adult players, preferably unaware of earlier versions. Play the authored mode without an explanation of psychology. Proposed thresholds: median enjoyment >=4/5; at least 75% can describe a self-chosen action and a related observable consequence; at least half express interest in another day or replay; first consequential action typically within two minutes; no critical progression blockers. Record boredom, confusion, unsupported plans, memorable interactions, and whether people understood what changed physically. Small formative sample: not statistical proof. If this fails, revise the core activity or premise. Do not try to rescue it by replacing lines with a model.

**Gate B — Does live rendering earn its complexity?** Compare two matched short runs or matched sections using the same initial state and choices; randomize/counterbalance A/B order and conceal renderer labels. Keep visual presentation, available intents and simulation rules identical. For a controlled transcript subset, hide model metadata and delay equally; for the actual play comparison include real measured latency. Ask for 1–5 ratings of enjoyment, character specificity, coherence, surprise, responsiveness and willingness to continue. Ask which version they prefer and why. Track every case where a line implies an unavailable follow-up, contradicts an event or exposes knowledge. If participants take different actions due to wording, retain that as behavioral evidence; do not claim identical resulting histories in interactive play. Use matched transcripts to isolate wording quality.

Proposed retention threshold: majority preference for live (at least 5 of 8 if eight complete pairs; at least 5 of 6 if six), median live enjoyment at least 0.5 points above authored on paired differences, no meaningful decline in coherence or perceived agency, no known serious leak/state contradiction in reviewed test set, p95 <=4 seconds, fallback <=10%, and cost within approved envelope. These are decision heuristics, not statistically powered tests. If performance is equivalent, ship authored; if live improves tone but promises unsupported actions, tighten renderer or drop it. If evidence is too sparse, keep live experimental and authored default. No paid API access means Gate B is untested, not passed; do not block Gate A or fake live results with prewritten samples.

# 15 — Roadmap after the toy

| Milestone | Scope | Evidence required |
|---|---|---|
| M0 | Premise A/B, paper mechanics, environment check | Decision record and explicit blockers |
| M1 | The Long Table: 3 NPCs, 1 clearing, 2 nights | Playable build, human fun gate, renderer decision, tests |
| M2 | Controlled expansion: Guesthouse plus one additional conflict; more art and resilience | Core loop transfers beyond table; larger regression suite, migration and live stress tests if retained |
| M3 | 30–60 minute vertical slice; up to 5 NPCs, 3 manifestations and compact map | Meaningful replay variation, independent playtests, verified PC build |
| M4 | Production feasibility and polish | Art/animation/audio pipeline, accessibility and performance on target hardware, budget and production estimate |
| M5 | Steam candidate, only if authorized | Commercial viability, licensing, current disclosures, reliable packaged builds, appropriate support and moderation |

The final game may involve larger-scale social institutions, emergent geographic transformations, deeper secrets, alliances, betrayal, escape and multiple endings. Do not pre-commit to them as M1 features. No large language-model planning system, free-form conversation, generated geometry, procedural story sifter, combat, cooking, wreck exploration, controller matrix or full cast until a measured failure or validated opportunity justifies it. If the first loop is poor, reduce or replace it before building M2. Avoid multiplying content merely to hide repetition.

## Creative direction and production responsibilities

AI agents can draft dialogue, code, build assets, run tests, review diffs and prepare handoffs. The human director is responsible for selecting tone, actual play feel, character quality and spending decisions. Budget 3–5 hours per week during M0/M1: approximately 60 minutes premise/voice editing, 60–90 minutes hands-on play, 45–60 minutes reviewing feedback and 15–90 minutes deciding the next focused changes. Adjust with workload; do not treat technical green tests as proof of entertainment. Human hours do not include optional participant recruitment time. Later reduce review cadence only when the loop is proven and routine changes are safe to delegate.

## Risks and revision triggers

| Risk | Early signal | Response |
|---|---|---|
| Passive dialogue experience | Players wait for NPC text | Increase physical choices within six verbs; shorten lines |
| Arbitrary symbolism | Players cannot explain changed affordances | Improve cues and simplify ledger; keep interpretation ambiguous |
| Mechanical social puzzle | Players optimize hidden weights | Hide internal scores, reduce repetition, increase material tradeoffs |
| Tone hijack | Comedy dominates or grief becomes a gimmick | Revisit M0 writing and grounded reference points |
| Stiff NPC behavior | Repeated refusals, oscillation, no spontaneous plan | Tune utility weights/cooldowns before adding architecture |
| Model prose overpromises | Player asks to do something the interface cannot support | Constrain speech acts; authored fallback or remove live |
| Knowledge leakage | Private facts appear in another agent's speech | Fix isolation and disclosure packets; block release of affected mode |
| Expansion pressure | New systems requested before playtest | Reject or defer unless they solve a demonstrated core failure |
| Missing local access | Build or integration cannot be run | Continue pure simulation; explicitly label standalone unverified |

# 16 — Decision register and immediate handoff

## Binding design constraints for implementation agents

- Grounded psychological island mystery, with character-driven humor and emotional ambiguity. Neither candidate premise is canon until M0 decides.
- M1 hard scope: three NPCs plus protagonist; one clearing; one manifestation family; two nights; six consequential verbs. Ordinary plus three bounded table variants. No additional gameplay subsystem without an explicit revision of scope.
- Deterministic local simulation is the sole authority over consequential state and decisions. Dialogue providers only render already-decided speech acts. No hidden psychological diagnosis, forced confession or automatic moral ranking.
- Authored baseline must be enjoyable and playable offline. Live AI is conditional on the Gate B comparison; no inferred success from API speed or output fluency.
- Private knowledge isolation, event provenance and consent/refusal boundaries are required. No model receives the omniscient state or modifies the ledger.
- No unsupported claims of tests, repository creation, deployment, assets, API access or human feedback. Report blockers and preserve playable previous state.

**Provisional decisions introduced by v1:** Godot 4.6 .NET; the charter variant as preferred hypothesis; revised prior ties and secret; five action slots per day; exact table variant rules, utility weights and ledger thresholds; test thresholds, token assumptions and proposed budget. These are design defaults pending evidence and human approval. Names and later cast derive from v0.1. The title, commercial price, release date, engine environment and final narrative remain unconfirmed.

## Copy-ready M0/M1 implementation brief (replaces review Section L)

> Develop Common Dream from GDD v1.0. Begin with M0, not the entire roadmap. Verify local Godot .NET, C# and Windows export; use a maximum two-day engine comparison only if a specific blocker justifies it. Establish a separate authorized private repository and canonical docs. Create the matched paper tests for wedding and grounded charter mystery; neither premise is a binding choice. Run the deterministic paper ledger, collect consented human observations, and record the creative decision. If testing is unavailable, explicitly label the premise provisional; do not fabricate results.
>
> After M0, implement CD-01 through CD-08 in narrow changes. Build the two-night Long Table toy with three independent NPCs, one clearing, six verbs, simple utility policies/state machines, event log, and one shared motif ledger. Use basic placeholder geometry, four physical table states, minimal interface and current-version save/resume. Implement the authored renderer first and introduce a strictly isolated live rendering adapter during M1 with approved credentials/budget. Never let a model choose acceptance, refusal, ownership, rules, state or manifestations. No GOAP, behavior-tree stack, Versu, vector memory, story sifter, director, cooking, wreck exploration or large art pipeline.
>
> Run the compact test suite, launch the actual exported Windows build where possible, and obtain real first-time human playtests. Evaluate the offline core loop and blind/counterbalanced live-versus-authored comparison separately. Default to authored when live adds no demonstrable value. Do not begin M2 unless evidence supports the loop, and mark missing evidence explicitly. Provide a downloadable build when verified, test commands/results, exact commits, screenshots or recordings, cost/latency measurements if available, and a handoff identifying the next smallest task. Never spend money, publish publicly, expose keys or claim completed work without authorization/evidence.

# References and source notes

Design inputs: Common Dream GDD v0.1 (29 November 2026), original project discussion and user-supplied critique of the independent review. The full independent review itself was not recovered; this revision uses the critique's quoted recommendations and the recovered original document rather than claiming to have read every section. The two premises, scene details and prototype thresholds are new proposals. No paper test, engine check, repository initialization, implementation or playtest was executed for this GDD.

Technical references checked 29 November 2026 (recheck before implementation/release):

- [R1] Godot Engine 4.6, [C#/.NET documentation](https://docs.godotengine.org/en/4.6/tutorials/scripting/c_sharp/index.html). Desktop support and no C# web export.
- [R2] Godot Engine 4.6, [Command line tutorial](https://docs.godotengine.org/en/4.6/tutorials/editor/command_line_tutorial.html). Headless/export workflow.
- [R3] Unity, [Unity 6 releases and support](https://unity.com/releases/unity-6/support). Unity 6.3 LTS support window.
- [R4] Anthropic, [Claude Haiku 5.5 overview](https://platform.claude.com/docs/en/models/haiku-5-5/overview) and [pricing](https://platform.claude.com/docs/en/about-claude/pricing). Prompt-length tiers, model rates, minimum cache length.
- [R5] Anthropic, [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing). Asynchronous processing and expiry.
- [R6] Anthropic, [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching). Cache writes, reads, TTL and prefix requirements.
- [R7] Valve, [Steamworks Content Survey](https://partner.steamgames.com/doc/gettingstarted/contentsurvey?l=english). AI content disclosures and live safeguards.

Research influences carried forward from v0.1: Park et al. (2023), *Generative Agents: Interactive Simulacra of Human Behavior*, [DOI](https://doi.org/10.1145/3586183.3606763); McCoy et al., *Prom Week*, [project](https://promweek.soe.ucsc.edu/about/). These motivate persistent social history and playable social systems, not the use of complex planning architectures or a claim of human-equivalent cognition.
