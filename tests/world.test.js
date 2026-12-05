import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  newWorld,
  step,
  plantTree,
  serialize,
  restore,
  markedSapling,
  PEOPLE,
  HOME_DETAILS,
  ATTENTION_DETAILS,
  ATTENTION_WEATHER,
  HOME_WEATHER,
  MOVEMENT_TRAIL,
  PASSING_TRAIL,
  MOSS_TRAIL,
  SHARED_EVENING_WEATHER,
  SHARED_EVENING_FADE,
  SHARED_EVENING_DETAILS,
  TIDE_STATES,
  PLACES,
  terrain,
  pathTo,
  clock,
  DAY,
  STORAGE_KEY,
  encounterText,
  memoryText,
  memoryVisit,
  phase,
  weather,
  eveningMoon,
  eveningStars,
  clearingRainbow,
  sailPassage,
  morningCranes,
  tide,
  tideObservation,
  attentionWeather,
  homeWeather,
  sharedEveningDetail,
  sharedEveningPerspective,
  sharedEveningWeather,
  sharedEveningFade,
  sharedEveningTransition,
  shoreTrace,
  lowTideTrace,
  forestPathMoss,
  gardenButterflies,
  fireSparks,
  nightLights,
  gardenKeepsake,
  dayReflection,
  daytimeRoute,
  routine,
  treeGrowth,
  plantedTreeVisit,
  residentAtHome,
  movementTrail,
  passingTrailMeeting,
  mossSoftenedTrail,
} from "../public/world.js";

test("a personal island restores its pause and resumes after saving play", () => {
  const world = newWorld();
  world.elapsed = 77;
  world.paused = true;
  const paused = restore(serialize(world));
  assert.equal(paused.paused, true);
  assert.equal(paused.elapsed, 77);
  paused.paused = false;
  assert.equal(restore(serialize(paused)).paused, false);
  for (const version of [1, 2, 3]) {
    assert.equal(restore(JSON.stringify({ version, elapsed: 77 })).paused, false);
  }
  assert.equal(restore('{"version":3,"elapsed":77,"paused":"false"}').paused, false);
});

test("cranes cross on misty mornings by the personal island clock", () => {
  const at = (day, hour) => (day - 1) * DAY + (hour - 8) * DAY / 24;
  for (const day of [2, 6]) {
    assert.equal(morningCranes(at(day, 6.9)), null);
    assert.equal(morningCranes(at(day, 7)).progress, 0);
    assert.equal(morningCranes(at(day, 9)).progress, 0.5);
    assert.equal(morningCranes(at(day, 11)), null);
  }
  for (const day of [1, 3, 4]) assert.equal(morningCranes(at(day, 9)), null);
});

test("the newest sapling keeps its marker for two island hours across visits", () => {
  const world = newWorld();
  assert.equal(markedSapling(world), null);
  plantTree(world);
  plantTree(world); // Two plantings can share a timestamp while paused.
  world.elapsed += DAY / 12 - 0.1;
  assert.deepEqual(markedSapling(restore(serialize(world))), world.planted[1]);
  world.elapsed += 0.1;
  assert.equal(markedSapling(world), null);
});

test("the browser app imports dynamically described world details", () => {
  const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8"),
    worldImport = app.match(/import \{([\s\S]*?)\} from "\.\/world\.js";/)?.[1];
  assert.ok(worldImport, "app.js should import its world symbols explicitly");
  [
    "HOME_DETAILS",
    "homeWeather",
    "movementTrail",
    "passingTrailMeeting",
    "mossSoftenedTrail",
  ].forEach((name) =>
    assert.match(worldImport, new RegExp(`\\b${name}\\b`)),
  );
});

test("walking residents leave only a derived momentary path trace", () => {
  const world = newWorld();
  assert.match(MOVEMENT_TRAIL.label, /hetkeksi/);
  assert.deepEqual(
    PEOPLE.map((_, id) => movementTrail(world, id)),
    [null, null, null],
  );

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  directions.forEach(([dx, dy], id) => {
    const residentId = id % PEOPLE.length,
      resident = world.people[residentId];
    resident.x = 12;
    resident.y = 12;
    resident.route = [[12, 12], [12 + dx, 12 + dy]];
    const trail = movementTrail(world, residentId);
    assert.equal(trail.id, residentId);
    assert.equal(trail.x, 12);
    assert.equal(trail.y, 12);
    assert.ok(Math.abs(trail.dx - dx) < Number.EPSILON);
    assert.ok(Math.abs(trail.dy - dy) < Number.EPSILON);
    assert.match(trail.label, new RegExp(`^${PEOPLE[residentId].name}`));
    resident.route = [];
    assert.equal(movementTrail(world, residentId), null);
  });

  step(world, 0.75);
  assert.ok(PEOPLE.every((_, id) => movementTrail(world, id)));
  const saved = JSON.parse(serialize(world));
  assert.equal(saved.version, 3);
  assert.equal("movementTrail" in saved, false);
  assert.ok(saved.people.every((resident) => !("route" in resident)));
});

test("two current path traces can meet briefly without saved history", () => {
  const world = newWorld();
  assert.match(PASSING_TRAIL.label, /hetken samalla polulla/);
  assert.equal(passingTrailMeeting(world), null);

  world.people[0].x = 12.85;
  world.people[0].y = 12;
  world.people[0].route = [[13, 12]];
  world.people[1].x = 12.15;
  world.people[1].y = 12;
  world.people[1].route = [[12, 12], [11, 12]];
  const meeting = passingTrailMeeting(world);
  assert.deepEqual(meeting.members, [0, 1]);
  assert.ok(Math.abs(meeting.x - 12.5) < Number.EPSILON);
  assert.equal(meeting.y, 12);
  assert.ok(meeting.strength > 0);
  assert.match(meeting.label, /^Aavan ja Otson/);

  world.people[1].y = 12.2;
  assert.equal(passingTrailMeeting(world), null);
  world.people[1].y = 12;
  world.people[1].x = 10;
  assert.equal(passingTrailMeeting(world), null);
  world.people[0].route = [];
  assert.equal(passingTrailMeeting(world), null);

  const saved = JSON.parse(serialize(world));
  assert.equal("passingTrailMeeting" in saved, false);
  assert.ok(saved.people.every((resident) => !Array.isArray(resident.route)));

  const naturalWorld = newWorld(),
    naturalLabels = [];
  for (let frame = 0; frame < 1320; frame += 1) {
    step(naturalWorld, 0.1);
    const naturalMeeting = passingTrailMeeting(naturalWorld);
    if (naturalMeeting) naturalLabels.push(naturalMeeting.label);
  }
  assert.ok(naturalLabels.some((label) => /^Aavan ja Otson/.test(label)));
  assert.ok(naturalLabels.some((label) => /^Otson ja Pajun/.test(label)));
  for (let frame = 0; frame < 30; frame += 1) step(naturalWorld, 0.1);
  assert.equal(passingTrailMeeting(naturalWorld), null);
});

