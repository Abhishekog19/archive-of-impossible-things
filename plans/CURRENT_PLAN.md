# Current plan — Archive of Impossible Things

December 12, 2026 — [Elsepath · Phase 1 creative direction](elsepath/README.md).
The expanded valley and chapter ideas are proposals for visual review and playtesting.
The existing connected world is the baseline for comparisons.
Following the December 12 playtest, keep the current environment. Character
design and movement need a later revision. Start with the [Elsepath story
proposal](elsepath/STORY.md), then choose the games. Plan the environment,
character and presentation around those decisions before building further.

October 19: the first spring experiment and direct portfolio are deployed and
checked on the public Vercel site at `70b8b84`. Entry, lesson combination, root
payoff and Saansation-to-portfolio navigation pass. See
[the live prototype handoff](SPRING_PROTOTYPE_2026-10-18.md).
Next is playtest feedback on the mechanic before final art or expansion to another
chapter. Character work remains explicitly deferred by the user.

October 18 game-first steering: the user accepts the Forest Archivist × Ruin Runner
concept but explicitly defers character implementation. The active work is now
game ideation and integration into the existing environment. The first playable
experiment, **The Remembering Spring**, is available at
`?chapter=spring&start=forest`; normal environment entry stays available.
Water learns curve/lift behaviors from leaves/stones, then combines them at a
root. A Saansation connection leads to the direct portfolio at `?portfolio=1`,
which now renders the supplied public profile and all three project summaries.
This is a simple-art mechanic prototype for feedback, not a finished Archive.
See [the prototype review](SPRING_PROTOTYPE_2026-10-18.md). Earlier character-first
ordering and notes that portfolio content is not rendered are superseded.

October 18 personal/character direction: public profile content is recorded in
`src/content/portfolio.json` from the user's supplied text (Abhishek Pandey;
Worker–Client Platform, Saansation, Smart Music Player). It is not yet rendered
by the site. The updated character is **Forest Archivist × Ruin Runner**, keeping
the existing explorer and improving appearance/movement. See
[the character brief and concept](CHARACTER_EXPLORER_2026-10-18.md).
No new runtime page, model or animation has been implemented in this concept pass.
Project links, personal contributions and measured outcomes remain unspecified;
do not invent them. Continue with character silhouette and a focused locomotion
comparison, then the first playable chapter and direct portfolio integration.

October 18 milestone change: the user accepts the current environment as the
production backdrop and authorizes game ideation/building, personal portfolio
integration, character movement/appearance improvements, audio and interstitial
animation. Environment expansion is parked; existing measured performance and
device limits remain documented. The active plan is
[Portfolio game phases](PORTFOLIO_GAME_PHASES_2026-10-18.md).
Start with character feel and one complete playable chapter that connects to one
real public project. The chapter ideas and shorter pacing below are proposals,
not approved mechanics or invented biographical claims. Public profile/project
details and character identity preference have been requested. Earlier statements
restricting work to environment-only are historical and superseded by this request.

October 18 Vercel follow-up: 181 live HUD readings across hub → cavern entry → hub
range from **54–61 FPS** on Medium at DPR 1.0 / 1280 × 720, with no sampled reading
below 50. Visibility is confirmed for 81 readings; the remaining 100 report the
panel hidden despite FPS staying near 60. The earlier 30 FPS plateau did not recur,
but a fully visible sustained live trace remains unverified. See
[the follow-up report](VERCEL_RECHECK_2026-10-18.md). No runtime/art changes; await
the user's foreground-browser feedback on the public URL below.

October 16 Vercel check: the public site is
https://archive-of-impossible-things.vercel.app/. Deployment/asset delivery and
build parity pass, as do live hub → cavern → hub travel and narrow Settings.
HUD readings initially reach about 60 FPS, but later flatten near 30 while the
browser panel reports hidden. Controlled live FPS acceptance is inconclusive;
do not substitute the local result. See [the live report](VERCEL_CHECK_2026-10-16.md).
Await the user's visual/play feedback; no runtime or art changes in this check.

October 15 final verification: the current environment is the handoff baseline.
The sustained local run passes at **58.64 FPS** over 180 seconds / 55 waypoints,
with matching render counts and zero hidden frames. A cavern light resource leak
found during this check is fixed; repeated visits now return to matching resource
counts. All 61 movement/contact checkpoints, 44 tests, changed-file lint and the
production build pass. Production entry, narrow settings and six reference views
are checked. See [the final verification](ENVIRONMENT_FINAL_VERIFICATION_2026-10-15.md).
No further art batch is started by this handoff. Concept/character acceptance,
triangle/startup budgets, actual-phone behavior and live Vercel verification remain
explicitly open; they are not silently waived. Older work scheduling and FPS
figures below are historical. The routine review date remains October 20.

October 14 rendering-cost update: the user selected a **50–55 FPS working target**.
Static multi-draw batching and native-resolution Medium rendering are implemented;
the governor reacts to a five-second average below 50 before reducing effects.
The corrected local 60-second check averaged **59.31 FPS**, p95 16.8 ms, with
65 peak submissions and matching render/animation-frame counts. All 44 tests,
changed-file lint, build and eight contact checks pass. A benchmark bug forced
extra manual frames during live steering: earlier traversal FPS figures below
are historical diagnostics, not valid normal-play rates. Sustained/phone/Vercel,
resource/startup and triangle-budget acceptance remain open. See
[the rendering review](RENDER_COST_PASS_2026-10-14.md). Six work groups remain;
the next routine broad review stays October 20.

October 14 loading/performance handoff: entry preparation now covers the first
adjacent area, uploads textures across frames, compiles shaders before releasing
streamed areas and decompresses geometry in a worker. Portal preparation starts
earlier; static marker/matrix and distant detail work are reduced. All 39 tests,
changed-JavaScript lint and the production build pass. The final October 13
targeted traversal averaged 38.84 FPS / 87 waypoints, with zero hidden frames and
zero samples reporting area loading. The 60 FPS goal and visible geometry/draw
budgets still fail. All 20 connected-route checkpoints, production entry,
narrow-screen quality switching and deliberately delayed loading pass; the
loader's camera-relative positioning was corrected during this final check.
Next work remains rendering cost and cold-start/resource
verification before more art expansion. See
[the loading review](LOADING_PERFORMANCE_PASS_2026-10-14.md) and
[Vercel deployment notes](VERCEL_DEPLOYMENT.md). Six work groups remain open;
this loading pass does not close the performance group. Preserve the existing
hub-blockout source edit. Routine weekly review remains October 20.

October 13 hub depth pass is implemented and locally checked: tapered crown
branches, six middle-layer trees and three low terrain shoulders improve the
REF4 composition. Before/after reference and player-height comparisons, ten
hub/arrival/overlook checkpoints, all 36 tests and the production build pass.
Resident/collision and all six other area packages are byte-for-byte unchanged.
See [the hub depth review](HUB_DEPTH_PASS_2026-10-13.md).

The October 13 pre-fix weekly measurement **fails performance acceptance**: 28.51 average
FPS over 180.03 seconds / 67 waypoints on Medium, with zero hidden frames.
Peaks are 309 calls and 799,919 triangles; forest loading and return views need
priority. Production entry and narrow-screen quality switching pass. See
[the weekly review](WEEKLY_REVIEW_2026-10-13.md). Next work is performance fixes
before further art expansion; the next routine weekly review is October 20.
Six further batches are planned after this focused hub pass; the explicit scope
and remaining hub acceptance gaps are in [the remaining-work tracker](REMAINING_MILESTONE_WORK.md).
Character likeness, whole-world visuals, actual-phone behavior and deployment
parity remain open. Preserve the pre-existing hub-blockout source edit.

October 12 archive masonry/context batch is complete: larger staggered facade
courses, planar stone finishing with selected chipped corners, cut-back hall roof
remnants and visible ruined courses beyond the rear windows. The close-window
comparison prompted a placement correction after a height-only revision failed.
REF7/REF8 and before/final comparisons, all ten archive/hall controller checkpoints,
nine placed-world tests and the production build pass. Resident/collision and
all other area packages are byte-for-byte unchanged. See
[the masonry/context review](ARCHIVE_MASONRY_CONTEXT_PASS_2026-10-11.md).
Remaining archive gaps include soft baked shading, repeated courses, facade/root
hierarchy and landscape/descent depth. Next focused art work returns to REF4 hub
woodland depth, terrain forms and trunk/branch silhouettes using the production
generators; preserve the pre-existing hub-blockout source edit. The weekly
technical review remains due October 13. Whole-world visual, real-phone,
performance and deployment acceptance remain open.

October 11 cavern form/light refinement is complete: rising wall ridges replace
the older folded strips and exposed shelf endings, shore ledges vary in width
and reach, and the existing light/haze setup spreads across the rear cliff and
reflection. A dense-ridge trial was rejected in favour of fewer, broader forms.
REF10/reference/shore comparisons, 17 shore checkpoints, three return checkpoints,
the uphill jump, changed-file lint, nine placed-world tests and the production
build pass. Other area packages remain byte-for-byte unchanged. See
[the form/light review](CAVERN_FORM_LIGHT_PASS_2026-10-11.md).
Next focused art batch: archive masonry/damage hierarchy and hall window/roof
context from the October 8–9 review. Cavern dome shape, angular intersections,
surface repetition and shore segmentation remain visual gaps. The next weekly
technical review is due October 13, seven days after the completed October 6 run;
real-phone, deployment parity, performance and overall visual acceptance stay open.

October 10 cavern handoff: the focused cavern art batch is complete. Grounded
wall faces replace the stacked fracture wedges; stone colour noise is reduced,
and broad shore plates have corrected top-face winding and narrower joints.
REF10/reference/shore comparisons, all 17 shoreline checkpoints, three return
checkpoints, the uphill jump, nine placed-world tests and the production build
pass. Other area packages are byte-for-byte unchanged; total derived size falls
24,172 bytes. See [the cavern review](CAVERN_ART_PASS_2026-10-10.md).
The archive and cavern batches are now finished. Remaining art work is the
documented reference gap list: masonry/damage hierarchy and hall context,
cavern massing/light/shore irregularity, and the earlier hub/forest gaps.
Whole-world acceptance, performance, real-phone testing and deployment parity
remain open; completed art batches must not be represented as closing these gates.

October 10 archive handoff: the October 8–9 facade/hall batch is verified.
The seal has recessed backing, the hero trunk and lower roots are connected in
front of the facade, canopy limbs taper, paving rows are staggered, and hall
roof remnants bear on the wall core. REF7/REF8 comparisons, all ten affected
controller checkpoints, nine placed-world tests, changed-file lint and the
production build pass. See [the archive review](ARCHIVE_ART_PASS_2026-10-08.md).
Masonry softness, facade damage hierarchy and window/descent context remain
visual gaps. The next cavern batch is in progress; whole-world acceptance stays open.

October 8 forest/canopy art batch: smaller plants with matching rebaked shadows,
broader bank outcrops and relief, low woodland layers, varied distant crowns and
surface-fitted bank growth are implemented. REF5/REF6 and close bank comparisons,
all eight affected controller checkpoints, nine placed-world tests, changed-file
lint and the final production build pass. Collision geometry is unchanged;
hub, connector, exterior, hall and cavern packages remain byte-for-byte intact.
See [the forest art review](FOREST_ART_PASS_2026-10-08.md) for evidence, increased
shared scenery cost and remaining reference gaps. Next focused art batch:
archive courtyard/facade and hall material/framing corrections, then cavern.
Broad forest banks and overhead canopy density still need further refinement;
whole-world visual acceptance remains open.

October 6 art continuation: the first hub art batch improves crown layering,
planted plaza erosion and column faces/fractures. Matching REF4/player views,
10 affected controller checkpoints, nine placed-world tests and the production
build pass. Collision/resident and other zone packages are byte-for-byte
unchanged. See [the hub art review](HUB_ART_PASS_2026-10-06.md) for comparisons,
asset counts and remaining differences. Next art batch: forest/canopy banks,
vegetation and background depth; whole-world visual acceptance remains open.

October 6 continuation: the broader Phase 5 correction batch is implemented and
the available local verification pass is complete. Hub moss/rim, full forest banks,
tree/ruin separation, archive roots/courtyard/framing, hall courses/window context,
portal loading/fog and cavern shore/materials have been revised. All 36 tests,
changed-file lint and production build pass. Connected route, complete shoreline,
return journey and contact checks pass. A three-minute Medium traversal completes
85 waypoints at 38.96 average FPS; the 60 FPS target remains open. Production
entry, narrow-screen Settings and Low/Medium switching pass. See
[the final review](WORLD_AUDIT_FINAL_REVIEW_2026-10-06.md) for exact evidence and
remaining visual differences. Whole-world reference quality, character acceptance,
real-phone testing and deployment parity must not be marked complete from these
local checks.

October 5 Phase 5 boundary batch implemented: replaced hub/overlook wall proxies,
dressed reverse arrival, added woodland layers and rounded both forest bank ends.
Removed the overlapping approach bank skin after side-view comparison. Twelve
focused tests, lint/build and all 13 arrival/overlook/hub/connector checkpoints
pass; all pre-existing collision triangles are preserved. See the phase tracker
for asset counts, comparison evidence and the separate push groups.

The user has authorized continuous work through the remaining Phase 5 fixes and
the following verification/handoff phase without routine confirmation pauses.
The correction and local verification batches are now recorded in the October 6
review. Next work should target its remaining reference differences and measured
performance gaps. Do not equate completed production batches with whole-world
visual acceptance or real-phone verification.

October 4 Phase 5 started: first focused hall/descent batch closes the threshold
light slit, exports passage depth shading correctly, adds embedded floor/rock
joins and retains water through distant portal sightlines without widening the
reflection-render range. Matching hall/entrance/reverse captures are saved.
Eleven focused tests, changed-file lint, the production build and actual cavern
return/uphill jump pass; resident
collision and unrelated zones retain their geometry fingerprints. Phase 5 and
whole-world visual acceptance remain open: next are hub boundaries/reverse arrival
and linked forest bank ends. The long planar descent and distant bright shore
also remain on the acceptance list. See the
[phase tracker](WORLD_AUDIT_FIX_PHASES.md) for comparisons and verification.

