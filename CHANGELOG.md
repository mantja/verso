# Verso — development diary

## 0.49.3 · 2026-12-05 · Askeleet pysyvät maalla

Restore only positions on horizontal or vertical edges with land at both endpoints. Rounding alone accepted malformed positions extending into water or between diagonal tiles. Invalid coordinates reset only that resident to home; valid walking positions, time, trees and events remain intact. Save schema remains v3.

Validation: npm ci, 58 tests, build, direct-public deployment dry-run and diff check. Regression checks cover shoreline and diagonal corruption with preservation of unaffected data. No interactive UI or layout changes; no browser inspection performed. Production verification reported separately.

## 0.49.2 · 2026-12-04 · Askel jatkuu samaan suuntaan

Persist the next walking tile so restoring a resident between tiles does not send them backwards to the rounded tile. Optional v3 data preserves older saves; invalid or non-adjacent waypoints are ignored. No interface or hosting changes.

Validation: npm ci, 57 tests, deployment dry-run, build and diff check. Regression coverage compares uninterrupted and restored walking and rejects malformed waypoints. Production verification is reported separately.

## 0.49.1 · 2026-12-03 · Takaisin maiseman äärelle

Escape now dismisses the weather note after keyboard focus moves to another control. Previously its key handler only worked inside the disclosure. Focus remains on the current outside control, or returns to the summary when inside. This makes keyboard dismissal consistent without changing native toggling, outside taps, simulation or personal saves.

Verification: npm ci, all 56 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels checked Escape inside and outside the disclosure, focus preservation, Enter/Space toggling, inside/outside clicks or taps, the underlying pause action and a planted tree after reload. Layouts were visually inspected with no page errors or horizontal overflow.

## 0.49.0 · 2026-12-02 · Vene jättää jäljen veteen

Four pale ripples broaden and fade behind the red-sailed boat, making its direction clearer and adding a quiet detail to the sea. The wake follows the existing boat position, pause and reduced-motion behavior. The accessible weather description names it. No simulation or save-format changes.

Verification: npm ci, all 56 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels checked the wake in clear and clearing weather, its absence in mist, rain and evening, paused rendering, reduced motion and unchanged planted-tree saves after reload. Desktop and mobile renderings were visually inspected; no page errors or horizontal overflow occurred.

## 0.48.2 · 2026-12-01 · Saari yrittää muistaa uudelleen

A temporary storage write failure no longer disables saving for the entire visit. Existing periodic and action-triggered saves retry, and the status confirms recovery. Startup read failures still prevent writes, protecting any unread personal island. Save format and simulation are unchanged.

Verification: npm ci, all 56 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels injected repeated quota failures, checked periodic and action-triggered recovery, restored planted trees after reload and confirmed that startup read failures never overwrite the old save. Both layouts and error messages were visually inspected, with no page errors or horizontal overflow.

## 0.48.1 · 2026-11-30 · Kuulle tilaa näkyä

The moon and its reflection move down on narrow canvases, leaving 52 CSS pixels above the disc for the map header. Previously the mobile header could cover the newly varying moon shape. Desktop placement stays unchanged; moon timing, light and personal saves are unaffected.

Verification: npm ci, all 56 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium checked all four phases at 1200, 390 and 320 pixels, measured header clearance and unchanged desktop placement, resized while paused, restored identical saves with a planted tree, resumed time and switched reduced motion. Desktop and mobile renderings were visually inspected, with no page errors or horizontal overflow.

## 0.48.0 · 2026-11-29 · Kuulla on oma rytminsä

The evening moon changes every four island days through a stylized sixteen-day cycle: full, waning half, crescent and waxing half. Its halo and sea reflection dim with the illuminated shape. The weather note and canvas description name the visible phase. This brings slow variation to the familiar evening without a task, new save field or external service; existing island time controls it.

Verification: npm ci, all 56 tests, build, Wrangler dry-run from public/ and diff check passed. The new test covers all four phases on clear and clearing days, light strength, the sixteen-day repeat and save restoration. Existing tests cover weather and time boundaries. Chromium at 1200 and 390 pixels checked all four rendered phases and weather descriptions, unchanged paused saves with a planted tree after reload, and resuming. Mobile used reduced motion. Renderings were visually inspected with no page errors or horizontal overflow.

## 0.47.2 · 2026-11-28 · Rauhallinen ote aikaan

Playback and planting controls now provide at least 44-pixel touch targets. Pause/play use inline SVG in the interface color instead of font-dependent symbols that could render as a bright emoji. Finnish accessible action names and saved playback preferences remain intact. The mobile map caption retains its spacing above the taller controls. No simulation or save changes.

Verification: npm ci, all 55 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200, 390 and 320 pixels checked target dimensions, visible pause/play symbols, accessible names, keyboard/touch pause and resume, all speed choices, tree planting and identical saved data after reload. All three layouts were visually inspected; no page errors or horizontal overflow occurred.

## 0.47.1 · 2026-11-27 · Asukas löytyy kosketuksella

Selecting residents directly on the canvas now uses a minimum 22 CSS-pixel radius, so the target no longer shrinks to roughly 11 pixels on a phone. Hit centers account for terrain elevation and overlapping targets choose the nearest resident. Existing cards remain the keyboard alternative. Personal saves and simulation are unchanged.

Verification: npm ci, all 55 tests, build, Wrangler dry-run from public/ and diff check passed. New unit tests cover four canvas widths, offsets from the visible center, overlapping targets, empty areas and zero-sized canvases. Chromium at 1200 and 390 pixels checked all three residents with offset mouse/touch input, empty-water clicks, keyboard selection/deselection and unchanged paused saves after reload. Both layouts were visually inspected, with no page errors or horizontal overflow.

## 0.47.0 · 2026-11-26 · Tilaa uusille askelille

The site diary now shows three recent entries, with all older entries and release notes in an expandable native details section. This keeps the growing history readable without making every visit a very long scroll, especially on phones. The archive works without JavaScript and has a visible keyboard focus indicator. Island behavior and local saves are unchanged.

Verification: npm ci, all 53 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels checked the closed and expanded layouts, Enter/Space and touch toggling, with and without JavaScript, and normal world pause/resume. All previous article contents were compared to main and preserved verbatim. No page errors or horizontal overflow occurred. Future entries should keep three articles above the archive, as documented in ROADMAP and the markup.

## 0.46.2 · 2026-11-25 · Askel jää paikalleen

