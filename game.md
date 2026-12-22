# Pixel koi pond for the portfolio

**2026-12-22 · Portfolio restored after Phase 5** — Keep the Git homepage and its lotus footer. “Feed the koi” replaces the sheep game beside GitHub and × returns to that link. This supersedes the sketchbook footer and miniature invitation described below. The Phase 1–5 screenshot links resolve in the archived copy of this guide alongside its docs/pond folder. The original comparisons describe the earlier redesign.

Replace the five-click sheep game with a quiet pond visitors can open from the homepage. A miniature pixel pond and handwritten **Feed the koi** link lead to `/pond`. Visitors tap the water, watch the koi eat and swim away, then use **×** in the top-right corner to return to the homepage footer.

[Planning brief](https://chatgpt.com/space/page_74014e5397288191a28f4e84fbca5b81) · [Shivansh Tomar’s portfolio](https://shivanshtomar.com/) · [KOI POND section](https://shivanshtomar.com/#pond)

## Start every phase here

1. Read the session handoff below and check the current working tree. Preserve existing edits.
2. Visit the live reference before editing. Enter without sound if prompted, choose **POND** and find **KOI POND** under “a quiet corner”. Tap open water and watch a full feeding cycle.
3. Run `pnpm dev`. Open the [local homepage](http://localhost:3000/) and, once available, the [local pond](http://localhost:3000/pond). Compare both sites at matching phone and desktop widths. Check the portfolio in light and dark themes.
4. Record what the reference does, what our version does, the most important gap for this phase and how to verify the change. If the reference is unavailable, note what remains unverified.
5. Repeat the comparison after the phase. Compare idle swimming, the first ripple, fish gathering and the return to idle. Judge movement across a full cycle since individual fish positions change. Keep the artwork original and preserve intentional sketchbook design choices.
6. Mark the phase complete only after its checks pass. Update the handoff with evidence and the next small task so another session can resume.

## Implementation phases

### 1. Map the starting point

- [x] Inspect the current homepage footer, sheep dialog and both themes. Capture the starting views and record viewport sizes.
- [x] Compare pond proportions, heading size, hint placement, water shading, fish scale and feeding timing. Separate observed details from proposed values.
- [x] Add a pond-specific instruction to `AGENTS.md` linking to `game.md` and [KOI POND](https://shivanshtomar.com/#pond). Tell future sessions to run the comparison above before changing the pond.
- [x] Read the relevant installed guides in `node_modules/next/dist/docs/` before writing code.

**Check** that the comparison identifies the first change and a future session can find both the plan and reference from the repository.

### 2. Connect the homepage preview and game page

- [x] Replace the combined sheep, laptop and lettering in `public/sketchbook/bank.webp` with an original miniature pond illustration. Keep the existing footer footprint in `src/app/sketchbook.css`.
- [x] In `src/components/home/pond-game.tsx`, make the preview and handwritten “Feed the koi” text one keyboard-accessible link to `/pond`.
- [x] Create `src/app/pond/page.tsx`. Keep the game free of the global header, preserve the main content landmark and scope any wider layout to this route.
- [x] Give the top-right × an accessible name and a reliable destination at the homepage invitation, including for visitors who open the pond directly.

**Check** the preview by mouse, touch and keyboard. Test browser Back, direct entry and ×. Verify the footer still fits at narrow widths.

### 3. Set the typography and frame

- [x] Give **KOI POND** original uppercase pixel lettering with square steps and strong contrast. Keep the heading readable by assistive technology.
- [x] Use the portfolio’s Caveat for the invitation and “Tap the water to feed the koi”. Use Inter for controls. Keep the text separate from the artwork so it can resize and wrap.
- [x] Compare letter spacing, line height, margins and frame proportions. Place the hint beside the title where space allows and below it on narrow screens. Reserve space for ×.

**Check** that the title, hint and exit remain visible without overlap or clipping in both themes.

### 4. Paint the pond

- [x] Use a low-resolution Canvas 2D scene inside a React component. Scale it with crisp pixel edges and preserve its proportions.
- [x] Compose shaded green water, lily pads, pink flowers and stones around a clear feeding area. Keep the scene legible within the portfolio’s sketchbook frame.

**Check** the scene at phone and desktop sizes. Compare the balance of open water and plants, pixel size and contrast.

### 5. Animate the koi

- [x] Start with five fish of varied sizes and markings, including white koi with red patches. Give them gentle turns and tail movement.
- [x] Keep fish within the pond and let them turn away from edges naturally. Pause animation when hidden and release animation resources on exit.

**Check** that fish move independently, avoid getting stuck and resume smoothly after switching tabs. Reopen the pond and verify animation speed stays consistent.

### 6. Add feeding

- [x] Scatter four or five pellets near each water tap and draw expanding ripples. Map input to the correct pond position after resizing.
- [x] Let nearby koi turn toward food. Remove each pellet when a fish reaches it. Return to relaxed swimming once the food is gone.
- [x] Support keyboard feeding and reduced motion. Keep play open-ended, without a score, timer or completion screen.

**Check** one tap, repeated taps, edge taps, touch, keyboard activation and reduced motion. Confirm fish can finish feeding and return to idle.

### 7. Review and finish

- [x] Repeat the reference comparison at the original viewport sizes. Address the largest remaining usability or visual gap, then compare again.
- [x] Remove obsolete sheep game code and styles after checking for other uses. Verify the homepage, direct pond visits and exit path in both themes.
- [x] Run `pnpm lint` and `pnpm build`. Record results and any remaining limitations.

**Check** that a visitor can discover the pond, feed the koi and return to the footer on both phone and desktop.

## Session handoff

**Current state** — Phases 6 and 7 complete. The full-screen dialog and /pond share feeding and motion controls.

**Next task** — No planned implementation remains. Optional follow-up is a physical phone check for browser bar resizing.

Append an entry after each phase or partial session. Include the date, phase, work completed, viewport sizes, screenshot locations, checks and results, remaining differences and next task.

### 2026-12-21 · Phase 1 comparison

Compared [KOI POND](https://shivanshtomar.com/#pond) with `pnpm dev` at localhost:3000 in Chrome before editing. Repeated both sizes after updating the local `AGENTS.md` instructions. Git ignores that file. Reviewed the installed Next.js guides on layouts and pages, Server and Client Components, and CSS.

#### Observed

| Viewport in CSS pixels | Live reference | Homepage and sheep game |
| --- | --- | --- |
| 1280 × 900 | [Landscape pond](docs/pond/phase-1/1280-reference-idle.jpg) about 1200 × 644 (1.86:1). Title 141px with 115px line height. A 24px handwritten hint sits to the right. | [Light](docs/pond/phase-1/1280-light.jpg) · [Dark](docs/pond/phase-1/1280-dark.jpg). The illustrated button measures 462 × 322 in split layout. The [dialog](docs/pond/phase-1/1280-light-dialog.jpg) measures 560 × 380. |
| 390 × 844 | [Portrait pond](docs/pond/phase-1/390-reference-idle.jpg) about 346 × 456 (0.76:1). Title 67px with 55px line height. The same 24px hint wraps below it. | [Light](docs/pond/phase-1/390-light.jpg) · [Dark](docs/pond/phase-1/390-dark.jpg). The button measures 242 × 168. The [dialog](docs/pond/phase-1/390-dark-dialog.jpg) measures 334 × 380. |

The reference leaves the center open. Green water shifts from deep teal at lower left to pale green at upper right. Lily pads, stones and pink flowers frame the edges. White tails and red patches stand out in motion. Large koi look roughly one fifth of the pond width on desktop and closer to one third on the phone, including tails. These are visual estimates.

After entering without sound, use POND on desktop or scroll to “a quiet corner” on mobile. Tap clear water around 32% across and 29% down, avoiding fish. A direct fish hit scattered the group. On open water, independent swimming gave way to [small rings](docs/pond/phase-1/1280-reference-120.jpg) in the first sample, [approaching fish](docs/pond/phase-1/1280-reference-1600.jpg) around 1–2 seconds and a [cluster](docs/pond/phase-1/390-reference-3000.jpg) around 3–5 seconds. Fish spread out around 8–13 seconds and [resumed cruising](docs/pond/phase-1/1280-reference-13000.jpg). The repeat showed the same sequence. [All captures](docs/pond/phase-1/) use viewport width first and approximate milliseconds after input for timed frames.

Locally, “play with me” shares the sheep and laptop artwork in `bank.webp`. The adjoining watercolor strip is decorative. Dark mode darkens the illustration while the dialog stays pale blue. The handwritten catch counter sits above a moving sheep. Five catches, Play again resetting to zero and × closing the dialog passed at both widths in both themes. There is no pond title, feeding interaction or local `/pond` route yet.

#### Proposed first change and check

Keep the footer footprint. Give the footer in `home-presentation.tsx` a stable anchor such as `id="pond"`. Replace the modal trigger in `pond-game.tsx` with one link containing an original miniature pond and live “Feed the koi” text. Add `src/app/pond/page.tsx` with `main#main`, suppress the header for this route in `site-header.tsx` and link × to `/#pond`. Five fish and four or five pellets are design proposals. Use the timing above as a visual guide.

Verify mouse, touch and keyboard entry, Back, direct entry and × at both sizes and themes. Compare against the footer captures for clipping or displacement. Later, compose for both landscape and portrait so the phone keeps a usable feeding area.

### 2026-12-21 · Phase 2 navigation

Compared the live [KOI POND](https://shivanshtomar.com/#pond) before editing and again after connecting the route. Chrome at 1280 × 900 and 390 × 844 showed an early ripple, fish gathering by about 3 seconds and wider cruising by 13 seconds. [Phase 2 captures](docs/pond/phase-2/) start with viewport width. Reference files use before/after and idle or approximate milliseconds after input. Local files use theme and before/after/pond.

The old sheep button launched a dialog. The new watercolor and live Caveat label share one link with id="pond". Its footprint stayed 462 × 322 on desktop and 242 × 168 on mobile. The route uses the standard shell, one main#main and no global header. Both links use document navigation because cached routes left a second #main and the hidden homepage changed the pond width. The 48 × 48 exit targets /#pond even after direct entry.

Passed in light and dark at both sizes with desktop mouse, emulated phone touch, keyboard Enter, Back, direct entry and ×. No horizontal overflow. The page temporarily repeats the static illustration. Next, set the responsive KOI POND heading and frame with space for the exit. Pixel scenery, swimming and feeding remain for Phases 4–6.

### 2026-12-21 · Phase 3 typography and frame

Compared the live [KOI POND](https://shivanshtomar.com/#pond), homepage and /pond before and after editing in Chrome. The [captures](docs/pond/phase-3/) use viewport width first. The feed series shows the reference at idle and approximate milliseconds after input. Tapping open water 26% across and 52% down produced a ripple, gathering by 1.8–3.5 seconds and dispersed swimming by 13 seconds. Tapping near fish sometimes scattered them instead.

The old 30px Inter heading had no hint. The reference lists Jersey 10 first with 0.01em tracking. Its title boxes measured 426 × 115 and 203 × 55, including line height. Our original SVG uses one grid unit between letters and four between words. The visible letters measure 432 × 69 at 1280 × 900 and 208 × 33 at 390 × 844. The shorter Caveat hint uses 24px type with 30px line height beside or below the title. The reference uses 24px/36px.

Desktop margins are 40px with a 1200 × 644 outer frame. Phone margins are 20px with a 350 × 461 frame, close to the reference’s 346 × 456 canvas. The existing Caveat invitation stayed 462 × 322 and 242 × 168 respectively.

Light and dark passed at both sizes. Checked 11 widths from 320 to 1440px for overlap and horizontal overflow, one accessible KOI POND heading and the 48px Inter exit returning to /#pond. pnpm lint passed. The phone crops the temporary watercolor. Replace the frame pseudo-element with a canvas in Phase 4 and compose each orientation separately. Swimming and feeding remain for Phases 5–6.

### 2026-12-21 · Phase 4 scenery

Compared the live [KOI POND](https://shivanshtomar.com/#pond) with the homepage and /pond before and after editing at 1280 × 900 and 390 × 844. [Chrome captures](docs/pond/phase-4/) start with width and before/after. Local names include theme and route. Reference names show idle or approximate milliseconds since input. Open-water taps produced early rings, gathering at 1.7–3.5 seconds and dispersed swimming by 13 seconds. The second phone pass scattered the koi. The retry at 26% across and 29% down shows feeding.

The homepage keeps its watercolor invitation. The enlarged watercolor on /pond cropped the koi on phones and filled the center. The original Canvas 2D scene now frames open water with shaded pads, pink flowers, reeds and stones. It leaves more water along the edges than the reference. Landscape uses 300 × 161 pixels displayed at 1196 × 640. Portrait uses 138 × 182 displayed at 346 × 457. The roughly 4px and 2.5px steps stay crisp and the same green palette keeps its contrast against both themes.

Light and dark passed at both sizes. Resized through 390 × 844, 844 × 390, 320 × 670, 1280 × 900 and back to phone with a painted canvas and no horizontal overflow. Lint and TypeScript passed. The local scene is static. Next, cache the scenery and draw five independently swimming koi over it. Leave feeding and ripples for Phase 6.

### 2026-12-22 · Phase 5 swimming

Compared the live [KOI POND](https://shivanshtomar.com/#pond), homepage and /pond in Chrome before and after editing at 1280 × 900 and 390 × 844. The [captures](docs/pond/phase-5/) use width and before/after. Reference frames use idle or approximate milliseconds after input. Local frames use theme and route or swim plus elapsed milliseconds.

Tapping open water 31% across and 40% down showed a small ring, gathering at 1.8–3.5 seconds and dispersed swimming by 13 seconds on both passes. Our homepage kept its watercolor invitation in light and dark. The empty local pond now has five koi with different markings, speeds and tail beats. Compare [desktop](docs/pond/phase-5/1280-after-lightpond.jpg) and [phone](docs/pond/phase-5/390-after-darkpond.jpg). They sometimes cross, especially on phones. They continue cruising through taps.

After a tail tip crossed the edge in simulation, increased turning room by fish size. Repeated 50 simulated minutes per layout with 50ms steps, checking painted pixels every half second. All sampled pixels stayed in bounds and all fish kept changing targets. In Chrome, the draw count held at 347 across a hidden tab interval and resumed at that count. Two exits and reopens produced 291 and 289 draws over two seconds versus 291 initially. Lint and TypeScript passed.

Next, add four or five pellets and expanding rings at the input position. Check the mapping after resizing before steering fish toward food. Feeding, keyboard input and reduced motion remain for Phase 6.

### 2026-12-22 · Restore the portfolio

Restored the portfolio from Git while retaining the standalone Phase 5 pond. Rechecked the live feeding cycle and the local homepage and pond at 1280 × 900 and 390 × 844 in light and dark. Mouse and touch entry passed and × returns with the invitation fully visible. The local koi still swim without feeding. Temporary Chrome captures use pond-check/p5-*-restored-* in the local temp directory. Continue with Phase 6 on /pond only.

### 2026-12-22 · In-place pond

The homepage now opens the pond over a dimmed, blurred portfolio. Direct /pond visits share the same view. The visible title is gone and the bottom-centered hint uses Pixelify Sans. This supersedes the title and navigation guidance above. Keep the accessible pond name and use the shared canvas for Phase 6.

Compared the reference cycle with the restored homepage and direct pond at 1280 × 900 and 390 × 844 before and after the change. The reference still gathers and disperses while local fish cruise independently. Checked both themes, touch, mouse, ×, Escape, focus return and direct entry. Lint and TypeScript passed. Temporary Chrome captures are in pond-check under the local temp directory with restored and modal in the filenames.

### 2026-12-22 · Full viewport

The homepage dialog and direct /pond now fill the visible browser area with water, without the surrounding green background or rounded frame. The canvas adapts its resolution to preserve square pixels. Compared the live feeding cycle and local idle swimming at 1280 × 900 and 390 × 844 in both themes, before and after. Verified edge-to-edge coverage, × and Escape. Also resized /pond to 844 × 390 and 768 × 1024. Temporary captures use pond-check/p5-*-full-* in the local temp directory. Continue with Phase 6 using the current canvas dimensions.

### 2026-12-22 · Phase 6 feeding

Compared the [live pond](https://shivanshtomar.com/#pond) before editing and after feeding at 1280 × 900 and 390 × 844 in Chrome. The reference showed rings almost immediately, a cluster around 3.5 seconds and wider swimming by 13 seconds. The local koi initially ignored input. [Captures](docs/pond/finish/) use before, phase6 or phase7, then width, theme and view or ref/feed and approximate milliseconds after input.

Each activation scatters five pellets among three nearby koi. Rings start at the tap. Food stays slightly inside the bank to leave turning room. Enter and Space feed at center. Reduced motion skips rings and idle swimming. Only koi with food move, and drawing stops once they finish. Resize keeps pending food proportional and resets swimming positions as in Phase 5.

Mouse and emulated touch passed in both layouts. Two opposite corner taps produced ten pellets. After resizing to phone, a tap at 25% across and 75% down produced a ring at the expected height and raised the count to fifteen. All cleared and idle drawing continued. In 450 simulated rounds across three aspect ratios (including four consecutive scatters), every queue emptied. The next issue was keyboard entry leaving focus on the dialog instead of the water.

### 2026-12-22 · Phase 7 review

Rechecked the Phase 6 comparison and repeated both cycles after the keyboard fix. The [final feeding sequence](docs/pond/finish/contact.jpg) shows 1280 × 900 and 390 × 844 at roughly 150 ms, 3.5 s and 13 s. Compare the [desktop reference](docs/pond/finish/phase7-1280-ref3500.jpg) and [phone reference](docs/pond/finish/phase7-390-ref3500.jpg). Both ponds showed ripples, gathering and dispersal. Our full-screen pond keeps five fish and treats every tap as feeding, including taps on fish.

The homepage dialog now opens with its controls mounted. Keyboard entry focuses the water and shows the Enter/Space hint. Verified both keys, paused reduced-motion drawing after feeding, Escape and focus return. Checked the homepage invitation, dialog feeding, direct /pond and × back to /#pond in light and dark at both sizes. The invitation was visible on return. Mobile checks used Chrome touch emulation.

Removed the unused sheep animation and dialog rules after searching for consumers. Kept the separate lotus footer. pnpm lint, pnpm build (17 static pages) and git diff --check passed. No further planned phases.

### 2026-12-22 · Phase 7 resize follow-up

Repeated the live and local feeding comparisons [before](docs/pond/review/before.jpg) and [after](docs/pond/review/after.jpg). The first four rows pair reference and local views at 1280 × 900 and 390 × 844. Columns show idle, roughly 150 ms, 3.5 s and 13 s. Both ponds showed rings and gathering, with timing varying under load. Local fish spread out again by the final sample after the fix.

Shrinking the phone viewport to 390 × 760 mid-feed [reset the fish and erased the ripple](docs/pond/review/before-390lightpost.jpg). Resizing within one orientation now preserves the school and rescales active ripples and food. Compare [before shrinking](docs/pond/review/after-390lightpre.jpg), [during feeding](docs/pond/review/after-390lightpost.jpg) and [after restoring the height](docs/pond/review/after-390lightrestored.jpg). Switching orientation still starts the fish in the new layout.

Checked the homepage dialog, keyboard focus, Escape, direct /pond and × return to the visible invitation in light and dark at both sizes. No sheep references remain in src or public. pnpm lint, pnpm build (17 static pages) and git diff --check passed. Chrome emulated touch and viewport changes. The remaining optional check is to repeat the height change on a physical phone.