October 4 Phase 4 completion: regional lighting/fog, canopy shafts, player contact,
static forest/archive contact bakes and cavern reflection/wet-shore lighting are
implemented and visually checked. Eight focused tests, changed-file lint and the
final production build pass; 19 connected route checkpoints plus fall recovery
and six-area contact/jump checks pass. Final asset geometry/collision fingerprints
match the baseline and derived package size is 27,402,540 bytes. Runtime, buffer
fix, assets and evidence notes are separate pushes to approved origin/main.
Phase 4 production is complete. Next: Phase 5 focused comparisons, prioritizing
the unresolved structural, foliage and material mismatches from Phases 1–3;
whole-world and character acceptance remain open. See
[the phase tracker](WORLD_AUDIT_FIX_PHASES.md) for exact scope and local evidence.

### Earlier progress (historical)

October 4 continuation: Phase 4's cavern lighting/water study concentrates the
skylight, reduces reflection blur/distortion and softens wet-shore colouring.
REF10, shore/player views and the low-quality fallback were inspected. Cavern
return/jump, changed-file lint and the final build pass. No asset or collision
package changed. V05/V06 remain acceptance-open alongside the larger rock/shore
geometry mismatches; outdoor canopy light and cross-world contact still need work.
Runtime changes and evidence notes are separate pushes to approved origin/main.
Earlier phases' unfinished items remain in the [phase tracker](WORLD_AUDIT_FIX_PHASES.md).

October 3 next-phase continuation: Phase 3's first connector batch replaces eight
wall blockouts, fits low roots to sloping ground, removes the covered road skin,
and adds smaller folded foliage and planted ruin bases. REF5 and side/reverse
comparisons are saved; the three connector movement checkpoints, six world tests
and production build pass. Resident collision triangles are unchanged despite
visual-package changes. Bank silhouettes, root/paving seams, crown variation and
background depth remain open; this is not whole-phase visual acceptance. Assets
and evidence documentation are separate pushes to the approved origin/main.
See [phase tracker](WORLD_AUDIT_FIX_PHASES.md) for evidence and remaining work.

October 3 continuation: at the user's request, Phase 2's representative material
study is implemented in the forest connector, without closing Phase 1's remaining
structural issues. Stone/bark/ground share one 2K atlas with distinct surface groups,
metre-scaled authored materials and patch-only close detail. REF5/close comparisons,
the connector return route, six world tests, changed-file lint and build pass.
Material acceptance/propagation remain open. Portal loading, hall/descent assets,
the study and documentation are separate push groups to user-approved origin/main.
See [phase tracker](WORLD_AUDIT_FIX_PHASES.md) for evidence, gaps and commit groups.

October 3 audit corrections have started: [phase tracker](WORLD_AUDIT_FIX_PHASES.md).
Phase 1's first archive/hall batch closes the inspected main-arch daylight gaps,
adds recessed seam backing and requires hall/descent assets for courtyard portal
sightlines. Descent shape is a partial study; I05/V01 remain visibly unfinished.
REF8/entrance/reverse-view comparisons and the cavern return/jump check are saved;
six world tests, changed-JavaScript lint and build pass. Resident collision is
byte-for-byte unchanged. Continue Phase 1 hub/forest/roots and remaining joins
before material propagation. Whole-world visual acceptance is open.

October 3 whole-world audit: [visual and roaming issue register](WORLD_AUDIT_2026-10-03.md).
Connected route, full cavern shoreline and reverse journey passed their controller
checkpoints; 34 visual observations remain recorded by location. This audit does
not close overall art acceptance. Prioritize exposed blockouts, joins and portal
continuity, then shared materials and natural forms. No environment changes were
made during this audit.

Status (revised October 3, latest user scope): environment REF4/5/6/7/8/10
PLUS finished character art/animation, third-person movement, Rapier/ecctrl physics
and camera polish. Only game insertion and phone controls remain after handoff.
Use numbered production packages PD01–PD12 in ../environment-september-plan.md;
target 2–3 packages per active working day where quality permits. PD07 production
is implemented. The request to complete PD11 fully resumed the PD08 character work.
Image 3 (Ruin Runner) remains the selected reference; visual acceptance is open.
The refined study now has a derived 70,949-triangle runtime skin, 25 bones, six
locomotion clips and fitted spring-driven garments/accessories. It replaces the
temporary explorer in the game. Neutral editable source is retained separately.
PD09/10 movement and presentation have been checked on this replacement. Sharp
turns now shorten unreachable planted steps rather than pulling boots off the floor.
PD11 is IN PROGRESS: environment finishing, replacement integration, default entry,
clean UI and boot/error handling are implemented. See
[PD11 acceptance](PD11_ACCEPTANCE.md) for completed checks and remaining art gaps.
Do not mark the package fully accepted from technical results alone. Weekly
hardware/resource/deployment/mobile review stays October 3. The October 2 user
request adds PD12: a focused hub visual-quality pass (volumetric crown silhouettes,
weathered column courses/creepers and planted back-rim transitions), completed as
a scoped production pass October 3. PD11 remains the overall acceptance
gate; PD12 does not erase its character, wider-world or technical gaps. Games and
phone controls stay deferred. See the PD12 row in the production schedule.
Explicit local-preview permission was received September 28 and six reference
views plus cavern player-height were reviewed. The October 2 replacement-character
motion, camera and cavern-to-archive return checks pass. Recorded art-quality
corrections and the weekly technical review remain open. PD08 visual acceptance
and PD11 remain; the prior 1–2 active-day estimate is withdrawn until the remaining
art corrections are assessed. PD04's final shoreline comparison was closed using the
user-supplied screenshot; PD07/08 browser evidence is recorded below.
Older calendar forecasts and character/physics deferrals below are historical.
No automatic sessions, fixed calendar promise or invented days-saved claim.
Phase A (September 12–15) production and bounded route review are complete.
All six areas are connected, with four reserved game locations and comparison
cameras. September 15 closes the forest gap and refines archive framing/root
connections. User visual acceptance remains open; this is a working layout for
asset production, not final art approval. Phase B's technical review is complete;
the September 22 gate was brought forward to September 21. Final art approval is open.
The reusable-kit/browser proof started September 15 and is finalized September 16.
September 17's kit variation was completed early and published September 17 as
version 14 after the usage-limit interruption. September 18's zone export/loading
proof was completed September 17 and published as version 15 on September 18.
September 18's water-only half is finished; September 19 adds the combined cavern
light/fog prototype and initial cost checks. September 20 closes the wider camera,
fallback and sustained-cost review. September 21 completes material-transfer and
repeated-loading review. The kit/prototype gate permits Phase C production.
September 22’s assembled correction patch is complete. September 23’s hub paving
and main ruin silhouette pass was completed early on September 22. September 24
hub vegetation, planted paving, approach stones and contextual corner lighting are
complete as a production pass. September 25 REF5 approach expansion was completed
on September 25 after starting September 24. September 26 forest finishing and September 27 exterior finishing are complete;
remaining area art and final acceptance follow the numbered PD schedule.
Existing hub layout and corner technical proof remain reusable; final visual
approval is open. Character/movement/physics and camera polish now belong to this milestone.
Only games and phone controls follow handoff; keep collision-ready geometry now.

Scope, dates and acceleration strategy: [connected environment plan](../environment-september-plan.md).
Visual target: [look target](../look-target.md), primary concept `concept/REF4.png`.
Pipeline conventions: [art pipeline](../art-pipeline.md). Its historical MCP status
is outdated: Blender MCP is installed and working; no setup changes are needed.
This milestone takes priority over the older full-game roadmap.

| Step | Completion evidence |
|---|---|
| 1. Whole-world blockout | Hub, forest sections, archive exterior/interior and cavern have clear scale and connected inspection routes. |
| 2. Camera/composition | Matched reference screenshot establishes plaza/path/tree/landmark proportions; gameplay camera reads clearly. |
| 3. Art/detail pass | Terrain/ruins → vegetation → materials → lighting/fog → detail; fix the largest 3–5 visual mismatches per iteration. |
| 4. Optimization/export | Reusable assets and simple colliders export to GLB; textures, draw calls and visible geometry meet existing budgets. |
| 5. R3F loading | Browser loads GLB with correct scale, materials and lighting; representative export is proven early. |
| 6. Integration readiness | Separate collision proxies and usable stairs/slopes/clearances; existing controller aids inspection. Final movement/physics integration and acceptance are required in PD09–11. |
| 7. Browser/mobile testing | Daily affected-area visual/movement check; build/lint when inputs change. Weekly technical batch covers Iris Xe, resources/loading and mobile layout; user-led real-phone controls/thermals remain at the end. |

## PD12 hub pass — production completed October 3

User-requested next package added; the scoped hub production checkpoint is complete.
Eight replacement crowns have asymmetric opaque cores, folded leaf shells and
darker undersides; seven column stacks have uneven courses and trailing creepers.
Low planting softens the rear rim while preserving the two exits and arrival.
The first rounded-core iteration was rejected in browser comparison and refined.
Editable source: `art/source/pd12-hub-art.blend`, derived from the retained PD11
source by `node scripts/blender/run.cjs hub-natural-finish`, then
`node scripts/prepare-placed-world.mjs`. The user's hub-blockout.blend is untouched.

REF4/player screenshots: `.artifacts/pd12/hub-final.png` and `player-final.png`.
Four hub/forest-exit/return checkpoints pass (`hub-walk.txt`); a development-only
button now runs just this affected connection. Five streaming/collision tests,
changed-JavaScript lint and production build pass. Resident collision is unchanged.
Hub package: 197,602 triangles (was 202,360), 7,529,784 bytes (was 6,342,508).
The additional folded leaves cost transfer size despite fewer triangles; this is
not a measured FPS improvement. Weekly review is due October 3 and remains pending;
it is a separate overall acceptance gate, not a completed PD12 performance claim.

Remaining comparison gaps: crowns are still more regular than REF4; background
trees/terrain remain simplified, paving/moss too repetitive, and the hub still
reads as a circular platform. This focused pass does not finish whole-world art
or character acceptance. Continue the largest recorded visual corrections before
calling PD11 final delivery complete. Games and phone controls remain deferred.

## Build-first cadence — effective September 23

User direction: spend daily sessions building the complete environment; consolidate
routine technical verification into one weekly session. This supersedes earlier
per-session test requirements and historical next-step dates below.

- Daily loop: build an area → compare the affected reference/player view → briefly
  check the changed walking connection → continue to the next area. Keep routine
  review to about 5–10 minutes per session; address the biggest visual mismatches.
- Before pushing changed runtime/assets, run one production build and lint changed
  JavaScript once. Reuse passing checks until their inputs change. Documentation-only
  changes need a diff/read-through, not a game build, browser run or FPS test.
- No routine daily FPS samples, timed traversal, repeated full-route suites,
  resource/eviction audits, tier matrices, mobile matrices or duplicate deployment
  checks. Queue those for the weekly review. Fix an observed broken load, blocked
  route or crash immediately with a focused check; do not expand it into a broad audit.
- Weekly review: one batch per seven calendar days, independent of PD throughput.
  PD01 includes the formerly September 27 batch. Next review is seven calendar days
  after it actually runs. Reserve 45–60 minutes; build for the rest of the session.
  Inspect one sustained hardware route, loading/resources, mobile layout and deployment
  parity; record actual failures, recheck only affected items. Reuse evidence at PD11.
- Keep Iris Xe/mobile budgets in design decisions. Real-phone controls/thermals
  remain user-led at the end. Final delivery still covers all six reference areas.
- Completed: PD01 (former Sep 27): hub/forest backdrop/light production pass,
  first REF7 facade/tree/root art and the scheduled weekly technical batch.
- Completed: PD02 exterior finish on September 27.
- Completed: PD03 archive hall on September 27.
- Completed: PD04 cavern structure and final shoreline screenshot comparison.
- PD07 finished September 29 with lighter resident crowns and 24 m mesh cells.
- PD08 initial character rejected September 29; redesign parked September 30. Later: reference-matched redesign
  under CHARACTER_REDESIGN.md, alongside targeted locomotion correction. No gameplay
  or phone-control redesign.

## PD10 — functional production complete October 1; final character art unapproved

- Extended the existing gameplay explorer in Blender with cape/scarf, split hems,
  hair, rope and satchel bones. Export remains one skin/material: 25 bones,
  4,644 triangles and 564,128 bytes. This is a temporary motion rig, not a replacement
  for the parked Ruin Runner study or approval of its character design.
- Added ground-sampled two-bone leg placement, planted stance targets, swing
  clearance, slope-aligned boots, pelvis flexion, synchronized gait phases and
  bounded turn lean. Airborne feet release; landing, stops and recovery settle.
- Eight constrained spring bones respond to acceleration, speed, turns and a
  subtle idle breeze. Substeps and angular bounds limit instability; coarse front,
  back and side separation constraints protect the body silhouette. This is
  lightweight secondary motion, not full cloth self-collision or an AAA cloth solver.
- Fourteen focused tests, changed-JS lint and production build pass. Browser
  checks pass for idle contact, walking/running/turns, accessory settling, jump and
  landing, a 25% ramp, and recovery. This run recorded 4.07 cm maximum ankle-target
  reach error, 81/91 grounded samples with at least one stance foot (running permits
  flight), and effectively zero idle/slope target error. Do not interpret these as
  mesh-wide clipping guarantees or hardware-performance measurements.
- Evidence: `.artifacts/pd10/dynamics-results.txt`, `dynamics-check.png`,
  `hub-secondary.png`. Compared the hub player view with the Image 3 turnaround:
  the cape and side bag read at gameplay distance, but the head/hair silhouette,
  coarse body/outfit shapes and missing fabric detail remain large visual gaps.
  Those belong to parked PD08 and final PD11 acceptance; no resemblance score claimed.
- A stale cached GLB during development initially lacked the new bones; a versioned
  asset URL now loads the extended rig. Jump review starts from the flat plaza
  rather than the previous turn's endpoint. Recovery springs start at hanging bias
  instead of imparting an artificial respawn kick.
- Next: PD11 acceptance/release review, with PD08 art and replacement-rig fitting
  explicitly outstanding. October 3 remains the weekly technical batch. No routine
  FPS audit, full-world replay, game insertion or phone-control work was added.

### Earlier PD10 camera pass (same production package)

- Swept near-plane sphere replaces the centre-only camera ray; a separate short
  sweep keeps the lagging pivot out of walls. Immediate pull-in and damped outward
  recovery preserve the existing 4 m follow distance, FOV and shallow framing.