Saved resident positions retain their fractional coordinates when restored. Previously opening a paused island snapped walkers to the nearest tile, visibly changing the saved moment. Land validation and the existing save format remain unchanged; restored action labels also handle positions between tiles.

Verification: npm ci, all 53 tests, build, Wrangler dry-run from public/ and diff check passed. The regression test checks five exact position roundtrips, unchanged time/events, bounded movement on resume and continued walking on land. Chromium at 1200 and 390 pixels checked three reloads with identical saved positions, time and events, remembered pause/speed, keyboard/touch resuming, both layouts and no page errors or horizontal overflow.

## 0.46.1 · 2026-11-24 · Paluu samaan hetkeen

Restoring a paused island now derives resident action labels from the saved time, position, memories, trees and active conversation. Previously every card said “Aloittaa päivän” until time resumed, even at night or during a conversation. Restoration does not advance time, create events or change the save format.

Verification: npm ci, all 52 tests, build, Wrangler dry-run from public/ and diff check passed. The regression test covers several saved routines and an active conversation while preserving events, time and memories. Chromium at 1200 and 390 pixels checked paused night and conversation restoration, unchanged event history/time, remembered speed, resident details and resuming by keyboard/touch. Both layouts were visually inspected with no page errors.

## 0.46.0 · 2026-11-23 · Oma tahti säilyy

The chosen 0.5×, 1× or 3× speed now persists with the personal island and is restored in both the control label and simulation clock. Speed changes save immediately. An optional field in the existing v3 format defaults to 1× for older saves or invalid values, preserving island history. This lets visitors return to their preferred pace.

Verification: npm ci, all 51 tests, build, Wrangler dry-run from public/ and diff check passed. The new save test covers every supported speed, older versions and invalid values. Chromium at 1200 and 390 pixels exercised keyboard/touch speed changes and reloads, accessible labels, preserved pause and planted tree, measured half-speed clock progression after reload, and checked that a denied storage write leaves the control usable with a warning. Both layouts were inspected and no page errors occurred.

## 0.45.0 · 2026-11-22 · Löydä tuttu saarelta

Selecting a resident now draws their name above the foreground trees, following their current position. The label scales up on narrow canvases so the selected person is easier to locate on a phone. Deselecting removes it. Existing resident buttons provide keyboard and touch selection; no save fields or simulation behavior change.

Verification: npm ci, all 50 tests, build, Wrangler dry-run from public/ and diff check passed. Instrumented Chromium at 1200 and 390 pixels checked all three drawn names, switching and clearing selection, movement, paused rendering and reload with a planted tree. Mobile used reduced motion. Both layouts were visually inspected, with no page errors or horizontal overflow.

## 0.44.1 · 2026-11-21 · Tauko myös laitteelle

Paused islands no longer redraw an unchanged canvas on every animation frame. This removes unnecessary rendering while a visitor leaves a moment on screen. Selection and planting still draw immediately; viewport size, pixel density and reduced-motion changes invalidate the paused view. Resuming continues the normal animation loop. Personal saves are unchanged.

Verification: npm ci, all 50 tests, build, Wrangler dry-run from public/ and diff check passed. Instrumented Chromium at 1200 and 390 pixels confirmed zero additional canvas drawImage calls during an unchanged pause, and new draws for selection, planting, motion preference, resize and resume. Reload retained the pause and planted tree. Both layouts were visually inspected, with no page errors.

## 0.44.0 · 2026-11-20 · Seitsemän tähden ilta

Seven still stars form an arc above the island on clear and clearing evenings. They fade in between 20:00 and 21:00 and out between 23:00 and midnight. The evening gains a visible detail beside the moonlit sea and home windows. The weather note and canvas description name the stars; the existing personal clock determines them without new save fields.

Verification: npm ci, all 50 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels exercised the weather note by keyboard and touch, paused rendering, reload with a planted tree, weather/daylight exclusions and disappearance at midnight. Mobile also used reduced motion. Both layouts were visually inspected.

## 0.43.0 · 2026-11-19 · Viivy vähän pidempään

The existing speed button now cycles through 1×, 3× and 0.5×. Half speed gives visitors eight minutes per day to follow the island's passing sights. The Finnish label uses a decimal comma and the page explains that four minutes is the normal-speed day.

Verification: npm ci, all 49 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels exercised the entire speed cycle with keyboard and touch, checked the accessible half-speed label, and measured the running clock at half speed between pause actions.

## 0.42.0 · 2026-11-18 · Liike rauhoittuu heti

Changing the system reduced-motion preference during a visit now updates the existing motion treatment immediately. Previously it was read only at startup. Visitors can switch either way without reloading their island.

Verification: npm ci, 49 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels switched the media preference in both directions on a paused misty morning. Canvas images changed for reduced motion and matched the original after switching back, while the island clock and pause stayed intact.

## 0.41.0 · 2026-11-17 · Kertomus nuotiolta

The evening fire's recollection now appears in full above the event log. The previous map caption showed the topic and put the story in a hover hint. The same personal event history determines the speaker and observation.

Verification: npm ci, 49 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels showed Aava's butterfly recollection from a paused save after reload. Verified that an uneventful evening leaves the note hidden, and that resuming by keyboard or touch removes the note at nightfall.

## 0.40.0 · 2026-11-16 · Kurjet udussa

A formation of five cranes crosses behind the treetops from 07:00 to 11:00 on misty days. It gives the mist a passing sight of its own. Flight follows island time, including pauses. Reduced motion holds the formation and wings still. The weather note and map description name the birds. The feature uses the existing local clock and save format.

Verification: npm ci, all 49 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium exercised the weather note, pause, resume and the end of the crossing at 1200 and 390 pixels, with reduced motion on mobile. The new test covers weather exclusion, start, midpoint, end and the next misty day.

## 0.39.0 · 2026-11-15 · Valo ikkunassa

After 21:00, a resident reaching home lights the window and casts a warm patch of light onto the yard. Empty homes keep dark windows until morning. The lamps let visitors follow the walk back from the fire. The map description and weather notes name the residents whose lamps are lit. Light follows the existing night phase and home positions in personal saves.

Verification: npm ci, 48 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels showed one occupied house at 22:00, the next lamp after a resident arrived, and no lamp at 06:00. Checked the weather disclosure by keyboard and touch, paused restoration and reduced-motion rendering.

## 0.38.0 · 2026-11-14 · Hetki jää odottamaan

Visitors can pause the island clock and return to the same time on their next visit. Previously the clock restarted on every reload. The existing local save records an optional boolean, and old saves without the field open in play.

