(() => {
  // crossroads/routes/world.js
  var lands = {
    "still": {
      "name": "The Sunken Still",
      "bosses": [
        {
          "name": "The Copper Still",
          "sprite": "still_copperstill",
          "next": "The Ashwoods"
        },
        {
          "name": "Mother Ooze",
          "sprite": "motherooze",
          "next": "Xanthe"
        }
      ]
    },
    "ashwoods": {
      "name": "The Ashwoods",
      "bosses": [
        {
          "name": "The Last Ranger",
          "sprite": "ashwoods_lastranger",
          "next": "Erythraeum"
        }
      ]
    },
    "xanthe": {
      "name": "Xanthe",
      "bosses": [
        {
          "name": "The Scarecrow King",
          "sprite": "xanthe_scarecrowking",
          "next": "Erythraeum"
        }
      ]
    },
    "erythraeum": {
      "name": "Erythraeum",
      "bosses": [
        {
          "name": "Ladon",
          "sprite": "erythraeum_ladon",
          "next": "The North Rim"
        },
        {
          "name": "The Djinn of Thirst",
          "sprite": "erythraeum_djinn",
          "next": "The Rootways"
        }
      ]
    },
    "ismenius": {
      "name": "Ismenius",
      "bosses": [
        {
          "name": "The Brass Clock",
          "sprite": "ismenius_brassclock",
          "next": "Eden and Edom"
        },
        {
          "name": "The Bandit Queen",
          "sprite": "ismenius_banditqueen",
          "next": "Abia"
        }
      ]
    },
    "eden": {
      "name": "Eden and Edom",
      "bosses": [
        {
          "name": "The Gardener",
          "sprite": "eden_thegardener",
          "next": "The Unbroken Circle"
        }
      ]
    },
    "arabia": {
      "name": "Abia",
      "bosses": [
        {
          "name": "Old Scamander",
          "sprite": "arabia_scamander",
          "next": "The Unbroken Circle"
        }
      ]
    },
    "circle": {
      "name": "The Unbroken Circle",
      "bosses": [
        {
          "name": "The Abbot of the Circle",
          "sprite": "circle_abbot",
          "next": "The North Rim"
        },
        {
          "name": "The Moon Hare",
          "sprite": "circle_moonhare",
          "next": "The Rootways"
        }
      ]
    },
    "tyrrhena": {
      "name": "Tyrrhena",
      "bosses": [
        {
          "name": "The Heart of Tyrrhenus",
          "sprite": "tyrrhena_heart",
          "next": "The Boiling Shore"
        },
        {
          "name": "The Ash Phoenix",
          "sprite": "tyrrhena_phoenix",
          "next": "Promethei and Malea"
        }
      ]
    },
    "shore": {
      "name": "The Boiling Shore",
      "bosses": [
        {
          "name": "The Boiling Leviathan",
          "sprite": "shore_leviathan",
          "next": "Hellespontus"
        }
      ]
    },
    "promethei": {
      "name": "Promethei and Malea",
      "bosses": [
        {
          "name": "The Glowcap Mother",
          "sprite": "promethei_mother",
          "next": "Hellespontus"
        }
      ]
    },
    "hellespontus": {
      "name": "Hellespontus",
      "bosses": [
        {
          "name": "The Count of the Pass",
          "sprite": "hellespontus_count",
          "next": "The North Rim"
        },
        {
          "name": "The Winter Wolf",
          "sprite": "hellespontus_wolf",
          "next": "The Rootways"
        }
      ]
    }
  };
  var journeys = { "alchemist": [["still"], ["ashwoods", "xanthe"], ["erythraeum"]], "warden": [["ismenius"], ["eden", "arabia"], ["circle"]], "pyromancer": [["tyrrhena"], ["shore", "promethei"], ["hellespontus"]] };

  // crossroads/routes/engine/rng.js
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 2246822507);
    h ^= h >>> 13;
    h = Math.imul(h, 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  }

  // crossroads/routes/still/plan.js
  var START = 1407;
  function rng(seed) {
    let a = seed | 0;
    return () => {
      let t = a += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var pick = (r2, a) => a[Math.floor(r2() * a.length)];
  function shuffled(r2, a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(r2() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  var districts = {
    reed: ["The Reedbeds", "Reedcutters have left a fire burning along the trail.", "rest", "cypress", ["skeeter", "mudbug", "frogspawn"], "bogtroll", "A rustle in the reeds", "A reedcutter holds out a bundle of bitter herbs."],
    drowned: ["Drowned Village", "Trade on the high walk or follow the bells below.", "shop", "chapel", ["bogbody", "coon", "croaker"], "gator", "The chapel bell", "A rope hangs from the bell tower. Something stirs in the nave."],
    hollow: ["Mudbug Hollow", "The Mudbug Matron guards the burrows.", "elite", "ashfringe", ["mudbug", "mudbug", "raftspider"], "matron", "The empty shell", "Freshly shed claws line the banks of a deep burrow."],
    still: ["Old Distillery", "Brew a tonic at the abandoned copper stills.", "brew", "home", ["gremlin", "gastoad", "coon"], "distiller", "A copper kettle", "A suspiciously sweet brew bubbles over a blue flame."],
    black: ["Blackwater Crossing", "A strong current guards a chest on the far bank.", "chest", "dead", ["lamprey", "snapper", "raftspider"], "gator", "A drifting skiff", "Something glitters beneath a torn fishing net."],
    lantern: ["Lantern Marsh", "Follow the moths to strange encounters.", "event", "cypress", ["lunamoth", "croaker", "gastoad"], "hermit", "The moth keeper", "A keeper is catching the pale moths in small glass jars."],
    grove: ["The Rotting Grove", "A Bog Troll lurks among the roots of the old trees.", "elite", "ashfringe", ["mossback", "bogbody", "gastoad"], "bogtroll", "The hollow oak", "Fresh sap runs down the bark. You hear a tapping inside."],
    market: ["Stiltwater Market", "Find merchants along the boardwalks.", "shop", "tavern", ["coon", "giltnewt", "gremlin"], "distiller", "The ferryman", "A boatman offers a pouch of coins for a drop of blood."],
    mill: ["Siltwater Mill", "Find a warm bed or salvage grain from the mill.", "rest", "fields", ["frogspawn", "snapper", "skeeter"], "hermit", "The mill wheel", "The last miller left a bag of provisions in the loft."]
  };
  function rollGuard(z) {
    if (z.seed % 10 === 0) z.aff = "champion";
    return z;
  }
  var affixes = {
    champion: ["Champion Elite", "Every path ends at an elite. Defeat it to leave the region."],
    clear: ["Still waters", "No regional effects."],
    fog: ["Thick fog", "See room types up to two floors ahead."],
    tide: ["Flooded", "Fewer bridges connect the routes."],
    rich: ["Gold rush", "Win 10 extra gold per fight."],
    blight: ["Blighted", "Rests heal half as much. Elites pay 35 extra gold."],
    swarm: ["Infested", "An extra elite hunts here. Elites pay 20 extra gold."],
    fair: ["Night market", "An extra trader visits. Shop goods cost 25% less."],
    fire: ["Warm springs", "Heal 3 HP after each new room."]
  };
  var types = {
    fight: ["Fight", "sword", "#b1d7ef"],
    elite: ["Elite", "mk_elite", "#ff8b79"],
    rest: ["Rest", "fire", "#ffae56"],
    shop: ["Shop", "tk_alchemists_satchel", "#ffe584"],
    event: ["Unknown", "mystery", "#d6a1ff"],
    chest: ["Treasure", "gift_chest", "#fdd875"],
    quest: ["Quest", "quill", "#f9e4a0"],
    rescue: ["Quest goal", "tk_moth_lantern", "#ffe476"],
    brew: ["Brew", "flask", "#7ce7bf"],
    hidden: ["Fog", "fog", "#98b6c7"]
  };
  var leads = {
    hollow: ["The missing daughter", "\u201CShe took a lantern into Mudbug Hollow. Please, bring her home.\u201D", "Help mend nets", "Rescue the fisher\u2019s daughter", "A light in the burrow", "The missing girl waves her lantern from a ledge. Megan pulls her up and the ferryman takes her home.", "Girl rescued", "The missing girl is home."],
    lantern: ["A light gone out", "\u201COur beacon died last night. Can you carry a spark to Lantern Marsh?\u201D", "Sell lamp oil", "Relight the marsh beacon", "The last wick", "Megan feeds a spark to the old beacon. A dozen boats turn for home through the fog.", "Beacon relit", "The beacon is burning again."],
    still: ["Lost recipe", "\u201CI left my notes at the Old Distillery. Look for a lamp below the vats.\u201D", "Sell herbs", "Recover a brewer\u2019s recipe", "The brewer\u2019s cache", "Megan slides a roll of parchment out of a pipe and pockets a little of the finished brew.", "Recipe returned", "The brewer has the lost recipe."]
  };
  var spans = Object.freeze([5, 6, 7]);
  var spanTotal = spans.reduce((sum, n) => sum + n, 0);
  function newState(key) {
    const seed = /^[1-9][0-9]{3}$/.test(key) ? +key : 1e3 + (hashStr(key) >>> 0) % 9e3;
    const r2 = rng(seed * 71393), first = seed === START ? "reed" : pick(r2, ["reed", "lantern", "drowned", "still", "mill", "black", "grove", "market", "hollow"]);
    const special2 = seed === START ? "hollow" : pick(r2, Object.keys(leads).filter((k) => k !== first));
    const list = shuffled(r2, Object.keys(districts).filter((k) => k !== first && k !== special2));
    const ids = [first, ...list.slice(0, 2), special2, ...list.slice(2)];
    const places = ids.map((id, i) => {
      let aff = pick(r2, ["clear", "clear", "clear", "rich", "fog", "tide", "blight", "swarm", "fair", "fire"]);
      if (i === 0 && seed === START) aff = "clear";
      if (i === 0 && aff === "fog") aff = "rich";
      if (i === 0 && aff === "blight") aff = "fire";
      const z = { id, aff, seed: Math.floor(r2() * 2147483646) + 1 };
      return i === 0 && seed === START ? z : rollGuard(z);
    });
    if (places[1].aff === places[2].aff) places[2].aff = places[1].aff === "rich" ? "tide" : "rich";
    const [firstSize, short, long] = seed === START ? [spans[1], spans[0], spans[2]] : shuffled(rng(seed * 4591), spans);
    const swap = r2() < 0.5 && seed !== START;
    const a = swap ? long : short, b = swap ? short : long;
    const exits = [[1, 2], [4, 5], [6, 7], [6, 8], [], [], [], [], []];
    const lengths2 = [firstSize, a, b, b, b, b, a, a, a];
    places.forEach((z, i) => {
      z.rooms = lengths2[i];
      z.start = i === 0 ? 0 : i < 4 ? firstSize : spanTotal - z.rooms;
    });
    return { seed, places, exits, trail: [0], quest: "", camp: spanTotal };
  }
  function makeRegion(s, index) {
    const z = s.places[index], info = z.info || districts[z.id], r2 = rng(z.seed), first = index === 0;
    const length = z.rooms || 4, end = length - 1;
    let sizes = shuffled(r2, pick(r2, [[2, 3, 3, 3], [3, 3, 2, 2], [2, 3, 2, 3], [3, 3, 3, 3]]));
    const demo = first && s.seed === START && (!s.land || s.land === "still");
    if (demo) sizes = [3, 3, 3, 2];
    const extra = rng(z.seed + 173);
    while (sizes.length < length) sizes.push(extra() > 0.44 ? 3 : 2);
    if (demo && length >= 5) sizes[4] = 3;
    if (demo && length === 6) sizes[5] = 3;
    if (z.aff === "champion") sizes[end] = 1;
    const cols = [], nodes = [], links = [];
    for (let x = 0; x < length; x++) {
      const col = [];
      for (let y = 0; y < sizes[x]; y++) {
        const v = sizes[x] === 1 ? 0.5 : sizes[x] === 2 ? [0.21, 0.79][y] : y / 2;
        const n = { id: nodes.length, x, y, u: x + (r2() - 0.5) * 0.26, v: v + (r2() - 0.5) * 0.118, type: "fight", seed: Math.floor(r2() * 1e8), to: [] };
        nodes.push(n);
        col.push(n);
      }
      cols.push(col);
    }
    const add = (a, b) => {
      if (a !== -1) nodes[a].to.push(b);
      links.push([a, b]);
    };
    for (const n of cols[0]) add(-1, n.id);
    for (let x = 0; x < end; x++) {
      const A = cols[x], B = cols[x + 1];
      let a = 0, b = 0;
      while (true) {
        add(A[a].id, B[b].id);
        const m = A.length - 1 - a, n = B.length - 1 - b;
        if (!m && !n) break;
        if (!m) b++;
        else if (!n) a++;
        else if (m > n) a++;
        else if (n > m) b++;
        else if (r2() < (z.aff === "tide" ? 0.8 : 0.18)) {
          a++;
          b++;
        } else if (r2() < 0.5) a++;
        else b++;
      }
    }
    for (const n of cols[end]) add(n.id, -2);
    if (cols[0].every((n) => n.to.length === 1) && cols[0].length === cols[1].length) add(cols[0][0].id, cols[1][1].id);
    if (z.aff !== "tide") for (const start of cols[0]) {
      let path = [start];
      while (path.at(-1).to.length === 1 && path.at(-1).x < end) path.push(nodes[path.at(-1).to[0]]);
      if (path.length < length) continue;
      for (const n of path.slice(0, end)) {
        const alt = cols[n.x + 1].find((b) => Math.abs(b.y - nodes[n.to[0]].y) === 1 && cols[n.x].every((v) => v.to.every((i) => (n.y - v.y) * (b.y - nodes[i].y) >= 0)));
        if (alt) {
          add(n.id, alt.id);
          break;
        }
      }
    }
    if (demo) {
      nodes[4].to = nodes[4].to.filter((i) => i !== 6);
      const idx = links.findIndex(([i, j]) => i === 4 && j === 6);
      if (idx >= 0) links.splice(idx, 1);
      if (!nodes[3].to.includes(7)) add(3, 7);
      if (length === 5 || length === 6) {
        links.length = 0;
        for (const n of nodes) n.to = [];
        for (const n of cols[0]) add(-1, n.id);
        for (const [i, j] of [[0, 3], [1, 3], [1, 4], [1, 5], [2, 5], [3, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 9], [7, 9], [7, 10], [8, 10], [9, 11], [9, 12], [10, 12], [10, 13]]) add(i, j);
        if (length === 6) for (const [i, j] of [[11, 14], [11, 15], [12, 15], [13, 15], [13, 16]]) add(i, j);
        for (const n of cols[end]) add(n.id, -2);
      }
    }
    const fixed = (n) => n.x === end || n.to.length === 1 && fixed(nodes[n.to[0]]);
    if (z.aff !== "tide" && cols[0].some(fixed)) {
      const rr = rng(z.seed + 143);
      for (let trial = 0; trial < 16; trial++) {
        links.length = 0;
        for (const n of nodes) n.to = [];
        for (const n of cols[0]) add(-1, n.id);
        for (let x = 0; x < end; x++) {
          const A = cols[x], B = cols[x + 1];
          let a = 0, b = 0;
          const forward = trial === 15 ? x % 2 === 0 : rr() > 0.5;
          while (true) {
            add(A[a].id, B[b].id);
            const m = A.length - 1 - a, n = B.length - 1 - b;
            if (!m && !n) break;
            if (m > n || m === n && forward) a++;
            else b++;
          }
        }
        for (const n of cols[end]) add(n.id, -2);
        if (!cols[0].some(fixed)) break;
      }
    }
    if (z.aff === "champion") {
      const guard = cols[end][0];
      guard.u = end;
      guard.v = 0.5;
      guard.type = "elite";
    }
    if (z.info) return { ...z, info, cols, nodes, links };
    const free = new Set(nodes);
    if (z.aff === "champion") free.delete(cols[end][0]);
    const set = (node, type) => {
      if (node) {
        node.type = type;
        free.delete(node);
      }
    };
    const give = (kind, test = () => true) => set(pick(r2, [...free].filter(test)), kind);
    if (first) set(pick(r2, cols[0]), "quest");
    else if (index === 3) set(pick(r2, cols[2]), "rescue");
    else if (index <= 2) give("quest", (n) => n.x < 2);
    give(info[2], (n) => n.x >= 1);
    if (info[2] === "shop" && z.id === "market") give("shop", (n) => n.x === 0);
    if (z.aff === "swarm") give("elite", (n) => n.x >= 1);
    if (z.aff === "fair") give("shop");
    if (info[2] !== "rest") give("rest", (n) => n.x > 0);
    if (info[2] !== "shop" && z.aff !== "fair") give("shop");
    give("event");
    if (info[2] !== "elite") give("elite", (n) => n.x >= 1);
    if (info[2] !== "chest" && r2() < 0.74) give("chest");
    if (info[2] !== "event" && r2() < 0.78) give("event");
    for (const col of cols) {
      if (col.length === 1) continue;
      if (col.every((n) => n.type === "fight")) set(col[0], "event");
      if (col.every((n) => n.type === col[0].type)) {
        const a = col[0], other = nodes.find((n) => n.x !== a.x && n.type === "fight" && (!["elite", "rest"].includes(a.type) || n.x > 0) && cols[n.x].some((v) => v.type !== a.type && v !== n));
        if (other) {
          other.type = a.type;
          a.type = "fight";
        }
      }
    }
    if (demo) nodes.forEach((n, i) => n.type = ["fight", "quest", "event", "rest", "fight", "shop", "chest", "elite", "fight", "event", "rest", "fight", "shop", "event", "fight", "chest", "fight"][i]);
    return { ...z, info, cols, nodes, links };
  }

  // crossroads/routes/still/regions.js
  var areas = {
    ismenius: ["gate|Ismenia Gate", "spruce|Deep Spruce", "lake|West Shore", "creek|Creek Woods", "blossom|Blossom Meadows", "sands|Sand March", "lair-rose-gate|Rose Gate", "lair-pylon|Abia Pylon"],
    tyrrhena: ["tower|Ember Tower", "bridges|Cinder Bridges", "fumaroles|Fumaroles", "lavalake|Lava Lake", "temple|Buried Temple", "lavafield|Scoria Fields", "lair-shore|The Firebreak", "lair-promethei-gate|Promethei Gate"],
    xanthe: ["lavender|Lavender Fields", "windmill|Windmill Hill", "orchards|Apple Orchards", "river|River Bridges", "town|Town Pastures", "pastures|South Pastures", "lair|The Headland"],
    ashwoods: ["gate|Rangers\u2019 Gate", "goldwoods|Gold Ashwoods", "camp|Woodcutters\u2019 Camp", "lake|Echu\u2019s Arch", "ophir|Ring of Ophir", "rim|Canyon Rim", "lair|Candor"],
    erythraeum: ["arch|Arch Oasis", "dunes|Red Dunes", "camp|Nomad Camp", "noria|The Noria", "hoodoos|Hoodoo Fields", "lair-bones|Ladon\u2019s Bones", "lair-roots|Root Stone"],
    eden: ["village|Eden Village", "rotunda|Rotunda Pond", "tree|Flaming Sword", "sands|Garden Sands", "steppe|Olive Steppe", "edom|Red Edom", "lair|Eastern Gate"],
    arabia: ["pylon|Abia Pylon", "well|Oasis Well", "courts|Gutter Courts", "sphinx|Sphinx Dunes", "river|River Fields", "acacias|Acacia Sands", "lair|Sand Temple"],
    circle: ["temple|Temple of Five", "pass|South Pass", "ovoo|Ovoo Steppe", "gers|Mani Wall", "void|Void Steppe", "forest|Forest Edge", "lair-rim-stone|Rim Stone", "lair-root-stone|Root Stone"],
    shore: ["brazier|Last Brazier", "springs|Hot Springs", "olives|Olive Terraces", "alpheus|Alpheus Gate", "wreck|Wreck Beach", "jungle|Serpent Jungle", "lair|Hellespont Firs"],
    promethei: ["gate|Promethei Gate", "giant|At the Giant\u2019s Feet", "fallen|Fallen Giant", "stream|Frozen Stream", "whalers|Whaler Camp", "herders|Herders\u2019 Camp", "lair|Inuksuk Field"],
    hellespontus: ["moor|Heather Moor", "lake|Chapel Lake", "mine|Old Mine", "tower|Fir Watch", "void|Void Birches", "green|Green Woods", "lair-rim-stone|Rim Stone", "lair-root-stone|Root Stone"],
    northrim: ["woods|Last Green Woods", "west|Western Brink", "east|Eastern Brink", "graves|Delvers\u2019 Graves", "road|Last Gate Road", "lair|Last Gate"],
    rootways: ["roots|First Roots", "ponds|Pond Woods", "fairy|Fairy Ring", "rim|Below the Rim", "east|Lake House", "treeroots|The Old Roots", "lair|The Old Tree"]
  };
  var landmark = {
    rest: "There is shelter further along the trail.",
    shop: "A trader has set up along this route.",
    chest: "Look for a cache beyond the entrance.",
    event: "There are travellers here with stories to tell.",
    elite: "A strong enemy guards this stretch."
  };
  var detail = (z) => z.info || districts[z.id];
  function routePlan(seed, land, act) {
    if (land === "still") {
      const s = newState(seed), rand2 = rng(s.seed * 8417);
      s.places.forEach((p, i) => {
        p.depth = i === 0 ? 0 : i < 4 ? 1 : 2;
      });
      for (const i of [6, 7, 4, 5]) {
        const src = s.places[i];
        s.places.push(rollGuard({ id: src.id, rooms: spans[1], depth: 3, start: s.camp, aff: pick(rand2, ["fire", "swarm", "clear", "fair", "fog", "rich", "blight", "tide"]), seed: Math.floor(rand2() * 2147483646) + 1 }));
        s.exits.push([]);
      }
      for (const i of [9, 11]) if (s.places[i].aff === "champion" && s.places[i + 1].aff === "champion") s.places[i + 1].aff = "rich";
      for (let i = 4; i < 9; i++) s.exits[i] = i < 6 ? [9, 10] : [11, 12];
      return { ...s, regions: 4, land, camp: s.camp + spans[1], crossroads: true };
    }
    const regions = act === 1 ? 4 : 3;
    const roll = hashStr(String(seed) + "/" + land + "/regions"), rand = rng(roll);
    const list = areas[land].map((line, k) => {
      const [key, name2] = line.split("|"), id = land + "-" + key;
      const t = ["shop", "event", "rest", "elite", "chest", "rest", "elite", "shop"][k];
      return { id, info: [name2, landmark[t], t] };
    });
    const source = act === 1 ? [...shuffled(rand, list.slice(0, 6)), ...list.slice(6)] : shuffled(rand, list);
    if (act === 1 && String(seed) === "1407") {
      const j = source.indexOf(list[0]);
      [source[0], source[j]] = [source[j], source[0]];
    }
    const crossroads = act >= 1 && act <= 3;
    const sizes = crossroads ? spans : [4, 5, 6];
    const [first, a, b] = shuffled(rand, sizes), trio = first + a + b;
    const slots = [0, 1, 2, 3, 4, 5, 6 % list.length];
    if (list.length === 6 || act === 1) slots[6] = 3;
    if (regions === 4) slots.push(6, 7);
    const lengths2 = [first, a, b, b, b, a, a, sizes[1], sizes[1]];
    const exits = [[1, 2], [3, 4], [5, 6], [], [], [], []];
    if (regions === 4) {
      exits.push([], []);
      exits[3] = exits[4] = exits[5] = exits[6] = [7, 8];
    }
    const places = slots.map((n, i) => {
      const depth = !i ? 0 : i < 3 ? 1 : i < 7 ? 2 : 3, rooms = lengths2[i];
      return {
        ...source[n],
        depth,
        rooms,
        start: [0, first, trio - rooms, trio][depth],
        seed: Math.floor(rand() * 2147483646) + 1,
        aff: pick(rand, depth ? ["clear", "rich", "fair", "fog", "fire", "blight", "swarm", "tide"] : ["clear", "rich", "fair", "fire"])
      };
    });
    if (crossroads) places.forEach(rollGuard);
    for (const next of exits) if (next.length && places[next[1]].aff === places[next[0]].aff) places[next[1]].aff = places[next[0]].aff === "rich" ? "clear" : "rich";
    return { seed: +seed || roll, places, exits, trail: [0], quest: "", crossroads, camp: trio + (regions === 4 ? sizes[1] : 0), land, regions };
  }
  function stockLand(v, act) {
    const rand = rng(v.seed + 4182), free = shuffled(rand, v.nodes), mini = act === 1 && v.depth === 1;
    const put = (kind, filter = () => true) => {
      const choices2 = free.filter(filter);
      const n = choices2.find((o) => !v.cols[o.x].some((b) => !free.includes(b) && b.type === kind)) || choices2[0];
      if (!n) return false;
      free.splice(free.indexOf(n), 1);
      n.type = kind;
      return true;
    };
    if (mini) for (const n of v.cols[1]) put("mini", (b) => b === n);
    put("fight", (n) => n.x === 0);
    if (v.aff === "champion") put("elite", (n) => n.x === v.rooms - 1);
    else if (!mini) put("elite", (n) => n.x >= 2);
    if (v.aff === "swarm") put("elite", (n) => n.x >= 2);
    put("rest", (n) => n.x > 0);
    put("shop");
    if (v.aff === "fair") put("shop");
    put("event");
    if (v.info[2] === "chest" || free.length >= 4) put("chest", (n) => n.x > 0);
    if (v.rooms === (act <= 3 ? spans[2] : 6) && free.length > 3) put("rest", (n) => n.x > 1);
    if (free.length > 3) put("event");
    for (const n of free) n.type = "fight";
  }

  // crossroads/routes/still/travel.js
  var regionOf = (s) => s.trail[s.trail.length - 1];
  var choices = (s) => s.exits[regionOf(s)].concat(regionOf(s) === 0 && s.quest === "accepted" ? [3] : []);
  function stock(v, i, s) {
    if (i === 0 && s.seed === 1407) return;
    const middle = i > 0 && i <= 3, r2 = rng(v.seed + 9721), C = v.cols;
    const free = shuffled(r2, v.nodes), native = v.info[2];
    const put = (t, ok = () => true) => {
      const best = free.filter(ok).sort((a, b) => score(b) - score(a))[0];
      function score(n) {
        return (n.type === t ? 3 : 0) - (C[n.x].some((b) => !free.includes(b) && b.type === t) ? 6 : 0) + (t === "rest" ? n.x * 0.45 : 0);
      }
      if (!best) throw Error("No space for " + t + " on " + s.seed + "/" + i);
      free.splice(free.indexOf(best), 1);
      best.type = t;
    };
    if (v.aff === "champion") put("elite", (n) => n.x === C.length - 1);
    if (middle) for (const a of C[1]) put("mini", (b) => b === a);
    if (i === 3) put("rescue", (n) => n.x === 2);
    if (i <= 2) put("quest", (n) => n.x === 0);
    if (i === 0) put("fight", (n) => n.x === 0);
    if (!middle) {
      if (v.aff !== "champion") put("elite", (n) => n.x >= 2);
      if (v.aff === "swarm") put("elite", (n) => n.x >= 2);
      put("fight", (n) => n.x === 1);
      if (!C[2].some((a) => a.type === "elite" && !free.includes(a))) put("fight", (n) => n.x === 2);
    } else if (v.aff === "swarm") put("elite", (n) => n.x === 3);
    if (native === "brew" || native === "chest") put(native, (n) => n.x > 0);
    put("rest", (n) => n.x > 0);
    const count = (v.id === "market" ? 2 : 1) + (v.aff === "fair" ? 1 : 0);
    for (let j = 0; j < count; j++) put("shop");
    put("event");
    let bonus = free.length - (middle ? 2 : 1);
    if (bonus > 0 && native !== "chest" && r2() < 0.74) {
      put("chest");
      bonus--;
    }
    if (bonus > 0 && r2() < 0.74) put("event");
    for (let x = 0; x < C.length; x++) {
      if (C[x].every((n) => free.includes(n)) && free.length > 2) put(r2() > 0.3 ? "event" : "chest", (n) => n.x === x);
    }
    if (C.length === spans[2] && free.length >= 4) put("rest", (n) => n.x >= 1 || !free.some((o) => o.x >= 1));
    for (const n of free) n.type = "fight";
  }

  // crossroads/routes/model.js
  var heroes = {
    warden: ["Warden", "warden", "#91c4fc"],
    alchemist: ["Megan", "megan", "#d8a2ff"],
    pyromancer: ["Sorcerer", "pyro", "#67e2c0"]
  };
  function openRun(seed, hero2, act, branch = 0) {
    const land = journeys[hero2][act - 1][branch] || journeys[hero2][act - 1][0];
    const s = routePlan(seed, land, act);
    const state = { seed, hero: hero2, act, branch, s, land, rooms: [], completed: [], seen: [], gate: false };
    init(state);
    return state;
  }
  function init(run) {
    const { s, land, act } = run, i = regionOf(s);
    const v = makeRegion(s, i);
    if (land === "still") stock(v, i, s);
    else stockLand(v, act);
    run.v = v;
    run.rooms = [];
    run.seen[s.trail.length - 1] = [i];
  }
  var nextRooms = (r2) => r2.rooms.length ? r2.v.nodes[r2.rooms.at(-1)].to : r2.v.cols[0].map((n) => n.id);
  var done = (r2) => r2.rooms.length === r2.v.rooms;
  function step(r2, id) {
    if (done(r2) || !nextRooms(r2).includes(id)) return false;
    const type = r2.v.nodes[id].type;
    if (type === "quest" && r2.s.trail.length === 1) r2.s.quest = "accepted";
    r2.rooms.push(id);
    if (done(r2)) r2.completed.push(r2.rooms.slice());
    return type;
  }
  function enter(r2, id) {
    if (!done(r2) || !choices(r2.s).includes(id)) return false;
    r2.seen[r2.s.trail.length] = choices(r2.s);
    r2.s.trail.push(id);
    init(r2);
    return true;
  }
  var lengths = /* @__PURE__ */ new Map();
  function seedFor(r2, count) {
    const id = r2.s.places[0].id;
    if (r2.s.places[0].rooms === count) return r2.seed;
    const champion = r2.s.places[0].aff === "champion";
    if (id === "reed") return (champion ? { 5: 1679, 6: 1723, 7: 1667 } : { 5: 1201, 6: 1407, 7: 1174 })[count];
    const k = [r2.land, id, count, champion].join("/");
    if (!lengths.has(k)) {
      for (let i = 1407; i < 1e4; i++) {
        const z = routePlan(i, r2.land, r2.act).places[0];
        if (z.rooms === count && z.id === id && z.aff === "champion" === champion) {
          lengths.set(k, i);
          break;
        }
      }
    }
    return lengths.get(k);
  }

  // crossroads/routes/art.js
  var pixel = (key, cl = "", attrs = "") => '<img class="pix ' + cl + '" alt="" aria-hidden="true" draggable="false" src="pixel/' + key + '.png" ' + attrs + ">";
  var svg = (d, box = "0 0 24 24", props = "") => '<svg aria-hidden="true" focusable="false" viewBox="' + box + '" ' + props + ">" + d + "</svg>";
  var icon = {
    arrow: svg('<path d="M5 12h14m-7-7 7 7-7 7" />'),
    back: svg('<path d="M19 12H5m7 7-7-7 7-7"/>'),
    menu: svg('<path d="M3 5h18M3 12h18M3 19h18"/>'),
    close: svg('<path d="m6 6 12 12M6 18 18 6"/>'),
    die: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 7.5h.1m4.4 4.5h.1m4.4 4.5h.1" stroke-width="3.5" stroke-linecap="round"/>'),
    tick: svg('<path d="m4 12 5 5L20 6"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 10v7m0-12v2"/>')
  };
  var roomTypes = { ...types, mini: ["Miniboss", "ui_skull", "#ff8877"] };
  var fire = svg('<path fill="#792e2b" d="M2 13V7h2v1h1V5h2V1h2v2h2v3h2v3h1v4h-2v2H4v-2Z"/><path fill="#ff732e" d="M3 12V9h2v1h1V6h2V3h1v3h2v2h1v3h1v2h-3v1H5v-2Z"/><path fill="#ffde60" d="M6 14v-3h2V8h1v2h1v2h1v2Z"/><path fill="#fff7bc" d="M7 14v-2h2v2Z"/>', "0 0 16 16", 'shape-rendering="crispEdges" class="pix fire"');
  function emblem(t) {
    if (t === "rest") return fire;
    if (t === "event" || t === "hidden") return '<i class="question">' + (t === "event" ? "?" : "\u2248") + "</i>";
    return pixel(roomTypes[t]?.[1] || "ui_star", "emblem " + t);
  }
  function hero(k, pose = "pick", move = true) {
    const key = pose + "_" + heroes[k][1];
    return '<span class="hero" style="--aura:' + heroes[k][2] + ";" + (move ? "view-transition-name:" + k : "") + '">' + pixel(key) + pixel(key + "_b", "idle") + "</span>";
  }
  var palette = {
    moss: ["#3e6951", "#78a552", "#abc069", "#394445", "#252737", "#53838a"],
    marsh: ["#38605b", "#5e9571", "#a6c974", "#37404b", "#252432", "#467f90"],
    dusk: ["#675083", "#9880bf", "#bea0d5", "#4d4261", "#292539", "#716288"],
    lava: ["#633c3a", "#ab5337", "#f3a457", "#503139", "#2c202d", "#df582d"],
    ice: ["#607e98", "#8ec2ce", "#d9e6e3", "#384f6a", "#202433", "#537892"],
    sand: ["#a9724b", "#d59955", "#f7cf85", "#805040", "#382333", "#70a290"],
    gold: ["#76603a", "#ab923d", "#e0bf61", "#4d3c36", "#30232e", "#547878"],
    dark: ["#534250", "#765157", "#a27166", "#3e3242", "#241d26", "#753f44"]
  };
  var lands2 = {
    still: ["marsh", "willow", "reeds"],
    tyrrhena: ["lava", "peak", "boulder"],
    ismenius: ["moss", "fir", "bush"],
    ashwoods: ["gold", "oak", "stump"],
    xanthe: ["dusk", "oak2", "bush"],
    erythraeum: ["sand", "deadpalm", "boulder"],
    eden: ["moss", "oak2", "bush"],
    arabia: ["sand", "column", "boulder"],
    circle: ["dusk", "obelisk", "shard"],
    shore: ["lava", "deadpalm", "driftwood"],
    promethei: ["ice", "snowfir", "crystal"],
    hellespontus: ["dusk", "fir", "glowcap"]
  };
  var special = {
    reed: ["marsh", "willow", "reeds", "lily"],
    lantern: ["dusk", "glowcap", "reeds", "@tk_moth_lantern"],
    black: ["marsh", "deadtree", "rowboat", "reeds"],
    drowned: ["marsh", "lm_arch", "reeds", "jetty"],
    hollow: ["gold", "lm_cave", "bush", "toad"],
    still: ["gold", "lm_forge", "bush", "gear"],
    market: ["moss", "lm_sign", "jetty", "brazier"],
    grove: ["dark", "deadtree", "glowcap", "roots"],
    mill: ["moss", "gear", "reeds", "bush"],
    gate: ["dark", "lm_gate", "skullpole", "brazier"]
  };
  var features = { green: "oak", moor: "boulder", rotunda: "lm_arch", courts: "pillar", sphinx: "lm_crypt", acacias: "oak", town: "lm_sign", pastures: "bush", goldwoods: "oak2", ophir: "runestone", rim: "peak2", hoodoos: "pillar", noria: "gear", steppe: "boulder", edom: "lm_monolith", pass: "peak", ovoo: "runestone", gers: "lm_sign", olives: "oak", jungle: "willow", herders: "lm_cave", tree: "oak2", gate: "lm_gate", tower: "lm_monolith", temple: "lm_arch", camp: "brazier", lavafield: "peak2", spruce: "fir", sands: "deadpalm", lake: "rowboat", arch: "lm_arch", pylon: "obelisk", forest: "fir", village: "lm_sign", dunes: "deadpalm", orchards: "oak2", springs: "lm_rift", lavalake: "lm_rift", void: "lm_rift", mine: "lm_cave", well: "lm_vault", bridges: "jetty", stream: "crystal", lair: "lm_stairs", fumaroles: "stalag2", river: "rowboat", brazier: "brazier", wreck: "driftwood", creek: "willow", blossom: "oak2", woods: "oak", whalers: "rowboat", giant: "spine", fallen: "ribs", windmill: "gear" };
  function theme(id, land) {
    if (special[id]) return special[id];
    const [base, tree, prop] = lands2[land], k = id.split("-")[1];
    if (k === "lair") return [base, ({ "lair-root-stone": "ow_roots", "lair-rim-stone": "ow_runestone", "lair-rose-gate": "ow_lm_gate", "lair-pylon": "ow_obelisk", "lair-shore": "ow_brazier", "lair-promethei-gate": "ow_lm_gate", "lair-bones": "ow_skullrock", "lair-roots": "ow_roots" }[id.split("-").slice(1).join("-")] || "ow_lm_stairs").slice(3), prop, tree];
    return [base, features[k] || tree, prop, features[k] ? tree : "boulder"];
  }
  var soil = /* @__PURE__ */ new Map();
  function island(base, seed) {
    const key = base + seed;
    if (soil.has(key)) return soil.get(key);
    const c = palette[base], rand = rng(seed);
    const path = (d, fill) => '<path fill="' + fill + '" d="' + d + '"/>';
    let floor = path("M1 33h4v-2h62v2h4v5h-4v2h-5v3h-8v2h-8v3H32v-1h-9v-2h-8v-2H9v-2H5v-3H1Z", "#13101d");
    for (let x = 5; x < 67; x += 3) {
      let m = 10 - Math.abs(35 - x) * 0.22;
      floor += path("M" + x + " 34h3v" + Math.round(m + rand() * 3) + "h-3Z", rand() > 0.4 ? c[3] : c[4]);
    }
    const shape = "M1 32h4v-3h7v-2h11v-2h25v2h10v2h8v2h5v4h-5v2h-8v2H45v2H24v-2H13v-2H6v-2H1Z";
    floor += '<g transform="translate(0,2)">' + path(shape, c[3]) + "</g>" + path(shape, c[1]);
    floor += path("M4 32h4v-2h8v-2h10v-2h19v2h10v2h8v2h5v2h-5v2H52v2H40v1H28v-1H16v-2H9v-2H4Z", c[0]);
    if (["ice", "marsh", "lava"].includes(base)) floor += path("M27 39v-2h9v-2h9v-2h11v-2h7v1h4v2h-4v2H52v2H40v1Z", c[5]);
    for (let i = 0; i < 55; i++) {
      let x = Math.round(7 + rand() * 54), y = Math.round(33 + (rand() - 0.5) * (11 - Math.abs(35 - x) * 0.26));
      floor += path("M" + x + " " + y + "h" + (1 + Math.floor(rand() * 4)) + "v1H" + x + "Z", c[[0, 0, 1, 1, 2, 3][i % 6]]);
    }
    const out = svg(floor, "0 0 72 50", 'class="ground" shape-rendering="crispEdges"');
    soil.set(key, out);
    return out;
  }
  function scene(id, land, who = "") {
    const [base, tree, prop, side] = theme(id, land), gate2 = id === "gate";
    let seed = 0;
    for (const char of id) seed = seed * 31 + char.charCodeAt(0) | 0;
    const plant = (k, x, y, size) => pixel(k[0] === "@" ? k.slice(1) : "ow_" + k, "crop", 'style="left:' + x + "%;bottom:" + y + "%;height:" + size + '%"');
    const back2 = plant(tree, who ? 30 : 45, 36, gate2 ? 64 : tree === "rowboat" ? 35 : 57);
    const left = plant(prop, 19, 31, prop === "rowboat" ? 28 : 25), right = plant(side || prop, 76, 29, side?.startsWith("@") ? 39 : 26);
    return '<span class="scene ' + base + (who ? " occupied" : "") + '">' + island(base, seed) + back2 + left + right + (gate2 ? plant("brazier", 26, 26, 23) : "") + (who ? hero(who, "iso") : "") + "</span>";
  }
  var marker = (id, land) => {
    const [, tree, , right] = theme(id, land);
    const k = right?.startsWith("@") ? right.slice(1) : "ow_" + tree;
    return pixel(k, "sigil");
  };

  // crossroads/routes/app.js
  var game = document.querySelector("#game");
  var layer = document.querySelector("#layer");
  var toast = document.querySelector("#toast");
  var layouts = { a: "Crossroads", b: "Waypoints", c: "Field guide" };
  var roman = ["", "I", "II", "III", "IV"];
  var q = new URLSearchParams(location.search);
  var layout = Object.hasOwn(layouts, q.get("layout")) ? q.get("layout") : "a";
  var view = ["delvers", "act", "region"].includes(q.get("view")) ? q.get("view") : "title";
  var r;
  var focus;
  var tid;
  var vt;
  var clean = q.get("clean") === "1";
  var cache = /* @__PURE__ */ new Map();
  function select(seed, who, act, branch = 0) {
    const key = [who, act, branch, seed].join("/");
    if (!cache.has(key)) cache.set(key, openRun(seed, who, act, branch));
    r = cache.get(key);
  }
  select(/^[1-9][0-9]{3}$/.test(q.get("seed")) ? Number(q.get("seed")) : 1407, Object.hasOwn(heroes, q.get("hero")) ? q.get("hero") : "alchemist", [2, 3].includes(+q.get("act")) ? +q.get("act") : 1, q.get("act") === "2" && q.get("branch") === "1" ? 1 : 0);
  var btn = (cmd, content, cl = "", label = "", attrs = "") => '<button type="button" class="' + cl + '" data-do="' + cmd + '" ' + (label ? 'aria-label="' + label + '" ' : "") + attrs + ">" + content + "</button>";
  var segment = (cmd, content, selected, label) => btn(cmd, content, selected ? "selected" : "", label, 'aria-pressed="' + selected + '"');
  var spot = (x, y, v = "") => 'style="left:' + x + "%;top:" + y + "%;" + v + '"';
  var numeral = (i) => roman[i];
  var condition = (z) => r.land !== "still" && z.aff === "clear" ? ["Clear", "No regional effects."] : r.land !== "still" && z.aff === "tide" ? ["Broken roads", "Several paths are blocked."] : affixes[z.aff];
  var name = (i) => detail(r.s.places[i])[0];
  var menuKey = () => btn("menu", icon.menu, "icon menu", "Open menu");
  var tools = () => '<div class="tools">' + (clean || layout === "a" && !q.has("layout") ? "" : '<div class="switch designs" role="group" aria-label="Map layout">' + Object.entries(layouts).map(([k, title]) => segment("layout:" + k, k.toUpperCase(), k === layout, title)).join("") + "</div>") + menuKey() + "</div>";
  var logo = () => '<div class="knot">' + pixel("ui_trinity_knot") + "</div>";
  var primary = (cmd, t) => btn(cmd, t + icon.arrow, "primary");
  var back = (cmd, t) => btn(cmd, icon.back + t, "plain back");
  var homeLand = (k) => lands[journeys[k][0][0]].name;
  function intro() {
    const pick2 = view === "delvers";
    const trio = Object.entries(heroes).map(([k, [n, , c]], i) => {
      const content = '<span class="stand">' + hero(k) + "</span>" + (pick2 ? "<strong>" + n + "</strong><small>" + homeLand(k) + "</small>" : "");
      const prop = 'style="--tone:' + c + ";--order:" + i + '"';
      return pick2 ? btn("play:" + k, content, "delver", n + " \xB7 " + homeLand(k), prop) : '<div class="delver" ' + prop + ">" + content + "</div>";
    }).join("");
    return '<section class="intro ' + (pick2 ? "choose" : "title") + '"><div class="top">' + (pick2 ? back("title", "Title") : "") + tools() + '</div><div class="intro-center">' + (pick2 ? '<div class="small-logo">Knotwork Deep</div><h1>Choose your delver</h1>' : logo() + '<h1 class="wordmark" aria-label="Knotwork Deep" data-title="Knotwork Deep">Knotwork Deep</h1>') + '<div class="party">' + trio + "</div>" + (pick2 ? "" : primary("delvers", "Start run")) + "</div></section>";
  }
  function header(local) {
    const s = r.s, [h, key] = heroes[r.hero];
    const title = local ? name(regionOf(s)) : lands[r.land].name;
    const subline = local ? "Act " + numeral(r.act) + "  \xB7  Region " + s.trail.length + " / " + s.regions : "Act " + numeral(r.act) + "  \xB7  " + s.regions + " regions";
    return "<header>" + btn("player", pixel("head_" + key, "portrait") + '<span class="hp">' + pixel("heart") + "84</span><span>" + pixel("coin") + "50</span>", "stats", h + " \xB7 84 health \xB7 50 gold") + '<div class="heading"><small>' + subline + "</small><h1>" + title + "</h1></div>" + tools() + "</header>";
  }
  var actControls = () => '<div class="switch acts" role="group" aria-label="Preview an act">' + [1, 2, 3].map((i) => segment("act:" + i, "Act " + numeral(i), r.act === i, "Act " + numeral(i))).join("") + "</div>";
  var floorControls = () => '<div class="floors"><span>Floors</span><div class="switch" role="group" aria-label="Opening region length">' + spans.map((x) => segment("size:" + x, x, r.v.rooms === x, x + " floors")).join("") + "</div></div>";
  var reroll = () => btn("roll", icon.die + "<span>Run " + r.seed + "</span>", "plain roll", "Reroll run " + r.seed);
  function trail(points, lines) {
    return svg(lines.map(([i, j, state]) => {
      let [x, y] = points[i], [a, b] = points[j], d = a - x;
      const path = layout === "a" ? "C" + [x + 0.48 * d, y, a - 0.48 * d, b, a, b].join(" ") : layout === "b" ? "H" + (x + 0.22 * d) + "L" + [a - 0.22 * d, b].join(" ") + "H" + a : "L" + a + " " + b;
      return '<path class="' + state + '" vector-effect="non-scaling-stroke" d="M' + x + " " + y + path + '"/>';
    }).join(""), "0 0 100 100", 'preserveAspectRatio="none" class="routes"');
  }
  function guide(local) {
    const { s, v } = r, z = s.places[regionOf(s)], t = detail(z), complete = done(r);
    const gates = complete && !choices(s).length;
    let title = local ? condition(z)[0] : gates ? "The boss gate" : t[0];
    const copy = local ? z.aff === "clear" ? t[1] : condition(z)[1] : gates ? "Make camp before the last fight of this act." : t[1];
    const hint = local ? "Floor " + Math.min(v.rooms, r.rooms.length + 1) + " / " + v.rooms : complete ? "Region cleared" : v.rooms + " floors  \xB7  " + condition(z)[0];
    return "<aside>" + scene(gates ? "gate" : z.id, r.land, local ? "" : r.hero) + "<div><small>" + hint + "</small><h2>" + title + "</h2><p>" + copy + "</p></div></aside>";
  }
  function actMap() {
    const { s, land } = r, current = regionOf(s), depth = s.trail.length - 1, complete = done(r), next = choices(s), final = complete && !next.length;
    const pts = {}, edges = [];
    let html = "", prev = [];
    const stub = (id, x, y, el, cl = "", cmd = "info", label = "") => {
      pts[id] = [x, y];
      html += btn(cmd, el, "place " + cl, label, spot(x, y));
    };
    const chain = (ids, status) => {
      for (const a of prev) for (const b of ids) edges.push([a, b, prev.length === 3 && a === prev[1] ? "obscured" : status]);
      prev = ids;
    };
    const field = layout === "c", way = layout === "b";
    const xcol = (i) => (field ? 13 : 12) + i * (field ? 75 : 76) / s.regions;
    const ycol = (i) => way ? [54, 44, 59, 37, 52][i] : field ? 48 : [49, 48, 47, 52, 47][i];
    for (let d = 0; d <= s.regions; d++) {
      const x = xcol(d), y = ycol(d);
      if (d === s.regions) {
        const body = layout === "a" ? scene("gate", land) : '<span class="token boss">' + pixel("ui_skull", "sigil") + "</span>";
        stub("boss", x, y, body + '<span class="caption"><b>Boss gate</b><small>' + (final ? "Make camp" : "After floor " + s.camp) + "</small></span>", "end " + (final ? "live" : ""), "gate", "Boss gate");
        chain(["boss"], final ? "lit" : "future");
      } else if (d > depth + 1) {
        const id = "later" + d;
        stub(id, x, y, '<span class="secret"><i>?</i></span><span class="caption"><b>Region ' + numeral(d + 1) + "</b></span>", "later", "later:" + d, "Region " + numeral(d + 1) + " \xB7 Uncharted");
        chain([id], "future");
      } else {
        const ids = d <= depth ? [s.trail[d]] : next;
        const wide = ids.length === 3;
        ids.forEach((i, j) => {
          const z = s.places[i], here = i === current, visited = d < depth || here && complete, open = here ? !complete : d > depth && complete;
          const row = wide ? [15, 48, 81][j] : ids.length > 1 ? [23, 71][j] : y;
          const photo = layout === "a" ? scene(z.id, land, here && !visited ? r.hero : "") : '<span class="token">' + marker(z.id, land) + (here && !visited && !field ? hero(r.hero, "iso") : "") + "</span>";
          const mark = visited ? '<i class="check">' + icon.tick + "</i>" : open ? '<i class="pointer"></i>' : "";
          const info = visited ? "Cleared" : here && r.rooms.length ? r.rooms.length + " / " + z.rooms + " floors" : z.rooms + " floors";
          const bonus = z.aff !== "clear" && !visited && !field;
          const perk = bonus ? '<em data-effect="' + i + '" class="effect ' + z.aff + '">' + condition(z)[0] + "</em>" : "";
          const desc = '<span class="caption"><b>' + name(i) + "</b><small>" + info + perk + "</small></span>";
          stub(i, x, row, photo + mark + desc, (wide ? "triple " : "") + (visited ? "visited" : here ? "here live" : open ? "live" : "preview"), "place:" + i, name(i) + " \xB7 " + info + (bonus ? " \xB7 " + condition(z)[0] : ""));
        });
        chain(ids, d <= depth ? "traveled" : d === depth + 1 && complete ? "lit" : "upcoming");
      }
    }
    const action = final ? primary("gate", "Make camp") : complete ? '<span class="prompt">Choose your next region</span>' : primary("place:" + current, (r.rooms.length ? "Resume " : "Enter ") + name(current));
    return header(false) + '<section class="field actfield">' + (field ? guide(false) : "") + '<div class="plane">' + trail(pts, edges) + html + "</div></section><footer>" + (clean ? "" : actControls()) + '<div class="mid">' + action + "</div>" + (clean ? "" : reroll()) + "</footer>";
  }
  function mask(n) {
    return r.v.aff === "fog" && n.x > r.rooms.length + 1 ? "hidden" : n.type;
  }
  function regionMap() {
    const { v, rooms, s } = r, depth = s.trail.length - 1, n = v.rooms, reach = nextRooms(r), last = rooms.at(-1) ?? -1, field = layout === "c";
    const pts = { "-1": [5.8, 51], "-2": [94.2, 51] };
    let html = "";
    const x = (i) => 6 + 88 * (1 + i) / (n + 1);
    function node(id, body, cl, action, label, color = "#ebcf97") {
      const [u, w] = pts[id];
      html += btn(action, body, "room " + cl, label, spot(u, w, "--ink:" + color));
    }
    node(-1, last === -1 ? hero(r.hero, "iso") : '<span class="startmark">' + icon.tick + "</span>", "origin", "overview", "Back to act map");
    node(-2, pixel(choices(s).length ? "ow_lm_sign" : "ow_lm_gate") + "<small>" + (choices(s).length ? "Exit" : "Gate") + "</small>", "exit", "exit", "Region exit");
    for (let i = 0; i < n; i++) {
      html += '<span class="floor ' + (i === rooms.length ? "on" : i < rooms.length ? "past" : "") + '" style="left:' + x(i) + '%">' + (i < rooms.length ? icon.tick : i + 1) + "</span>";
      for (const o of v.cols[i]) {
        const guard = v.aff === "champion" && i === n - 1;
        const y = v.cols[i].length === 2 ? [32, 74][o.y] : [20, 53, 86][o.y];
        pts[o.id] = guard ? [x(i), 51] : [x(layout === "a" ? i + (o.u - i) * (n === 7 ? 0.6 : 1) : i), y + (layout === "a" ? (o.v - (v.cols[i].length === 2 ? [0.21, 0.79][o.y] : o.y * 0.5)) * 39 : 0)];
        const t = mask(o), [label, , color] = roomTypes[t];
        const current = o.id === last, chosen = rooms.includes(o.id), available = reach.includes(o.id);
        const state = current ? "current" : chosen ? "chosen" : available ? "available" : o.x <= rooms.length ? "missed" : "ahead";
        const crown = guard && !chosen ? pixel("crown", "guard-crown") : "";
        const contents = '<span class="disc">' + crown + (current ? hero(r.hero, "iso") : chosen ? icon.tick : emblem(t)) + "</span>";
        node(o.id, contents, state + " kind-" + t, "room:" + o.id, "Floor " + (i + 1) + " \xB7 " + (guard ? "Champion Elite" : label) + " \xB7 " + state, color);
      }
    }
    const used = [-1, ...rooms], edges = v.links.map(([a, b]) => {
      const position = used.indexOf(a);
      return [a, b, a === last ? "lit" : position !== -1 && used[position + 1] === b ? "traveled" : a >= 0 && v.nodes[a].x >= rooms.length ? "unseen" : "muted"];
    }).sort((a, b) => Number(a[2] === "lit") - Number(b[2] === "lit"));
    const tip = btn("legend", icon.info + "<span>" + condition(v)[0] + "</span>", "plain condition", "Room key \xB7 " + condition(v)[0]);
    return header(true) + '<section class="field localfield">' + (field ? guide(true) : "") + '<div class="plane count' + n + '">' + trail(pts, edges) + html + "</div></section><footer>" + back("overview", "Act map") + '<div class="mid">' + tip + "</div>" + (depth === 0 && !clean ? floorControls() : '<div class="depthread">Floor ' + (1 + rooms.length) + " / " + v.rooms + "</div>") + "</footer>";
  }
  function show(title, content, extra = "") {
    focus = document.activeElement;
    layer.innerHTML = '<section class="shade"><div class="dialog ' + extra + '" role="dialog" aria-modal="true" aria-labelledby="dtitle">' + btn("dismiss", icon.close, "icon close", "Close") + '<h2 id="dtitle">' + title + "</h2>" + content + "</div></section>";
    game.inert = true;
    layer.querySelector("button").focus({ preventScroll: true });
  }
  function close() {
    if (!layer.firstChild) return;
    layer.innerHTML = "";
    game.inert = false;
    focus?.focus({ preventScroll: true });
  }
  function note(message) {
    clearTimeout(tid);
    toast.textContent = message;
    toast.classList.toggle("in-bar", view === "region");
    toast.classList.add("visible");
    tid = setTimeout(() => toast.classList.remove("visible"), 1950);
  }
  function draw(dest = view, animate = true) {
    view = dest;
    close();
    toast.classList.remove("visible");
    const render = () => {
      game.className = "variant-" + layout + " " + view + (clean ? " clean" : "");
      game.innerHTML = view === "act" ? actMap() : view === "region" ? regionMap() : intro();
    };
    if (vt) vt.skipTransition();
    if (animate && document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      vt = document.startViewTransition(render);
    } else render();
  }
  function menu() {
    let controls = btn("clean", clean ? "Show preview controls" : "Hide preview controls", "plain clean-switch") + '<div class="options">' + Object.keys(layouts).map((k) => segment("layout:" + k, "<b>" + k.toUpperCase() + "</b> " + layouts[k], k === layout, layouts[k])).join("") + "</div>";
    if (["act", "region"].includes(view)) {
      controls += '<div class="row">' + actControls() + reroll() + '</div><div class="options lands">' + journeys[r.hero][1].map((k, i) => segment("branch:" + i, "II \xB7 " + lands[k].name, r.land === k, lands[k].name)).join("") + "</div>";
      controls += '<div class="row">' + btn("title", "Title screen", "plain") + btn("delvers", "Delvers", "plain") + btn("reset", "Restart act", "plain") + "</div>";
    } else controls += '<div class="row">' + btn("reeds", "Seven-floor preview", "plain") + btn("act:1", "Act map", "plain") + "</div>";
    show("Overworld preview", controls + "<p>Tap connected rooms to travel. Encounters are skipped and your game save stays untouched.</p>", "optionspanel");
  }
  function inspect(i) {
    const z = r.s.places[i], t = detail(z), [aff, fx] = condition(z), visited = r.s.trail.includes(i) && !(regionOf(r.s) === i && !done(r));
    show(t[0], '<div class="about">' + scene(z.id, r.land) + "<div><small>" + z.rooms + " floors \xB7 " + aff + "</small><p>" + t[1] + "</p>" + (z.aff !== "clear" ? "<p>" + fx + "</p>" : "") + "</div></div>" + (visited ? btn("dismiss", "Cleared", "plain") : done(r) ? primary("place:" + i, "Enter " + name(i)) : primary("place:" + regionOf(r.s), "Continue " + name(regionOf(r.s)))));
  }
  function legend() {
    const [aff, desc] = condition(r.v);
    const entries = Object.keys(roomTypes).filter((t) => t !== "hidden" && (r.land === "still" || !["rescue", "brew", "quest"].includes(t)));
    show("Room key", '<div class="legend">' + entries.map((t) => '<span style="--ink:' + roomTypes[t][2] + '">' + emblem(t) + roomTypes[t][0] + "</span>").join("") + "</div><p><b>" + aff + "</b> \xB7 " + desc + "</p><p>Follow the gold connections. Pick one room on each floor.</p>");
  }
  function gate() {
    const ready = done(r) && !choices(r.s).length;
    if (!ready) return show("Boss gate", '<div class="about">' + scene("gate", r.land) + "<p>Clear all " + r.s.regions + " regions to reach camp. You\u2019ve crossed " + (r.v.start + r.rooms.length) + " of " + r.s.camp + " floors.</p></div>" + btn("dismiss", "Return to map", "plain"));
    if (!r.gate) return show("Last camp", '<div class="about">' + scene("gate", r.land) + "<p>" + lands[r.land].name + " is behind you. All " + r.s.camp + " floors are clear.</p></div>" + primary("camp", "Approach the gate"));
    show("Boss gate", '<div class="bosslist">' + lands[r.land].bosses.map((b, i) => btn("cross:" + i, pixel(b.sprite) + "<b>" + b.name + "</b><small>" + (r.act === 3 ? "Finish Act III" : "To " + b.next) + "</small>", "bosschoice")).join("") + "</div><p>Choose your path. The preview skips the fight.</p>");
  }
  function advance(n) {
    const t = step(r, n);
    if (!t) {
      const o = r.v.nodes[n], kind = mask(o);
      return note(roomTypes[kind][0] + " \xB7 " + (r.rooms.includes(n) ? "Cleared" : o.x <= r.rooms.length ? "Off your route" : "Floor " + (o.x + 1)));
    }
    if (done(r)) {
      draw("act");
      return;
    }
    draw("region", false);
    if (t === "quest" && r.s.trail.length === 1) note("Quest \xB7 New route opened");
  }
  function handle(action) {
    const [key, val] = action.split(":"), id = Number(val);
    switch (key) {
      case "menu":
        return menu();
      case "clean":
        clean = !clean;
        draw(view, false);
        break;
      case "dismiss":
        return close();
      case "title":
      case "delvers":
        return draw(key);
      case "layout":
        layout = val;
        draw(view, false);
        note(layouts[val]);
        break;
      case "play":
        cache.clear();
        select(r.seed, val, 1);
        draw("act");
        break;
      case "overview":
        draw("act");
        break;
      case "player":
        show(heroes[r.hero][0], '<div class="player">' + hero(r.hero, "pick", false) + "<p>Act " + numeral(r.act) + " \xB7 " + lands[r.land].name + "<br>" + r.s.trail.map(name).join(" \u2192 ") + "</p></div>" + primary("delvers", "Change delver"));
        break;
      case "legend":
        return legend();
      case "branch":
        select(r.seed, r.hero, 2, id);
        draw("act");
        break;
      case "act": {
        const branch = id === 2 && r.act === id ? 1 - r.branch : 0;
        select(r.seed, r.hero, id, branch);
        draw("act");
        break;
      }
      case "size": {
        if (r.v.rooms === id) return;
        const seed = seedFor(r, id);
        select(seed, r.hero, r.act, r.branch);
        if (done(r) || r.s.trail.length > 1) selectFresh();
        draw("region", false);
        break;
      }
      case "reeds":
        cache.clear();
        select(1174, "alchemist", 1);
        draw("region");
        break;
      case "reset":
        selectFresh();
        draw("act");
        break;
      case "roll": {
        const seed = 1e3 + Math.floor(Math.random() * 8999);
        cache.clear();
        select(seed === r.seed ? seed + 1 : seed, r.hero, r.act, r.branch);
        draw("act");
        break;
      }
      case "place":
        if (id === regionOf(r.s) && !done(r) || enter(r, id)) draw("region");
        else inspect(id);
        break;
      case "later":
        note("Routes appear when you reach region " + numeral(id));
        break;
      case "exit":
        note("Clear " + (r.v.rooms - r.rooms.length) + " more " + (r.v.rooms - r.rooms.length === 1 ? "floor" : "floors") + " to reach the exit");
        break;
      case "room":
        advance(id);
        break;
      case "gate":
        gate();
        break;
      case "camp":
        r.gate = true;
        close();
        gate();
        break;
      case "cross": {
        const b = lands[r.land].bosses[id];
        if (r.act < 3) {
          const branch = journeys[r.hero][r.act].findIndex((k) => lands[k].name === b.next);
          select(r.seed, r.hero, r.act + 1, Math.max(0, branch));
          selectFresh();
          draw("act");
        } else {
          close();
          show("Act III complete", '<div class="player">' + hero(r.hero, "pick", false) + "<p>" + b.name + " marks the end of this preview.</p></div>" + primary("title", "Title screen"));
        }
        break;
      }
    }
  }
  function selectFresh() {
    cache.delete([r.hero, r.act, r.branch, r.seed].join("/"));
    select(r.seed, r.hero, r.act, r.branch);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-do]");
    if (e.target.closest("[data-effect]")) return inspect(+e.target.closest("[data-effect]").dataset.effect);
    if (b) handle(b.dataset.do);
    else if (e.target.classList.contains("shade")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (layer.firstChild) close();
      else if (view === "region") draw("act");
      else if (view === "delvers") draw("title");
      else menu();
    }
    if (!layer.firstChild && !e.ctrlKey && !e.metaKey && !e.altKey && Object.hasOwn(layouts, e.key.toLowerCase())) handle("layout:" + e.key.toLowerCase());
  });
  draw(view, false);
})();
