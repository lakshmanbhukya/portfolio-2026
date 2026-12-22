# Koi pond gameplay polish

**Goal** — Make the pond feel like a place where fish live. A tap drops four tiny pieces of food, nearby koi turn and surface, more fish gather from different directions, and the group gradually swims away. Sunlight travels across a visible lake bed, a fish passes through its own shadow, and smaller fish weave through the plants in the background.

Use the feeding rhythm, large expressive koi and surface reactions from [Shivansh Tomar’s pond](https://shivanshtomar.com/#pond). Use [Nagomi](https://nagomi-blue.vercel.app/) as a reference for transparent water, lighting, separate shadows and small schools. Develop our own pixel artwork and motion on the existing full-screen canvas.

This is the next phase after the four completed steps of the [gameplay plan](gameplay-plan.md). It covers the water and everything animated within it.

## 1. What is still missing

The references were viewed live in the existing Chrome tabs on December 22, 2026. The desktop views were approximately 1536 × 768. The local pond was also viewed at 390 × 844. The earlier [step 4 comparison](review/gameplay-4.jpg) and [paired desktop and phone sequence](review/after.jpg) supplement the fresh observations. The creator’s live animation advanced slowly during this review, so use the earlier recorded cycle as the timing reference.

| Area | Shivansh | Nagomi | Our game now | Priority |
| --- | --- | --- | --- | --- |
| Feeding | A few pale golden crumbs, expanding dotted rings, fish bend toward food from different directions. They spread out again. | The fish cluster near a point and continue to circle. A surface ripple anchors the interaction. | Five dark-outlined square pellets, three assigned eaters and up to two nearby visitors. The food is sometimes finished before the whole group reaches it. | Very high |
| Koi movement | Slender bodies visibly bend, with broad white tails and side fins. Curves tighten during feeding. Individual fish leave small water disturbances. | A mixture of quick small fish and slower large koi. The depth and the moving shadows give each fish more physical presence. | The animated spine works. The sharply forked tails and fixed side-fin shapes sometimes look rigid, and several bodies overlap during gathering. | Very high |
| Population | Several prominent adults and smaller koi, with some hidden under lily pads. | The live counter showed 14 koi and multiple schools of tiny colorful fish. | Nine koi in landscape and seven in portrait, with two schools of seven or five minnows. A tall phone view still has long quiet stretches between fish. | High |
| Water | Dark teal to jade, large irregular pools of shade, dithered texture and open water. | Shallow turquoise water with moving, thin, interconnected light patterns across the visible bottom. | The bed uses a strong teal gradient with broad repeated dither patches. Fine refracted light is present but faint and concentrated in the upper right. | Very high |
| Shadows and depth | Koi become muted under water or leaves. | Distinct fish-shaped shadows are separated from the fish bodies, and pads also cast shadows. | Koi tint changes with depth. All koi currently share the composite shadow offset and blur, which makes them look close to the same plane. | High |
| Small life and vegetation | Large recognizable leaves and pink flowers, stones and reeds. | Dense but irregular patches of duckweed, colorful tiny fish, and large dark pads with visible veins. | The original border plants are static and there are only a few sparse duckweed marks. The small fish sometimes look like thin dashes. | High |

The observations describe rendered behavior. Nagomi is a procedural koi simulation. The exact steering, attraction and rendering algorithms used by either site were not established in this review. The proposed techniques below are independent implementations.

## 2. Recommended feeding experience

Start with four pieces per tap as requested. Compare visually with the existing five-piece scatter, since the original reference shows a small handful and the exact number could not be confirmed consistently.

| Phase | Target experience |
| --- | --- |
| 0–0.15 s | A soft surface ring starts exactly at the tap. Four irregular golden crumbs pop into a loose cluster and drift apart. |
| 0.15–1.5 s | The closest eligible koi turns immediately. Other nearby koi notice at staggered times. A small fast koi may reach the food before a large one. |
| 1.5–5 s | Fish approach from multiple sides. Mouths reach individual pellets, the pellet disappears and a tiny broken ring marks the bite. A few non-eaters circle outside the cluster. |
| After the last bite | One or two koi linger for a short second pass. Others slowly dive or peel away along broad curves. |
| 8–13 s | The pond returns to distributed idle swimming. A fresh tap starts another feeding event. |

These times are target visual checkpoints for a typical tap in open water. Arrival varies with fish position and size.

### A. Make the gathering feel alive

Work in [koi.ts](../../src/app/pond/koi.ts) and [pond-canvas.tsx](../../src/app/pond/pond-canvas.tsx). Build on the current pellet claim and visitor logic.

- Give each feeding spot a short-lived attraction field. The field is strongest while crumbs remain, followed by a 1–3 second decaying search. Let nearby unclaimed fish notice it intermittently by distance and heading. Use independent awareness delays so the fish do not turn in unison.
- Select approach lanes around the cluster by the current positions of fish and their sizes. Retain one active claim per eater. Let 3–4 koi eat in a typical drop and 2–3 others investigate outside the feeding area. Reserve a few fish for independent swimming.
- Separate heads and shoulders before the approach. Allow brief natural overlap when depth differs. Increase separation and choose a clear tangent when leaving the feeding point. Avoid several fish taking the same exit through the center.
- Give a fish a small forward coast and a slight braking motion at its bite. Make the mouth briefly open and close. Place the bite ring at the mouth as it reaches each piece of food.
- Draw crumbs at half-cell resolution. Try a 1–1.5 simulation-unit speck with pale amber fill and a subtle darker edge. Keep enough contrast to locate all four pieces. Test the distribution against pad shadows and bright shallows. Keep the initial scattering and edge relocation close to the tap.
- Retain the existing body-tap escape reaction. Add two short wake arcs behind a startled fish, reduce the reaction of distant fish and permit them to resume feeding afterward.
- Prefer attraction anchored to a tap or active food. A stationary pointer should not keep the entire school in one place indefinitely. A future optional pointer-follow experiment can be evaluated independently if wanted.

**Acceptance** — Four crumbs clear without a stranded claimant. Median first bite remains around one second, median final bite around 3–5 seconds, with roughly 4–6 koi visibly interested. Most fish have dispersed by 13 seconds. Run the original 100-trial comparison and the 270 stress trials with multiple spots and scares.

### B. Broaden the population and movement

Start after feeding separation is working. Test these proposed populations against the current nine/seven baseline.

| Layout | Adult koi | Medium koi | Juvenile koi | Total koi | Tiny fish |
| --- | ---: | ---: | ---: | ---: | ---: |
| Landscape | 3 | 5 | 4 | 12 | 3 schools × 6–8 |
| Portrait | 2 | 4 | 3–4 | 9–10 | 3 schools × 4–5 |

Try 14 koi on large desktop water as a second candidate. Choose the count according to useful water area and body length. Aim for a large adult, medium fish around 65–80% of its length and juveniles around 35–50%, with distinct silhouettes at every size.

- Replace fixed nine/seven spawn tables with size-aware starting positions that leave turning room. Vary initial direction and depth. Use more of the portrait height and place juveniles in the quieter stretches of water.
- Keep a calm white-and-red pair as focal fish, introduce an all-gold koi, a pale silver koi and varied red/black/cream markings. Let patterns stay attached to the body as it bends. Avoid merely duplicating existing adults.
- Use the existing trailing spine to create a stronger traveling bend toward the tail. Vary beat amplitude with acceleration, then let it soften while gliding. Adults move with slower, wider turns. Juveniles have quicker shorter bursts.
- Use local steering from edge clearance, nearby fish and interest in food to avoid abrupt target switches. Give each fish its own rhythm of cruising, coasting and turning. Evaluate separation between body segments as well as heads during tight turns.
- Replace fixed triangular side fins with flexible, slightly rounded pectoral fins. Give each fin its own phase, fold during acceleration and spread during braking. Render one broad tapering tail and layered translucent fin edges. Small original details such as eyes, gill shading, subtle dorsal highlights and asymmetrical patches should remain legible at phone size.

**Acceptance** — The large koi remain visually prominent. Fish occupy both ends of the portrait pond at idle, and a single feeding spot still leaves room to turn. No sustained interpenetration, full-body clipping at edges or tail snapping through turns. Record 10-second idle and feeding clips for comparison.

## 3. Visible lake depth and more natural water

### C. Improve lighting, depth and shadows

Use [paint-pond.ts](../../src/app/pond/paint-pond.ts) for the bed and underwater light, and [pond-canvas.tsx](../../src/app/pond/pond-canvas.tsx) for order and compositing.

1. **Pond bed.** Retain a deep jade and teal region and introduce a brighter turquoise shallow shelf. Use irregular contours and faint textured sand, smaller organic pebbles, submerged leaf fragments and shaded bank pockets. Reduce the conspicuous repeated dither pattern so it contributes texture without hiding the bottom.
2. **Caustics.** Generate a fine, irregular network of light using an independently animated procedural cell or wave field. Let lines stretch, merge and travel slowly through the shallows. Add a second quieter scale of lines. Try roughly 1–2 output pixels in width at the 2× grid and 6–18% opacity, brightest in sunlit water and almost absent in the deep region. Keep dark, quiet water between highlights.
3. **Shadows.** Draw a fish-shaped bottom shadow for each koi before drawing any fish body. Use a consistent light direction and vary shadow offset, softness and opacity with depth and the distance to the bed. A near-surface fish in shallow water should show a visible gap between its body and shadow. A fish deeper down should be more water-tinted. Apply lighter, more distant shadows to selected floating leaves too.
4. **Fish body.** Modulate each fish’s palette according to swimming depth and local illumination. Use richer tones on the back, off-white fins and a subtle light glint on the sunward edge. Ease the depth change during feeding and fade gently back to cruising depth after the last bite.
5. **Underwater light over fish.** Use a faint shared light pattern over nearby fish backs as they cross shallows. Keep identifying markings and eyes readable. Render below surface effects and foreground plants.
6. **Surface.** Keep the tap ring stronger than ambient motion. Add small broken concentric ripples and faint short wakes on occasional natural surface turns, feeding and escape bursts. Let the lines expand, lose contrast and break up with age. Use the finer drawing grid for delicate arcs.

The intended result is a visible separation of bottom, submerged fish and surface. The current global shadow style and limited light field are the first areas to replace.

**Acceptance** — In a still frame, the viewer can distinguish a fish, its displaced shadow, underwater light and a floating pad. In motion, the light changes independently of fish direction and depth. At least one fish passage demonstrates all four states without a hard color or shadow pop. Test food visibility on the brightest and darkest water.

### D. Enrich the banks and tiny fish

- Add irregular patches of individually sized duckweed near selected leaves and reeds. Draw a few darker submerged stems. Vary leaf notch, angle, vein lengths and green tones. Build different original flower variations, including small buds and a few single petals.
- Give selected floating elements a slight periodic drift or bob, using separately cached sprites. Keep stone banks steady. Make the physical cover mask track moving leaves while keeping translucent shadows out of the solid hit mask.
- Add a third small school with rose/coral or muted silver fish, beside the existing blue and gold schools. Try 4–6 output pixels per body including a visibly forked or flicking tail, plus a bright back pixel. Make bodies slightly wider and shorter than the present dashes. Use subdued coloration at depth.
- Give each school a broader wandering territory, including occasional excursions from cover into open water. Combine the current cohesion, velocity alignment and separation with a moving school center. A sudden tap or passing fast koi temporarily breaks the group into smaller clusters. The school slowly reforms. Keep tiny fish independent of food reservations.
- Place a few tiny drifting underwater specks near sheltered areas. They should move slowly and have a different color and silhouette from edible crumbs.

**Acceptance** — Tiny fish are recognizable as fish, move as independent schools and visibly react to nearby taps. The banks feel lush while the middle remains available for swimming and feeding. Check that floating vegetation never hides food or blocks valid input.

## 4. Rendering quality and performance

The current output already uses a 2× canvas, but the main koi and scenery canvases are still rendered at the original simulation grid. Minnows benefit from the finer composite more than the adult koi.

- Keep the simulation grid and hit detection independent of the display grid. Prototype adult silhouettes and fin details at 2× resolution. Scale the static art and surface details selectively where the additional resolution is visible.
- Choose one consistent pixel size for finished artwork, avoiding unintended blurry resampling. Use pre-rendered body details or polygon fills where possible to replace repeated per-cell painting. Keep integer pixel snapping in the output grid only, preserving fractional simulation positions.
- Cache original bank sprites and static bed imagery. Animate caustics at a lower rate, then interpolate or composite them with the fish and water effects. Profile individual drawing costs before adding more fish. Use a spatial grid for neighbor searches if population increases make the current direct comparisons expensive.
- Consider limiting caustic resolution or updates on slower devices. Aim for 60 fps on representative desktop and capable phones, with a stable 30 fps fallback on slower phones. Avoid scaling physics speed with frame rate and keep the existing hidden-tab pause, reduced-motion support and clean resource teardown.

**Acceptance** — Measure frame intervals during idle and five overlapping feed events at 1280 × 900, 390 × 844 and a wide mobile orientation. Record median and 95th-percentile frame intervals. Check on a physical phone when available before raising display detail or the default fish count further.

## 5. Order of work and review gates

| Phase | Work | Review gate |
| --- | --- | --- |
| 5.1 | Food size, count, attraction, separate approaches, bite and departure motion | A complete feeding cycle feels like the creator’s pond. Measure first/last bite, peak attendance and dispersal. |
| 5.2 | Flexible koi anatomy, swimming and population trials | Select 12 versus 14 koi on desktop and 9 versus 10 in portrait based on motion and density. |
| 5.3 | Transparent lake bed, caustics, individual shadows and surface wakes | Compare idle and feeding frames with Nagomi, checking separate depth layers and visible food. |
| 5.4 | Varied floating plants and expanded tiny fish behavior | Watch 20–30 seconds of idle movement and the school response to a tap. |
| 5.5 | Drawing resolution, profiling and final adjustment | Verify the whole experience at wide and phone sizes, and settle on the most convincing detail level within the frame budget. |

Before implementing each phase, follow [the repository’s pond comparison routine](../../game.md#start-every-phase-here). Use matching 1280 × 900 and 390 × 844 viewports for both references and both local game entry points. Compare at idle, approximately 0.15 s, 1.7 s, 3.5 s, 6 s and 13 s after a tap. Repeat center, edge, fish-body and rapid opposite-side taps. Test orientation changes during feeding, keyboard input, and reduced motion. Verify both local themes, run lint and build, record performance and update the session handoff.

The first implementation task is phase 5.1. Review the feeding feel independently before increasing the population or changing the water artwork.