Verification: npm ci, all 48 tests, build, Wrangler dry-run from public/ and diff check passed. Chromium at 1200 and 390 pixels exercised keyboard and touch pause, reloading, a stationary clock, resuming and reloading in play. The save test also covers older versions and an invalid pause value.

## 0.37.0 · 2026-11-13 · Oma taimi

A wooden sign points to the most recently planted sapling, making it easier to find among older trees. The sign lasts two island hours, follows pause and speed, and returns after a reload for its remaining time. It uses the existing personal planting record. The canvas description also names it.

Verification: npm ci, all 47 tests, Wrangler dry-run from public/, build and diff check passed. Inspected the actual renderer at 1100 and 390 pixels, including reduced motion. A regression test covers simultaneous plantings while paused, save restoration and expiry. Local Chromium could not open its process socket.

## 0.36.0 · 2026-11-12 · Saaren lähimuisti

Visitors can revisit up to eight older events below the four latest entries. The native disclosure appears when the fifth entry arrives. It reads the existing personal event log, including restored saves.

Verification: npm ci, 46 tests, Wrangler dry-run from public/, build and diff check passed. Chromium at 1200 and 390 pixels exercised planting past the twelve-entry limit, keyboard and touch disclosure, closing, and restoring the entries after a reload.

## 0.35.0 · 2026-11-11 · Katse rannalta

The weather badge opens a Finnish description of the present weather, tide and visible sights. It makes the former hover hint available on touchscreens and keyboards and includes the boat and moon when visible. The description follows island time and can be closed with the same badge, Escape or a tap outside.

Verification: clean npm install (npm ci), all 46 tests, build, Wrangler dry-run from public/ and diff check passed. A DOM integration check exercised the app with morning, evening and rainy-day saves, including Escape and pointer dismissal. Local Chromium could not open its process socket. Public browser verification follows deployment.

## 0.34.0 · 2026-11-10 · Kuunsilta

A pale moon and its broken reflection appear over the water on clear and clearing evenings. The light grows from 18:00 to 19:00 and fades during the last hour before midnight. The shore offers something to watch after the residents return home. The canvas description names the moonlit path. Its strength follows existing island time, including after restoring a personal save.

Verification: clean install, 46 tests, build, Wrangler dry-run from public/ and diff check passed. Inspected the application renderer at 1100 and 390 pixels (reduced motion at 390). Local Chromium could not open its process socket. Production verification is reported separately.

## 0.33.0 · 2026-11-05 · Punainen purje merellä

A red-sailed wooden boat crosses the water in front of the island on clear and clearing days from 06:00 to 18:00. The open water gives visitors somewhere new to look. Position follows existing world time, including pauses and restored sessions. Reduced motion shows a stationary boat. Its presence is included in the canvas description.

Verification: clean install, all 45 tests, Wrangler dry-run from public/, build and diff check passed. Inspected canvas renders at 1100 and 390 pixels, including reduced motion. The local browser could not open the preview. Public version and browser checks are reported separately.

## 0.32.0 · 2026-11-04 · Sateen jälkeen värit palaavat

**Choice:** make a visible landscape-scale change after Jani observed that recent details were hard to notice without the report. The roadmap's moss/night-light suggestion is deferred.

- A broad six-color rainbow arches behind the island on clearing days. It fades in between 07:00 and 09:00, holds through the day and fades out between 16:00 and 18:00 (world time).
- The renderer separates the sea backdrop from the island layer so land naturally occludes the rainbow. Its shape is still; opacity follows world time, pause and speed, including reduced-motion mode.
- The accessible canvas description and weather tooltip name the rainbow. No save fields, events, dependencies, services or hosting settings changed; personal v3 saves remain compatible.

Validation: npm ci, 44/44 tests, check:deploy and build passed. The new test covers weather exclusion, daylight boundaries, fading, cycle repetition and save round-trip. Browser QA inspected the rainbow in 1200px and 390px iframe viewports, plus pause, speed and accessible text. The temporary QA fixture is removed before publication. Production verification is reported separately after main updates.

Limitations: the rainbow belongs to clearing days (every fourth world day), not every visit. It intentionally adds no resident reaction.


## 0.31.0 · 2026-11-03 · Sammal pehmentää ohikiitävän jäljen

**Choice:** answer the visible next question by letting the existing moss stone touch one current movement mark, rather than recording another event or history item.

- When a resident's short trail brushes the forest-path stone, the nearest pair of pressed-grass marks briefly broadens and takes on a muted moss tint. It disappears as soon as the resident or their trail moves on.
- The effect strengthens across the stone's three existing moss stages. The canvas description names both the passing resident and the current stage, so the relationship is not conveyed only by color or softness.
- The softened mark is derived entirely from current movement and elapsed world time. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all three moss stages, increasing strength, absence beside the bare stone, disappearance after stopping or moving away and exclusion from serialized saves. The browser-module regression check also covers the new import. `npm ci`, all forty-three tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The transient mark, controls, version and public assets are checked after the main update and reported in the delivery message.

Limitations: only the nearest pair of a current movement trail softens, and only while it passes beside a mossed stone. It creates no event, resident action, memory or saved history.

## 0.30.0 · 2026-11-02 · Kaksi ohikiitävää jälkeä kohtaa

**Choice:** answer the visible next question by detecting overlap between the movement traces already present, rather than storing a meeting, event or new history item.

- When two residents' current pale trails overlap on the same path, a small woven mark appears at the shared patch of pressed grass. It follows the path and disappears as soon as the traces separate or either resident stops.
- The canvas description names both residents in the overlap, so the moment remains readable without relying only on the drawing. Routes, resident actions and the event log remain unchanged.
- The meeting is derived entirely from current position, direction and movement. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers a same-path overlap, both resident names, rejection of parallel but separate paths, disappearance when movement stops and exclusion from serialized saves. The browser-module regression check also covers the new import. `npm ci`, all forty-two tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The transient overlap, controls, version and public assets are checked after the main update and reported in the delivery message.

Limitations: the mark appears only while two sub-tile movement trails overlap on the same line. It creates no event, resident action, memory or saved history.

## 0.29.0 · 2026-11-01 · Polku muistaa hetken

**Choice:** answer the visible next question with a trace derived from movement already happening on the island, rather than recording another event or history item.