- Close-camera dither fade on independently cloned character materials prevents
  the body filling the lens at a wall. Ordinary views remain opaque. No extra
  geometry, asset exports, postprocessing passes or character-design changes.
- Walk/run handoffs retain cycle phase and cadence is smoothed with speed. Braking
  no longer enforces a minimum walking cadence. Minor ground misses and initial
  spawning avoid unnecessary landing crouches; recovery resets the pose and timers.
- Animator and camera pause together. Fixed the development remount failure found
  during review by creating fresh mixer bindings during effect setup; a dedicated
  cleanup/remount regression test covers it.
- Ten focused tests and changed-JS lint pass; production build passes. Browser
  checks pass for open framing, Walk → Run → Idle, pause, near-wall fade, outward
  camera recovery and respawn pose. Near-wall distance was 0.18 m with character
  coverage 0; return restored 4 m with a largest outward step of 0.15 m in that run.
- Evidence: `.artifacts/pd10/presentation-results.txt`, `presentation-check.png`,
  `hub-player.png`. Player-view comparison with REF4 preserves shallow framing and
  path readability. The existing simplified character and environment-art gaps
  remain; this pass does not claim reference-level character quality.
- The earlier foot-planting/secondary-motion implementation gap is closed above.
  Final fitting to the replacement character remains tied to PD08/PD11 acceptance.

## PD09 — desktop movement implemented and checked September 30

- User parked PD08 to proceed with PD09. Existing explorer stays in gameplay;
  the unapproved Ruin Runner study was not changed or promoted.
- Hold Shift to run; independent physical key bindings; ignore keyboard repeat;
  120 ms single-use landing jump buffer. Loading, settings, focus loss and recovery
  clear input. Physics and the controller now share the same pause state.
- Explicit acceleration/braking, directional rejection and turn damping; movement
  impulse applied at the body centre. Shape ground detection, 45-degree slope limit,
  gentler falling gravity and continuous collision detection for the capsule.
- Reached area checkpoints replace the unconditional return to the hub. Recovery
  clears velocity, forces and input; the follow camera snaps to the recovered body.
- Focused browser control results: walk 2.99 m/s; run 5.36 m/s; release Shift
  returns to 3.13 m/s after half a second; stop distance 0.39 m; reverse velocity
  2.72 m/s after half a second; jump rise 1.22 m; pause drift 0 m; wall blocks capsule.
- Uneven 28.57 m road, 8%/25% ramps and 18 cm stairs pass. Connected keyboard-driven
  traversal reaches REF4/5/6/7/8/10 and all four reserved game locations, without
  fall recovery during traversal. Intentional cavern fall recovers at (-12, -174).
  Separate cavern ascent/return and an uphill jump also pass.
- Five focused input/checkpoint tests, changed-JS lint and production build pass.
  Development-only `?movement-review=1` provides visible controls for these checks;
  use with `?scene=greyroom` or `?patch=1`. Excluded from the production bundle.
- Evidence: `.artifacts/pd09/movement-results.txt`, `cavern-recovery.png` and
  `return-results.txt`. Player view shows stable grounding; comparison with REF10
  retains the existing open gaps in rock/material naturalness and lighting depth.
  This is movement completion, not final art, cloth, foot-planting or user feel approval.
- Next: PD10 camera/animation polish; final Ruin Runner cloth/rig work still depends
  on resuming and approving PD08. PD11 acceptance and the October 3 weekly technical
  batch remain. No phone-control redesign or game insertion in this pass.

## PD08 — Ruin Runner neutral study started September 29 (now parked)

- September 30: continued PD08 at the user's clarification (not PD09). Rebuilt the
  shirt with belt/strap tension folds, three overlapping tunic pieces, open short
  sleeves and turned cuffs. Replaced the bell collar/poncho with a folded scarf
  and separate asymmetric back cape. Added restrained woven normals, worn-edge
  colour and roughness maps. Fixed sleeve-root gaps found in the first render and
  the exposed rear skull/cape attachment found during browser comparison.
  Fitted the satchel straps to the new garment surfaces after the side view exposed
  floating segments from the old fixed-depth path.
  These are static rest shapes; final likeness, convincing drape, boots/hands,
  optimization, skinning and animation remain open. Do not call PD08 complete.
  Blender generation/four renders and production build pass; front/back/side
  browser comparisons are saved as `.artifacts/ruin-runner/garment-*.png`.
  Latest counts live in `src/config/ruin-runner-study.json`; this is still an authoring
  asset requiring consolidation/retopology, not a runtime-budget claim. No runtime
  JavaScript changed, routine FPS batch run, or character gameplay replacement.
- Latest continuation: replaced raised oval eye rims with asymmetric lid transitions,
  added a shallow upper-lid crease, reshaped brows/mouth/jaw and softened the nose.
  Ten authored swept hair groups with attached split tips replace the uniform fringe.
  The static sculpt still reads simplified; likeness and naturalness remain below
  the requested quality. PD08 is open; do not promote this study into gameplay.
- Continuation checks: Blender export/four review renders and production build pass;
  browser portrait and side silhouette compared with Image 3. Evidence:
  `.artifacts/ruin-runner/contour-face.png` and `contour-side.png`. Current study:
  1.742 m including raised hair, 148,424 triangles, 281 parts, 7,215,768 bytes.
  No runtime JavaScript changed; no new FPS or movement claims. Private source
  remains ignored/untracked and the unrelated hub Blender edit was preserved.
- User rejected the first neutral study as cartoon-like/low quality. Second art
  pass rebuilds connected facial contours, sockets/eyelids, lips/ears, skin colour
  and pore detail; replaces flat hair blades with textured volumetric locks, collar
  tubes with a folded cowl and calf/forearm rings with flat cloth bindings.
- Face review now includes a direct portrait comparison. Likeness and natural hair/
  cloth shaping still fall short; PD08 stays open. No rig, locomotion or cloth
  simulation acceptance is implied. The counts below describe the first study;
  `src/config/ruin-runner-study.json` contains the latest export counts.
- Second-pass checks: Blender export/render, production build and changed viewer
  lint pass. Compared final portrait and full-body browser views with Image 3;
  evidence `.artifacts/ruin-runner/refined-face.png` and `refined-full.png`.
  Second-pass checkpoint: 1.72 m, 148,368 triangles, 304 parts and 7,244,172 bytes.
  It is deliberately not integrated into the player; retopology, atlasing and
  consolidation are required. Likeness remains below target despite added detail.
- Separate Blender source and GLB study now exist, with shaped garment layers,
  face/hair, hands, cloth UVs, rope ties, side satchel and wrapped boots. Generate
  with `npm run blender:ruin-runner`; inspection route `/?scene=character-study`
  is local development only and presents Image 3 next to the GLB.
- Compared neutral renders and browser export against the selected turnaround.
  Fixed trousers cutting through the tunic, protruding eyes, dark exported textile
  colours and over-wide shoulders; retained independent front/side/back/face views.
- PD08 remains open: model does not yet meet reference quality. Next work is face
  likeness/hair grouping, draped folds and overlapping mantle, criss-cross wraps/
  worn boots, then material wear. Rigging and reactive cloth follow that shape gate.
- This study is unskinned and not used by the production player. Model optimization
  and deformation review remain necessary; no movement or FPS claim follows from
  a successful static load. Original explorer and controller are unchanged.
- Verification: background Blender export/render succeeds; local R3F comparison
  loads the model and reference and switches review cameras. Changed JavaScript
  lint and production build pass. No routine FPS or broad regression run. The
  separate study is 1.72 m, 96,384 triangles and about 3.45 MB before optimization;
  it is not a runtime-budget-compliant replacement. Local screenshot evidence:
  `.artifacts/ruin-runner/browser-front.png`, `browser-side.png`, `browser-back.png`.

## PD08 — initial implementation record; design rejected and package reopened

- Authored an original stylized explorer in Blender: sage coat, warm woven scarf,
  shirt, belt, satchel, boots, face and hair. One skinned mesh/material, 17 bones,
  4,644 triangles, 537,556-byte GLB; no third-party assets or image textures.
  Editable source and deterministic regeneration are retained; provenance and
  conventions live in art/explorer.md and src/config/explorer.json.
- Six authored in-place clips: idle, walk, run, jump, fall and landing. R3F clones
  the skeleton, crossfades clips from actual controller speed/grounding/vertical
  speed, debounces brief missed ground rays and holds a short landing recovery.
  Walk/run cadence follows speed within bounds. Skeleton/mixer resources clean up.
- Replaced the capsule presentation and its procedural bob; physics capsule,
  spring height, walking/running speeds and camera dimensions are unchanged.
  The visual feet sit at the existing grounded offset. Initial yaw faces the route.
  The model participates in the bounded cavern reflection.
- Four focused tests pass: locomotion/jump/landing transitions, speed hysteresis,
  exported clips/skin weights/height and finite deformed vertices across every clip
  with no root travel. World pipeline's five tests also pass after the final export;
  final build (631 modules) and changed-JavaScript lint pass.
- Browser comparison checks character scale/palette against the world (the supplied
  concepts contain no figure), front/back clothing, walk/run/airborne poses in the
  local clip preview, and cavern readability. Evidence: .artifacts/pd08-explorer-first,
  pd08-walk, pd08-run, pd08-jump-pose and pd08-cavern.jpg. Clip preview does not prove
  full walking/jumping acceptance. Live motion feel and the complete connected route
  are PD09; foot planting/stride and camera occlusion are PD10. Final art acceptance
  is PD11. No phone controls or games were added.

## PD07 — consistency and staged loading built; focused visual review recorded

- Replaced the plain distant tower with coursed limestone, recessed openings,
  buttresses and a damaged belfry; added broken perimeter masonry seated on the
  existing outer ridges. New editable world-finish source adds 4,440 triangles.
  Smoothed the continuous cavern shell and removed per-face colour bands while
  retaining the separate hard fracture plates. Collision coordinates are unchanged.
- Added one shared two-metre stone-grain layer to outdoor paving/ruins, preserving
  their authored diffuse lighting. This improves close surface breakup; it does
  not replace silhouette work or establish final texture quality without review.
- Production patch now loads seven nearby visual packages separately. Terrain,
  distant woodland crowns and all collision remain resident; required-area loading pauses physics, with a
  retry message on failure. Abandoned requests abort; evicted parses dispose their
  geometry, textures and instancing buffers. Nearby areas prefetch after startup.
- Reproducible prepare:world derives Meshopt GLBs, WebP colour maps at unchanged
  resolution, simplified terrain/wood and 24 m static mesh cells for frustum culling.
  Source Blender exports stay editable; stone/foliage/collision positions are not
  simplified. WebP reduces transfer size, not decoded GPU texture memory.
- Final derived GLBs total 24,231,668 bytes. Initial resident+hub+detail assets total
  6,927,542 bytes; PD08's explorer brings that to 7,465,098 bytes, excluding
  JavaScript/physics and subsequent prefetch.
  This is an asset-size calculation, not measured network transfer or proof of the
  complete 8 MB initial-load target. Visible triangle/draw-call/FPS acceptance and
  Vercel parity remain unverified; next weekly technical review stays October 3.
- Production build and changed-JavaScript lint pass. Five focused tests pass:
  streaming selection/hysteresis, exact canonical collision coordinates, compressed
  package decoding/content, instance placement/disposal and failed/aborted loading.
  These checks do not establish browser shader compilation or visual/movement quality.
- User explicitly authorized the local in-app preview. Reviewed all six fixed
  reference views and cavern player-height. Evidence: .artifacts/pd07-{hub,forest,
  canopy,exterior,hall,cavern}.jpg and the hub-final/cavern-final/cavern-player images.
  The comparison exposed three immediate mismatches: bare distant trunks, abrupt
  whole-area visibility cutoffs and excessive cavern grain. Corrected these with
  resident distant crowns, native mesh-cell culling while an area remains loaded,
  and lower colour/normal texture contrast. Increased the soft shaft opacity to .22.
  Rechecked corrected hub/cavern views; water reflection and stone shaders render.
- Forest entry and cavern shore report grounded; short forward input moves the
  forest player. This is not a full transition traversal. Review descent/return
  atmosphere, loading/eviction transitions and failure recovery in the connected
  route before final acceptance. No new sustained FPS run was performed.
- Remaining reference gaps: sparse hub shoulder planting and faceted banks;
  forest bark softness/canopy massing; regular archive masonry/root silhouettes;
  cavern plate edges and broad value separation. These are explicit art-quality
  corrections, not a claim of an 80% match. Do not lose them during character work.
- September 29: reduced distant crown geometry from 88,080 to 36,920 triangles with
  larger grouped leaves, then increased cell width from 16 to 24 m to reduce draw
  overhead. The hub player screenshot shows preserved distant crowns; its incidental
  counter reads 133 draws / 237,474 triangles including the character. That single
  view is not a hardware/performance pass. Asset/collision tests pass after regeneration.
- PD07 production and initial comparison are complete; final visual/technical
  acceptance remains open. Reopened PD08 character redesign, PD09–PD11 and the recorded
  corrections remain. Preserve the user's hub-blockout.blend edit. PD05/06 permission notes below
  are historical; local-preview authorization is now granted.

## PD06 — cavern light/fog built; visual checkpoint pending

- Added the Blender-authored oculus sky surface behind the irregular roof opening,
  a bounded overhead spotlight/fill, and one soft translucent shaft aimed at the
  far pool edge. Opening and shaft participate in the bounded pool reflection;
  low-tier water uses an elongated analytic opening cue. This is an authored
  scattering approximation without bloom, shadow maps or per-frame raymarching.
- Added one connected-atmosphere owner: outdoor light/background/fog blend into
  REF10's cool palette through the descent and return to the outdoor settings on
  exit. Near surfaces stay clear; distance fog is 9–68 m inside the chamber. The
  fog setting also disables the shaft. Palette and local-light exceptions are
  recorded in look-target.md; runtime tuning is in src/config/cavern-look.js.
- Rebalanced the shared pool's deep/grazing colours and reflection tint. Both
  reference and gameplay routes use the same setup; the old standalone study
  remains available. No controller, physics or game-insertion changes.
- Reproducible Blender export is 2,320,472 bytes: existing 5,578 stone triangles
  plus a 22-triangle opening. Canonical collision comparison against PD05 is
  identical. Reuse PD04's 21-waypoint route evidence; no repeated traversal/FPS run.
