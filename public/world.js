export const SIZE = 25;
export const DAY = 240;
export const STORAGE_KEY = "verso.world.v1";
export const ENCOUNTER_DURATION = 10;
const EVENING_PAIRS = [[0, 1], [1, 2], [0, 2]];
const CONVERSATIONS = [
  "Aava ja Otso vaihtoivat kuulumisia puutarhasta ja meren rannalta.",
  "Otso ja Paju vertailivat päivän löytöjä rannalta ja metsäpolulta.",
  "Aava ja Paju pohtivat, mitä kaikkea pienestä siemenestä voi kasvaa.",
];
const MEMORY_TEXTS = [
  [
    "Muistaa, kuinka Otso kertoi meren olleen tänään aivan tyyni.",
    "Muistaa Aavan ajatuksen pienestä alusta ja kasvavasta metsästä.",
  ],
  [
    "Muistaa Pajun löytäneen metsäpolulta uuden, hiljaisen mutkan.",
    "Muistaa, kuinka Otso kuvaili rantaan jääneitä pieniä jälkiä.",
  ],
  [
    "Muistaa Pajun kysymyksen siitä, millainen saari vielä voisi olla.",
    "Muistaa Aavan kertoneen, että jokainen metsä alkaa yhdestä taimesta.",
  ],
];
const MEMORY_VISITS = [
  ["shore", "garden"],
  ["lookout", "shore"],
  ["lookout", "garden"],
];
const DAYTIME_ROUTES = [
  ["lookout", "garden", "shore"],
  ["shore", "lookout", "garden"],
];
const PLACE_DESTINATIONS = {
  garden: "puutarhaan",
  shore: "rannalle",
  lookout: "metsäpolulle",
};
const RAIN_ROUTINES = {
  garden: {
    action: "Kuuntelee sadetta puutarhassa",
    event: "pysähtyi kuuntelemaan sadetta puutarhassa.",
  },
  shore: {
    action: "Katselee sateen renkaita",
    event: "jäi katselemaan sadepisaroiden renkaita rannalla.",
  },
  lookout: {
    action: "Tutkii sateistä metsäpolkua",
    event: "lähti tutkimaan sateen tummentamaa metsäpolkua.",
  },
};
const WEATHER_CYCLE = [
  {
    key: "clear",
    label: "Tyyni pouta",
    description: "Ilma on kirkas ja meri lepää tyynenä.",
    event: "Uusi päivä valkeni tyynenä.",
  },
  {
    key: "mist",
    label: "Leijuva utu",
    description: "Hento utu viipyy saaren yllä.",
    event: "Uuden päivän mukana saaren ylle nousi hento utu.",
  },
  {
    key: "rain",
    label: "Hiljainen sade",
    description: "Kevyt sade kulkee saaren yli ja auttaa taimia kasvamaan.",
    event: "Uusi päivä toi hiljaisen sateen, joka ravitsee saaren taimia.",
  },
  {
    key: "clearing",
    label: "Kirkastuva sää",
    description: "Pilvet väistyvät ja märkä saari saa valoa.",
    event: "Uusi päivä kirkastui sateen jäljiltä.",
  },
];
const SHORE_TRACES = [
  {
    key: "stone",
    label: "vaalea kivi",
    action: "Tutkii vaaleaa kiveä",
    event: "löysi sateen jäljiltä rannalta sileän, vaalean kiven.",
  },
  {
    key: "shell",
    label: "simpukankuori",
    action: "Katselee simpukankuorta",
    event: "löysi sateen jäljiltä rannalta pienen simpukankuoren.",
  },
  {
    key: "driftwood",
    label: "ajopuun oksa",
    action: "Tutkii ajopuun oksaa",
    event: "löysi sateen jäljiltä rannalta sileäksi kuluneen ajopuun oksan.",
  },
];
const LOW_TIDE_TRACE_DETAILS = {
  stone: {
    key: "stone-wash",
    label: "Laskuvesi paljastaa vaalean kiven ympäriltä kaksi kaarevaa huuhtoutumisjälkeä.",
  },
  shell: {
    key: "shell-fan",
    label: "Laskuvesi paljastaa simpukankuoren alta viuhkamaisen hiekkakuvion.",
  },
  driftwood: {
    key: "driftwood-lines",
    label: "Laskuvesi paljastaa ajopuun oksan viereltä kaksi veden piirtämää juovaa.",
  },
};
const FOREST_PATH_MOSS_STAGES = [
  {
    key: "bare",
    label: "Metsäpolun vieressä lepää paljas harmaa kivi.",
  },
  {
    key: "first-moss",
    label: "Metsäpolun kiven reunaan on ilmestynyt ohut sammaljuova.",
  },
  {
    key: "spreading-moss",
    label: "Sammal peittää jo osan metsäpolun kivestä.",
  },
  {
    key: "mossy",
    label: "Metsäpolun kivi on peittynyt pehmeään sammaleeseen.",
  },
];
export const MOSS_STONE = [9.35, 6.65];
export const MOSS_TRAIL = {
  labels: [
    "",
    "Ohut sammaljuova pehmentää {name} ohikiitävän jäljen reunaa polkukiven vierellä.",
    "Levinnyt sammal pehmentää {name} ohikiitävän jäljen reunaa polkukiven vierellä.",
    "Pehmeä sammal sulauttaa {name} ohikiitävän jäljen reunaa polkukiven vierellä.",
  ],
};
const GARDEN_KEEPSAKE = {
  label: "Pajun punoma ruohorengas",
  action: "Tutkii Pajun ruohorengasta",
  event: "löysi puutarhan kiveltä Pajun punoman pienen ruohorenkaan.",
};
const DAY_REFLECTIONS = [
  {
    key: "tree",
    label: "istutettu puu",
    matches: /kävijän istuttaman puun/,
    text: (name) =>
      `${name} kertoo pysähdyksestään kävijän istuttaman puun luona.`,
  },
  {
    key: "keepsake",
    label: "ruohorengas",
    matches: /Pajun punoman pienen ruohorenkaan/,
    text: (name) =>
      `${name} kertoo puutarhakivelle jätetystä ruohorenkaasta.`,
  },
  {
    key: "shore",
    label: "rannan jälki",
    matches: /rannalta (?:sileän, vaalean kiven|pienen simpukankuoren|sileäksi kuluneen ajopuun oksan)/,
    text: (name) =>
      `${name} kertoo sateen rannalle jättämästä pienestä jäljestä.`,
  },
  {
    key: "butterflies",
    label: "puutarhan perhoset",
    matches: /puutarhassa lepattelevia perhosia/,
    text: (name) => `${name} kertoo puutarhassa näkemistään perhosista.`,
  },
  {
    key: "tide",
    label: "korkea vesiraja",
    matches: /korkealle ulottuvaa vesirajaa/,
    text: (name) => `${name} kertoo aamun korkeasta vesirajasta.`,
  },
  {
    key: "rain",
    label: "hiljainen sade",
    matches: /(?:kuuntelemaan sadetta|sadepisaroiden renkaita|sateen tummentamaa metsäpolkua)/,
    text: (name) => `${name} kertoo, miten hiljainen sade muutti saarta.`,
  },
];
export const PEOPLE = [
  {
    name: "Aava",
    color: "#cc815a",
    hair: "#694631",
    home: [9, 10],
    trait: "Puutarhuri",
    thought: "Jokaisessa pienessä alussa on metsän mahdollisuus.",
  },
  {
    name: "Otso",
    color: "#748da2",
    hair: "#453e33",
    home: [14, 9],
    trait: "Rannan kulkija",
    thought: "Rannalla ajatukset löytävät oman paikkansa.",
  },
  {
    name: "Paju",
    color: "#b4aa65",
    hair: "#ab7045",
    home: [12, 15],
    trait: "Utelias tutkija",
    thought: "Ehkä tutunkin polun varrelta löytyy vielä jotain uutta.",
  },
];
export const HOME_DETAILS = [
  {
    key: "seedling-pots",
    label: "Aavan oven vieressä kasvaa kaksi pientä tainta.",
    homeLabel: "Aavan taimien välissä näkyy vaalea merkki: Aava on kotona.",
  },
  {
    key: "shore-stones",
    label: "Otson oven vieressä on rivi meren hiomia kiviä.",
    homeLabel: "Yksi Otson rantakivistä on nostettu pystyyn: Otso on kotona.",
  },
  {
    key: "twig-mobile",
    label: "Pajun räystäällä riippuu oksista sidottu pieni riipus.",
    homeLabel: "Pajun oksariipuksen keskellä näkyy lämmin helmi: Paju on kotona.",
  },
];
export const ATTENTION_DETAILS = [
  {
    key: "sprout",
    label: "Aava huomaa kaksi hentoa lehteä.",
  },
  {
    key: "ripples",
    label: "Otso huomaa maan pinnassa veden kaltaisia renkaita.",
  },
  {
    key: "trail",
    label: "Paju huomaa polussa pienen uuden mutkan.",
  },
];
export const ATTENTION_WEATHER = {
  clear: "Tyynessä poudassa jälki näkyy kirkkaana.",
  mist: "Utu pehmentää jäljen sävyä.",
  rain: "Sade painaa jälkeen oman merkkinsä.",
  clearing: "Kirkastuva valo välähtää jäljessä.",
};
export const HOME_WEATHER = {
  clear: "Tyyni pouta jättää kotonaolon merkin selkeäksi.",
  mist: "Utu piirtää kotonaolon merkin ympärille vaalean kehän.",
  rain: "Sade jättää kotonaolon merkin viereen pienen sinisen pisaran.",
  clearing: "Kirkastuva valo välähtää kotonaolon merkin yllä.",
};
export const MOVEMENT_TRAIL = {
  label: "takana polun ruoho painuu hetkeksi vaaleaksi jäljeksi.",
};
export const PASSING_TRAIL = {
  label: "vaaleat jäljet kohtaavat hetken samalla polulla.",
};
export const SHARED_EVENING_WEATHER = {
  clear: "Tyynessä poudassa yhteisen jäljen kaksi osaa erottuvat selkeinä.",
  mist: "Utu pehmentää yhteistä jälkeä piilottamatta kumpaakaan osaa.",
  rain: "Sade painaa yhteisen jäljen kumpaankin osaan oman merkin.",
  clearing: "Kirkastuva valo välähtää yhteisen jäljen yllä.",
};
export const SHARED_EVENING_FADE = {
  start: 20.5,
  end: 21.25,
  label: "Yhteinen jälki hiipuu hiljaa yön tullessa.",
};
export const TIDE_STATES = {
  high: "Nousuvesi yltää lähelle rantaa.",
  falling: "Vesi vetäytyy hitaasti rannalta.",
  low: "Laskuvesi paljastaa leveän kaistaleen kosteaa hiekkaa.",
  rising: "Vesi nousee hitaasti takaisin rantaan.",
};
export const SHARED_EVENING_DETAILS = [
  {
    key: "sprout-ripples",
    members: [0, 1],
    label: "Aavan versoa ympäröivät Otson vedenrenkaat.",
    perspectives: {
      0: "Aavan verso kirkastuu hieman, mutta Otson renkaat säilyvät sen ympärillä.",
      1: "Otson renkaat kirkastuvat hieman, mutta Aavan verso säilyy niiden keskellä.",
    },
  },
  {
    key: "ripples-trail",
    members: [1, 2],
    label: "Pajun askelpolku kulkee Otson vedenrenkaiden halki.",
    perspectives: {
      1: "Otson renkaat kirkastuvat hieman, mutta Pajun askeleet säilyvät niiden halki.",
      2: "Pajun askeleet kirkastuvat hieman, mutta Otson renkaat säilyvät niiden alla.",
    },
  },
  {
    key: "sprout-trail",
    members: [0, 2],
    label: "Pajun askelpolku päättyy Aavan pieneen versoon.",
    perspectives: {
      0: "Aavan verso kirkastuu hieman, mutta Pajun askeleet säilyvät sen juurella.",
      2: "Pajun askeleet kirkastuvat hieman, mutta Aavan verso säilyy niiden päässä.",
    },
  },
];
export const PLACES = {
  garden: [8, 14],
  fire: [12, 12],
  shore: [18, 12],
  lookout: [10, 6],
};
export function noise(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}
export function terrain(x, y) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return 0;
  const dx = (x - 12) / 1.02,
    dy = (y - 12) / 0.94;
  const edge = 9.7 + Math.sin(x * 0.72) * 0.7 + Math.cos(y * 0.9) * 0.55;
  const d = Math.hypot(dx, dy);
  return d > edge ? 0 : d > edge - 1.3 ? 1 : 2;
}
export const land = [];
for (let y = 0; y < SIZE; y++)
  for (let x = 0; x < SIZE; x++) if (terrain(x, y)) land.push([x, y]);