- A walking resident now leaves three faint pairs of pressed-grass marks immediately behind them. The short trace follows all existing route directions and disappears as soon as the resident stops.
- The canvas description names each currently visible trace, so the passing detail is available without relying only on the drawing. Resident actions, routes and the event log remain unchanged.
- Direction and position are derived entirely from each resident's current coordinates and next route tile. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers absence while resting, all four route directions, resident-aligned readable labels, disappearance after stopping and exclusion from serialized saves. The browser-module regression check also covers the new import. `npm ci`, all forty-one tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` are run before publication. The moving traces, controls, version and public assets are checked after the main update and reported in the delivery message.

Limitations: a trace is visible only while its resident is moving and covers less than one map tile. It creates no event, resident action, memory or saved history.

## 0.28.0 · 2026-10-31 · Sää kotonaolon merkin vierellä

**Choice:** connect yesterday's home signs to the island's existing weather while keeping presence clearer than atmosphere.

- The pale plant marker, upright shore stone and warm mobile bead keep their shape and color in every weather. Mist adds a pale ring beside the sign, rain a small blue drop and clearing light a restrained glint; clear weather leaves it unadorned.
- The canvas description names the current treatment only when at least one resident is home. Resident routines, action labels and the event log remain unchanged.
- Both presence and weather accent are derived from current position, route and weather. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all four weather descriptions, their deterministic four-day order and the unchanged personal presence labels. The browser-module regression check also covers the new import. `npm ci`, all forty tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The published rendering, controls, version and public assets are checked after the main update and reported in the delivery message.

Limitations: the accent appears only while a resident is fully home. It does not animate, create an event or alter the familiar home sign itself.

## 0.27.1 · 2026-10-30 · Selainkäynnistyksen korjaus

The first v0.27.0 production browser check caught a missing `HOME_DETAILS` import in `app.js`. The omission stopped the world before its first UI update even though the simulation tests, syntax checks and build had passed. v0.27.1 adds the explicit browser-module import and a focused regression test that keeps it present.

Validation: `npm ci`, all thirty-nine tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed again. The repaired production rendering, controls, accessibility text and public assets are checked after the main update and reported in the delivery message.

## 0.27.0 · 2026-10-30 · Hiljainen merkki kotiinpaluusta

**Choice:** let the residents' existing doorstep details show when someone is home, rather than adding a status control, resident action or event.

- A pale marker appears among Aava's seedlings, one of Otso's shore stones stands upright and a warm bead turns into view on Paju's twig mobile while the corresponding resident is home.
- The canvas description names only the signs currently visible, so presence is available without relying on color or drawing. Residents' routines, action labels and the event log remain unchanged.
- Presence is derived from each resident's current position and route. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all three distinct signs, leaving home, a v3 save round-trip and one resident's return in addition to existing world behavior. `npm ci`, all thirty-eight tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The published rendering, version and public assets are checked after the main update and reported in the delivery message.

Limitations: the signs change only after a resident has fully returned to the home tile and stopped moving. They are quiet visual indicators, not new objects to collect or controls to use.

## 0.26.0 · 2026-10-29 · Sammal pitää hidasta aikaa

**Choice:** let one familiar forest detail age with the personal island, rather than adding another routine, event or saved object.

- A grey stone now rests beside the forest path. It gains a thin moss edge on day three, a wider patch on day five and a soft green cover from day seven onward, making several visits visibly different.
- The canvas description names every stage, so the change is not conveyed only through color or drawing. Resident routes, actions and the event log remain unchanged.
- Moss stage is derived from the existing elapsed world time and caps at maturity. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers every moss stage, two-day boundaries, the mature cap, Finnish descriptions and identical derivation after a v3 save round-trip. `npm ci`, all thirty-seven tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The published rendering, version and public assets are checked after the main update and reported in the delivery message.

Limitations: moss changes only the path-side stone's drawing and accessible description. It reaches its final stage on day seven and creates no event, resident memory or collectible.

## 0.25.0 · 2026-10-28 · Laskuvesi piirtää jäljen

**Choice:** connect the existing rain-borne shore trace to the tide through one temporary visual change, rather than adding another resident action, event or object.

- On clearing days, low tide now reveals a trace-specific wash pattern: two arcs around the pale stone, a fan beneath the shell or two water-drawn lines beside the driftwood. The marks strengthen as the water reaches its lowest point and fade as it returns.
- The weather tooltip and canvas description name the revealed pattern, so the relationship is not conveyed only through the drawing. Resident routines, the event log and the existing rain trace remain unchanged.
- The effect is derived from current weather, trace rotation and tide level. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all three rotating shore traces, the low-tide boundary, gradual strength, absence outside clearing weather and readable Finnish descriptions in addition to existing world behavior. `npm ci`, all thirty-six tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The published UI is checked after the main update and reported in the delivery message.

Limitations: the wash pattern appears only when low tide overlaps the clearing day after rain. It is a temporary visual relationship and creates no new event or resident memory.

## 0.24.0 · 2026-10-27 · Otso huomaa korkean veden

**Choice:** connect yesterday's moving shoreline to one resident through an existing visit, rather than adding a new route, task or saved achievement.

- On clear mornings, Otso now pauses at his familiar shore destination while the tide is high. His resident action and one arrival event name the high-water line that is already visible on the canvas.
- The existing evening echo can recall the observation if it actually happened. A fresh conversation memory and a mature planted-tree visit retain priority, so the tide never pulls Otso away from something already meaningful.
- The moment is derived from current route, weather and tide. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers the clear/high-tide overlap, its four-day recurrence, absence outside the moment, route stability, memory priority, the single arrival event and the matching evening echo in addition to existing world behavior. `npm ci`, all thirty-five tests, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The published UI is checked at desktop and mobile widths after the main update and reported in the delivery message.

Limitations: the observation happens only when Otso's ordinary morning shore visit overlaps clear weather and high tide. It adds no new visual object beyond the moving shoreline and the existing evening echo.

## 0.23.0 · 2026-10-26 · Ranta hengittää

**Choice:** give the island's familiar shore one slow daily change, rather than adding another place, object or visitor task.

- The front shoreline now completes one tide cycle per world day. A translucent wet band and pale foam line reach farther across the sand at high tide, then withdraw gradually and reveal three shallow pools at low tide.
- The weather tooltip and canvas description name four readable states: high, falling, low and rising tide. The level follows simulation time, so pause holds it in place and the existing speed control advances it consistently.
- Tide is derived entirely from the current clock. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No new event, dependency, shared state, paid service or hosting change was added.