test("moss briefly softens a passing trail more as the stone ages", () => {
  const world = newWorld(),
    resident = world.people[2];
  resident.x = 10;
  resident.y = 7.2;
  resident.route = [[10, 8]];

  world.elapsed = 2 * DAY;
  const firstMoss = mossSoftenedTrail(world);
  assert.equal(firstMoss.id, 2);
  assert.equal(firstMoss.stage, 1);
  assert.ok(firstMoss.strength > 0);
  assert.match(firstMoss.label, /^Ohut sammaljuova pehmentää Pajun/);

  world.elapsed = 4 * DAY;
  const spreadingMoss = mossSoftenedTrail(world);
  assert.equal(spreadingMoss.stage, 2);
  assert.ok(spreadingMoss.strength > firstMoss.strength);
  assert.match(spreadingMoss.label, /^Levinnyt sammal pehmentää Pajun/);

  world.elapsed = 6 * DAY;
  const matureMoss = mossSoftenedTrail(world);
  assert.equal(matureMoss.stage, 3);
  assert.ok(matureMoss.strength > spreadingMoss.strength);
  assert.match(matureMoss.label, /^Pehmeä sammal sulauttaa Pajun/);
  assert.equal(MOSS_TRAIL.labels.length, 4);

  resident.route = [];
  assert.equal(mossSoftenedTrail(world), null);
  resident.route = [[10, 8]];
  resident.x = 14;
  assert.equal(mossSoftenedTrail(world), null);
  world.elapsed = 0;
  resident.x = 10;
  assert.equal(mossSoftenedTrail(world), null);

  world.elapsed = 6 * DAY;
  const saved = JSON.parse(serialize(world));
  assert.equal("mossSoftenedTrail" in saved, false);
  assert.ok(saved.people.every((person) => !Array.isArray(person.route)));
});

test("each home has a distinct detail that reflects its resident", () => {
  assert.equal(HOME_DETAILS.length, PEOPLE.length);
  assert.deepEqual(
    HOME_DETAILS.map(({ key }) => key),
    ["seedling-pots", "shore-stones", "twig-mobile"],
  );
  HOME_DETAILS.forEach((detail, id) => {
    assert.match(detail.label, new RegExp(`^${PEOPLE[id].name}`));
    assert.ok(detail.label.length < 100);
    assert.match(detail.homeLabel, new RegExp(`${PEOPLE[id].name} on kotona\\.$`));
    assert.ok(detail.homeLabel.length < 100);
  });
});

test("each doorstep detail shows only when its resident is home", () => {
  const world = newWorld();
  assert.deepEqual(
    PEOPLE.map((_, id) => residentAtHome(world, id)),
    [true, true, true],
  );

  step(world, 0.75);
  assert.deepEqual(
    PEOPLE.map((_, id) => residentAtHome(world, id)),
    [false, false, false],
  );
  assert.equal(world.events.length, 1);

  const restored = restore(serialize(world));
  assert.deepEqual(
    PEOPLE.map((_, id) => residentAtHome(restored, id)),
    [false, false, false],
  );
  assert.equal(JSON.parse(serialize(restored)).version, 3);

  restored.people[1].x = PEOPLE[1].home[0];
  restored.people[1].y = PEOPLE[1].home[1];
  restored.people[1].route = [];
  assert.deepEqual(
    PEOPLE.map((_, id) => residentAtHome(restored, id)),
    [false, true, false],
  );
});

test("weather adds a readable accent without replacing a home sign", () => {
  assert.deepEqual(Object.keys(HOME_WEATHER), [
    "clear",
    "mist",
    "rain",
    "clearing",
  ]);
  const descriptions = [0, DAY, 2 * DAY, 3 * DAY].map(homeWeather);
  assert.deepEqual(descriptions, Object.values(HOME_WEATHER));
  assert.equal(new Set(descriptions).size, 4);
  descriptions.forEach((description) => {
    assert.match(description, /kotonaolon merki/);
    assert.ok(description.length < 90);
  });
  HOME_DETAILS.forEach(({ homeLabel }, id) => {
    assert.match(homeLabel, new RegExp(`${PEOPLE[id].name} on kotona`));
  });
});

test("each resident has a distinct selectable way of noticing the island", () => {
  assert.equal(ATTENTION_DETAILS.length, PEOPLE.length);
  assert.deepEqual(
    ATTENTION_DETAILS.map(({ key }) => key),
    ["sprout", "ripples", "trail"],
  );
  ATTENTION_DETAILS.forEach((detail, id) => {
    assert.match(detail.label, new RegExp(`^${PEOPLE[id].name}`));
    assert.ok(detail.label.length < 100);
  });
});

test("weather gives every attention trace a calm readable variation", () => {
  assert.deepEqual(Object.keys(ATTENTION_WEATHER), [
    "clear",
    "mist",
    "rain",
    "clearing",
  ]);
  const descriptions = [0, DAY, 2 * DAY, 3 * DAY].map(attentionWeather);
  assert.deepEqual(descriptions, Object.values(ATTENTION_WEATHER));
  assert.equal(new Set(descriptions).size, 4);
  descriptions.forEach((description) => assert.ok(description.length < 80));
});

test("the shore follows one slow tide cycle every world day", () => {
  const atHour = (hour) => DAY + (DAY * (hour - 8)) / 24,
    high = tide(atHour(6)),
    falling = tide(atHour(12)),
    low = tide(atHour(18)),
    rising = tide(atHour(0));
  assert.deepEqual(
    [high.key, falling.key, low.key, rising.key],
    ["high", "falling", "low", "rising"],
  );
  assert.equal(high.level, 1);
  assert.ok(Math.abs(falling.level - 0.5) < Number.EPSILON);
  assert.equal(low.level, 0);
  assert.ok(Math.abs(rising.level - 0.5) < Number.EPSILON);
  assert.deepEqual(
    [high, falling, low, rising].map(({ label }) => label),
    Object.values(TIDE_STATES),
  );
  assert.deepEqual(tide(atHour(9)), tide(atHour(9) + DAY));
});

test("Otso occasionally notices high water on his existing morning shore visit", () => {
  assert.deepEqual(tideObservation(0), {
    action: "Seuraa korkeaa vesirajaa",
    event: "pysähtyi kirkkaana aamuna seuraamaan korkealle ulottuvaa vesirajaa.",
  });
  assert.equal(tideObservation(25), null);
  assert.equal(tideObservation(DAY), null);
  assert.deepEqual(tideObservation(4 * DAY), tideObservation(0));
  assert.deepEqual(routine(1, 0), {
    target: PLACES.shore,
    ...tideObservation(0),
  });
  assert.equal(routine(1, DAY).action, "Kuuntelee merta");

  const memory = { at: 3 * DAY + 95, pair: 1 };
  assert.equal(routine(1, 4 * DAY, memory).action, "Muisto vie metsäpolulle");

  const world = newWorld();
  while (
    !world.events.some((event) => event.text.includes("korkealle ulottuvaa vesirajaa")) &&
    world.elapsed < 40
  )
    step(world, 1);
  assert.match(world.events[0].text, /Otso pysähtyi.*vesirajaa/);
  assert.equal(
    world.events.filter((event) => event.text.includes("korkealle ulottuvaa vesirajaa"))
      .length,
    1,
  );
  while (phase(world.elapsed) !== "evening") step(world, 1);
  assert.deepEqual(dayReflection(world), {
    key: "tide",
    label: "korkea vesiraja",
    text: "Otso kertoo aamun korkeasta vesirajasta.",
  });
});