export function reserved(x, y) {
  return [...PEOPLE.map((p) => p.home), ...Object.values(PLACES)].some(
    ([a, b]) => Math.abs(a - x) <= 1 && Math.abs(b - y) <= 1,
  );
}
export function forest(x, y) {
  return terrain(x, y) === 2 && !reserved(x, y) && noise(x, y) > 0.72;
}
export function pathTo(start, end) {
  const origin = start.map(Math.round),
    key = (p) => p.join(",");
  const queue = [origin],
    visited = new Map([[key(origin), null]]);
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i];
    if (key(p) === key(end)) {
      const path = [];
      let at = p;
      while (visited.get(key(at))) {
        path.unshift(at);
        at = visited.get(key(at));
      }
      return path;
    }
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const n = [p[0] + dx, p[1] + dy];
      if (terrain(...n) && !visited.has(key(n))) {
        visited.set(key(n), p);
        queue.push(n);
      }
    }
  }
  return [];
}
export function clock(elapsed) {
  const t = elapsed + DAY / 3;
  const hour = ((t % DAY) / DAY) * 24;
  return {
    day: Math.floor(t / DAY) + 1,
    hour,
    label: `${String(Math.floor(hour)).padStart(2, "0")}.${String(Math.floor((hour % 1) * 60)).padStart(2, "0")}`,
  };
}
export function phase(elapsed) {
  const h = clock(elapsed).hour;
  return h < 6 || h >= 21
    ? "night"
    : h < 11
      ? "morning"
      : h < 17
        ? "day"
        : "evening";
}
export function weather(elapsed) {
  return WEATHER_CYCLE[(clock(elapsed).day - 1) % WEATHER_CYCLE.length];
}
// The clearing day's broad rainbow follows world time, including pause.
export function clearingRainbow(elapsed) {
  const h = clock(elapsed).hour;
  if (weather(elapsed).key !== "clearing" || h <= 7 || h >= 18) return null;
  const strength = Math.min(1, (h - 7) / 2, (18 - h) / 2);
  return { strength, label: "Sateen jälkeen saaren taakse kaartuu sateenkaari." };
}
export function eveningMoon(elapsed) {
  const sky = weather(elapsed).key;
  const { hour, day } = clock(elapsed);
  if ((sky !== "clear" && sky !== "clearing") || hour <= 18) return null;
  const stage = Math.floor((day - 1) / 4) % 4;
  const names = ["Täysikuu", "Vähenevä puolikuu", "Kapea kuunsirppi", "Kasvava puolikuu"];
  const light = [1, 0.65, 0.35, 0.65][stage];
  return {
    strength: Math.min(1, hour - 18, 24 - hour),
    stage,
    light,
    label: `${names[stage]} piirtää ${stage === 0 ? "vaalean" : "hennon"} valosillan saaren viereen merelle.`,
  };
}
export function eveningStars(elapsed) {
  const sky = weather(elapsed).key;
  const hour = clock(elapsed).hour;
  if ((sky !== "clear" && sky !== "clearing") || hour <= 20) return null;
  return {
    strength: Math.min(1, hour - 20, 24 - hour),
    label: "Seitsemän tähteä kaartuu saaren ylle.",
  };
}
// One crossing on fair-weather days. Position comes from the island clock.
export function sailPassage(elapsed) {
  const sky = weather(elapsed).key;
  const hour = clock(elapsed).hour;
  if ((sky !== "clear" && sky !== "clearing") || hour < 6 || hour >= 18)
    return null;
  return { progress: (hour - 6) / 12, label: "Saaren edustalla kulkee punapurjeinen vene, jonka perässä leviää vaalea vana." };
}
export function morningCranes(elapsed) {
  const hour = clock(elapsed).hour;
  if (weather(elapsed).key !== "mist" || hour < 7 || hour >= 11) return null;
  return { progress: (hour - 7) / 4, label: "Viisi kurkea lentää aurassa saaren yllä." };
}
export function homeWeather(elapsed) {
  return HOME_WEATHER[weather(elapsed).key];
}
export function tide(elapsed) {
  const hour = clock(elapsed).hour,
    angle = ((hour - 6) / 24) * Math.PI * 2,
    level = (1 + Math.cos(angle)) / 2,
    direction = hour >= 6 && hour < 18 ? "falling" : "rising",
    key = level >= 0.75 ? "high" : level <= 0.25 ? "low" : direction;
  return { key, level, label: TIDE_STATES[key] };
}
export function tideObservation(elapsed) {
  if (
    phase(elapsed) !== "morning" ||
    weather(elapsed).key !== "clear" ||
    tide(elapsed).key !== "high"
  )
    return null;
  return {
    action: "Seuraa korkeaa vesirajaa",
    event: "pysähtyi kirkkaana aamuna seuraamaan korkealle ulottuvaa vesirajaa.",
  };
}
export function attentionWeather(elapsed) {
  return ATTENTION_WEATHER[weather(elapsed).key];
}
function currentSharedEncounter(world) {
  if (!world) return null;
  const meeting = world.lastEncounter;
  if (
    !meeting ||
    clock(meeting.at).day !== clock(world.elapsed).day ||
    !SHARED_EVENING_DETAILS[meeting.pair]
  )
    return null;
  return meeting;
}
export function sharedEveningFade(world) {
  if (!currentSharedEncounter(world)) return 0;
  const hour = clock(world.elapsed).hour;
  if (hour < 17 || hour >= SHARED_EVENING_FADE.end) return 0;
  if (hour <= SHARED_EVENING_FADE.start) return 1;
  return (
    (SHARED_EVENING_FADE.end - hour) /
    (SHARED_EVENING_FADE.end - SHARED_EVENING_FADE.start)
  );
}
export function sharedEveningDetail(world) {
  const meeting = currentSharedEncounter(world);
  if (!meeting || sharedEveningFade(world) <= 0) return null;
  return SHARED_EVENING_DETAILS[meeting.pair];
}
export function sharedEveningPerspective(world, resident) {
  const detail = sharedEveningDetail(world);
  return detail?.perspectives?.[resident] || "";
}
export function sharedEveningWeather(world) {
  if (!sharedEveningDetail(world)) return "";
  return SHARED_EVENING_WEATHER[weather(world.elapsed).key];
}
export function sharedEveningTransition(world) {
  const fade = sharedEveningFade(world);
  return fade > 0 && fade < 1 ? SHARED_EVENING_FADE.label : "";
}
export function shoreTrace(elapsed) {
  if (weather(elapsed).key !== "clearing") return null;
  const cycle = Math.floor((clock(elapsed).day - 1) / WEATHER_CYCLE.length);
  return SHORE_TRACES[cycle % SHORE_TRACES.length];
}
export function lowTideTrace(elapsed) {
  const trace = shoreTrace(elapsed),
    currentTide = tide(elapsed);
  if (!trace || currentTide.key !== "low") return null;
  const strength = Math.max(0, Math.min(1, (0.25 - currentTide.level) / 0.25));
  if (strength <= 0) return null;
  return {
    ...LOW_TIDE_TRACE_DETAILS[trace.key],
    strength,
  };
}
export function forestPathMoss(elapsed) {
  const stage = Math.max(
    0,
    Math.min(
      FOREST_PATH_MOSS_STAGES.length - 1,
      Math.floor((clock(elapsed).day - 1) / 2),
    ),
  );
  return {
    ...FOREST_PATH_MOSS_STAGES[stage],
    stage,
    coverage: stage / (FOREST_PATH_MOSS_STAGES.length - 1),
  };
}
export function gardenButterflies(elapsed) {
  const time = clock(elapsed);
  return weather(elapsed).key === "clear" &&
    time.hour >= 8 && time.hour < 10.5;
}
export function fireSparks(elapsed) {
  return phase(elapsed) === "evening" && weather(elapsed).key === "clear";
}
export function nightLights(elapsed) {
  return phase(elapsed) === "night" && weather(elapsed).key === "clear";
}
export function gardenKeepsake(elapsed) {
  const time = clock(elapsed),
    mood = weather(elapsed).key;
  if (
    (mood === "mist" && time.hour >= 12) ||
    (mood === "rain" && time.hour < 11)
  )
    return GARDEN_KEEPSAKE;
  return null;
}
export function dayReflection(world) {
  if (
    !world ||
    phase(world.elapsed) !== "evening" ||
    !Array.isArray(world.events)
  )
    return null;
  const day = clock(world.elapsed).day;
  for (const event of world.events) {
    if (
      !event ||
      typeof event.text !== "string" ||
      !Number.isFinite(event.at) ||
      clock(event.at).day !== day
    )
      continue;
    const resident = PEOPLE.find((person) =>
      event.text.startsWith(`${person.name} `),
    );
    if (!resident) continue;
    const reflection = DAY_REFLECTIONS.find(({ matches }) =>
      matches.test(event.text),
    );
    if (reflection)
      return {
        key: reflection.key,
        label: reflection.label,
        text: reflection.text(resident.name),
      };
  }
  return null;
}
export function daytimeRoute(elapsed) {
  return DAYTIME_ROUTES[(clock(elapsed).day - 1) % DAYTIME_ROUTES.length];
}
function rainDuration(start, end) {
  let total = 0;
  const firstDay = clock(start).day,
    lastDay = clock(end).day;
  for (let day = firstDay; day <= lastDay; day++) {
    if (WEATHER_CYCLE[(day - 1) % WEATHER_CYCLE.length].key !== "rain")
      continue;
    const dayStart = (day - 1) * DAY - DAY / 3,
      dayEnd = dayStart + DAY;
    total += Math.max(0, Math.min(end, dayEnd) - Math.max(start, dayStart));
  }
  return total;
}
export function treeGrowth(tree, elapsed) {
  const age = Math.max(0, elapsed - tree.at);
  if (age >= DAY) return 1;
  const nourishedAge = age + rainDuration(tree.at, elapsed) * 0.5;
  return 0.23 + Math.min(1, nourishedAge / DAY) * 0.77;
}
export function plantedTreeVisit(id, elapsed, planted = []) {
  const time = clock(elapsed);
  if (phase(elapsed) !== "day" || id !== (time.day - 1) % PEOPLE.length)
    return null;
  const mature = planted
    .filter((tree) => treeGrowth(tree, elapsed) >= 1)
    .sort((a, b) => a.at - b.at || a.x - b.x || a.y - b.y);
  if (!mature.length) return null;
  const tree = mature[(time.day - 1) % mature.length];
  if (weather(elapsed).key === "rain")
    return {
      target: [tree.x, tree.y],
      action: "Kuuntelee sadetta puun suojassa",
      event: "pysähtyi kävijän istuttaman puun suojaan kuuntelemaan sadetta.",
    };
  return {
    target: [tree.x, tree.y],
    action: "Katselee kasvavaa latvusta",
    event: "pysähtyi kävijän istuttaman puun luo katselemaan sen latvusta.",
  };
}
export function memoryVisit(id, elapsed, memory) {
  if (!memory || phase(elapsed) !== "morning") return null;
  if (clock(elapsed).day !== clock(memory.at).day + 1) return null;
  const pair = EVENING_PAIRS[memory.pair],
    member = pair?.indexOf(id) ?? -1;
  if (member < 0) return null;
  const place = MEMORY_VISITS[memory.pair][member],
    other = pair.find((resident) => resident !== id),
    destination = PLACE_DESTINATIONS[place];
  return {
    target: PLACES[place],
    action: `Muisto vie ${destination}`,
    event: `seurasi muistoaan ${destination} ${PEOPLE[other].name}n kertomuksen innoittamana.`,
  };
}
export function routine(id, elapsed, memory = null, planted = []) {
  const p = phase(elapsed);
  if (p === "night")
    return {
      target: PEOPLE[id].home,
      action: "Lepää kotona",
      event: "vetäytyi kotiin lepäämään.",
    };
  if (p === "evening")
    return {
      target: [PLACES.fire[0] + id - 1, PLACES.fire[1] + 1],
      action: id === 2 && fireSparks(elapsed)
        ? "Kuuntelee nuotion rätinää"
        : "Viipyy nuotiolla",
      event: id === 2 && fireSparks(elapsed)
        ? "kohensi nuotiota ja jäi kuuntelemaan kipinöiden rätinää."
        : "asettui nuotion ääreen.",
    };
  const remembered = memoryVisit(id, elapsed, memory);
  if (remembered) return remembered;
  const keepsake = id === 0 && p === "morning"
    ? gardenKeepsake(elapsed)
    : null;
  if (keepsake)
    return {
      target: PLACES.garden,
      action: keepsake.action,
      event: keepsake.event,
    };
  const trace = id === 1 && p === "morning" ? shoreTrace(elapsed) : null;
  if (trace)
    return {
      target: PLACES.shore,
      action: trace.action,
      event: trace.event,
    };
  if (id === 0 && gardenButterflies(elapsed))
    return {
      target: PLACES.garden,
      action: "Seuraa perhosten lentoa",
      event: "jäi seuraamaan puutarhassa lepattelevia perhosia.",
    };
  const stops =
    p === "morning"
      ? ["garden", "shore", "lookout"]
      : daytimeRoute(elapsed);
  const place = stops[id];
  if (id === 2 && p === "day" && weather(elapsed).key === "mist")
    return {
      target: PLACES.garden,
      action: "Punoo ruohorengasta",
      event: "punoi ruohosta pienen renkaan ja jätti sen puutarhan kivelle.",
    };
  const treeVisit = plantedTreeVisit(id, elapsed, planted);
  if (treeVisit) return treeVisit;
  const tideMoment = id === 1 && place === "shore"
    ? tideObservation(elapsed)
    : null;
  if (tideMoment)
    return {
      target: PLACES.shore,
      ...tideMoment,
    };
  if (weather(elapsed).key === "rain")
    return {
      target: PLACES[place],
      ...RAIN_ROUTINES[place],
    };
  return {
    target: PLACES[place],
    action: {
      garden: "Hoitaa puutarhaa",
      shore: "Kuuntelee merta",
      lookout: "Tutkii metsäpolkua",
    }[place],
    event: {
      garden: "pysähtyi hoitamaan puutarhaa.",
      shore: "löysi rauhallisen paikan rannalta.",
      lookout: "lähti katselemaan saarta kukkulalta.",
    }[place],
  };
}
export function newWorld() {
  return {
    version: 3,
    elapsed: 0,
    paused: false,
    speed: 1,
    lastEncounter: null,
    memories: PEOPLE.map(() => null),
    planted: [],
    people: PEOPLE.map((p) => ({
      x: p.home[0],
      y: p.home[1],
      route: [],
      goal: "",
      action: "Aloittaa päivän",
    })),
    events: [{ at: 0, text: "Aava, Otso ja Paju saapuivat saarelle." }],
  };
}
export function residentAtHome(world, id) {
  const resident = world?.people?.[id],
    home = PEOPLE[id]?.home;
  return Boolean(
    resident &&
      home &&
      Array.isArray(resident.route) &&
      resident.route.length === 0 &&
      Math.hypot(resident.x - home[0], resident.y - home[1]) < 0.01,
  );
}
export function movementTrail(world, id) {
  const resident = world?.people?.[id];
  if (!resident || !Array.isArray(resident.route) || !resident.route.length)
    return null;
  const target = resident.route.find(
    (tile) =>
      Array.isArray(tile) &&
      tile.length >= 2 &&
      Number.isFinite(tile[0]) &&
      Number.isFinite(tile[1]) &&
      Math.hypot(tile[0] - resident.x, tile[1] - resident.y) > 0.001,
  );
  if (!target) return null;
  const distance = Math.hypot(target[0] - resident.x, target[1] - resident.y);
  return {
    id,
    x: resident.x,
    y: resident.y,
    dx: (target[0] - resident.x) / distance,
    dy: (target[1] - resident.y) / distance,
    label: `${PEOPLE[id].name}n ${MOVEMENT_TRAIL.label}`,
  };
}
export function passingTrailMeeting(world) {
  const trails = PEOPLE.map((_, id) => movementTrail(world, id)).filter(
      Boolean,
    ),
    meetings = [];
  for (let first = 0; first < trails.length; first += 1) {
    for (let second = first + 1; second < trails.length; second += 1) {
      const a = trails[first],
        b = trails[second],
        cross = a.dx * b.dy - a.dy * b.dx,
        offsetX = b.x - a.x,
        offsetY = b.y - a.y,
        perpendicular = Math.abs(offsetX * a.dy - offsetY * a.dx);
      if (Math.abs(cross) > 0.05 || perpendicular > 0.12) continue;
      const along = offsetX * a.dx + offsetY * a.dy,
        alignment = a.dx * b.dx + a.dy * b.dy,
        bRange = [along - alignment * 0.82, along - alignment * 0.28].sort(
          (left, right) => left - right,
        ),
        start = Math.max(-0.82, bRange[0]),
        end = Math.min(-0.28, bRange[1]),
        overlap = end - start;
      if (overlap < 0.05) continue;
      const middle = (start + end) / 2,
        members = [a.id, b.id];
      meetings.push({
        members,
        x: a.x + a.dx * middle,
        y: a.y + a.dy * middle,
        dx: a.dx,
        dy: a.dy,
        strength: Math.min(1, overlap / 0.35),
        label: `${PEOPLE[members[0]].name}n ja ${PEOPLE[members[1]].name}n ${PASSING_TRAIL.label}`,
      });
    }
  }
  return meetings.sort((a, b) => b.strength - a.strength)[0] || null;
}
export function mossSoftenedTrail(world) {
  const moss = forestPathMoss(world?.elapsed);
  if (!moss.stage) return null;
  const nearby = PEOPLE.flatMap((_, id) => {
    const trail = movementTrail(world, id);
    if (!trail) return [];
    return [0.28, 0.55, 0.82].map((distance) => {
      const x = trail.x - trail.dx * distance,
        y = trail.y - trail.dy * distance,
        stoneDistance = Math.hypot(x - MOSS_STONE[0], y - MOSS_STONE[1]),
        proximity = Math.max(0, Math.min(1, (0.92 - stoneDistance) / 0.27));
      return {
        id,
        x,
        y,
        dx: trail.dx,
        dy: trail.dy,
        strength: proximity * moss.coverage,
      };
    });
  }).filter(({ strength }) => strength > 0);
  const softened = nearby.sort((a, b) => b.strength - a.strength)[0];
  if (!softened) return null;
  return {
    ...softened,
    stage: moss.stage,
    label: MOSS_TRAIL.labels[moss.stage].replace(
      "{name}",
      `${PEOPLE[softened.id].name}n`,
    ),
  };
}
export function addEvent(world, text) {
  world.events.unshift({ at: world.elapsed, text });
  world.events.length = Math.min(world.events.length, 12);
}
export function encounterText(encounter) {
  return CONVERSATIONS[encounter.pair];
}
export function memoryText(id, memory) {
  if (!memory) return "";
  const member = EVENING_PAIRS[memory.pair].indexOf(id);
  return member < 0 ? "" : MEMORY_TEXTS[memory.pair][member];
}
export function activeEncounter(world, id) {
  const meeting = world.lastEncounter;
  if (!meeting || phase(world.elapsed) !== "evening" ||
      world.elapsed - meeting.at >= ENCOUNTER_DURATION) return null;
  return EVENING_PAIRS[meeting.pair].includes(id) ? meeting : null;
}
function meetAtFire(world) {
  if (phase(world.elapsed) !== "evening") return;
  const day = clock(world.elapsed).day;
  if (world.lastEncounter && clock(world.lastEncounter.at).day === day) return;
  // Wait for everyone: which pair meets rotates predictably each world day.
  if (!world.people.every((p, id) => {
    const target = routine(id, world.elapsed).target;
    return !p.route.length && Math.hypot(p.x - target[0], p.y - target[1]) < 0.01;
  })) return;
  world.lastEncounter = { at: world.elapsed, pair: (day - 1) % EVENING_PAIRS.length };
  EVENING_PAIRS[world.lastEncounter.pair].forEach((id) => {
    world.memories[id] = { ...world.lastEncounter };
  });
  addEvent(world, encounterText(world.lastEncounter));
}
export function step(world, dt) {
  if (!Number.isFinite(dt) || dt <= 0) return;
  const before = clock(world.elapsed).day,
    beforePhase = phase(world.elapsed);
  world.elapsed += Math.min(dt, 1);
  if (clock(world.elapsed).day !== before)
    addEvent(world, weather(world.elapsed).event);
  if (beforePhase !== "night" && nightLights(world.elapsed))
    addEvent(world, "Metsän hämärään syttyi pieniä valoja.");
  world.people.forEach((p, id) => {
    const plan = routine(id, world.elapsed, world.memories[id], world.planted),
      goal = plan.target.join(",");
    if (p.goal !== goal) {
      // Finish the current tile before taking a new route: no shortcuts over water.
      const start = p.route.length
        ? p.route[0]
        : [Math.round(p.x), Math.round(p.y)];
      const next = pathTo(start, plan.target);
      p.route = (
        Math.hypot(p.x - start[0], p.y - start[1]) > 0.001 ? [start] : []
      ).concat(next);
      p.goal = goal;
      p.action = p.route.length ? "Kulkee polulla" : plan.action;
    }
    let budget = Math.min(dt, 1) * 0.8;
    while (p.route.length && budget > 0) {
      const [x, y] = p.route[0],
        distance = Math.hypot(x - p.x, y - p.y);
      if (distance <= budget) {
        p.x = x;
        p.y = y;
        p.route.shift();
        budget -= distance;
        if (!p.route.length) {
          p.action = plan.action;
          addEvent(world, `${PEOPLE[id].name} ${plan.event}`);
        }
      } else {
        p.x += ((x - p.x) / distance) * budget;
        p.y += ((y - p.y) / distance) * budget;
        budget = 0;
      }
    }
    if (!p.route.length) p.action = plan.action;
  });
  meetAtFire(world);
  world.people.forEach((p, id) => {
    const meeting = activeEncounter(world, id);
    if (meeting) {
      const other = EVENING_PAIRS[meeting.pair].find((member) => member !== id);
      p.action = `Juttelee: ${PEOPLE[other].name}`;
    }
  });
}
export function markedSapling(world) {
  const latest = world.planted.at(-1);
  return latest && world.elapsed - latest.at < DAY / 12 ? latest : null;
}