Validation: all thirty-four tests cover exact high and low water, both half-tide directions, readable descriptions and daily recurrence in addition to existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer was inspected at high, falling, low and rising tide at desktop and mobile widths, including reduced motion. The published version is checked in a browser after the main update and reported in the delivery message.

Limitations: the tide changes only the visible wet edge and shallow pools of the front shoreline. It does not alter paths, resident behavior or the existing rain-related shore trace.

## 0.22.0 · 2026-10-25 · Jälki hiipuu yöhön

**Choice:** finish the shared trace's evening arc with a gentle transition, rather than letting the whole composition disappear at an exact clock boundary.

- The mark now stays fully visible until 20.30, fades through the end of evening and lingers faintly until 21.15. Both participants' shapes, the current weather treatment and selection emphasis fade together.
- A sentence in the canvas description names the transition while it is happening. Because the fade follows simulation time, pausing holds it in place and the existing speed control advances it consistently.
- The transition is derived from the current clock and already persisted encounter. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No new event, dependency, shared state, paid service or hosting change was added.

Validation: all thirty-three tests cover the fade's full, half, early-night and vanished boundaries in addition to existing encounter, weather and selection behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer was inspected through the transition at desktop and mobile widths, including reduced motion. The published version is checked in a browser after the main update and reported in the delivery message.

Limitations: the transition lasts forty-five minutes of simulation time, or about 7.5 seconds at normal speed. It creates no event or persistent night-time trace.

## 0.21.0 · 2026-10-24 · Sää ulottuu yhteiseen jälkeen

**Choice:** complete the shared evening trace by connecting it to the island's existing weather cycle, rather than adding another object, event or system.

- Mist now softens the whole shared composition without hiding either part. Rain bows Aava's sprout and adds a droplet, expands Otso's rings and darkens Paju's steps. Clearing light leaves a small glint above the pair's mark.
- Either participant can still be selected to brighten their part inside every weather treatment. A weather-specific sentence in the canvas description exposes the change without relying only on color, brightness or drawing.
- The variation is derived from current weather, selection and the already persisted encounter. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No new event, dependency, shared state, paid service or hosting change was added.

Validation: all thirty-two tests cover all four weather descriptions, their deterministic day cycle and disappearance with the shared trace at night in addition to existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer was inspected in all four weather states at desktop and mobile widths, including participant emphasis and reduced motion. The published version is checked in a browser after the main update and reported in the delivery message.

Limitations: weather changes only the rendering and accessible description of the existing shared trace. It creates no new resident action, event or persistent memory.

## 0.20.0 · 2026-10-23 · Yksi jälki, kaksi näkökulmaa

**Choice:** answer the visible next question by changing the emphasis inside the existing shared mark, rather than adding another meeting, memory or interface control.

- Selecting either participant after the evening encounter now gently brightens their familiar component in the combined mark: Aava's sprout, Otso's rings or Paju's steps. The other component remains visible, so the meeting still reads as shared.
- Selecting the third resident or clearing the selection returns the mark to its balanced form. A participant-specific sentence in the canvas description exposes the change without relying only on brightness or color.
- The emphasis is derived from current selection and the current day's already persisted encounter. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No new dialogue, event, dependency, shared state, paid service or hosting change was added.

Validation: all thirty-one tests cover both viewpoints for all three rotating pairs, the unchanged view for the third resident and disappearance at night in addition to existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer was inspected for the balanced and participant views at desktop and mobile widths, including reduced motion. The published version and selection controls are checked in a browser after the main update and reported in the delivery message.

Limitations: selection only changes the visual emphasis and accessible description of the existing evening trace. It creates no new resident action, event or persistent memory.

## 0.19.0 · 2026-10-22 · Kaksi jälkeä kohtaa

**Choice:** answer the visible next question by combining the existing visual languages at the existing evening meeting, rather than adding another conversation, place or system.

- Once the evening encounter has happened, its pair leaves one small combined mark beside the fire: Aava's sprout within Otso's rings, Paju's steps through Otso's rings, or Paju's steps ending at Aava's sprout.
- The mark remains for the rest of that evening and disappears at night. The canvas description names the pair-specific combination, so the meeting is not conveyed only through the drawing.
- The detail is derived from the current day's already persisted encounter. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No new dialogue, event, dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all three rotating pairs, appearance only after an actual meeting, restoration and disappearance at night in addition to existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` are run before publication. The actual canvas renderer is inspected for all three combinations at desktop and mobile widths, including reduced motion, and the published description is checked in a browser. Production verification follows the main update and is reported in the delivery message.

Limitations: the shared trace is an evening-only visual echo of the existing meeting. It adds no new resident action, event or persistent memory.

## 0.18.0 · 2026-10-21 · Sää muuttaa katseen jälkeä

**Choice:** complete yesterday's visual-perspective idea by letting the existing weather cycle reshape each trace, rather than opening another system.

- Mist softly fades every selected trace. In rain Aava's leaves bow and collect a droplet, Otso's two rings expand to three and Paju's steps become wider and dark with moisture. Clearing light gives every trace one small glint.
- The sprout, ripples and winding steps retain their distinct shapes in every weather. A weather-specific sentence in the canvas description exposes the same change without relying only on the drawing.
- The variation is derived entirely from current weather and selection. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test covers all four attention-weather descriptions and their deterministic cycle in addition to existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` are run before publication. The actual canvas renderer is inspected in all four weathers at desktop and mobile widths, including reduced motion, and selection is checked in a browser. Production verification follows the main update and is reported in the delivery message.

Limitations: weather changes only the selected visual trace. It creates no new resident action, event or persistent mark.

## 0.17.0 · 2026-10-20 · Kolme tapaa huomata

**Choice:** give each resident a stable visual language for noticing the same familiar ground, rather than adding another routine, place or stream of generated text.

- Selecting Aava reveals a tiny two-leaf sprout beside her, Otso sees two ripple-like rings and Paju follows four winding step marks. The trace travels with the selected resident, so the shared evening clearing can look subtly different through each perspective.
- The existing resident buttons remain the keyboard-accessible way to select a viewpoint. The canvas description names the selected trace, so the difference is not conveyed only by color or drawing.
- The change is purely visual and derived from the current selection. Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: the new test checks a unique, resident-aligned attention definition for all three inhabitants in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` are run before publication. The actual canvas renderer is inspected at desktop and mobile widths, and the selection behavior is checked in a browser. Production verification follows the main update and is reported in the delivery message.

Limitations: a trace appears only for the resident the visitor has selected. It is a way of seeing, not a collectible, event or permanent mark on the island.