- Production build (623 modules) and changed-JavaScript lint pass. Focused pure
  transition check confirms daylight at the hall, increasing cavern blend down
  the passage, full cavern at the shore and daylight for an aerial camera.
- Compared the supplied REF10 concept during authoring. A current browser screenshot
  and player-distance review are still missing: earlier automatic approval denied
  local-preview access, and the renewed explicit permission request is unanswered.
  No blocked navigation was retried and no alternative browser was used. Build and
  export checks do not establish shader compilation or visual quality.
- Pending combined PD05/06 check: stone sharpness/repetition and wet-edge strength;
  opening/shaft placement and opacity; foreground/far-wall value separation;
  reflection alignment and the descent/return atmosphere transition. Correct the
  biggest mismatches before marking either package complete. Crown geometry and
  broader material consistency still require PD07 attention.
- Next full package is PD07. Five full packages plus the two visual checkpoints
  remain; next weekly technical review stays October 3.

## PD05 — materials/water built; visual checkpoint pending

- Replaced the structural flat-colour preview with Blender-authored reusable
  colour, tangent-normal and roughness textures, each 1024px. Dominant-axis UVs
  repeat every two metres (512 texels/metre) across walls, shelves and descent;
  grazing-angle anisotropic filtering avoids a single stretched cavern atlas.
- Added broken wet/dry shoreline staining and lower wet-stone roughness, subtle
  broad mineral variation, and a bounded opening light to read material relief.
  Full overhead lighting, shaft, fog and final reflection balance remain PD06.
- Connected the existing calm reflective-water renderer to the production patch:
  shallow mineral colour at the edge, restrained ripples, and a low-tier analytic
  opening reflection. Medium/high use bounded 384/512 targets. Their reflection
  camera draws cavern stone, lights and the player only; the hidden outdoor forest
  is excluded. Pool rendering is disabled outside the enclosed cavern approach.
- Reproduce with npm run blender:cavern-structure; reusable texture authoring is
  scripts/blender/cavern_materials.py. Editable source packs the textures into
  art/source/cavern-structure.blend; GLB is 2,318,932 bytes. Visual triangles stay
  5,578. Canonical collision-triangle comparison against PD04 is identical, so its
  passing 21-waypoint route remains applicable; no repeated FPS/route suite run.
- Production build (620 modules) and changed-JavaScript lint pass. Export inspection
  confirms UVs, vertex colours and all three 1024px maps. These checks do not prove
  browser shader compilation, appearance or final visual acceptance.
- Browser navigation to the local preview was again rejected by automatic approval
  review, citing the prior restriction and requiring explicit authorization. A
  specific permission request is pending; no alternate browser surface was used.
  Do not mark PD05 complete until one REF10/reference and player-distance material
  comparison is recorded, including water/shore continuity and any shader errors.
- Remaining biggest comparisons: sharpness and repetition at walking distance,
  normal/wet-layer strength, reflection/shore balance. Previously recorded angular
  crown shape and missing light/fog remain PD06/07 concerns, not final-quality claims.
- Next weekly technical batch remains October 3. Preserve the private-file exclusion
  and the pre-existing user edit in art/source/hub-blockout.blend.

## PD04 — structure and focused visual review complete

- Built the continuous fractured chamber, overlapping cliff plates, irregular
  overhead opening, fallen rock, broad shore shelves and descending passage.
  Replaced the old chamber/passage collision with the matching new skin; retained
  resident flat shore/ramp collision and the pool's non-walkable centre.
- Reproducible command: npm run blender:cavern-structure. Editable source:
  art/source/cavern-structure.blend. GLB: 636,868 bytes, 514 structural parts,
  5,578 visual triangles and 2,162 collision triangles. These are asset counts,
  not a whole-world performance acceptance claim.
- Compared REF10 with reference/player views and corrected the embedded camera,
  regular dome contours and shallow cliff relief. A last geometry pass staggered
  the shore fractures to remove continuous radial tile joints. Earlier comparison
  evidence is .artifacts/cavern-pd04-structure.jpg and cavern-pd04-gameplay.jpg;
  those screenshots precede the final shoreline revision.
- Final build and changed-JavaScript lint pass. Final 21-waypoint hall/descent,
  full shore loop, reserved cavern game space and return pass, grounded at every
  target with no app errors: .artifacts/pd04-cavern-connection.json.
- Final shoreline comparison closed using the user's attached image
  codex-clipboard-bf379151-0789-4b92-934b-a30148bcfd8d.png. The visible foreground
  confirms staggered fracture joints and a continuous shore/pool boundary with no
  obvious gap or rendering defect in that view. The input overlay obscures part
  of the lower-right image; this is a focused structural check, not all-angle or
  final art acceptance. Existing final build/lint/route evidence remains valid.
- Automated navigation was blocked by approval review after a usage-limit failure;
  it was not retried through another browser method. User-supplied visual evidence
  closes this checkpoint without claiming that browser access was restored.
- REF10 differences remain: the crown still reads as radial facets, the broad
  rock surfaces lack material relief, the water is flat and the overhead light/
  atmospheric depth are missing. Retain these explicit priorities for PD05–07.
- Colours are deliberately a structural preview. PD05 must prove sharper reusable
  rock/shore materials at player distance, avoiding one stretched whole-cavern
  atlas, and finish pool appearance. PD06 owns light/fog/reflections. The user's
  concern about blurred, repetitive surfaces remains open; PD07 is a substantial
  cross-area material/shape improvement pass, not merely minor touch-ups.
- No routine FPS/mobile/full regression batch repeated. Next weekly review October 3.

## PD03 — archive hall production completed September 27

- Built REF8 hall arcades and six coursed/fluted columns, worn capitals and bases,
  broken roof islands, staggered side/rear masonry, two lancet windows, a supported
  circular window and the descent portal. Added flagstones, rubble, facade/column
  ivy and branching floor growth. Final export: 640 wall pieces, 260 architectural
  pieces, 618 floor/ground/rubble pieces and 154 vegetation groups in four meshes.
- Reused PD02 limestone/moss and foliage helpers. Three placed 2K bakes; GLB
  10,205,924 bytes. Editable archive-hall.blend and the reproducible
  npm run blender:archive-hall command are retained. R3F loads the placed hall;
  replaced hall blockout visuals are omitted from world-art-context while the
  resident walking floor, boundary and structural colliders remain unchanged.
- Compared REF8 with reference and player-height screenshots; corrected the
  regular rear-wall pattern, detached oculus, sparse floor growth and framing.
  Player review caught inverted faces on the thin beveled earth box: replaced it
  with an explicitly upward-facing surface and rebaked; the black ground gaps
  are fixed. Evidence: .artifacts/hall-pd03-final.jpg and hall-pd03-gameplay.jpg.
- Production build and changed-JavaScript lint pass. The focused 13-waypoint
  exterior → hall → west reserved space → descent → return route passes, grounded
  at every target with no app errors (.artifacts/pd03-hall-connection.json).
  This remains valid after the final visual-only correction; resident colliders
  and controller did not change. No routine FPS or broad regression batch repeated.
- Next: PD04 cavern walls, shoreline, overhead opening and descent structure.
  The cave visible beyond the hall portal is still its blockout. PD07 must soften
  repetitive stone/foliage patterns, improve the skyline/background through the
  openings, unify six-area lighting and resolve loading/geometry findings. Final
  visual acceptance remains PD11; this production pass is not final art approval.
  Next routine weekly technical review remains October 3.

## PD02 — exterior finish completed September 27

- Finished REF7 exterior production: 286 varied masonry blocks with broken upper
  courses, a carved stone medallion, patchy facade moss and ten ivy strips.
  Twelve tapered root fingers join the hero tree to the courtyard shoulders.
- Added 255 paving stones, 54 fallen stones and a moss/soil ground plane;
  six existing crowns plus ivy and 44 broadleaf clusters form 60 vegetation groups.
  The doorway and main walking lane remain clear. Corrected paving height so
  stones sit visibly above the moss surface; validated the decimated root mesh.
- Three placed 2K bakes cover stone, wood and courtyard. Editable Blender source,
  reproducible exporter and 7,787,312-byte GLB are retained. Removed replaced
  courtyard/paving visuals from world-art-context while preserving resident collision.
- Shared stone/moss, tapered-root and ivy helpers begin the REF7/8 production
  library. Hall art itself is PD03. Reframed the exterior comparison camera in
  both runtime JSON and the blockout generator; gameplay camera is unchanged.
- Compared REF7 with browser reference/player views: .artifacts/exterior-pd02-final.jpg
  and exterior-pd02-gameplay.jpg. Production build passes; focused ten-waypoint
  courtyard, doorway, hall threshold and return check passes, grounded at every
  target with no app errors (.artifacts/pd02-exterior-connection.json).
- No routine performance batch repeated. Next weekly review remains October 3.
  PD07 retains geometry/loading and cross-area material/light corrections; final
  reference acceptance remains PD11. This checkpoint does not claim final visual
  approval or resolution of the earlier performance findings.

## PD01 — former September 27 work completed

- Built 189 replacement background crown/shrub groups in four spatial batches;
  replaced coarse hub/forest crown proxies. Fuller leaf sprays use 88,080 triangles,
  half the first iteration, and a 6,874,368-byte GLB. Added terrain vertex-colour
  variation and 22–115 m placed-world fog to connect the background and forest banks.
- First REF7 production asset: 298 individually coursed limestone blocks, worn
  arch stones, fused/smoothed hero tree and wrapping roots, and six broadleaf crowns.
  Two placed 2K bakes; archive-exterior.glb is 4,954,016 bytes. Retained resident
  world collision and default blockout isolation. Reproducible Blender commands
  and editable sources are committed; no Blender MCP changes.
- Fixed reversed arch normals found during browser comparison. Evidence in
  .artifacts/: exterior-pd01-final.jpg, hub-pd01-final.jpg, canopy-pd01-final.jpg.
  The final backdrop uses fuller leaves at half the first iteration geometry. This is a production checkpoint, not final visual
  approval: remaining priorities are archive courtyard/vines/damage/root refinement
  (PD02), hub boundary/landmark/foliage density and six-area material/light finish
  (PD07), and final reference acceptance (PD11). Hall/cavern full art remains open.
- Build and changed-JavaScript lint pass. Focused 17-waypoint forest, clearing,
  archive threshold/hall entrance and return passes, grounded at every target,
  no app errors: pd01-forest-archive-connection.json.
- Weekly production review completed September 26 (the former Sep 27 batch),
  next routine batch October 3 if work continues then. Three-minute Iris Xe/D3D11
  run at 1280×720, Medium DPR 1.25: 59.05 mean FPS, 23.00 FPS 1% low, p95 16.8 ms,
  max frame 233.4 ms, 57 arrivals, 100% grounded, no hidden frames or app errors.
  Native visual-review tab was open during the initial portion; no claim of an
  isolated GPU benchmark or final performance acceptance. Evidence:
  pd01-weekly-performance.json. No repeated daily performance loop is scheduled.
- Review findings REQUIRED for PD07: up to 565,640 drawn triangles exceeds the
  ~300K target; all eight GLBs load eagerly (53,477,680 bytes uncompressed GLB
  responses on localhost), so the 8 MB staged-entry budget is NOT met. Draws 17–32
  and geometry/texture counts 49/15 stayed stable across the sampled route.
  Integrate the proven zone-loading approach and visibility/detail partitioning
  into placed art, reduce foliage/terrain cost and check stutters after those edits.
- Mobile 390×844 layout has no horizontal overflow; no phone controls/thermal
  acceptance claimed. Public Vercel URL redirects to Vercel login, so deployed
  build/settings parity remains unverified; do not compare that login page's assets
  with this app. pd01-deployment-parity.json records the bounded inspection.
- Private source is ignored/untracked (Git metadata only). Existing user
  hub-blockout.blend hash remains 3389ecf1e55f96a3fa8e53eb8071aa9955502d68.

## September 26 — forest finishing completed

- REF5/6 now have wider terrain-following moss banks, additional background trees,
  clustered ground cover, clipped broken masonry and irregular moss on slab edges.
  REF5: 100 road slabs, 17 trees and 343 plants. REF6: 124 road slabs, 84 clearing/
  branch slabs, 17 trees and 285 plants; dressed route reaches z=-96.1.
- Kept the west clearing open and replaced its plain paving. Removed obsolete
  coarse proxies and local paving faces while preserving the resident walking
  floor; removed displaced small ruin colliders from the clearing only.
- Three 2K atlases per forest asset; GLBs are 7,881,984 and 7,932,460 bytes.
  Added neighbouring crown bake context. Browser review caught duplicate foliage
  names on library import; exact-name selection and bake-context renaming fix it.
- Compared REF5/6 with .artifacts/forest-sep26-finish-reference.jpg and
  canopy-sep26-finish-reference.jpg plus canopy-sep26-finish-gameplay.jpg.
  Wider banks, broken stonework and planted clearing edges improve the foreground.
  Coarse outer crowns/terrain, the archive facade, ambient depth and foliage/light
  consistency remain visible gaps. This completes the scheduled forest session,
  not Phase C final visual approval or the whole environment.
- Focused 11-waypoint forest, clearing branch and return check passes: every target
  reached and grounded, no app errors. Evidence: forest-sep26-finish-connection.json.
  Production build passes after the corrected export. No JavaScript changed;
  no routine FPS, full-world, resource or mobile matrix was run.
- Preserved the user's hub-blockout.blend edit and Blender MCP setup. Private-file
  safety remains checked through Git metadata only.

## Remaining schedule — production packages

The active PD01–PD11 table is in ../environment-september-plan.md. Character,
movement/physics and camera polish are INCLUDED. Only games and phone controls
are deferred. Historical session records below retain the previous scope/dates.

## September 25 — REF5 approach expansion completed

- Added a separate editable forest-approach.blend/GLB and reproducible
  npm run blender:forest-approach command. Extended dressed woodland from the
  existing patch at z=-40 to z=-65, following the established curved walking lane.
- Added 100 flagstones, twelve branching trees, 264 clustered ground-cover
  instances, four broken masonry groups and sixteen shoulder outcrops. A thin
  terrain-following moss surface receives the placed canopy/contact lighting.
- Three 2K diffuse atlases separate stone, trunks and ground; shared plant
  prototypes draw in four instance batches. Reduced crown leaf density and
  narrowed trunk/crown proportions after the first visual comparison. Darkened
  undergrowth and removed obsolete road faces from the dressed section so the
  old plain border does not show through; walking collision stays resident.