test("low tide briefly reshapes each rain-borne shore trace", () => {
  const clearingAt = (cycle, hour) =>
      (3 + cycle * 4) * DAY + (DAY * (hour - 8)) / 24,
    fading = lowTideTrace(clearingAt(0, 15)),
    stone = lowTideTrace(clearingAt(0, 18)),
    shell = lowTideTrace(clearingAt(1, 18)),
    driftwood = lowTideTrace(clearingAt(2, 18));
  assert.equal(lowTideTrace(clearingAt(0, 13)), null);
  assert.equal(lowTideTrace(clearingAt(0, 23)), null);
  assert.equal(lowTideTrace(18), null);
  assert.ok(fading.strength > 0 && fading.strength < 1);
  assert.deepEqual(
    [stone.key, shell.key, driftwood.key],
    ["stone-wash", "shell-fan", "driftwood-lines"],
  );
  assert.deepEqual(
    [stone, shell, driftwood].map(({ strength }) => strength),
    [1, 1, 1],
  );
  assert.match(stone.label, /vaalean kiven.*huuhtoutumisjälkeä/);
  assert.match(shell.label, /simpukankuoren.*hiekkakuvion/);
  assert.match(driftwood.label, /ajopuun oksan.*veden piirtämää juovaa/);
});

test("the forest path stone slowly gathers moss as days pass", () => {
  const stages = [1, 3, 5, 7, 20].map((day) =>
    forestPathMoss((day - 1) * DAY),
  );
  assert.deepEqual(
    stages.map(({ key }) => key),
    ["bare", "first-moss", "spreading-moss", "mossy", "mossy"],
  );
  assert.deepEqual(
    stages.map(({ stage }) => stage),
    [0, 1, 2, 3, 3],
  );
  assert.deepEqual(
    stages.map(({ coverage }) => coverage),
    [0, 1 / 3, 2 / 3, 1, 1],
  );
  stages.forEach(({ label }) => {
    assert.match(label, /Metsäpolun|Sammal/);
    assert.ok(label.length < 80);
  });
  const saved = newWorld();
  saved.elapsed = 4 * DAY;
  assert.deepEqual(
    forestPathMoss(restore(serialize(saved)).elapsed),
    forestPathMoss(saved.elapsed),
  );
  assert.equal(saved.version, 3);
});

test("each evening pair leaves one shared detail after meeting", () => {
  assert.deepEqual(
    SHARED_EVENING_DETAILS.map(({ key }) => key),
    ["sprout-ripples", "ripples-trail", "sprout-trail"],
  );
  const world = newWorld();
  assert.equal(sharedEveningDetail(world), null);
  for (let pair = 0; pair < SHARED_EVENING_DETAILS.length; pair++) {
    firstMeeting(world);
    assert.equal(world.lastEncounter.pair, pair);
    assert.deepEqual(sharedEveningDetail(world), SHARED_EVENING_DETAILS[pair]);
    const loaded = restore(serialize(world));
    assert.deepEqual(sharedEveningDetail(loaded), SHARED_EVENING_DETAILS[pair]);
    while (sharedEveningDetail(world)) step(world, 1);
    assert.equal(sharedEveningDetail(world), null);
  }
});

test("either participant can gently emphasize their part of the shared trace", () => {
  assert.deepEqual(
    SHARED_EVENING_DETAILS.map(({ members }) => members),
    [[0, 1], [1, 2], [0, 2]],
  );
  const world = newWorld();
  assert.equal(sharedEveningPerspective(world, 0), "");
  for (let pair = 0; pair < SHARED_EVENING_DETAILS.length; pair++) {
    firstMeeting(world);
    const detail = SHARED_EVENING_DETAILS[pair];
    const [first, second] = detail.members;
    const outsider = PEOPLE.findIndex((_, id) => !detail.members.includes(id));
    assert.equal(
      sharedEveningPerspective(world, first),
      detail.perspectives[first],
    );
    assert.equal(
      sharedEveningPerspective(world, second),
      detail.perspectives[second],
    );
    assert.notEqual(
      sharedEveningPerspective(world, first),
      sharedEveningPerspective(world, second),
    );
    assert.equal(sharedEveningPerspective(world, outsider), "");
    while (sharedEveningDetail(world)) step(world, 1);
    assert.equal(sharedEveningPerspective(world, first), "");
  }
});

test("weather reshapes a shared trace without hiding either participant", () => {
  assert.deepEqual(Object.keys(SHARED_EVENING_WEATHER), [
    "clear",
    "mist",
    "rain",
    "clearing",
  ]);
  const world = newWorld();
  assert.equal(sharedEveningWeather(world), "");
  const descriptions = [0, 1, 2, 3].map((day) => {
    world.elapsed = day * DAY + (DAY * 5) / 12;
    world.lastEncounter = { at: world.elapsed - 1, pair: day % 3 };
    assert.ok(sharedEveningDetail(world));
    return sharedEveningWeather(world);
  });
  assert.deepEqual(descriptions, Object.values(SHARED_EVENING_WEATHER));
  assert.equal(new Set(descriptions).size, 4);
  descriptions.forEach((description) => assert.ok(description.length < 90));
  world.elapsed += DAY / 6;
  assert.equal(phase(world.elapsed), "night");
  assert.equal(sharedEveningWeather(world), "");
});

test("the shared trace fades briefly as evening becomes night", () => {
  const world = newWorld(),
    atHour = (hour) => (DAY * (hour - 8)) / 24;
  world.lastEncounter = { at: atHour(18), pair: 0 };

  world.elapsed = atHour(20.5);
  assert.equal(sharedEveningFade(world), 1);
  assert.equal(sharedEveningTransition(world), "");
  assert.ok(sharedEveningDetail(world));

  world.elapsed = atHour(20.875);
  assert.equal(sharedEveningFade(world), 0.5);
  assert.equal(sharedEveningTransition(world), SHARED_EVENING_FADE.label);
  assert.ok(sharedEveningDetail(world));

  world.elapsed = atHour(21.1);
  assert.equal(phase(world.elapsed), "night");
  assert.ok(sharedEveningFade(world) > 0);
  assert.ok(sharedEveningDetail(world));

  world.elapsed = atHour(21.25);
  assert.equal(sharedEveningFade(world), 0);
  assert.equal(sharedEveningTransition(world), "");
  assert.equal(sharedEveningDetail(world), null);
});