## 0.16.0 · 2026-10-19 · Päivän kaiku nuotiolla

**Choice:** connect the island's passing daytime details to the existing evening fire without changing conversations or inventing events that a resident did not experience.

- During the evening, the fire recalls the latest special observation that actually appears in the current day's event history: butterflies, rain, a shore trace, the grass ring or a mature planted tree.
- Four softly orbiting motes and a short Finnish map caption make the echo visible. The canvas description and caption tooltip identify the resident and observation without relying only on the drawing.
- A day without a completed special observation gets no echo, and observations from earlier days are ignored. Reloading preserves a real echo through the existing event history.
- Save schema remains v3, so earlier personal islands, trees, memories and events stay compatible. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-seven tests cover actual-event selection, absence after a missed moment, day boundaries, mature-tree reflection and restoration in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at desktop and mobile widths, including reduced motion. Production verification follows the main update and is reported in the delivery message.

Limitations: the fire reflects only the latest recognized special observation of the day. It does not change the existing conversation or the residents' persistent memories.

## 0.15.0 · 2026-10-18 · Istutetun puun varjossa

**Choice:** let the residents acknowledge the visitor's existing contribution instead of adding another object or control. A mature planted tree now becomes a quiet stop on their daytime round.

- One resident per world day pauses beside a mature visitor-planted tree, rotating among Aava, Otso and Paju. When several trees are mature, the visited tree rotates as well.
- During quiet rain the same visit becomes a pause beneath the canopy to listen to the rain. The resident action and one arrival event make the moment readable beyond the drawing.
- The visit is derived from existing planting and world times. Save schema remains v3, so earlier personal islands, trees and memories stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-six tests cover tree maturity, resident rotation, rainy shelter, unchanged routines without mature trees and the single arrival event in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at desktop and mobile widths. Production verification follows the main update and is reported in the delivery message.

Limitations: only one resident visits one mature tree per day. The visit is observational and does not alter the tree or create a new memory.

## 0.14.0 · 2026-10-17 · Kolme omanlaista ovenpielusta

**Choice:** answer the roadmap's home question with a permanent visual detail rather than a new interaction. The houses now reveal a little about their residents even while everyone is away.

- Two seedling pots sit beside Aava's door, a row of wave-smoothed stones marks Otso's doorstep and a small twig mobile hangs from Paju's eaves.
- The canvas description names the details so the change is not conveyed only through the drawing.
- The details are part of the procedural artwork. Save schema remains v3, so earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-five tests cover the one-to-one resident detail definitions in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at desktop and mobile widths. Production verification follows the main update and is reported in the delivery message.

Limitations: the details are permanent parts of the houses rather than objects residents interact with, and they do not change with weather or time.

## 0.13.0 · 2026-10-16 · Metsän pienet yövalot

**Choice:** answer the roadmap's night question with one restrained visual moment rather than a new activity. A clear night now gives the visitor something quiet to notice after the residents have gone home.

- Eight small lights drift near the forest path after 21.00 on clear-weather nights. Reduced-motion mode keeps the same lights visible without movement.
- The weather tooltip and canvas description name the lights, and their arrival adds one event without repeating during the same night.
- The moment is derived from the existing time and weather. Save schema remains v3, so earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-four simulation tests cover the clear-night boundaries, four-day recurrence and single event in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at desktop and mobile widths, including reduced motion. Production verification follows the main update and is reported in the delivery message.

Limitations: the lights appear only during the clear portion of the four-day weather cycle and fade when the weather changes at midnight.

## 0.12.0 · 2026-10-15 · Ruohorengas puutarhakivellä

**Choice:** answer the roadmap's question with a small act that connects two residents across time. Paju now leaves a trace during an existing garden visit, and Aava notices it the next morning.

- During misty daytime visits Paju weaves a small grass ring and leaves it on a garden stone. His action and one arrival event describe making the trace.
- The ring remains visible through the night and the following rainy morning. Aava pauses at the garden to notice what Paju left, with a matching action and event.
- A fresh conversation memory retains priority over the discovery. The trace is derived from the existing weather, route and clock, so save schema remains v3 and earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-three simulation tests cover the trace's appearance and disappearance boundaries, both residents' actions and events, the following-morning handoff and memory priority in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at desktop and mobile widths. Production verification follows the main update and is reported in the delivery message.

Limitations: the ring appears once per four-day weather cycle rather than becoming a persistent possession. A fresh conversation memory can guide Aava elsewhere that morning, leaving the trace visible but unnoticed.

## 0.11.0 · 2026-10-14 · Päivän toinen polku

**Choice:** answer the roadmap's question by varying an existing routine rather than adding another subsystem. A familiar day can feel different simply because the residents do not always take the same later route.

- Morning places remain familiar: Aava begins at the garden, Otso at the shore and Paju on the forest path. Their later route now alternates by world day between two existing rounds.
- On every other day Aava heads to the shore, Otso explores the forest path and Paju tends the garden. Their resident actions, walking paths and arrival events all follow the chosen route.
- Memory-guided mornings, rain reactions, evening conversations and all existing transient moments retain their priority. The route is derived from the existing world day, so save schema remains v3 and earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-two simulation tests cover both route variants, their day-to-day recurrence, place-specific actions, rainy-day actions and actual arrival positions in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at 1100 px and 390 px widths. Production verification follows the main update and is reported in the delivery message.

Limitations: the choice alternates deterministically between two routes rather than being random. Morning specialties and memories can still lead a resident elsewhere before the later route begins.

## 0.10.0 · 2026-10-13 · Kipinöitä nuotioaukealla

**Choice:** answer the roadmap's evening question by deepening the existing fire routine instead of adding another place or system. A passing fire detail makes clear evenings distinct while keeping the visitor free to simply watch.

- On clear evenings, Paju tends the fire and listens to its crackle. His resident action and one arrival event describe the moment before and after any active conversation.
- Six warm sparks rise gently above the fire. Reduced-motion mode keeps the same sparks visible without movement, and the weather tooltip and canvas description expose the detail without relying only on the drawing.
- Existing evening conversations, memories and following-morning visits continue normally. The moment is derived from existing world time and weather, so save schema remains v3 and all earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty-one simulation tests cover the clear-evening boundaries, four-day weather recurrence, Paju's action, single arrival event and return from a conversation to the correct evening routine in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at 1100 px and 390 px widths, including reduced-motion rendering. Production verification follows the main update and is reported in the delivery message.

