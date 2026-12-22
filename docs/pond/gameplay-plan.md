# Koi pond gameplay plan

**The moment to aim for** — Tap a quiet patch of water. Five crumbs spread across the surface. A small gold koi turns first, two larger fish sweep in from different sides, and a few more follow. The last bite leaves a tiny ring. One fish makes a final pass as the others glide away. A school of minnows slips back out from under a lily pad.

Use [Shivansh Tomar’s pond](https://shivanshtomar.com/#pond) for the rhythm of feeding and [Nagomi](https://nagomi-blue.vercel.app/) for the impression of looking through clear water. Keep our full-screen pixel art and shared game canvas. All work below concerns play inside the water.

## What the comparison showed

| Detail | Shivansh | Nagomi | Current game |
| --- | --- | --- | --- |
| Population | About nine distinguishable koi in a desktop view, with a wide range of lengths. Some pass under leaves. | The counter showed 14 koi. Separate schools of tiny blue, yellow and pink fish moved near the banks. | Five koi. Even the smallest is 65% of the longest. Much of the tall phone view can look empty. |
| Tap | Open water produces crumbs and expanding rings. A direct hit can send fish darting away. | A visible surface disturbance draws a group. With the pointer left still, several fish were still circling near the spot at 13 seconds. | Every tap distributes five pellets among three fish. The evenly spaced drops look like a pentagon. |
| Movement | Large bends through the body, tapered tails, staggered approaches and small surface rings near moving fish. The group breaks up again. | Fish sweep through the gathering point at different depths. The small schools move independently. | A flexible spine already follows the head. The fish can stack on the approach, then pick unrelated destinations immediately after eating. |
| Depth | Bright white fins, shadowed bodies, some muted fish, green water and substantial cover along the banks. | Moving light patterns on the bottom, offset shadows, translucent water, dark pads above the fish and tiny plants along the edge. | A single cached backdrop contains the pads and highlights. Tails can draw over a pad. Fish lack cast shadows and stay equally bright. |

These are observations of the rendered games. The other sites’ internal steering rules and exact population settings are unknown. The counts and timings below are proposed starting values for our game.

## What should happen after one tap

| Time from tap | What the player should see |
| --- | --- |
| First frame to 0.3 s | A ring starts at the finger. Five small, irregularly spaced crumbs drift a short distance apart. Keep them visible against bright and dark water. |
| 0.3–2 s | Nearby fish turn first. Others notice at different times. The first fish glides into a bite while one or two distant koi continue cruising. |
| 2–5 s | Three or four fish take bites. One or two more swim past the edge of the group. A crumb disappears at a mouth and a small broken ring appears there. |
| After the last bite | Give each interested koi 0.8–2.5 seconds for a slow curved pass. Vary direction, radius and departure time. Let some leave immediately. |
| 8–13 s | The school has spread back into open water. Keeping the pointer still has no further effect. A new tap starts a new event. |

Treat these as visual checkpoints for a typical open-water tap. Let swimming distance determine arrival. The live reference slowed during this session. The [earlier paired captures](review/after.jpg) show the faster cycle used for these targets.

## Implementation order

### 1. Make the existing five fish convincing

Start in [koi.ts](../../src/app/pond/koi.ts) and [pond-canvas.tsx](../../src/app/pond/pond-canvas.tsx). Keep the current fish count for this comparison.

- Keep five pellets per water tap. Vary angle and radius, leave a minimum gap, and ease them outward. Keep the first ring exactly at the tap. Slide edge drops toward the nearest reachable open water.
- Store pellets by feeding spot. Let a fish reserve one reachable pellet at a time, using distance and turning angle. Release a claim when a fish darts away. Reassign abandoned food so repeated taps in opposite corners can both finish.
- Separate interest from eating. Fish without a claim can approach a point just outside the food, then peel away. Give each arriving fish a different approach angle. Steer gently away from nearby heads and shoulders, easing that force close to a claimed pellet.
- Ease between cruising, accelerating, braking for a bite and gliding away. Send a stronger bend down the existing spine during a turn. Let the tail settle during a glide. Give small fish quicker beats and large fish wider arcs.
- On a clear hit to a visible head or torso, give that koi a brief escape burst with a small wake. Let immediate neighbors turn away. Keep fins, tails, covered fish and minnows out of the hit area. Leave keyboard activation as center feeding.

**Check** that one tap produces distinct approaches, readable bites and staggered exits. Two taps on opposite sides must leave no stranded pellets. A direct body tap should feel different from a near miss.

### 2. Fill the pond without crowding the center

| Starting layout | Large koi | Medium koi | Small koi | Tiny fish |
| --- | ---: | ---: | ---: | --- |
| Desktop | 2 | 4 | 3 | Two schools of 6–8 |
| Phone portrait | 2 | 3 | 2 | Two schools of 4–5 |

Keep the longest fish near its present length. Try medium koi at 65–80% of that length and small koi at 40–55%. Preserve the recognizable white and vermilion pair. Mix in a gold koi, a dark-backed fish and asymmetric tricolors. Vary markings once at spawn so each fish stays recognizable.

Place fish in staggered starting lanes with turning room. Keep 5–6 interested koi on desktop and 4–5 on phones for a typical single tap. Bring the tiny schools in during step 4. If the pond feels crowded, reduce the number of followers before shrinking the large koi.

**Resize check** — The current resize code copies food by fish index. Changing from nine fish to seven would leave missing destinations. Keep food in pond coordinates, preserve the existing school during browser-bar resizes and reassign claims after orientation changes.

### 3. Give the water depth

Split [paint-pond.ts](../../src/app/pond/paint-pond.ts) into cached bottom and foreground layers. Draw the following from back to front.

1. **Lake bed.** Keep the deep teal lower left and brighten the upper right toward clear jade. Break up the repeating texture with broad shallow shelves, submerged pebbles and darker pockets near the banks.
2. **Sunlight.** Add faint, slowly shifting lines of refracted light, strongest in the shallows. Leave a quieter pool in the middle so crumbs remain easy to find.
3. **Shadows and fish.** Cast soft offset silhouettes toward the lower left. Tint deeper fish toward the water color. Let feeding fish brighten as they rise. Add restrained back highlights, translucent fin edges and a forked tail that flexes through turns.
4. **Surface.** Add short wakes on acceleration, a tiny ring at a bite and fading broken arcs after a tap. Use the strongest contrast for the food. Avoid continuous bright rings around every swimmer.
5. **Floating cover.** Draw pads and flowers last so fish can disappear partly under them. Add a few small duckweed clusters beside larger leaves. Use the same cover mask for hit testing and pellet placement.

**Check** with a stationary view. A koi should pass under a leaf, cross a lit patch and rise to eat without losing its identity. Pause on a feeding frame and verify that every remaining pellet is easy to locate.

### 4. Add tiny schools and tune the drawing cost

Give each school a wandering center near cover. Let the tiny fish loosely align, keep a little distance from each other and briefly split around a fast koi or tap. Reform after the disturbance. Use a few dim blue-green or warm gold pixels per fish, a short tail flick and no pellet claims. Avoid pellet-colored dots without visible tails.

At 1280 × 900 the local drawing grid was 240 × 169, about 5.3 CSS pixels per cell. Nagomi used 480 × 270 over a 1280 × 720 water area, about 2.7 pixels per cell. **Try a 2× drawing grid for fine details** while retaining the current simulation coordinates and on-screen fish lengths. Compare this against the current grid before adopting it. Doubling simulation coordinates alone would change speed, turning room and tap mapping.

Cache static layers, update light patterns at a lower rate and measure frame time during a busy feed. If needed, simplify the light patterns first. Preserve the hidden-tab pause and reduced-motion behavior. With reduced motion, skip ambient movement, wakes and lingering, and stop drawing once the food clears.

## Baseline and acceptance

On 2026-12-22, Chrome comparisons used 1280 × 900 and 390 × 844. Both local entry points were checked in light and dark. Phone checks used a resized Chrome viewport. The live sites were assessed visually. The following local timings come from the current swimming code.

| Simulation | Median first bite | Median final bite | Typical peak number of heads near food |
| --- | ---: | ---: | ---: |
| Landscape, 240 × 169 | 1.35 s | 3.17 s | 3 |
| Portrait, 138 × 299 | 1.48 s | 3.35 s | 3 |

For each layout, 100 trials ran at 60 steps per second with 5–25 seconds of idle swimming before one tap at 32% across and 41% down. The peak counts heads within 24 simulation units during the first six seconds or until the food cleared, whichever came later. The portrait simulation used the ideal rounded size. Chrome reported 138 × 298 with fractional CSS sizing.

Repeat the same tap before and after each step. Compare idle, the first ring, approach, peak gathering and dispersal. Also test a body tap, an edge tap, two opposite taps, rapid taps, resizing during a feed, keyboard input and reduced motion. Check both the homepage game and direct `/pond` at both sizes and themes. Verify touch and frame pacing on a physical phone before final tuning.

**First review** — Watch the five-fish version after step 1 beside the current one. Look for mouths reaching separate crumbs and a brief, loose search after the last bite. Once that reads clearly, increase the population.