test("every home and activity location is connected by land", () => {
  const points = [...PEOPLE.map((p) => p.home), ...Object.values(PLACES)];
  for (const a of points)
    for (const b of points) {
      assert.ok(terrain(...a));
      if (a.join() === b.join()) continue;
      const path = pathTo(a, b);
      assert.deepEqual(path.at(-1), b);
      for (const p of path) assert.ok(terrain(...p));
    }
});
test("residents complete routines across several day/night cycles without leaving the island", () => {
  const w = newWorld(),
    actions = new Set();
  for (let i = 0; i < DAY * 4; i++) {
    step(w, 1);
    for (const p of w.people) {
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y));
      assert.ok(terrain(Math.round(p.x), Math.round(p.y)));
      actions.add(p.action);
    }
  }
  assert.ok(actions.has("Lepää kotona"));
  assert.ok(actions.has("Viipyy nuotiolla"));
  assert.ok(actions.has("Hoitaa puutarhaa"));
  assert.equal(clock(w.elapsed).day, 5);
  assert.ok(w.events.length <= 12);
});
test("weather follows a calm four-day cycle and announces each new day", () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((day) => weather(day * DAY).key),
    ["clear", "mist", "rain", "clearing", "clear"],
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((day) => weather(day * DAY).label),
    ["Tyyni pouta", "Leijuva utu", "Hiljainen sade", "Kirkastuva sää"],
  );
  const w = newWorld();
  while (clock(w.elapsed).day === 1) step(w, 1);
  assert.equal(weather(w.elapsed).key, "mist");
  assert.equal(
    w.events[0].text,
    "Uuden päivän mukana saaren ylle nousi hento utu.",
  );
});
test("quiet rain nourishes planted trees without changing the saved tree shape", () => {
  const clearGrowth = treeGrowth({ at: 0 }, 40),
    rainGrowth = treeGrowth({ at: 480 }, 520),
    afterRain = treeGrowth({ at: 560 }, 650);
  assert.ok(rainGrowth > clearGrowth);
  assert.ok(afterRain > treeGrowth({ at: 0 }, 90));
  assert.equal(treeGrowth({ at: 0 }, DAY), 1);

  const w = newWorld();
  while (weather(w.elapsed).key !== "rain") step(w, 1);
  const result = plantTree(w);
  assert.equal(result.ok, true);
  assert.match(result.message, /Sade auttaa/);
  assert.match(w.events[0].text, /sade ravitsi taimea/);
  const loaded = restore(serialize(w));
  assert.deepEqual(loaded.planted, w.planted);
  assert.equal(treeGrowth(loaded.planted[0], loaded.elapsed), treeGrowth(w.planted[0], w.elapsed));
});
test("residents take turns noticing mature visitor-planted trees", () => {
  const world = newWorld();
  assert.equal(plantTree(world).ok, true);
  const tree = world.planted[0];
  assert.equal(plantedTreeVisit(0, 30, world.planted), null);
  assert.equal(plantedTreeVisit(0, DAY + 30, world.planted), null);
  assert.deepEqual(plantedTreeVisit(1, DAY + 30, world.planted), {
    target: [tree.x, tree.y],
    action: "Katselee kasvavaa latvusta",
    event: "pysähtyi kävijän istuttaman puun luo katselemaan sen latvusta.",
  });
  assert.deepEqual(plantedTreeVisit(2, 2 * DAY + 30, world.planted), {
    target: [tree.x, tree.y],
    action: "Kuuntelee sadetta puun suojassa",
    event: "pysähtyi kävijän istuttaman puun suojaan kuuntelemaan sadetta.",
  });
  assert.equal(routine(1, DAY + 30, null, []).action, "Tutkii metsäpolkua");
  assert.equal(
    routine(1, DAY + 30, null, world.planted).action,
    "Katselee kasvavaa latvusta",
  );

  const grove = newWorld();
  assert.equal(plantTree(grove).ok, true);
  assert.equal(plantTree(grove).ok, true);
  const mature = [...grove.planted].sort(
    (a, b) => a.at - b.at || a.x - b.x || a.y - b.y,
  );
  assert.deepEqual(plantedTreeVisit(1, DAY + 30, grove.planted).target, [
    mature[1].x,
    mature[1].y,
  ]);
  assert.deepEqual(plantedTreeVisit(2, 2 * DAY + 30, grove.planted).target, [
    mature[0].x,
    mature[0].y,
  ]);

  while (
    !world.events.some((event) => event.text.includes("katselemaan sen latvusta")) &&
    world.elapsed < DAY + 100
  )
    step(world, 1);
  assert.match(world.events[0].text, /Otso pysähtyi.*istuttaman puun/);
  assert.equal(
    world.events.filter((event) => event.text.includes("katselemaan sen latvusta"))
      .length,
    1,
  );
});
test("clearing mornings leave a changing trace on the shore for Otso", () => {
  assert.equal(shoreTrace(0), null);
  assert.equal(shoreTrace(2 * DAY), null);
  assert.deepEqual(
    [3, 7, 11, 15].map((day) => shoreTrace(day * DAY).key),
    ["stone", "shell", "driftwood", "stone"],
  );
  assert.deepEqual(routine(1, 3 * DAY), {
    target: PLACES.shore,
    action: "Tutkii vaaleaa kiveä",
    event: "löysi sateen jäljiltä rannalta sileän, vaalean kiven.",
  });
  assert.equal(routine(1, 5 * DAY).action, "Kuuntelee merta");

  const world = newWorld();
  while (
    !world.events.some((event) => event.text.includes("vaalean kiven")) &&
    world.elapsed < 3 * DAY + 90
  )
    step(world, 1);
  assert.match(world.events[0].text, /Otso löysi.*vaalean kiven/);
  for (let i = 0; i < 20; i++) step(world, 1);
  assert.equal(
    world.events.filter((event) => event.text.includes("vaalean kiven")).length,
    1,
  );
});
test("residents notice quiet rain while memories and keepsakes guide their morning", () => {
  assert.deepEqual(
    [0, 1, 2].map((id) => routine(id, 2 * DAY).action),
    [
      "Tutkii Pajun ruohorengasta",
      "Katselee sateen renkaita",
      "Tutkii sateistä metsäpolkua",
    ],
  );
  assert.deepEqual(routine(1, 2 * DAY).target, PLACES.shore);
  assert.match(routine(1, 2 * DAY).event, /sadepisaroiden renkaita/);

  const world = newWorld();
  while (world.elapsed < 2 * DAY) step(world, 1);
  assert.equal(world.people[0].action, "Tutkii Pajun ruohorengasta");
  assert.equal(
    world.events.filter((event) =>
      event.text.includes("Aava löysi puutarhan kiveltä"),
    ).length,
    1,
  );

  const memory = { at: 340, pair: 1 };
  assert.deepEqual(routine(1, 2 * DAY, memory), {
    target: PLACES.lookout,
    action: "Muisto vie metsäpolulle",
    event: "seurasi muistoaan metsäpolulle Pajun kertomuksen innoittamana.",
  });
});
test("clear-morning butterflies briefly change Aava's garden visit", () => {
  assert.equal(gardenButterflies(0), true);
  assert.equal(gardenButterflies(24.9), true);
  assert.equal(gardenButterflies(25), false);
  assert.equal(gardenButterflies(DAY), false);
  assert.equal(gardenButterflies(4 * DAY), true);
  assert.deepEqual(routine(0, 0), {
    target: PLACES.garden,
    action: "Seuraa perhosten lentoa",
    event: "jäi seuraamaan puutarhassa lepattelevia perhosia.",
  });

  const world = newWorld();
  while (world.elapsed < 15) step(world, 1);
  assert.equal(world.people[0].action, "Seuraa perhosten lentoa");
  assert.equal(
    world.events.filter((event) => event.text.includes("lepattelevia perhosia"))
      .length,
    1,
  );
  while (world.elapsed < 25) step(world, 1);
  assert.equal(world.people[0].action, "Hoitaa puutarhaa");

  const memory = { at: 820, pair: 0 };
  assert.equal(routine(0, 4 * DAY, memory).action, "Muisto vie rannalle");
});
test("clear evenings lift sparks from the fire and give Paju a quiet task", () => {
  assert.equal(fireSparks(89.9), false);
  assert.equal(fireSparks(90), true);
  assert.equal(fireSparks(129.9), true);
  assert.equal(fireSparks(130), false);
  assert.equal(fireSparks(DAY + 90), false);
  assert.equal(fireSparks(4 * DAY + 90), true);
  assert.equal(routine(0, 90).action, "Viipyy nuotiolla");
  assert.deepEqual(routine(2, 90), {
    target: [PLACES.fire[0] + 1, PLACES.fire[1] + 1],
    action: "Kuuntelee nuotion rätinää",
    event: "kohensi nuotiota ja jäi kuuntelemaan kipinöiden rätinää.",
  });

  const world = newWorld();
  while (
    !world.events.some((event) => event.text.includes("kipinöiden rätinää")) &&
    world.elapsed < 130
  )
    step(world, 1);
  assert.match(world.events[0].text, /Paju kohensi nuotiota/);
  for (let i = 0; i < 15; i++) step(world, 1);
  assert.equal(
    world.events.filter((event) => event.text.includes("kipinöiden rätinää"))
      .length,
    1,
  );
});
test("the evening fire echoes only an observation that actually happened that day", () => {
  const clearDay = newWorld();
  while (phase(clearDay.elapsed) !== "evening") step(clearDay, 1);
  assert.deepEqual(dayReflection(clearDay), {
    key: "tide",
    label: "korkea vesiraja",
    text: "Otso kertoo aamun korkeasta vesirajasta.",
  });
  assert.deepEqual(
    dayReflection(restore(serialize(clearDay))),
    dayReflection(clearDay),
  );

  const quietEvening = newWorld();
  quietEvening.elapsed = 90;
  quietEvening.events = [];
  assert.equal(dayReflection(quietEvening), null);

  const plantedDay = newWorld();
  assert.equal(plantTree(plantedDay).ok, true);
  while (
    !(clock(plantedDay.elapsed).day === 2 &&
      phase(plantedDay.elapsed) === "evening")
  )
    step(plantedDay, 1);
  assert.deepEqual(dayReflection(plantedDay), {
    key: "tree",
    label: "istutettu puu",
    text: "Otso kertoo pysähdyksestään kävijän istuttaman puun luona.",
  });

  while (
    !(clock(clearDay.elapsed).day === 2 &&
      phase(clearDay.elapsed) === "evening")
  )
    step(clearDay, 1);
  assert.equal(dayReflection(clearDay), null);
});
test("small forest lights make clear nights briefly visible", () => {
  assert.equal(nightLights(129.9), false);
  assert.equal(nightLights(130), true);
  assert.equal(nightLights(159.9), true);
  assert.equal(nightLights(160), false);
  assert.equal(nightLights(DAY + 130), false);
  assert.equal(nightLights(4 * DAY + 130), true);

  const world = newWorld();
  while (world.elapsed < 150) step(world, 1);
  assert.equal(
    world.events.filter((event) =>
      event.text.includes("Metsän hämärään syttyi pieniä valoja"),
    ).length,
    1,
  );
  for (let i = 0; i < 9; i++) step(world, 1);
  assert.equal(
    world.events.filter((event) =>
      event.text.includes("Metsän hämärään syttyi pieniä valoja"),
    ).length,
    1,
  );
});
test("residents alternate between two familiar daytime routes", () => {
  assert.deepEqual(daytimeRoute(30), ["lookout", "garden", "shore"]);
  assert.deepEqual(daytimeRoute(DAY + 30), ["shore", "lookout", "garden"]);
  assert.deepEqual(daytimeRoute(2 * DAY + 30), ["lookout", "garden", "shore"]);
  assert.deepEqual(
    [0, 1, 2].map((id) => routine(id, DAY + 30).target),
    [PLACES.shore, PLACES.lookout, PLACES.garden],
  );
  assert.deepEqual(
    [0, 1, 2].map((id) => routine(id, DAY + 30).action),
    ["Kuuntelee merta", "Tutkii metsäpolkua", "Punoo ruohorengasta"],
  );
  assert.deepEqual(
    [0, 1, 2].map((id) => routine(id, 2 * DAY + 30).action),
    [
      "Tutkii sateistä metsäpolkua",
      "Kuuntelee sadetta puutarhassa",
      "Katselee sateen renkaita",
    ],
  );

  const world = newWorld();
  while (world.elapsed < DAY + 70) step(world, 1);
  assert.deepEqual(
    world.people.map(({ x, y }) => [x, y]),
    [PLACES.shore, PLACES.lookout, PLACES.garden],
  );
  assert.deepEqual(
    world.people.map(({ action }) => action),
    ["Kuuntelee merta", "Tutkii metsäpolkua", "Punoo ruohorengasta"],
  );
});
test("Paju leaves a grass ring for Aava to notice the next morning", () => {
  assert.equal(gardenKeepsake(DAY + 39.9), null);
  assert.equal(gardenKeepsake(DAY + 40).label, "Pajun punoma ruohorengas");
  assert.equal(gardenKeepsake(2 * DAY + 29.9).action, "Tutkii Pajun ruohorengasta");
  assert.equal(gardenKeepsake(2 * DAY + 30), null);
  assert.equal(gardenKeepsake(3 * DAY), null);
  assert.deepEqual(routine(2, DAY + 40), {
    target: PLACES.garden,
    action: "Punoo ruohorengasta",
    event: "punoi ruohosta pienen renkaan ja jätti sen puutarhan kivelle.",
  });
  assert.deepEqual(routine(0, 2 * DAY), {
    target: PLACES.garden,
    action: "Tutkii Pajun ruohorengasta",
    event: "löysi puutarhan kiveltä Pajun punoman pienen ruohorenkaan.",
  });

  const memory = { at: DAY + 95, pair: 0 };
  assert.equal(routine(0, 2 * DAY, memory).action, "Muisto vie rannalle");

  const world = newWorld();
  while (
    !world.events.some((event) => event.text.includes("jätti sen puutarhan kivelle")) &&
    world.elapsed < DAY + 90
  )
    step(world, 1);
  assert.match(world.events[0].text, /Paju punoi ruohosta/);
  while (
    !world.events.some((event) => event.text.includes("Pajun punoman")) &&
    world.elapsed < 2 * DAY + 30
  )
    step(world, 1);
  assert.match(world.events[0].text, /Aava löysi.*Pajun punoman/);
});
test("planting is bounded, unique and survives serialization", () => {
  const w = newWorld();
  for (let i = 0; i < 24; i++) assert.equal(plantTree(w).ok, true);
  assert.equal(plantTree(w).ok, false);
  assert.equal(new Set(w.planted.map((p) => p.x + "," + p.y)).size, 24);
  step(w, 1);
  const loaded = restore(serialize(w));
  assert.deepEqual(loaded.planted, w.planted);
  assert.equal(loaded.elapsed, w.elapsed);
  assert.deepEqual(loaded.events, w.events);
});
test("corrupt or incompatible saved data recovers safely", () => {
  for (const s of [
    "broken",
    "null",
    "{}",
    '{"version":2}',
    '{"version":1,"elapsed":-5}',
  ])
    assert.deepEqual(restore(s), newWorld());
  const w = restore(
    JSON.stringify({
      version: 1,
      elapsed: 5,
      people: [null, { x: 100, y: 100 }],
      planted: [null, { x: 0, y: 0, at: 0 }],
      events: [null, { at: 0, text: 4 }],
    }),
  );
  assert.equal(w.planted.length, 0);
  assert.equal(w.events.length, 0);
  assert.equal(w.people.length, 3);
  for (const p of w.people) assert.ok(terrain(p.x, p.y));
});