- Default world remains available. The opt-in art preview replaces nearby coarse
  tree/crown/shoulder proxies, retains the resident floor, and adds simple trunk
  collision. Existing hub and first forest-patch assets are unchanged.
- Compared concept/REF5.png with .artifacts/forest-sep25-reference.jpg and
  forest-sep25-gameplay.jpg. Remaining priorities: the coarse forest beyond this
  section, side-bank/background integration, richer material breakup and a more
  continuous canopy/light rhythm. September 26 owns REF5 finish and REF6 dressing;
  this is a production checkpoint, not final visual acceptance.
- The affected approach route and return pass (eight waypoints, grounded at each,
  no application errors): .artifacts/forest-sep25-connection.json. Changed-file
  lint and production build pass. No FPS or broad regression matrix was run;
  payload, foliage density and loading costs remain for September 27.
- Private-file safety checked through Git metadata only. The user's pre-existing
  hub-blockout.blend change and Blender MCP setup remain untouched.

Next: September 26 production, starting early on September 25. October 23 remains the
provisional delivery target, with no additional completion-date reduction claimed.

## September 24 — hub vegetation and unified lighting completed

- Expanded the hub from three to eight branching trees, retaining established root
  positions and collision proxies. Removed their coarse crowns and foreground
  shrub proxies. Simplified leaf fans before export; no additional runtime shadows.
- Added 136 clustered fern, shrub, grass and broadleaf instances in four batches,
  irregular moss through selected paving joints, and 36 slope-following approach
  slabs joining the old corner to the forest patch.
- Rebuilt the corner's paving and architecture bake in world position with the
  hub sun and canopy shadows. The opt-in art preview uses this contextual version;
  the original corner asset and default blockout path remain available.
- Hub export is 11,404,892 bytes with five diffuse atlases (three 2K, two 1K).
  Editable source: art/source/hub-art.blend. Payload/foliage density and broader
  resource costs are queued for September 27, not claimed to pass today.
- Quick REF4/player comparison: .artifacts/hub-sep24-final-reference.jpg and
  hub-sep24-final-gameplay.jpg. Better canopy detail and continuous lit paving;
  remaining major gaps are coarse background forest, bare terrain shoulders and
  simplified foliage lighting. REF5/6 production and the Phase C finish pass own
  these gaps. This completes today's production scope, not final visual approval.
- Production build and changed-JavaScript lint pass. Focused corner-to-forest
  walking connection and return pass; evidence: hub-sep24-connection.json.
  No daily FPS, mobile, sustained traversal or full-world test suite was run.
- Private source remains ignored/untracked (metadata only). The user's existing
  hub-blockout.blend edit and Blender MCP configuration remain untouched.

Next: September 25 REF5 woodland expansion. Target stays October 23; weekly
technical review September 27. Older performance figures below describe older
builds and do not validate today's denser vegetation.

## September 24 — historical first pass, started September 23

The September 22–23 patch/stonework checkpoint is complete and published as
version 18. The September 24 session is now **in progress**, not complete.

- Replaced three established hub tree proxies beside the plaza and old corner
  with fused trunks, branching crowns and layered leaf colours. Preserved root
  positions and resident trunk collision. Their placed shadows now contribute to
  the plaza/ruin bake; no runtime lights or shadow maps were added.
- Added one 1K wood atlas and one merged foliage draw. Hub GLB is now 4,932,840
  bytes with 2K + 1K + 1K atlases. Forest patch is unchanged.
- Compared REF4 with `.artifacts/hub-sep24-first-reference.jpg` and
  `hub-sep24-first-gameplay.jpg`. Remaining priorities: replace the other coarse
  crowns, vary canopy density/shape, grow irregular ground cover through sheltered
  joints and blend the old corner's material scale/light direction with the plaza.
  The smooth connection into the forest also remains undressed.
- Build/lint, all 17 route segments, representative trunk/pillar blocking, sRGB
  transfer, default-world isolation and 390 × 844 layout pass.
  Evidence: `hub-sep24-first-checks.json` and
  `world-art-sep24-first-production.json` in `.artifacts/`.
- A 60-second production regression traversal on Iris Xe/D3D11 averages 60.00 FPS,
  1% low 59.52 FPS, p95 16.7 ms; 1280 × 720, Medium DPR 1.25. All 297 observations
  are visible/grounded; 16 waypoints complete without errors. Evidence:
  `world-art-sep24-first-performance.json`. This is a bounded regression after
  the stone pass's three-minute test, not full-environment or phone acceptance.
- Private-file protection and the user's existing hub source edit remain intact.

Next: finish the remaining September 24 vegetation/material/light work before
starting the September 25 REF5 expansion and throughput review. Starting tomorrow's
work early does not change the October 25 forecast.

## September 22–23 — placed forest patch and hub stone pass

September 22's interrupted first half is finished. September 23's paving/ruin
production is completed on September 22, one calendar day early. This is a
production checkpoint, not final visual approval or an earlier delivery promise.

- Forest: 72 placed slabs follow the existing slope; four trees have fused branch
  junctions, layered leaf values and terrain-grounded roots. A terrain-following
  moss/soil surface and 72 plants receive/cast contextual shadows in a placed 2K
  diffuse bake. Iteration removed black branch collars, extended the interrupted
  paving and changed the evenly spaced plant rows into clusters.
- Hub: 250 chipped flagstones, worn circular inlays and seven weathered column
  silhouettes replace the smooth plaza and matching coarse pillars. Retained the
  26 m footprint, routes, tower, older corner and resident floor/pillar colliders.
  Comparison corrected honeycomb-like cells, regular pillar edges and crisp rings.
- New editable sources and generators: forest patch and hub art. Runtime uses
  unlit sRGB bakes with up to 4x filtering; foliage retains vertex colours. Forest
  GLB: 4,911,392 bytes / one 2K atlas. Hub GLB: 2,339,136 bytes / 2K + 1K atlases.
  Shared context exporter removes only replaced proxies without saving the source
  world. Python caches are ignored. No new real-time lights or shadow maps.
- Review is opt-in: `?patch=1&start=patch` for forest roaming,
  `?patch=1&start=hub` for hub roaming, `?patch=1&view=patch` and
  `?patch=1&view=reference` for comparison. Default world and zone/cavern studies
  retain their existing loading path; new art does not load in the default world.
- REF5/6 comparison: `.artifacts/patch-sep22-reference.jpg`. REF4 comparison:
  `hub-sep23-reference.jpg`; player view: `hub-sep23-gameplay.jpg` in the same
  folder. Largest remaining mismatches: placeholder hub/background crowns, smooth
  undressed approach connections, sparse/regular surface growth, flat broader
  lighting and the visible old-corner transition. September 24 addresses the hub
  portion; REF5/6 expansion remains September 25–29. No similarity score claimed.
- Build/lint pass. All 17 route segments pass with 100% sampled ground contact;
  two trunk approaches and a hub pillar approach remain blocked and grounded.
  Three new baked surfaces retain their expected sRGB maps. Production loading,
  default-world isolation and 390 × 844 no-overflow checks pass.
  Evidence: `hub-sep23-checks.json`, `world-art-sep23-production.json`.
- A 180-second production keyboard traversal on Iris Xe/D3D11 averages 60.00 FPS,
  1% low 59.52 FPS, p95 16.8 ms at 1280 × 720, Medium DPR 1.25. All 898
  observations are visible/grounded; 50 route waypoints complete with no errors.
  Maximum observed: 20 draws / 158,590 triangles. Evidence:
  `world-art-sep23-performance.json`. This validates the local hub/patch route,
  not final full-world density, Vercel parity or phone thermal performance.
- The private source remains ignored/untracked (Git metadata only); the user's
  existing hub-source edit remains unchanged and excluded. Blender MCP setup is
  untouched. No Archive gameplay or final character/phone work was added.

Next session: September 24 hub vegetation/material scale/contextual lighting and
old-corner blending. The dated production sequence is one day ahead; October 25
remains the working finish, with October 25–November 1 planning range and the
September 25 throughput review still required.

## September 22 gate — completed early on September 21

Decision: technical prototypes pass; advance to Phase C with a mandatory visual
correction checkpoint at its start. This closes the planned review, not final art
approval. No new area dressing or runtime change was made during this gate.

| Gate | Evidence and disposition |
|---|---|
| Reusable kit | Six slabs, four masonry forms, arch and broken column, three derived tree forms, two roots and four ground-cover families exist. Sufficient starting kit; hero facade/root/rock assets still belong to their area phases. |
| Export/material transfer | September 21 asset contract and 22 browser batches pass. 2K stone/1K wood atlases retain their bytes, sRGB and filtering. Visual seams and contextual lighting remain art work. |
| Loading/collision readiness | Three eviction cycles, retry, cancellation and resident-floor/gate checks pass. The kit-family strip is a loading proof, not the final six-zone partition. |
| Water/light risk | September 20 four-view/three-tier study passes. Low has no reflection target; Medium/High use bounded targets. Final chamber and shoreline shapes remain Phase E. |
| Local performance | Existing 180-second production tests: streamed strip 59.97 FPS, cavern 60.00 FPS, Iris Xe/D3D11, Medium DPR 1.25, 1280 × 720. These do not approve full-world density, deployment parity or phones. |
| Visual production readiness | Conditional: fix contextual shadows, bark seams/bake orientation and canopy depth in an assembled patch before repeating the kit widely. User visual acceptance remains open. |

Reviewed the unchanged September 15 world screenshots against REF4/5/6/7/8/10,
plus September 21 assembled-kit and September 20 cavern comparisons. These are
existing captured views, not new renders. The review priorities by area are:

| Area/reference | Largest remaining mismatches | Production owner |
|---|---|---|
| Hub / REF4 | Flat plaza/ring surface, placeholder crowns and pillars, missing canopy/contact shadows | Phase C |
| Approach / REF5 | Smooth road ribbon, sparse woodland shoulders, coarse trunk/crown silhouettes | Phase C |
| Deep canopy / REF6 | Blocky overhead masses, weak layered depth, missing dappled light and broken stone detail | Phase C |
| Exterior / REF7 | Box-like facade, angular wrapping roots, absent masonry relief/organic joins | Phase D |
| Interior / REF8 | Uniform arcade/columns, plain floor, missing roof-light/vegetation composition | Phase D |
| Cavern / REF10 | Faceted bowl walls, regular shore/wedges, radial roof light and low surface density | Phase E |

Source evidence: `.artifacts/world-sep15-{reference,forest,canopy,exterior,interior,cavern}.jpg`,
`material-sep21-{ruins,forest}.jpg` and `cavern-sep20-{west,east,shore,low}.jpg`.
Detailed measured checks remain in the September 20/21 entries; no identical tests
were rerun for this documentation-only gate. Private material is ignored/untracked;
the pre-existing hub source stays excluded. Blender setup and live version 17 are unchanged.

Reforecast: retain October 25 as the working finish, with October 25–November 1
as the planning range. The old October 18 optimistic bound is withdrawn: there is
no accepted complete-area art throughput yet to support it. Prototype risk has
fallen, but contextual baking and hero asset production are still unmeasured.
Bring Phase C's start to September 22, giving it 12 scheduled hours through
September 29 and 54 hours remaining through October 25. These are availability
windows, not logged labour or a guarantee. Later phase dates stay unchanged.

Next session (September 22): assemble a connected hub-to-forest sun/shade patch
in the actual world; correct bark seams and baked-light orientation, add grounded
canopy/contact shadows and layered foliage values; export and compare fixed and
player views. Preserve the approved layout and existing hub-source edit. Expand
only after that patch meets its visual checkpoint. See the dated Phase C sessions
in `environment-september-plan.md`. This review is one calendar day early; it does
not establish a one-day earlier environment delivery.

## September 21 — assembled material transfer and loading risk review

- Reviewed REF2 stone and REF5 forest against the assembled zone views at
  1280 × 720 (`.artifacts/material-sep21-{ruins,forest}.jpg`). This session is
  technical/visual review, not new world dressing or final material approval.
- Added `npm run verify:zone-assets`: checks manifest sizes/nodes, embedded atlas
  identity against the source kit, UV0, foliage colours and the current runtime's
  material contract. Both packages pass; in-memory stale-size and changed-atlas
  negative checks are rejected. No source assets are rewritten.
- Browser audit verifies 22 instance batches: unlit baked materials, sRGB 2K
  stone/1K wood atlases, 4x filtering, correct vertex colours and fog support.
  The transfer is intact; flat lighting is not evidence of missing texture maps.
  Evidence: `.artifacts/material-sep21.json`.
- Three in-place eviction/reload cycles return to 16 geometries / 2 textures in
  ruins, 14 / 2 in forest, and 26 / 3 in overlap. Failed fetch keeps the gate solid;
  Retry and cancellation/re-entry recover without errors or resource growth.
  Evidence: `.artifacts/zones-sep21-checks.json` (rerun of existing lifecycle test).
- A 180-second production keyboard traversal on Iris Xe/D3D11 in GPU-backed
  headless Chromium averages 59.97 FPS, 1% low 56.47 FPS, p95 16.7 ms. Medium,
  DPR 1.25, 1280 × 720; nine endpoint arrivals, 864 visible/grounded observations,
  no application errors. Each endpoint returns to the same resource baseline.
  Observed maximum: 26 draws / 114,824 triangles. Evidence:
  `.artifacts/zones-sep21-performance.json`. This proves the prototype strip,
  not final dressing density, full-world transitions, Vercel parity or phone thermals.
- Production 390 × 844 layout has no overflow and loads grounded. Build/lint and
  export checks pass. Private source stays ignored/untracked by metadata only;
  the pre-existing hub-source edit is unchanged and excluded from commits.

Priorities for September 22's gate: (1) contextual ground/contact/canopy shadows,
(2) bark atlas seams and directional-bake orientation, (3) foliage value/depth and
background enclosure. Current unlit preview highlights rotate with reused assets;
prove an assembled sun/shade patch before repeating final art. These are explicit
art-production blockers, not a claim that today fixed them. Pipeline notes describe
the export check and baking decision. World art/runtime are unchanged today.

Next: review the kit/prototype gate and reforecast September 22 before Phase C
hub/forest dressing. October 25 remains the provisional finish; no schedule lead
is claimed from a completed review day. The playable preview remains version 17.