export function plantTree(world) {
  if (world.planted.length >= 24)
    return {
      ok: false,
      message: "Tämän pienen saaren istutuspaikat ovat nyt täynnä.",
    };
  const candidates = land.filter(
    ([x, y]) =>
      terrain(x, y) === 2 &&
      !reserved(x, y) &&
      !forest(x, y) &&
      !world.planted.some((t) => t.x === x && t.y === y),
  );
  const tile = candidates.sort((a, b) => noise(...a) - noise(...b))[
    world.planted.length % candidates.length
  ];
  if (!tile)
    return { ok: false, message: "Saarella ei ole vapaata istutuspaikkaa." };
  world.planted.push({ x: tile[0], y: tile[1], at: world.elapsed });
  const raining = weather(world.elapsed).key === "rain";
  addEvent(
    world,
    raining
      ? "Istutit saarelle uuden puun. Hiljainen sade ravitsi taimea."
      : "Istutit saarelle uuden puun. Pieni alku tarvitsee aikaa.",
  );
  return {
    ok: true,
    message: raining
      ? "Uusi taimi sai heti vettä. Sade auttaa sitä kasvamaan."
      : "Uusi taimi juurtui. Se kasvaa yhden päivän aikana.",
  };
}
export function serialize(world) {
  return JSON.stringify({
    version: 3,
    elapsed: world.elapsed,
    paused: world.paused,
    speed: world.speed,
    lastEncounter: world.lastEncounter,
    memories: world.memories,
    planted: world.planted,
    events: world.events,
    people: world.people.map(({ x, y, route }) => ({ x, y, next: route[0] })),
  });
}
export function restore(raw) {
  const fresh = newWorld();
  if (!raw) return fresh;
  try {
    const w = JSON.parse(raw);
    if (
      ![1, 2, 3].includes(w.version) ||
      !Number.isFinite(w.elapsed) ||
      w.elapsed < 0 ||
      w.elapsed > 1e10
    )
      return fresh;
    fresh.elapsed = w.elapsed;
    fresh.paused = w.paused === true;
    fresh.speed = [0.5, 1, 3].includes(w.speed) ? w.speed : 1;
    // v1 islands keep their time, trees, residents and events under the same key.
    const validEncounter = (meeting) =>
      meeting && Number.isFinite(meeting.at) &&
        meeting.at >= 0 && meeting.at <= w.elapsed &&
        phase(meeting.at) === "evening" && Number.isInteger(meeting.pair) &&
        meeting.pair === (clock(meeting.at).day - 1) % EVENING_PAIRS.length;
    const meeting = w.lastEncounter;
    if (w.version >= 2 && validEncounter(meeting)) {
      fresh.lastEncounter = { at: meeting.at, pair: meeting.pair };
      // A v2 island gains perspectives on its latest saved conversation.
      if (w.version === 2)
        EVENING_PAIRS[meeting.pair].forEach((id) => {
          fresh.memories[id] = { ...fresh.lastEncounter };
        });
    }
    if (w.version === 3 && Array.isArray(w.memories))
      w.memories.slice(0, PEOPLE.length).forEach((memory, id) => {
        if (validEncounter(memory) && EVENING_PAIRS[memory.pair].includes(id))
          fresh.memories[id] = { at: memory.at, pair: memory.pair };
      });
    if (Array.isArray(w.planted)) {
      const seen = new Set();
      fresh.planted = w.planted
        .filter((t) => {
          if (
            !t ||
            !Number.isInteger(t.x) ||
            !Number.isInteger(t.y) ||
            terrain(t.x, t.y) !== 2 ||
            reserved(t.x, t.y) ||
            forest(t.x, t.y) ||
            !Number.isFinite(t.at) ||
            t.at < 0 ||
            t.at > w.elapsed
          )
            return false;
          const key = t.x + "," + t.y;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, 24);
    }
    if (Array.isArray(w.events))
      fresh.events = w.events
        .filter(
          (e) =>
            e &&
            typeof e.text === "string" &&
            e.text.length < 200 &&
            Number.isFinite(e.at) &&
            e.at >= 0 &&
            e.at <= w.elapsed,
        )
        .slice(0, 12);
    if (Array.isArray(w.people))
      w.people.slice(0, 3).forEach((p, i) => {
        if (
          p &&
          Number.isFinite(p.x) &&
          Number.isFinite(p.y) &&
          // A saved step must lie on a horizontal or vertical land edge.
          (Number.isInteger(p.x) || Number.isInteger(p.y)) &&
          terrain(Math.floor(p.x), Math.floor(p.y)) &&
          terrain(Math.ceil(p.x), Math.ceil(p.y))
        ) {
          fresh.people[i].x = p.x;
          fresh.people[i].y = p.y;
          // Keep the direction of an unfinished step across reloads.
          const next = p.next;
          if (Array.isArray(next) && next.length === 2 &&
              next.every(Number.isInteger) && terrain(...next) &&
              Math.hypot(next[0] - p.x, next[1] - p.y) <= 1 &&
              (next[0] === p.x || next[1] === p.y))
            fresh.people[i].route = [[...next]];
        }
      });
    // Restore descriptions without advancing time or recording new events.
    fresh.people.forEach((p, id) => {
      const plan = routine(id, fresh.elapsed, fresh.memories[id], fresh.planted);
      p.action = Math.hypot(p.x - plan.target[0], p.y - plan.target[1]) > 0.001
        ? "Kulkee polulla" : plan.action;
      const meeting = activeEncounter(fresh, id);
      if (meeting) {
        const other = EVENING_PAIRS[meeting.pair].find((member) => member !== id);
        p.action = `Juttelee: ${PEOPLE[other].name}`;
      }
    });
    return fresh;
  } catch {
    return fresh;
  }
}