function firstMeeting(world, dt = 1) {
  const previous = world.lastEncounter?.at;
  for (let i = 0; i < DAY * 2 / dt; i++) {
    step(world, dt);
    if (world.lastEncounter && world.lastEncounter.at !== previous) return;
  }
  assert.fail('The evening passed without a meeting');
}

test('evening encounters are visible, stationary, bounded and rotate between all pairs', () => {
  const w = newWorld();
  for (const expectedPair of [0, 1, 2, 0]) {
    firstMeeting(w);
    assert.equal(w.lastEncounter.pair, expectedPair);
    assert.equal(w.people.filter(p => p.action.startsWith('Juttelee:')).length, 2);
    assert.ok(w.people.every(p => p.route.length === 0));
    const positions = w.people.map(({x, y}) => [x, y]);
    for (let i = 0; i < 9; i++) step(w, 1);
    assert.deepEqual(w.people.map(({x, y}) => [x, y]), positions);
    assert.equal(w.people.filter(p => p.action.startsWith('Juttelee:')).length, 2);
    step(w, 1);
    assert.deepEqual(
      w.people.map((p) => p.action),
      PEOPLE.map((_, id) => routine(id, w.elapsed, w.memories[id]).action),
    );
    assert.equal(w.events.filter(e => e.text === encounterText(w.lastEncounter)).length, 1);
  }
});