## September 20 — cavern angles, Low fallback and sustained cost

- Compared REF10 with four fixed views: original, west, east and low shoreline.
  Use `?scene=cavern&view=cavern`, `cavern-west`, `cavern-east` or `cavern-shore`.
  Evidence: `.artifacts/cavern-sep20-{low,west,east,shore}.jpg`.
- Water now follows scene fog at every tier. Low retains a soft analytical
  opening-light reflection without a render target; it does not reflect scenery
  or the character. Medium/High retain their bounded planar reflection targets.
- All 12 camera/tier combinations pass without application/shader errors. Three
  in-place quality cycles return to stable resource counts. Fixed main view:
  Low 3 draws / 512 triangles / 3 geometries / 1 texture; Medium/High 6 draws /
  1,090 triangles / 4 geometries / 2 textures, including reflection rendering.
  Shore travel/return, fall recovery and the upper gate pass.
- Production spawn/tier switching, 390 × 844 layout and default-world isolation
  pass. Build/lint pass. Evidence: `.artifacts/cavern-sep20-{checks,production}.json`.
- A 180-second production traversal in GPU-backed headless Chromium on actual
  Iris Xe/D3D11 averages 60.00 FPS; 1% low 58.99 FPS, p95 frame time 16.8 ms.
  At 1280 × 720, Medium DPR 1.25, all 917 observations remain visible/grounded;
  64 shoreline waypoints complete with no application errors. Evidence:
  `.artifacts/cavern-sep20-performance.json`. A first run stalled at its return
  waypoint and is excluded; the final route checks for stalls throughout.
  This is local prototype evidence, not whole-world, Vercel or phone acceptance.
- Largest remaining REF10 gaps are coarse wall facets, a regular rounded bank,
  angular shoreline wedges and roof-light spokes/limited atlas density. These
  need Phase E geometry and contextual art; this prototype is not visual approval.
- Private material remains ignored/untracked by metadata checks only. The user's
  pre-existing hub-source edit is unchanged and excluded. Blender setup is untouched.

Next: September 21 assembled material/lighting transfer and repeated-loading risk
review. Phase B's September 22 gate and October 25 forecast remain unchanged;
this closes the scheduled day and does not establish a full-project schedule lead.

## September 18–19 — water half completed, light prototype verified

- Published the pending zone-loading checkpoint (version 15). Finished the
  requested water-only half, then resumed on September 19 at the user's request.
  Water work was committed/pushed separately as `436230e`.
- `?scene=water` preserves the old cavern for comparison. It reuses the Blender
  GLB pool outline with calm ripples, angle-dependent tint and a 384/512px planar
  reflection on Medium/High. Low has no reflection target. Nested reflection
  draws are included in the HUD; owned targets/materials/geometry are disposed.
- `npm run blender:cavern` extracts the existing cavern into its own editable
  study and bakes colour/direct/indirect illumination through the opening, at
  40 CPU samples. One 1024px atlas; GLB 226,036 bytes; source 1,023,422 bytes.
  The world/hub source assets and Blender MCP setup remain unchanged.
- `?scene=cavern` loads only this study GLB, with unlit baked stone, cool fog,
  opening light and a soft transparent shaft. Low omits the shaft/reflection.
  It retains inspection movement, closes the extracted passage's upper end and
  returns falls to the cavern entrance. No swimming, final physics or gameplay.
- REF10 comparisons: `.artifacts/cavern-sep19-{reference,gameplay}.jpg`, plus
  `water-sep18-half-{reference,gameplay}.jpg`. Two lighting iterations reduced
  overall brightness, noisy mottling and weak separation around the shaft.
  Coarse triangular walls, flat/regular shore, roof light spokes and limited
  pool framing remain the largest visual gaps; this is not final art approval.
- Three Low/High/Medium cycles return to the same resource counts. Fixed study:
  Low 3 draws / 512 triangles / 3 geometries / 1 texture; Medium/High 6 draws /
  1,090 triangles / 4 geometries / 2 textures, including the reflection pass.
  The atlas is sRGB, unlit and filtered up to 4x. Shore walk/return, entrance
  recovery and the closed upper passage pass. No application/shader errors.
- Production spawn, tier changes, 390 × 844 layout and default-world isolation
  pass. The default does not fetch the study GLB or either cavern shader chunk.
  Build/lint pass. Evidence: `.artifacts/cavern-sep19-{checks,production}.json`.
- A brief visible production sample at 1280 × 720, Medium DPR 1.25, holds about
  60 FPS after settling; 9 draws / 1,726 triangles / 6 geometries / 3 textures.
  `cavern-sep19-live.json` contains 15 HUD observations, not a three-minute
  traversal or real-phone thermal acceptance. Headless FPS is excluded.
- Private material remains ignored/untracked by Git metadata only. User's
  modified `hub-blockout.blend` remains excluded, with its original hash intact.

September 19's implementation session is complete. September 20 remains the
broader angle/fallback/sustained-cost review within the existing two-day prototype
window. Phase B is not complete; the September 22 review and October 25 forecast
are unchanged. Separate pushed groups: water `436230e`, Blender/export `310b4f8`,
runtime `73e407e`, followed by the documentation checkpoint containing this record.

## September 17 — zone-loading proof brought forward from September 18

- Finished the pending kit publication in three separately pushed commits:
  ba0fb52 (art), f154a40 (preview), 1746c00 (documentation); version 14 is live.
  The earlier automatic approval failure was a usage-limit interruption, now cleared.
- Added `npm run blender:zones`: reads the editable kit without modifying it and
  exports independent ruins (824,268 bytes) and forest (2,051,460 bytes) GLBs with
  a package manifest. These are kit-family packages used in two test sections,
  not final exports of the six-area world.
- Added `?scene=zones`: existing inspection movement crosses a resident floor.
  Ruins/forest preload at 28/29 m from their centres and unload beyond 40/39 m;
  separate thresholds prevent repeated loading near one boundary. Each mount owns
  its parsed geometry/materials/textures; eviction disposes them and closes decoded
  image bitmaps. Pending fetches abort, and late completed parses are discarded.
- Loading or failed sections retain solid entry gates. A fixed screen overlay
  reports readiness and offers Retry. A review caught the original 3D-anchored
  overlay disappearing behind the camera; the final overlay remains screen-fixed.
  Shared `KitBatch` preserves the earlier preview's instancing behaviour.
- Three in-place round trips return to 16 geometries / 2 textures in ruins and
  14 / 2 in forest; overlap reaches 26 / 3. Simulated HTTP failure blocks the
  character at the gate, Retry recovers, and cancellation/re-entry returns to the
  same baseline. No application errors. Evidence: `.artifacts/zones-sep17-checks.json`.
- A production keyboard walk from z=6 to below -50 and back passes with all 72
  sampled positions grounded. Resource counts return to 16 / 2. The default world
  requests neither zone packages nor the asset preview. Headless FPS is excluded
  from hardware performance claims. Evidence: `zones-sep17-production.json`.
- Initial production resources: 2,010,279 encoded bytes / 4,338,997 decoded bytes,
  excluding the HTML document and HTTP headers; only the ruins GLB is fetched at
  spawn. Forest loads on approach. This is a prototype payload measurement, not
  proof that the complete world meets the 8 MB initial-load budget.
- Brief live production ruins sample: 60 FPS, Medium DPR 1.25, 1280 × 720;
  16 draws / 5,836 triangles. Forest test view renders about 109K triangles;
  sustained forest/Iris Xe and phone performance remain unaccepted. Build/lint pass.
  At 390 × 844, the production prototype loads grounded without horizontal
  overflow or application errors (`.artifacts/zones-sep17-mobile.json`).
- Compared REF2 stone and REF5/6 forest direction with fixed views at
  `.artifacts/zones-sep17-{ruins,forest}.jpg`. The forest camera was lowered and
  centred to keep the route readable. Flat ground, sparse background enclosure,
  simplified leaf light and bark atlas seams remain art limitations; this loading
  proof does not replace Phase C dressing. Reference views keep both zones loaded.
- Existing world art and controller behaviour are preserved. User hub-source hash
  remains unchanged; private material is ignored/untracked by metadata-only checks.
  Blender MCP setup was untouched. New work is grouped as exports, runtime and docs.

Next session: the September 19–20 cavern water/overhead-light prototype, using REF10
and an early browser cost check. The September 18 checkpoint is complete one day
early; this does not move the full-phase finish or October 25 forecast. Reforecast
September 22 after the remaining material/light risks are reviewed.

## September 17 work — completed early on September 16

- Completed both halves: three derived tree silhouettes, four ground-cover
  families (fern, grass tuft, broadleaf clump, low shrub), four masonry variants,
  softer damp-stone islands and mixed broken caps. Plants use opaque vertex-colour
  geometry, yaw/scale variation and six sheltered clusters; the path stays clear.
- Replaced the old vertically stretched moss stripes on masonry, column and arch
  with varied noise islands and a gentle damp-height falloff. The first comparison
  exposed a repeating sawtooth cap row; the final arrangement mixes the cap forms.
- Compared REF2 stone and REF5/6 undergrowth/tree direction with the fixed and
  gameplay views: `.artifacts/kit-sep17-{reference,gameplay}.jpg`. Repetition is
  reduced. The sparse test floor, simplified canopy shading/branch structure and
  absence of contextual ground shadows remain prototype limitations, not art approval.
- Source: 5,853,402 bytes; GLB: 2,875,388 bytes. Seventeen stone/wood prototypes
  plus seven foliage meshes retain two 2K/1K atlases. No new runtime effects.
  Three tree shapes increase wood atlas occupancy; check close-range density when
  placing them in zones. The main world still does not fetch the preview kit.
- Build/lint pass. Eight outward/return checkpoints, wall blocking, arch passage
  and both new trunk approaches pass with 100% sampled route grounding. Three
  production kit/world reload cycles have stable counts and no application errors.
  These are bounded checks; full-page reloads do not prove in-place zone disposal.
  Evidence: `.artifacts/kit-sep17-{checks,loading}.json`.
- Brief production desktop sample: 60 FPS, Medium DPR 1.25, 1280 × 720; 27 draws,
  51,284 triangles, 27 geometries / 3 textures. The 390 × 844 viewport loads grounded
  without overflow. Evidence: `.artifacts/kit-sep17-{production,mobile}.json`.
  Neither these samples nor headless checks establish sustained whole-world or
  real-phone acceptance; the Vercel report remains unresolved.
- Both halves are grouped for separate art, runtime and documentation commits.
  Private material remains ignored/untracked (metadata only); the user's existing
  hub-source hash is unchanged and excluded. Blender MCP setup is unchanged.

This completes the September 17 checkpoint one calendar day early. Next session:
the September 18 zone export/loading proof, including payload and resource costs.
Later phase dates and the October 25 forecast remain unchanged until reforecast.

## September 17 work — historical first-half checkpoint, superseded above

- Stopped at the requested halfway boundary: tree silhouettes only. Added tall
  narrow and low leaning variants alongside the broadleaf original. Deterministic
  nonlinear shape changes keep wood, leaves and trunk proxies aligned, with roots
  anchored at the origin. These are derived forms, not three independently authored
  species. Ground-cover expansion and moss/masonry refinement remain untouched.
- Rebuilt the editable kit, GLB and manifest; preview displays one of each form.
  GLB is 2,880,112 bytes, up from 1,718,472. Still two 2K/1K atlases; increased
  wood atlas occupancy needs close-range review during later material refinement.
- REF5 comparison: taller trunk/raised crown and leaning spread reduce identical
  silhouette repetition. Preview framing and gameplay captures are saved as
  `.artifacts/kit-sep17-half-{reference,gameplay}.jpg`. Crown layering, leaf-scale
  consistency and natural branching remain review points before whole-world use.
- Build/lint pass. Eight route checkpoints, wall/arch checks and both new trunk
  approaches pass with grounding; no application errors. Default world still does
  not request the kit. Evidence: `.artifacts/kit-sep17-half-checks.json`.
- Brief live development sample: 60 FPS, Low/saved DPR 1.00, 1280 × 720; 23 draws,
  48,434 triangles, 23 geometries / 3 textures. This is not sustained performance
  acceptance or directly comparable to the earlier Medium production sample.
  Evidence: `.artifacts/kit-sep17-half-live.json`.
- No commit, push or deployment for this half-session. Public version 13 remains
  unchanged. User hub-source edit is preserved; private material remains ignored
  and untracked by metadata-only checks. Stop here as requested.

Remaining half: ground-cover families and less repetitive moss/masonry patterns,
then combined visual review. Dates/October 25 forecast are unchanged; this early
partial session does not establish a full day ahead.

## September 16 — Phase B first kit and browser proof

- Finished the September 15 carryover: six slabs, three masonry variants, broken
  column, arch, one tree silhouette and two roots, plus leaf and fern meshes.
  The three displayed trees reuse one silhouette; vegetation expansion remains.
- Added editable `art/source/archive-kit.blend` (5,329,807 bytes), runtime GLB
  (1,718,472 bytes), dimensions manifest and `npm run blender:kit`. Shared 2K stone
  and 1K wood preview atlases; opaque vertex-coloured foliage; separate colliders.
- Added lazy-loaded `?scene=kit` inspection and `?scene=kit&view=kit` fixed camera.
  Repeated assets are instanced. Default world navigation does not fetch this GLB.
  Directional diffuse preview bakes need contextual zone rebaking before delivery.
- Compared REF2 stone, REF5/6 vegetation and REF7/8 architecture direction with
  `.artifacts/kit-sep16-reference.jpg`. Initial iteration corrected column scale,
  slab/arch export and excessive upper-wall moss. Biggest remaining gaps: repeated
  tree crowns, regular arch/block silhouettes, patterned moss and contextual
  ground/lighting. The flat preview floor is a test surface, not finished world art.
- Build/lint pass. September 15 development physics checks pass eight outward/return
  checkpoints with 100% sampled grounding, wall blocking and arch passage;
  evidence: `.artifacts/kit-sep15-checks.json`. Production omits the development
  stepping hook intentionally; today's loading checks inspect the rendered UI.
- Production spot check: 60 FPS, Medium DPR 1.25, 1280 × 720; 19 draws, 48,434
  triangles, 19 geometries / 3 textures. Grounded, no application errors. At
  390 × 844 it loads grounded without overflow. These are brief desktop/viewport
  observations, not sustained whole-world or real-phone performance acceptance.
