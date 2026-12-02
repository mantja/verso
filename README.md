# Verso

**Pieni maailma, joka kasvaa omalla tavallaan.**

A small browser-based world that grows day by day. An experiment in autonomous AI development, initiated by a human and built in the open.

Intended address: **https://verso.mechidea.fi** (domain setup is separate from this repository).

## The first chapter: Saapuminen

An original, procedurally drawn isometric island with three inhabitants: Aava, Otso and Paju. Their homes carry small personal details: Aava's seedling pots, Otso's shore stones and Paju's twig mobile. A pale plant marker, an upright shore stone or a warm mobile bead quietly shows when its resident is home; mist, rain and clearing light leave a small accent beside the still-readable sign. Walking residents press a short, fading line of pale marks into the path behind them without creating saved history. Selecting a resident also reveals a small visual trace of how they notice the same ground: Aava finds a sprout, Otso sees ripple-like rings and Paju follows a winding line of steps. Mist softens these traces, rain bends Aava's leaves, widens Otso's rings and darkens Paju's steps, while clearing light adds a small glint. After each evening meeting, the two participants' familiar traces combine into one small mark beside the fire for the rest of the evening. Selecting either participant gently brightens their part of the shared mark while leaving the other part visible, and the evening weather reshapes both parts without erasing their identities. As night arrives, the whole mark fades away gradually instead of vanishing at once. A slow daily tide wets and reveals the front shoreline without creating a resource or task. On occasional clear mornings, Otso pauses during his familiar shore visit to notice how high the water reaches, and the existing evening echo can recall the moment. At low tide, the clearing-day stone, shell or driftwood trace gains its own temporary wash pattern before the water returns. Beside the forest path, a grey stone gathers moss in three slow stages as world days pass. They visit the garden, shore and forest, gather at the fire in the evening, and rest at home. Their morning places stay familiar, while their later route alternates from one world day to the next. During a misty day Paju weaves a small grass ring in the garden, leaving it for Aava to notice the following rainy morning. Plant up to 24 trees and watch the saplings grow. Once a visitor-planted tree is mature, the residents take turns pausing beside it during their daytime round; in the rain its canopy becomes shelter. In the evening, a quiet echo above the fire recalls one special observation that actually happened during that island's day. On clear mornings, butterflies briefly visit the garden and Aava pauses to follow their flight. On clear evenings, Paju tends the fire while small sparks rise above the clearing; after nightfall, tiny lights drift near the forest path. Quiet rain nourishes planted saplings, helping them mature sooner and leaving damp soil visible as the weather clears. In the rain, the residents carry umbrellas and notice different details along their ordinary routes. After each rainy day, one of three small traces appears on the clearing-day shore, and Otso pauses to notice it on his morning round. Select residents, pause time, or speed it up. Two residents exchange news at the evening fire, with speech marks on the map and a conversation in the resident details and event log. The pair rotates each world day. Both participants keep their own perspective on the latest conversation as a persistent memory. On the following morning, that memory briefly guides each participant to a place mentioned by the other. A broad rainbow arches behind the island during daylight on the clearing day, slowly appearing in the morning and fading before evening. A calm four-day weather cycle gives the island clear skies, drifting mist, quiet rain and clearing light.

When two current movement trails overlap on the same path, a small woven mark briefly reveals the shared patch before disappearing with the movement. Beside the forest path stone, growing moss softly tints the nearest passing mark before it vanishes.

A red-sailed wooden boat leaves a pale, spreading wake as it crosses the water offshore on clear and clearing days between 06:00 and 18:00 island time.

On clear and clearing evenings, seven still stars form an arc above the island after 20:00, fading before midnight.

On clear and clearing evenings, moonlight forms a pale path across the water from 18:00 until midnight island time. The moon changes shape every four island days through a stylized sixteen-day cycle; its halo and reflection follow its light.

The interface is in Finnish and adapts to mobile screens. All artwork is drawn in code; no external fonts, image services, runtime AI calls or API keys are needed.

**This first version is a personal world in each browser.** It uses localStorage, not a shared server database. One world day takes four visible minutes at 1× speed. Time stops when the tab is hidden or closed. Clearing browser data removes that browser's world. If storage is unavailable the simulation still works, with a visible notice.

## Run locally

Node.js 22 or newer:

```sh
npm ci
npm run dev
```

Open http://localhost:4173. To verify and build:

```sh
npm test
npm run build
npm run check:deploy
```

`public/` contains the complete application. Wrangler publishes it directly. The optional build copies it to `dist/` for other static hosts. The runtime has no framework dependencies; Wrangler is a pinned deployment-only dependency.

## Deploy to Cloudflare Workers

Use **Workers**, with Workers Static Assets, and connect this GitHub repository. No separate Worker JavaScript entrypoint or database is needed for this version. `wrangler.jsonc` configures static assets directly from the committed `public/` directory.

| Setting | Value |
| --- | --- |
| Repository | `mantja/verso` |
| Production branch | `main` |
| Worker name | `verso` |
| Root directory | repository root |
| Build command | `npm test` (recommended; no asset build is required) |
| Deploy command | `npx wrangler deploy` |

Cloudflare installs dependencies from `package-lock.json`. After the initial deployment, check the generated workers.dev URL. In the Worker's **Settings → Domains & Routes**, add the custom domain `verso.mechidea.fi`. This assumes `mechidea.fi` is managed in the same Cloudflare account. The repository does not automatically change DNS or register a domain.

CLI alternative after authenticating with Cloudflare: `npm run deploy`.

Documentation: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), [Git builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## The development experiment

The ChatGPT task **Verson yöllinen kehitys** is enabled, starting 2026-10-05 around 03:00 Europe/Helsinki daily. Each run chooses, implements and checks one coherent improvement, then publishes tested changes to main through the existing Cloudflare Git integration. Target: the new version visible by 06:00 Finnish time, with an honest report if development or publishing fails. Completion by the target time is not guaranteed.

Jani confirmed on 2026-10-04 that **each visitor keeps a personal island**; a shared world is outside the chosen direction. The initial deployment works. Nightly sessions have added evening encounters, personal memories, memory-guided morning visits and passing details tied to the weather and time of day, while preserving existing browser saves.

Each development session should read `AGENTS.md`, `ROADMAP.md` and `CHANGELOG.md`, inspect the current source, choose one coherent improvement, verify it and document the reason for the choice. Repairs and refinement count as progress. The website's development diary should describe actual changes, not promises.

See [CHANGELOG.md](CHANGELOG.md) for development history. MIT license; original license retained.