test('reloading an encounter preserves its remaining duration and does not replay it', () => {
  const original = newWorld();
  firstMeeting(original);
  for (let i = 0; i < 4; i++) step(original, 1);
  const loaded = restore(serialize(original));
  assert.deepEqual(loaded.lastEncounter, original.lastEncounter);
  assert.deepEqual(loaded.events, original.events);
  const at = loaded.lastEncounter.at;
  step(loaded, 1);
  assert.equal(loaded.people.filter(p => p.action.startsWith('Juttelee:')).length, 2);
  for (let i = 0; i < 5; i++) step(loaded, 1);
  assert.deepEqual(
    loaded.people.map((p) => p.action),
    PEOPLE.map((_, id) => routine(id, loaded.elapsed, loaded.memories[id]).action),
  );
  for (let i = 0; i < 70; i++) step(loaded, 1);
  assert.equal(loaded.lastEncounter.at, at);
  assert.equal(loaded.events.filter(e => e.at === at && e.text === encounterText(loaded.lastEncounter)).length, 1);
});

test('v1 saves migrate without losing the personal island or replacing the storage key', () => {
  const w = newWorld();
  plantTree(w);
  for (let i = 0; i < 20; i++) step(w, 1);
  const legacy = JSON.parse(serialize(w));
  legacy.version = 1;
  delete legacy.lastEncounter;
  const loaded = restore(JSON.stringify(legacy));
  assert.equal(loaded.version, 3);
  assert.equal(loaded.elapsed, legacy.elapsed);
  assert.deepEqual(loaded.planted, legacy.planted);
  assert.deepEqual(loaded.events, legacy.events);
  assert.deepEqual(loaded.people.map(({x, y}) => ({x, y})), legacy.people);
  assert.equal(loaded.lastEncounter, null);
  assert.equal(STORAGE_KEY, 'verso.world.v1');
  firstMeeting(loaded);
  assert.ok(loaded.lastEncounter);
});

test("a conversation leaves a different persistent memory for both participants", () => {
  const w = newWorld();
  firstMeeting(w);
  assert.deepEqual(w.memories, [
    { at: w.lastEncounter.at, pair: 0 },
    { at: w.lastEncounter.at, pair: 0 },
    null,
  ]);
  assert.match(memoryText(0, w.memories[0]), /Otso/);
  assert.match(memoryText(1, w.memories[1]), /Aavan/);
  assert.notEqual(memoryText(0, w.memories[0]), memoryText(1, w.memories[1]));
  assert.equal(memoryText(2, w.memories[0]), "");
  const loaded = restore(serialize(w));
  assert.deepEqual(loaded.memories, w.memories);
  assert.equal(memoryText(0, loaded.memories[0]), memoryText(0, w.memories[0]));
});

test("later meetings refresh only the participants' latest memories", () => {
  const w = newWorld();
  firstMeeting(w);
  const aava = { ...w.memories[0] };
  firstMeeting(w);
  assert.deepEqual(w.memories[0], aava);
  assert.equal(w.memories[1].pair, 1);
  assert.equal(w.memories[2].pair, 1);
  assert.match(memoryText(1, w.memories[1]), /Pajun/);
  assert.match(memoryText(2, w.memories[2]), /Otso/);
});