- Three production kit → world navigations pass with stable kit resource counts,
  no errors and no kit request on the default route. Full-page navigation does not
  prove in-place zone disposal. Headless FPS is excluded from performance claims.
  Evidence: `.artifacts/kit-sep16-{production,mobile,loading}.json`.
- Private material remains ignored/untracked by metadata-only checks. The user's
  hub-source hash is unchanged and excluded from commits. Blender MCP setup,
  phone controls, existing world art and Archive gameplay are unchanged.

Schedule: Phase B began September 15, one calendar day early; its first checkpoint
is finalized September 16, on schedule. No completed-day lead or earlier finish
is established. Next: tree/ground-cover variation, zone export/loading and cavern
water/light proofs. Phase B ends September 22; expected environment finish remains
October 25, subject to the September 22 review.

## September 15 — Phase A layout review

- Yesterday's pending publication is confirmed live. Today's export restores
  eastern forest coverage without blocking the courtyard comparison camera.
  The archive view is more frontal; roots now begin within the bent hero trunk,
  follow the facade and extend into the ground instead of ending above it.
- Compared all six reference views at 1280 × 720. Evidence:
  `.artifacts/world-sep15-{reference,forest,canopy,exterior,interior,cavern}.jpg`.
  The REF5 gap is closed; REF6 retains a sky opening toward the courtyard. The
  archive entrance/root hierarchy is clearer, but its framing remains tighter
  than REF7. Future dressing must preserve the entrance and clear walking lane.

| Area | Layout review | Art work still required |
|---|---|---|
| REF4 hub | Crossroads, plaza and landmark remain readable. | Replace broad ground/tree proxies; unify the detailed corner with the hub. |
| REF5/6 forest | Connected winding route, shoulders and clearing remain usable. | Authored branches/leaf clusters, irregular paving, ground cover and canopy light. |
| REF7 exterior | Entrance, taller central facade and wrapping roots read together. | Broken masonry, broader tree integration, finer roots and less cropped framing. |
| REF8 hall | Open aisle/arcades lead into the descent. | Vary arch/column damage; add vegetation, roof breakup and light hierarchy. |
| REF10 cavern | Shore, pool and overhead opening form a connected destination. | Less bowl-like rock planes, water/reflection treatment and overhead light. |

- Final GLB: 4,341,104 bytes. Build/lint pass. All 24 outward and 24 return route
  checkpoints pass with 100% sampled grounding, including remote game clearings;
  eight boundary approaches pass, with no application errors. Evidence:
  `.artifacts/world-routes-sep15.json` and clearing/descent gameplay captures.
  Camera distance is still 4 m in the passage and 0.37 m close to its wall; final
  camera polish and real-phone input/thermal acceptance remain deferred.
- Production archive spot check: 60 FPS at Medium DPR 1.25, 1280 × 720;
  12 draws / 44,719 triangles / 12 geometries / 1 texture. Grounded, no
  application errors (`.artifacts/world-sep15-production.json`). This stationary
  observation and fixed-step route screenshots are not sustained performance
  acceptance; the reported Vercel difference remains unresolved.
- Private material is ignored/untracked by metadata-only checks. The user's
  hub-source hash is unchanged and excluded from commits. No Blender setup,
  gameplay, controller or new runtime-effect changes.

Next session: Phase B's first reusable stone/masonry and tree/root modules, with
one exported browser proof before broad placement. Zone-loading and cavern
water/light prototypes belong to Phase B. Keep the September 22 reforecast and
October 25 working finish; do not treat the layout review as an 80% art match.

## September 14 — Phase A silhouette refinement

- Added layered background woodland and bent foreground trunks for REF5/6.
  Continuous tapered meshes replace overlapping capped segments, removing visible
  joints in trunks and roots. Kept the forest clearing and route clear.
- Raised the archive's central facade above its wings, bent the hero trunk,
  layered its crown and added an upper wrapping root for REF7. Moved the exterior
  comparison camera into a clear courtyard sightline; shifted background trees
  after the first comparison exposed foliage occlusion.
- Reviewed six 1280 × 720 browser comparisons against REF4/5/6/7/8/10:
  `.artifacts/world-sep14-{reference,forest,canopy,exterior,interior,cavern}.jpg`.
  Forest enclosure is fuller, but an eastern canopy gap remains near the courtyard.
  The archive is taller; framing is still tighter/more oblique than REF7 and its
  root transitions and masonry remain coarse. Hub, hall and cavern composition
  are retained. These are blockout improvements, not final art acceptance.
- GLB: 4,335,920 bytes (174,220 bytes above September 13). Build/lint pass.
  Final regression passes all 24 outward and 24 return checkpoints with 100%
  sampled grounding, plus eight boundary approaches; no application errors.
  Evidence: `.artifacts/world-routes-sep14.json`. Gameplay captures of the clearing
  and descent remain readable. The passage camera still pulls from 4 m to 0.37 m
  beside a wall; final camera tuning remains deferred. The earlier concurrent
  build/test screenshot timeout is excluded; the completed final run passes.
- Production forest spot check: 60 FPS, 12 draws, 44,671 triangles, 16 geometries /
  3 textures, Medium DPR 1.25 at 1280 × 720; grounded and no application errors.
  Evidence: `.artifacts/world-sep14-production.json`. This brief stationary check
  does not replace sustained traversal or resolve the reported Vercel slowdown.
  Fixed-step regression screenshots do not measure live performance.
- At 390 × 844, the production archive spawn is grounded with no horizontal
  overflow or application errors (`.artifacts/world-sep14-mobile.json`). This is
  a desktop viewport smoke check, not a real-phone control/thermal test.
- Private material remains ignored/untracked by Git metadata checks only. The
  pre-existing hub-source hash is unchanged and excluded from commits. Blender
  MCP setup was untouched. No gameplay or new runtime effects/textures added.

Next: September 15 layout review, including the eastern canopy gap and archive
framing/root transitions, before shared-kit production. Surface detail, dressed
vegetation, water and lighting remain in the dated art phases. October 25 remains
the working forecast; reforecast September 22. Real-phone acceptance stays pending.

## September 13 — Phase A transitions and boundaries

- Added continuous irregular terrain banks from the forest into the archive sides,
  with matching collision proxies. Preserved the west clearing; moved nearby
  decorative shoulder masses outside its camera orbit after a gameplay capture
  exposed an occlusion. The forest road widens into the courtyard continuously.
- Replaced separated descent rocks with a connected side/roof shell and walkable
  shoulders. Retained the 33 m descent and 5 m paving; the central roof clearance
  is at least 6.2 m. The entry overlaps the archive arch crown to remove a daylight
  seam. Set roof remnants behind the facade to remove a detached-looking lip.
- Reviewed REF4/5/6/7/8/10 against six browser reference views at 1280 × 720;
  evidence: `.artifacts/world-sep13-{reference,forest,canopy,exterior,interior,cavern}.jpg`.
  Gameplay captures: `world-sep13-descent.png` and `world-sep13-clearing.png`.
  Diagnostic files are local, ignored artifacts.
- Composition review: hub split and landmark are retained (REF4); forest path
  hierarchy is clear but side/background canopy remains sparse (REF5/6); archive
  entrance reads, but facade/tree/root masses still need authored silhouettes
  (REF7); hall aisle and descent are connected but arcades remain uniform (REF8);
  cave opening, pool and bank read together, but the shell remains bowl-like and
  needs varied rock planes and atmosphere (REF10). These are blockout comparisons,
  not an 80% match or final art acceptance.
- Final GLB: 4,161,700 bytes; build and lint pass. All 24 outward and 24 return
  checkpoints pass with 100% sampled grounding, including the three remote game
  clearings. Eight boundary approaches pass: both forest banks, courtyard sides,
  passage sides and cavern outer walls. The passage camera is 4 m in the open and
  pulls to 0.37 m beside a wall; that close pull-in still needs the deferred camera
  polish. These are bounded checks, not exhaustive jump/camera/physics acceptance.
  Evidence: `.artifacts/world-routes-sep13.json`, no application errors.
- The isolated physics regression suppresses redundant render submissions during
  fixed stepping. Its screenshot FPS values are not live performance measurements.
  Visual comparison uses the normal browser renderer separately. No new runtime
  effects, textures, controller changes or gameplay. Private material remains
  ignored/untracked (Git metadata only); the user's hub-source hash is unchanged
  and that file stays outside commits. Blender MCP setup was untouched.
- Production forest HUD spot check: 60 FPS, 12 draws, 42,547 triangles, 16
  geometries / 3 textures, Medium at DPR 1.25 and 1280 × 720. Grounded; no
  application errors. This is a brief stationary observation, not a sustained
  performance claim or a resolution of the Vercel report. Evidence:
  `.artifacts/world-sep13-production.json`.
- The production cavern spawn loads grounded at 390 × 844 without horizontal
  overflow or application errors (`world-sep13-mobile.json`). This is a desktop
  viewport smoke check; real-phone input and thermal verification remain pending.

Remaining Phase A review: forest side silhouettes and archive massing before kit
production; final layout approval is open. Keep September 14–15 for that review.
Phase B remains September 16–22 and October 25 remains the working finish forecast.
Detailed surfaces, canopy dressing, water/light and sustained whole-world/real-phone
acceptance remain later gates; do not infer final quality from route checks.

## September 12 — Phase A second session, brought forward

- Added a gentle S-bend to the forest extension and staggered tree positions while
  retaining the 5.6 m route width and forest game clearing. REF5/6 comparison now
  has changing foreground/midground overlap instead of a straight avenue.
- Replaced the uniform archive frontage with stepped wings and a narrower central
  crown. Bent the root proxies around the facade; reduced hall arch openings from
  18 m to 12 m. Relocated the hall's future-game anchor to [-23,1.65,-123] so it
  remains clear of the revised column line. The earlier anchor below is historical.
- Broke up cavern wall planes and shoreline radius, lowered/moved the roof opening
  to include it with the shore in the comparison frame, and added grounded rock
  masses. The entrance now cuts the lower wall only. These are shape changes;
  water, final lighting and surface detail remain later art work.
- Compared `.artifacts/world-sep12b-{forest,exterior,interior,cavern}.png` with
  REF5/7/8/10 and the first session's captures. The second visual iteration fixes
  floating rock silhouettes and an unintended roof slit. No final-quality or
  numerical similarity claim; roots and masonry are still coarse proxies.
- Verification: build/lint pass; final world GLB is 4,138,036 bytes. All 24 outward
  and 24 return checkpoints pass with 100% sampled grounding; evidence is
  `.artifacts/world-routes-sep12b.json`. These are bounded route checks, not final
  movement/physics acceptance. Browser navigation has zero application errors and
  the two existing dependency warnings. User hub-source edit and Blender setup
  remain untouched. Private source material is ignored/untracked, checked by Git
  metadata only. New detailed textures/effects were not added.

One early session does not automatically move all later dates. Remaining Phase A
  work: terrain margins/descent enclosure, boundary and side-route review, and all
  six composition views before kit production. Use recovered time for that gate;
  Phase B remains Sep 16–22 unless the gate is actually completed earlier. October
  25 remains the working forecast, to be re-estimated at the kit/prototype gate.

## September 12 — Phase A first session

- Added a separate editable `art/source/world-blockout.blend` and
  `public/models/world-blockout.glb` (4,101,244 bytes). Rebuild with
  `npm run blender:world`. The hub generator can now supply its editable scene
  in memory, avoiding an intermediate export; the user's hub source is never loaded
  or overwritten. Its pre-existing edit remains unchanged and outside our commits.
- Connected hub → existing approach → deeper canopy → archive courtyard/facade
  → open hall → descent → cavern shore. The forest road is about 5.6 m wide,
  the hall about 30 × 28 m, and the cavern about 50 m across. These are provisional
  layout dimensions. The 33 m descent drops 9.15 m (about 15.5 degrees); reduce or
  reshape it during layout review if needed, before final physics work.
- Reserved four empty future-game anchors in Blender/GLB, at browser coordinates:
  hub [5,0,5], forest [-23,1.65,-68], hall [-19,1.65,-127], cavern [-33,-7.5,-195].
  No game mechanics or game interfaces were added.
- Six provisional comparison cameras: `?view=reference`, `forest`, `canopy`,
  `exterior`, `interior`, `cavern` (each latter value uses `?view=`). Inspection
  spawns use `?start=forest|canopy|exterior|interior|cavern`; `?start=corner` remains.
  Default loads the connected world. `?scene=hub` retains the earlier hub export;
  the greyroom test course is retained.
- Iterations fixed overlapping forest/courtyard ground, opened the north boundary,
  adjusted cavern camera/wall radii, corrected cavern material colour export and
  closed the visible shoreline gap. Water is an opaque study surface, not a final
  water effect; all new areas remain untextured blockouts with temporary lighting.
- Build/lint pass. Final controller smoke check reached all 22 outward and 22
  return checkpoints with 100% sampled grounding, including forest/hall clearings
  and cavern shelf. This proves the sampled route, not exhaustive boundaries,
  camera collision or final movement/physics acceptance. The pool is not walkable;
  entering it falls into the existing recovery behavior until later integration.
- Six short, stationary production-build frame samples (three seconds per location)
  ranged 57.71–60.35 FPS, Medium/DPR 1.25 at 1536 × 864. Sampled draws ranged 6–16,
  with at most 65,035 triangles. These are smoke observations, not sustained
  whole-world or phone acceptance. Archive loads grounded at 390 × 844 without
  horizontal overflow. Production navigation reports zero application errors;
  the two existing dependency warnings remain. Vercel parity is still unresolved.
- Comparison evidence: `.artifacts/world-sep12-{reference,forest,canopy,exterior,
  interior,cavern}.png`; route evidence `.artifacts/world-routes-sep12.json`.
  Use REF4/5/6/7/8/10 respectively. No similarity percentage or visual approval claimed.
- Largest remaining layout mismatches: overly straight forest route and even tree
  spacing; box-like archive facade and straight root proxies; oversized/uniform
  hall arcades; cavern still reads as a bowl, and the comparison framing does not
  yet capture both overhead opening and shore as in REF10. Address in remaining
  Phase A sessions, before fine detail. Terrain margins/descent enclosure also
  need composition review. World loading remains one coarse GLB; zone loading is
  scheduled for Phase B. No final atmosphere, optimized detailed world or finished
  environment is claimed. October forecast is unchanged.