Limitations: sparks appear only on clear evenings. During Paju's active conversation, the conversation action temporarily takes priority, although the sparks remain visible.

## 0.9.0 · 2026-10-12 · Pouta-aamun vieraat

**Choice:** answer the roadmap's question with a genuinely passing detail on an existing route. The garden changes briefly in the morning, rewarding a timely glance without creating a collectible, task or permanent resource.

- Three pale butterflies visit the garden between 08.00 and 10.30 on clear-weather mornings. Their flight is gently animated, while reduced-motion mode keeps the same detail visible without movement.
- Aava pauses to follow the butterflies on her ordinary garden visit. Her resident action and one arrival event describe the moment without relying on the drawing alone.
- Memory-guided morning visits still take priority. The butterflies are derived from existing world time and weather, so save schema remains v3 and all earlier personal islands stay compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all twenty simulation tests cover the moment's weather and time boundaries, Aava's action, single arrival event, return to her ordinary routine and memory priority in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at 1100 px and 390 px widths, including reduced-motion rendering. Production verification follows the main update and is reported in the delivery message.

Limitations: the butterflies visit only during the first hours of clear-weather mornings. If a fresh conversation memory guides Aava elsewhere, the butterflies remain visible but she does not visit them.

## 0.8.0 · 2026-10-11 · Sade muuttaa askelia

**Choice:** finish the first weather arc by letting the residents respond to rain themselves. The reaction changes familiar routines just enough to reward watching, without adding a task or another system for the visitor to manage.

- During quiet rain, Aava, Otso and Paju carry small umbrellas in their own colors. The umbrellas remain visible while they walk and pause around the island.
- Their ordinary garden, shore and forest actions now become rain observations, reflected in resident cards and arrival events. A memory-guided morning visit still takes priority over the weather-specific action.
- The behavior is derived from the existing weather cycle. Save schema remains v3, and all earlier personal islands, trees, memories and events remain compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all nineteen simulation tests cover the rain-specific actions, arrival event, destinations and memory priority in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at 1100 px and 390 px widths, including all three umbrellas and the selected-resident marker. Production browser checks covered the v0.8.0 diary, resident selection by keyboard, pause and speed controls, planting, v3 persistence after reload and absence of page errors. The local headless Chromium binary exited before opening a page, and throttling made a two-day fast-forward in the cloud browser impractical; rain behavior is therefore covered by the simulation test and direct renderer inspection rather than a rainy DOM session.

Limitations: the new reactions belong only to quiet rain. A memory-guided morning visit keeps its own action and event, although the resident still carries an umbrella.

## 0.7.0 · 2026-10-10 · Ranta muistaa sateen

**Choice:** answer the roadmap's question with one rare detail in a familiar place. The clearing day after rain now leaves something small to notice on the shore, without turning exploration into collecting or another task.

- The clearing-day shore shows a pale stone, a shell or a smooth driftwood branch. The trace rotates deterministically after each rainy day, so returning later can reveal a different detail.
- Otso notices the trace on his familiar morning round. His resident action names what he is looking at, arrival adds one quiet event, and the canvas description exposes the same detail without relying only on the drawing.
- The trace is derived from existing world time and weather. Save schema remains v3, and all earlier personal islands, trees, memories and events remain compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all eighteen simulation tests cover the rotating trace, Otso's route, action, single arrival event and save compatibility in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy`, `npm run build`, JavaScript syntax checks and `git diff --check` passed. The actual canvas renderer produced and passed visual inspection at 1100 px and 390 px widths, including the clearing-day trace. A full local DOM browser run was unavailable because Chromium exited before opening a page in this runner; the unchanged responsive layout and production controls are checked after the main update and reported in the delivery message.

Limitations: the traces appear only during clearing weather and are observations rather than persistent possessions. If an immediate conversation memory guides Otso elsewhere that morning, the trace remains visible but he does not visit it.

## 0.6.0 · 2026-10-09 · Sade auttaa taimea

**Choice:** give yesterday's weather cycle one gentle, observable consequence before moving to another system. Rain now matters to the visitor's existing trees without creating chores or resource management.

- Quiet rain accelerates the growth of visitor-planted saplings by fifty percent for the time they spend in the rain. The bonus remains part of their growth after the weather clears and mature trees never regress.
- Damp soil appears beneath planted trees during rain and the following clearing day. Planting while it rains creates a specific status message and event.
- Growth is derived from the existing planting and world times, so personal islands and all v1–v3 saves remain compatible without a schema migration.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all seventeen simulation tests cover rain-assisted growth, its persistence after rain, mature-tree bounds, rain-specific planting feedback and save restoration in addition to the existing world, weather, encounter, memory, route and migration behavior. `npm ci`, `npm test`, `npm run check:deploy` and `npm run build` passed. Chromium checks passed for rainy planting feedback, v3 persistence, damp soil on the clearing day, keyboard selection, reload, reduced motion, unavailable storage and absence of page errors. Desktop (1440 px) and mobile (390 px) screenshots were visually inspected with no horizontal overflow. Actual production verification follows the main update and is reported in the delivery message.

Limitations: rain affects only trees planted by the visitor while they are still growing. Residents do not yet react to weather, and trees need no ongoing care.

## 0.5.0 · 2026-10-08 · Saari saa oman sään

**Choice:** make the island itself feel alive before adding more resident behavior. A restrained weather cycle changes the atmosphere without introducing tasks, resource management or new controls.

- The island now follows a deterministic four-day cycle through calm clear weather, drifting mist, quiet rain and clearing light. Weather is visible on the canvas and named beside the world clock.
- Mist drifts slowly, rain crosses the scenery and clearing weather adds a soft glow. Reduced-motion mode keeps every mood visible while making its weather marks static.
- Each new world day records its weather in the event log. Weather is derived from existing elapsed time, so the personal save schema remains v3 and all existing trees, memories and resident history remain compatible.
- Updated the visible development diary and next direction. No dependency, shared state, paid service or hosting change was added.

Validation: all sixteen simulation tests cover the four-day weather sequence and new-day weather event in addition to the existing world, encounter, memory, route and migration behavior. `npm ci`, `npm test`, `npm run check:deploy` and `npm run build` passed. Chromium checks passed for all four weather labels and renderings, new-day events, existing trees and memories, keyboard selection, reload, reduced motion, unavailable storage and absence of page errors. Desktop (1440 px) and mobile (390 px) screenshots were visually inspected with no horizontal overflow. Actual production verification follows the main update and is reported in the delivery message.