test("a memory changes both participants' route on the following morning", () => {
  const w = newWorld();
  firstMeeting(w);
  while (!(clock(w.elapsed).day === 2 && phase(w.elapsed) === "morning"))
    step(w, 1);
  assert.deepEqual(memoryVisit(0, w.elapsed, w.memories[0]), {
    target: PLACES.shore,
    action: "Muisto vie rannalle",
    event: "seurasi muistoaan rannalle Otson kertomuksen innoittamana.",
  });
  assert.deepEqual(memoryVisit(1, w.elapsed, w.memories[1]), {
    target: PLACES.garden,
    action: "Muisto vie puutarhaan",
    event: "seurasi muistoaan puutarhaan Aavan kertomuksen innoittamana.",
  });
  assert.equal(memoryVisit(2, w.elapsed, w.memories[2]), null);
  for (let i = 0; i < 45; i++) step(w, 1);
  assert.deepEqual([w.people[0].x, w.people[0].y], PLACES.shore);
  assert.deepEqual([w.people[1].x, w.people[1].y], PLACES.garden);
  assert.deepEqual([w.people[2].x, w.people[2].y], PLACES.lookout);
  assert.equal(w.people[0].action, "Muisto vie rannalle");
  assert.equal(w.people[1].action, "Muisto vie puutarhaan");
  assert.equal(w.events.filter((event) => event.text.includes("seurasi muistoaan")).length, 2);
});

test("a remembered visit happens only on the morning immediately after a meeting", () => {
  const w = newWorld();
  firstMeeting(w);
  const aavaMemory = { ...w.memories[0] };
  while (clock(w.elapsed).day < 3) step(w, 1);
  assert.equal(memoryVisit(0, w.elapsed, aavaMemory), null);
  while (phase(w.elapsed) !== "morning") step(w, 1);
  assert.equal(memoryVisit(0, w.elapsed, aavaMemory), null);
});

test("v2 saves gain memories from their latest valid conversation", () => {
  const w = newWorld();
  firstMeeting(w);
  const legacy = JSON.parse(serialize(w));
  legacy.version = 2;
  delete legacy.memories;
  const loaded = restore(JSON.stringify(legacy));
  assert.equal(loaded.version, 3);
  assert.deepEqual(loaded.memories, [
    { ...loaded.lastEncounter },
    { ...loaded.lastEncounter },
    null,
  ]);
});

test("invalid memories are ignored without losing other saved state", () => {
  const w = newWorld();
  plantTree(w);
  firstMeeting(w);
  const saved = JSON.parse(serialize(w));
  saved.memories = [
    { at: -1, pair: 0 },
    { at: w.elapsed, pair: 2 },
    { at: w.elapsed + 1, pair: 0 },
  ];
  const loaded = restore(JSON.stringify(saved));
  assert.deepEqual(loaded.memories, [null, null, null]);
  assert.deepEqual(loaded.planted, w.planted);
  assert.deepEqual(loaded.lastEncounter, w.lastEncounter);
});

test('invalid encounter data is ignored without discarding a valid saved island', () => {
  const w = newWorld();
  plantTree(w);
  firstMeeting(w);
  for (const lastEncounter of [null, {}, {at: -1, pair: 0}, {at: 0, pair: 0},
    {at: w.elapsed + 1, pair: 0}, {at: w.elapsed, pair: 9}, {at: w.elapsed, pair: -1}]) {
    const saved = {...JSON.parse(serialize(w)), lastEncounter};
    const loaded = restore(JSON.stringify(saved));
    assert.equal(loaded.lastEncounter, null);
    assert.deepEqual(loaded.planted, w.planted);
    assert.equal(loaded.elapsed, w.elapsed);
  }
});

test('frame-sized time steps produce one meeting per evening and pause does not advance it', () => {
  const w = newWorld();
  firstMeeting(w, 1 / 60);
  const saved = serialize(w);
  step(w, 0);
  assert.equal(serialize(w), saved);
  const meeting = {...w.lastEncounter};
  for (let i = 0; i < 35 * 60; i++) step(w, 1 / 60);
  assert.deepEqual(w.lastEncounter, meeting);
  assert.equal(w.events.filter(e => e.at === meeting.at && e.text === encounterText(meeting)).length, 1);
});


test("clearing rainbow follows daylight and weather without changing saves", () => {
  const at = (day, hour) => (day - 1) * DAY + hour / 24 * DAY - DAY / 3;
  for (const day of [1, 2, 3, 5]) assert.equal(clearingRainbow(at(day, 12)), null);
  for (const hour of [0, 6, 7, 18, 21, 23]) assert.equal(clearingRainbow(at(4, hour)), null);
  assert.equal(clearingRainbow(at(4, 8)).strength, 0.5);
  assert.equal(clearingRainbow(at(4, 12)).strength, 1);
  assert.equal(clearingRainbow(at(4, 17)).strength, 0.5);
  assert.deepEqual(clearingRainbow(at(4, 12)), clearingRainbow(at(8, 12)));
  const world = newWorld();
  world.elapsed = at(4, 12);
  const saved = serialize(world);
  assert.match(clearingRainbow(world.elapsed).label, /sateenkaari/);
  assert.equal(serialize(world), saved);
  assert.deepEqual(clearingRainbow(restore(saved).elapsed), clearingRainbow(world.elapsed));
});

test("the sailboat crosses only in fair daylight and resumes from saved time", () => {
  const at = (day, hour) => (day - 1) * DAY + (hour - 8) * DAY / 24;
  for (const day of [2, 3]) assert.equal(sailPassage(at(day, 12)), null);
  for (const day of [4, 5]) {
    assert.equal(sailPassage(at(day, 5)), null);
    assert.equal(sailPassage(at(day, 6)).progress, 0);
    assert.equal(sailPassage(at(day, 12)).progress, 0.5);
    assert.equal(sailPassage(at(day, 18)), null);
  }
  const world = newWorld();
  world.elapsed = at(4, 14);
  assert.deepEqual(sailPassage(restore(serialize(world)).elapsed), sailPassage(world.elapsed));
});

test("evening moon fades at both boundaries and returns with a personal save", () => {
  const at = (day, hour) => (day - 1) * DAY + (hour - 8) * DAY / 24;
  for (const day of [2, 3]) assert.equal(eveningMoon(at(day, 21)), null);
  for (const day of [1, 4]) {
    assert.equal(eveningMoon(at(day, 18)), null);
    assert.equal(eveningMoon(at(day, 18.5)).strength, 0.5);
    assert.equal(eveningMoon(at(day, 21)).strength, 1);
    assert.equal(eveningMoon(at(day, 23.5)).strength, 0.5);
    assert.equal(eveningMoon(at(day + 1, 0)), null);
  }
  const world = newWorld();
  world.elapsed = at(4, 21);
  assert.deepEqual(eveningMoon(restore(serialize(world)).elapsed), eveningMoon(world.elapsed));
});