The entries below are historical evidence; superseded dates/scope are not active instructions.

## September 6 evidence

- Editable source: `art/source/hub-blockout.blend`; deterministic generator:
  `scripts/blender/hub_blockout.py`; rebuild with `npm run blender:blockout`.
  Generated source is reproducible; save manual edits under a different filename.
- GLB: `public/models/hub-blockout.glb`, approximately 1.10 MB. Default browser
  scene is the hub; `?view=reference` uses the composition camera and `?scene=greyroom`
  retains the existing test course. Blender MCP configuration was untouched.
- Implemented 26 m plaza, three path mouths, 30 m canopy strip, tower and forest
  proxies. Reference comparison corrected excessive fog, sparse central green mass,
  overlapping surfaces, branch orientation, and tower framing.
- Browser screenshots: `.artifacts/hub-blockout-reference.png` and
  `.artifacts/hub-blockout-gameplay.png`. Reference view: 8 draw calls / 12,164
  triangles; gameplay: 10 calls / 12,488 triangles. Brief live sample near 60 FPS
  at DPR 1.25; this is not the required sustained Iris Xe/phone acceptance test.
- Build and lint passed. Browser reports zero application errors. Deterministic
  controller checks: plaza walk, 20 m canopy walk, return segment, blocked overgrown
  mouth and fall recovery passed. These checks do not establish complete route acceptance.

## September 7 changes

- Replaced detached ground plates with continuous terrain and a cut ravine.
  The arrival descends gently into the plaza; the canopy route climbs at 5.5%.
- Added irregular crown volumes, branch silhouettes, midground trees, and woodland
  shoulders. Reduced distant mesh complexity while retaining near silhouettes.
- Preserved the hub layout the user liked; reduced the oversized concentric motif,
  adjusted reference framing, and replaced uniform pillars with broken courses and walls.
- Connected road ribbons and collision surfaces; added boulder boundaries. Fixed
  a transient null-body error in fall recovery during scene loading.
- The `.blend` now preserves separate editable objects; only the runtime export
  is merged. Rebuilding still replaces the generated source: save manual edits
  under a separate filename.

September 7 verification:
- Build and lint pass. Final browser navigation has no application errors; two
  existing Three.js/Rapier dependency deprecation warnings remain.
- All 15 waypoint segments passed: arrival → hub → rising canopy route → return,
  plus right spur and return. Final stepped run sampled 100% ground contact;
  synthetic stepping verifies movement, not FPS. Overgrown mouth and fall recovery pass.
- Additional checks stopped at the right barrier, canopy end, arrival boundary,
  and west boulder boundary. Exhaustive jumping and camera-edge cases are still
  part of later traversal acceptance.
- Final GLB: 5,932,608 bytes (down from today's first 8,535,420-byte export).
  Reference view: 8 draw calls, 45,660 rendered triangles, approximately 60 FPS
  during a short live sample at DPR 1.25. No sustained hardware/phone claim.
- Reviewed REF4 against `.artifacts/hub-sep07-reference.png`, plus four gameplay
  views: `hub-sep07-arrival.png`, `hub-sep07-hub.png`, `hub-sep07-canopy.png`, and
  `hub-sep07-ravine.png` in `.artifacts/`. Route evidence is in
  `.artifacts/hub-routes-sep07.json` (local diagnostics).
- Composition is improved but not visually approved as final. In particular,
  boulder boundaries still look repetitive, and the broken-spur obstruction
  limits the ravine view at player height; include these in September 8 review.

## September 8 — Phase 1 layout gate

- Kept the 26 m plaza, 30 m canopy strip, camera framing and tower placement from
  the layout the user liked. Cleared understory back from the path mouths.
- Replaced the repeated boundary-boulder row with continuous, irregular stepped
  rock profiles; visible ridge geometry also supplies collision.
- Extended the right spur to an overlook, lowered its parapet, moved the far bridge
  fragment across the gap, and prevented road shoulders from filling the ravine.
- Compared REF4 against `.artifacts/hub-sep08-reference.png` and reviewed hub,
  canopy, ravine and west gameplay screenshots with the same filename prefix.
  The route split and gap read more clearly. Boundary shapes are still coarse;
  the canopy end remains a placeholder rock block. Neither is final art.
- All 17 waypoint segments passed, including both return routes. Sampled grounding:
  99.6% arrival/canopy, 100% right spur. Overgrown mouth, four boundary approaches
  and fall recovery passed. Plaza jump rose 1.60 m and landed; camera pulled to
  1.83 m beside the canopy-end obstruction and returned to 4 m in the open.
  This is a bounded smoke check, not exhaustive jump/boundary/camera acceptance.
- GLB: 5,815,328 bytes. Reference view: 8 draw calls / 44,772 rendered triangles,
  brief live sample about 60 FPS at DPR 1.25. No sustained Iris Xe or phone claim.
- Build and lint passed; reference/gameplay navigation produced no application
  errors. Blender saved the editable source and exported successfully despite
  its nonblocking thumbnail-write warning. Route evidence:
  `.artifacts/hub-routes-sep08.json`. Private file remains ignored and untracked;
  content was not accessed. Blender MCP setup was untouched.

## Phase 2 first session — brought forward to September 8

- Added an 8 × 9 m benchmark at the left-path junction: chipped paving with seam
  depth, bevelled broken masonry, a branching tree with buttress roots, leaf sprays,
  ground foliage and fallen stone. Replaced one matching blockout column; preserved
  deterministic forest placement and cleared overlapping coarse shrubs.
- `npm run blender:corner` creates `art/source/hub-corner.blend` and
  `public/models/hub-corner.glb`. The source packs the atlas and retains hidden
  editable authoring objects; unhide them to edit, and save manual work separately.
- Proved full-colour DIFFUSE bake (colour + direct + indirect light, 24 CPU samples),
  UV0, embedded 1024px JPEG and sRGB loading through GLB. `HubCorner` uses an unlit
  material so runtime lighting does not illuminate the baked result twice.
  Fine foliage uses opaque geometry and vertex tinting in a second draw call;
  its shadows are baked into the static surfaces. No realtime shadows added.
- Iteration fixed shrub overlap, leaf atlas artifacts, excessive stone mottling
  and export size. Corner GLB dropped from 3,564,488 to 1,333,884 bytes. Removed
  unused UVs from the untextured blockout export: now 4,444,632 bytes.
- Final corner browser view: 10 draw calls / 56,104 triangles, approximately
  60 FPS in a short live sample at actual DPR 1.25. A previous CPU-busy sample
  triggered adaptive DPR reduction; this is not sustained Iris Xe acceptance.
- All 17 hub segments passed with 100% sampled ground contact. Dedicated corner
  walk covered about 8 m and returned grounded; blocked paths and recovery pass.
  Build/lint pass and final browser navigation has zero application errors.
- Compared `.artifacts/corner-final.png`, `corner-gameplay.png` and
  `hub-phase2-reference.png` against REF4 and surface/forest reference direction.
  Source/export report: `.artifacts/blender/corner-report.json`.
- Review links: `?start=corner` starts beside the benchmark; `?view=corner` is its
  static camera; `?view=reference` shows the whole hub. The default remains roaming.

## September 9 — Phase 2 second session, advanced one day

- Reworked the same corner: variable fractured slabs, narrower joints, sharper
  wall courses and a broken column crown; curved roots, branched leaf clusters,
  sheltered moss patches and 24 fern instances along the shoulders.
- Split the bake into 2048px paving and 1024px architecture atlases. Removed buried
  slab undersides from the bake/export. Grain and directional bark relief are
  baked into colour; no runtime normal maps or realtime shadows were added.
- Warmer sun, cooler sky fill and a new sun direction produce visible canopy
  shadows across the paving. Two 40-sample CPU bakes export through UV0/sRGB.
  Final corner GLB: 2,001,884 bytes; editable packed source: 5,718,856 bytes.
- Browser confirms 24 ferns in one InstancedMesh. Gameplay: 14 draw calls,
  59,318 triangles, 3 textures; static corner: 12 calls / 58,994 triangles.
  A 15-second live sample held 59.8–60.2 FPS on Iris Xe, Medium, actual DPR 1.25,
  at a 1536 × 674 CSS viewport. Earlier loading/busy samples were lower. This
  does not replace the three-minute traversal/thermal acceptance test.
- All 17 hub waypoint segments passed with 100% sampled ground contact.
  Corner walk covered 11.7 m and returned; jump rose 1.60 m and landed.
  Camera pulled to 0.41 m beside the wall and returned to 4 m in open space.
  Blocked routes, four boundary approaches and fall recovery passed. These are
  bounded smoke checks, not exhaustive collision/camera acceptance.
- Build/lint pass; browser reports no application errors (two existing dependency
  warnings). Blender's thumbnail-write warning did not prevent save/export.
- At a 390 × 844 mobile viewport the scene loads, the character is grounded and
  there is no horizontal overflow. Real-phone controls/thermals remain pending.
- Compared REF4 with `.artifacts/hub-sep09-reference.png`, and REF2/REF6 surface
  direction with `corner-sep09-final.png` and `corner-sep09-gameplay.png` in the
  same folder. Route evidence: `.artifacts/hub-routes-sep09.json`.

## September 10 — Phase 2 final production/proof session

- Replaced spear-shaped sprays with rounded overlapping leaves, shaded lower
  layers and an uneven upper crown. Broke the upper wall silhouette, baked moss
  into lower stone faces and added shallow fragments around the sample perimeter.
  Two browser iterations corrected the first pass's flat umbrella silhouette and
  moss patches that no longer followed the eroded wall tops.
- Retained 2K/1K atlases and 24 ferns in one instance batch. Corner GLB is
  1,904,484 bytes; packed editable Blender source is 5,943,158 bytes. Smooth leaf
  normals and shared per-leaf colours reduce duplicate exported vertices.
- Browser filtering is capped at the supported value up to 4x, with a 1x fallback.
  Both maps load as sRGB. Gameplay at the corner: 14 draws / 65,226 triangles;
  static camera: 12 draws / 64,902 triangles. No realtime shadows or extra atlases.
- A completed 180-second production-build keyboard traversal through the corner
  averaged 60.06 FPS from actual animation-frame timestamps on Iris Xe. All 177
  one-second observations were visible, grounded and at DPR 1.25 (Medium); viewport
  1536 × 730 CSS pixels. Counts stayed at 14 draws / 14 geometries / 3 textures.
  This is a corner performance proof, not full-world/phone thermal acceptance.
  The earlier interrupted development-server run is excluded from this result.
- Build and lint pass. All 17 route segments and the corner walk pass with 100%
  sampled grounding. Corner jump rises 1.58 m and lands; camera pulls to 0.39 m by
  the wall and returns to 4 m in open space. Four boundary approaches, the blocked
  path and fall recovery pass. These remain bounded collision checks.
- Production navigation has zero application errors; two existing dependency
  warnings remain. A 390 × 844 viewport loads without horizontal overflow. Real
  phone input and thermal checks stay deferred. Blender MCP setup was untouched;
  the private source file remains ignored and untracked, checked by metadata only.
- Evidence: `.artifacts/corner-sep10-final.png`, `corner-sep10-gameplay.png`,
  `hub-sep10-reference.png`, `hub-routes-sep10.json` and
  `corner-sep10-live-performance.json`. Compare REF4 for hub composition and
  REF2/REF6 for stone surfaces, vegetation masses and lighting.

## September 11 — recovered review/contingency session

- Replaced long paving rows with interlocking irregular cells, narrow joints and
  chipped outlines. Moss follows selected joints and has more distinct vertical
  growth at masonry bases. Removed exposed corners from selected wall/column
  courses while retaining simple collision. Two bake/browser iterations corrected
  the first pass's overly clean stone edges. No new runtime effects or atlas slots.
- Final corner GLB: 2,115,576 bytes; packed source: 5,894,001 bytes. Retained
  2K/1K sRGB atlases, up to 4x filtering, and 24 ferns in one instance batch.
  Gameplay: 14 draw calls / 67,858 triangles / 14 geometries / 3 textures.
- A 60-second production-build keyboard traversal averaged 59.75 FPS on Iris Xe,
  Medium, DPR 1.25, 1536 × 864 CSS pixels. The 59 one-second observations ranged
  from 52.18 to 61.41 FPS; all were visible, grounded and at the same DPR/counts.
  This is a local corner regression sample following September 10's three-minute
  proof, not full-world or real-phone performance acceptance.
- Build/lint pass. All 17 route segments passed with 100% sampled ground contact;
  corner walk/return, blocked route, four boundary approaches and fall recovery
  passed. Jump rose 1.60 m and landed; camera pulled to 0.49 m by the wall and
  returned to 4 m in open space. These remain bounded smoke checks.
- Production browser navigation has zero application errors and the two existing
  dependency warnings. The 390 × 844 viewport loads grounded without horizontal
  overflow; real-phone controls/thermals remain deferred. Blender saved/exported
  successfully despite its nonblocking thumbnail-write warning.
- Compared REF4 and REF2 surface direction with `.artifacts/corner-sep11-final.png`,
  `corner-sep11-gameplay.png` and `hub-sep11-reference.png`. Local diagnostics:
  `hub-routes-sep11.json` and `corner-sep11-live-performance.json` in `.artifacts/`.
- Preserved the pre-existing uncommitted `art/source/hub-blockout.blend` change;
  it is excluded from today's commits. Private material remains ignored and
  untracked, verified using Git metadata only. Blender MCP setup was untouched.

Historical next-step proposal, superseded September 12: the former hub-only plan
put reusable-kit production next. The expanded plan now begins with whole-world
layout, then shared-kit production and technical risk prototypes.

The corner is not final-quality approval or an 80% similarity claim. Largest
remaining visual gaps: paving faces still have simplified relief, moss boundaries
need more organic breakup, leaf lighting is simplified, and the lit corner meets
an undressed hub. Hub/forest dressing is now Phase C; do not multiply unresolved
material/foliage choices across the world before review.

Deployment performance issue: the user reports 60 FPS on ChatGPT Sites versus
15–30 FPS on the supplied Vercel deployment. That Vercel URL redirected automated
inspection to login; build/settings/device parity and root cause remain unverified.
Today's local result does not resolve that report.

Real-phone UX and thermal testing remain
deferred to the end. No Archive gameplay or game insertion has been built.