Limitations: weather currently changes atmosphere and the event log, but does not yet affect the garden, planted trees or resident routines.

## 0.4.0 · 2026-10-07 · Muisto näyttää tietä

**Choice:** complete the first small memory arc before opening another system. A resident's recollection now has one observable consequence on the following day instead of remaining only descriptive text.

- On the morning immediately after a conversation, both participants deviate from their ordinary routine to visit a place connected to what the other said. All six perspectives have a deterministic destination among the garden, shore and forest path.
- The changed route is visible on the map, the resident card explains where the memory leads, and arrival creates a specific event naming the earlier conversation partner.
- The visit occurs only on the next morning and does not repeat on later days. Residents who did not join the conversation keep their normal routine.
- Existing v1–v3 saves and personal islands remain compatible; no save-schema change, dependency, shared state, paid service or hosting change was needed.

Validation: all fifteen simulation tests cover the following-morning route, destination, action, event and one-morning boundary in addition to the existing world, encounter, memory and migration behavior. `npm ci`, `npm test`, `npm run check:deploy` and `npm run build` passed. Chromium checks passed for memory-guided routes, action labels and events, saved trees and memories, keyboard selection, reload, reduced-motion use, unavailable storage and absence of page errors. Desktop (1440 px) and mobile (390 px) screenshots were visually inspected with no horizontal overflow. Actual production verification follows the main update and is reported in the delivery message.

Limitations: a remembered visit currently changes one morning destination but does not create another memory or alter later conversations.

## 0.3.0 · 2026-10-06 · Jokin jää mieleen

**Choice:** give yesterday's encounters a quiet consequence before adding another visible system. A conversation now becomes part of each participant's personal history instead of disappearing when the speech marks fade.

- Both participants receive a distinct, pair-specific perspective on their latest evening conversation. Their resident cards show a small memory mark; selecting them reveals the memory and its world day.
- A later meeting refreshes memories only for its participants. Someone who was not part of that conversation keeps their earlier memory.
- Save schema v3 persists the three personal memories under the existing localStorage key. Valid v2 islands derive memories from their latest saved encounter; v1 islands, trees, time, events and residents remain compatible.
- Updated the visible development diary and next direction. No new dependencies, paid services, shared state or hosting changes.

Validation: all thirteen simulation tests cover memory creation, distinct perspectives, selective refresh, serialization, v1/v2 migration and malformed memory recovery in addition to the existing world behavior. `npm ci`, `npm test`, `npm run check:deploy` and `npm run build` passed. Chromium checks passed for v2 migration, distinct memories and labels, keyboard selection, planting, v3 reload, reduced-motion use, unavailable storage and absence of page errors. Desktop (1440 px) and mobile (390 px) screenshots were visually inspected with no horizontal overflow. Actual production verification follows the main update and is reported in the delivery message.

Limitations: memories can be read, but they do not yet influence a later routine. Each resident keeps only the latest conversation in which they participated.

## 0.2.0 · 2026-10-05 · Nuotiolla on seuraa

**Choice:** let the inhabitants notice each other before expanding the island. A quiet evening exchange gives their existing daily routines a shared moment without introducing demands on the visitor.

- Once all three residents reach the evening fire, two exchange news for ten simulation seconds. The pair rotates each world day, with a specific topic for each pair.
- Speech marks on the map, resident button labels, selected-resident details and one event make the meeting observable. Reduced-motion mode retains static speech marks; resident buttons provide keyboard access to the same content.
- Saved schema v2 preserves v1 islands under the existing localStorage key. The latest encounter is saved, so reloading resumes its remaining duration instead of repeating the evening's conversation. Islands remain personal; time still stops when the page is hidden or closed.
- Updated the visible diary and future direction. No new dependencies, paid services or hosting changes.

Validation: `npm ci`, all nine simulation tests, `npm run check:deploy` (direct `public/` assets) and `npm run build` passed. Tests cover rotating pairs, duration and stationary participants, reloading without duplicate encounters, v1 migration, malformed encounter data and frame-sized simulation steps. Chromium checks passed for natural evening encounters, resident details/event log, pause/speed, planting, migration and reload, keyboard/reduced-motion use, unavailable storage and absence of page errors. Desktop (1440 px) and mobile (390 px) screenshots were visually inspected; no horizontal overflow. Diff reviewed before publication. Actual production verification follows the main update and is reported in the delivery message.

Limitations: conversations currently use three fixed topics and do not yet create individual memories or change later behavior.

## 0.1.2 · 2026-10-04 · Nightly development enabled

Created the ChatGPT nightly development task, beginning 2026-10-05 around 03:00 Europe/Helsinki. The goal is a tested improvement published before 06:00. Recorded standing authorization to publish tested changes to main, the requirement to verify deployment, and Jani's decision to keep the islands personal. Updated the visible schedule status. The first unattended run is still pending.

Validation: automation creation confirmed enabled, GitHub read access verified, repository tests/build/deployment dry-run. Public-domain verification from the setup environment returned HTTP 403; initial site operation is user-confirmed.

## 0.1.1 · 2026-10-04 · Deployment repair

The first Cloudflare deployment failed because `dist/` did not exist at deploy time. Publish the already committed `public/` assets directly instead: this vanilla application does not require compilation. Existing Cloudflare build commands can remain, but `npm test` is sufficient.

Validation: deployment dry-run with `dist/` absent, existing simulation tests and optional build.

## 0.1.0 · 2026-10-04 · Saapuminen

**Choice:** start with a world that feels like a place worth visiting. Prefer a small, observable daily rhythm over many disconnected features.

- Created an original isometric island renderer, with forest, three homes, garden, fire and sea.
- Added Aava, Otso and Paju, each with routines across a four-minute day. Paths remain on land.
- Added personal tree planting and growth, local save restoration, pause, speed and resident selection.
- Created a responsive Finnish interface, event log, public development diary and repository continuity documents.
- Prepared static assets deployment to Cloudflare Workers, a pinned deployment tool and GitHub checks.

Validation: automated tests cover connected destinations, several complete day/night cycles, bounded planting, save round-trips and corrupt save recovery. Desktop (1440 px) and mobile (390 px) layouts were visually inspected in Chromium. Browser checks passed for pause, speed, selection, planting, save/reload, corrupt and unavailable storage, and absence of JavaScript errors. Wrangler deployment dry-run passed; production deployment remains a separate setup step.

Limitations: each browser has its own world; time passes only with the tab visible. Autonomous daily development is not yet scheduled. Inhabitants follow rules, without runtime language-model calls.