test("evening stars fade at both boundaries and survive a personal save", () => {
  const at = (day, hour) => (day - 1) * DAY + (hour - 8) * DAY / 24;
  for (const day of [2, 3]) assert.equal(eveningStars(at(day, 22)), null);
  for (const day of [1, 4, 5, 8]) {
    assert.equal(eveningStars(at(day, 20)), null);
    assert.equal(eveningStars(at(day, 20.5)).strength, 0.5);
    assert.equal(eveningStars(at(day, 22)).strength, 1);
    assert.equal(eveningStars(at(day, 23.5)).strength, 0.5);
    assert.equal(eveningStars(at(day + 1, 0)), null);
    assert.equal(eveningStars(at(day + 1, 6)), null);
  }
  const world = newWorld();
  world.elapsed = at(4, 22);
  assert.deepEqual(eveningStars(restore(serialize(world)).elapsed), eveningStars(world.elapsed));
});

test("personal speed survives saving while old or invalid preferences use normal speed", () => {
  const world = newWorld();
  plantTree(world);
  world.elapsed = 77;
  world.paused = true;
  for (const speed of [0.5, 1, 3]) {
    world.speed = speed;
    const restored = restore(serialize(world));
    assert.equal(restored.speed, speed);
    assert.equal(restored.paused, true);
    assert.equal(restored.elapsed, 77);
    assert.deepEqual(restored.planted, world.planted);
  }
  for (const version of [1, 2, 3]) {
    const old = JSON.parse(serialize(world));
    old.version = version;
    delete old.speed;
    assert.equal(restore(JSON.stringify(old)).speed, 1);
    assert.deepEqual(restore(JSON.stringify(old)).planted, world.planted);
  }
  for (const speed of [0, -1, 2, 100, "0.5", null, true]) {
    const invalid = JSON.parse(serialize(world));
    invalid.speed = speed;
    assert.equal(restore(JSON.stringify(invalid)).speed, 1);
    assert.equal(restore(JSON.stringify(invalid)).elapsed, 77);
  }
});


test("restored paused residents describe the saved moment without new events", () => {
  for (const elapsed of [20, 80, 120, 145, 500]) {
    const world = newWorld();
    for (let t = 0; t < elapsed; t++) step(world, 1);
    world.paused = true;
    const restored = restore(serialize(world));
    assert.deepEqual(restored.people.map(p => p.action), world.people.map(p => p.action));
    assert.deepEqual(restored.events, world.events);
    assert.deepEqual(restored.memories, world.memories);
    assert.equal(restored.elapsed, world.elapsed);
    assert.equal(restored.paused, true);
  }
  const world = newWorld();
  while (!world.lastEncounter) step(world, 0.1);
  world.paused = true;
  const restored = restore(serialize(world));
  assert.deepEqual(restored.people.map(p => p.action), world.people.map(p => p.action));
  assert.deepEqual(restored.events, world.events);
  assert.deepEqual(restored.lastEncounter, world.lastEncounter);
});

test("paused walkers keep exact positions across repeated visits and resume on land", () => {
  const world = newWorld();
  step(world, 0.4);
  world.paused = true;
  const positions = world.people.map(({x, y}) => ({x, y}));
  assert.ok(positions.some(p => !Number.isInteger(p.x) || !Number.isInteger(p.y)));
  let restored = world;
  for (let visit = 0; visit < 5; visit++) {
    restored = restore(serialize(restored));
    assert.deepEqual(restored.people.map(({x, y}) => ({x, y})), positions);
    assert.deepEqual(restored.events, world.events);
    assert.equal(restored.elapsed, world.elapsed);
    assert.ok(restored.people.every(p => p.action === "Kulkee polulla"));
  }
  restored.paused = false;
  step(restored, 0.1);
  restored.people.forEach((p, id) => {
    assert.ok(Math.hypot(p.x - positions[id].x, p.y - positions[id].y) <= 0.081);
  });
  for (let t = 0; t < 300; t++) {
    step(restored, 0.1);
    assert.ok(restored.people.every(p => terrain(Math.round(p.x), Math.round(p.y))));
  }
});


test("moon cycles slowly through four shapes without changing saved time", () => {
  const at = (day) => (day - 1) * DAY + 13 * DAY / 24;
  const labels = ["Täysikuu", "Vähenevä puolikuu", "Kapea kuunsirppi", "Kasvava puolikuu"];
  for (let stage = 0; stage < 4; stage++) {
    for (const offset of [1, 4]) {
      const world = newWorld();
      world.elapsed = at(stage * 4 + offset);
      const moon = eveningMoon(world.elapsed);
      assert.equal(moon.stage, stage);
      assert.ok(moon.label.startsWith(labels[stage]));
      assert.equal(moon.light, [1, .65, .35, .65][stage]);
      assert.deepEqual(eveningMoon(restore(serialize(world)).elapsed), moon);
      assert.deepEqual(eveningMoon(world.elapsed + 16 * DAY), moon);
    }
  }
});


test("reload preserves the next walking step without changing old saves", () => {
  const world = newWorld();
  step(world, 0.2);
  const saved = serialize(world);
  const restored = restore(saved);
  step(world, 0.1);
  step(restored, 0.1);
  assert.deepEqual(restored.people.map(({x,y}) => ({x,y})), world.people.map(({x,y}) => ({x,y})));
  const legacy = JSON.parse(saved);
  legacy.people.forEach(p => delete p.next);
  assert.equal(restore(JSON.stringify(legacy)).elapsed, legacy.elapsed);
  for (const next of [[999,999], [null,0], [1.5,2], "bad"]) {
    const malformed = JSON.parse(saved);
    malformed.people.forEach(p => p.next = next);
    assert.deepEqual(restore(JSON.stringify(malformed)).people.map(p => p.route), [[],[],[]]);
  }
});


test("invalid saved positions cannot put residents across a shoreline", () => {
  const world = newWorld();
  step(world, 0.2);
  plantTree(world);
  const data = JSON.parse(serialize(world));
  let shore;
  for (let y = 0; y < 25; y++) for (let x = 0; x < 24; x++) {
    if (terrain(x,y) && !terrain(x+1,y)) shore = {x:x+0.2,y};
  }
  assert.ok(shore);
  for (const position of [shore, {x:10.2,y:10.2}]) {
    const broken = structuredClone(data);
    broken.people[0] = position;
    const restored = restore(JSON.stringify(broken));
    assert.equal(restored.people[0].x, newWorld().people[0].x);
    assert.equal(restored.people[0].y, newWorld().people[0].y);
    assert.equal(restored.elapsed, data.elapsed);
    assert.deepEqual(restored.planted, data.planted);
    assert.deepEqual(restored.events, data.events);
    assert.equal(restored.people[1].x, data.people[1].x);
    assert.equal(restored.people[1].y, data.people[1].y);
  }
});
