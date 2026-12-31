// ../mobile/new-id.mjs
function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

// ../production/data/hero-progression.json
var hero_progression_default = {
  natalia: { stars: { "4": 138.77, "5": 200.16, "4-1": 147.79, "4-2": 156.82, "4-3": 165.85, "4-4": 174.88, "4-5": 183.91 }, gear: [[0, 0, 0], [5.55, 5.55, 0], [11.1, 11.1, 1], [16.65, 16.65, 1], [22.2, 22.2, 2], [27.75, 27.75, 2], [33.3, 33.3, 3], [38.85, 38.85, 3], [44.4, 44.4, 4], [49.95, 49.95, 4], [55.5, 55.5, 5]] },
  jeronimo: { stars: { "4": 180.4, "5": 260.21, "4-1": 192.13, "4-2": 203.87, "4-3": 215.6, "4-4": 227.34, "4-5": 239.08 }, gear: [[0, 0, 0], [6.25, 6.25, 0], [12.5, 12.5, 1], [18.75, 18.75, 1], [25, 25, 2], [31.25, 31.25, 2], [37.5, 37.5, 3], [43.75, 43.75, 3], [50, 50, 4], [56.25, 56.25, 4], [62.5, 62.5, 5]] },
  molly: { stars: { "4": 138.77, "5": 200.16, "4-1": 147.79, "4-2": 156.82, "4-3": 165.85, "4-4": 174.88, "4-5": 183.91 }, gear: [[0, 0, 0], [5, 5, 0], [10, 10, 1], [15, 15, 1], [20, 20, 2], [25, 25, 2], [30, 30, 3], [35, 35, 3], [40, 40, 4], [45, 45, 4], [50, 50, 5]] },
  zinman: { stars: { "4": 138.77, "5": 200.16, "4-1": 147.79, "4-2": 156.82, "4-3": 165.85, "4-4": 174.88, "4-5": 183.91 }, gear: [[0, 0, 0], [5, 5, 0], [10, 10, 1], [15, 15, 1], [20, 20, 2], [25, 25, 2], [30, 30, 3], [35, 35, 3], [40, 40, 4], [45, 45, 4], [50, 50, 5]] },
  flint: { stars: { "4": 166.52, "5": 240.19, "4-1": 177.35, "4-2": 188.18, "4-3": 199.02, "4-4": 209.86, "4-5": 220.69 }, gear: [[0, 0, 0], [6, 6, 0], [12, 12, 1], [18, 18, 1], [24, 24, 2], [30, 30, 2], [36, 36, 3], [42, 42, 3], [48, 48, 4], [54, 54, 4], [60, 60, 5]] },
  philly: { stars: { "4": 166.52, "5": 240.19, "4-1": 177.35, "4-2": 188.18, "4-3": 199.02, "4-4": 209.86, "4-5": 220.69 }, gear: [[0, 0, 0], [6, 6, 0], [12, 12, 1], [18, 18, 1], [24, 24, 2], [30, 30, 2], [36, 36, 3], [42, 42, 3], [48, 48, 4], [54, 54, 4], [60, 60, 5]] },
  alonso: { stars: { "4": 166.52, "5": 240.19, "4-1": 177.35, "4-2": 188.18, "4-3": 199.02, "4-4": 209.86, "4-5": 220.69 }, gear: [[0, 0, 0], [6, 6, 0], [12, 12, 1], [18, 18, 1], [24, 24, 2], [30, 30, 2], [36, 36, 3], [42, 42, 3], [48, 48, 4], [54, 54, 4], [60, 60, 5]] },
  logan: { stars: { "4": 201.22, "5": 290.23, "4-1": 214.3, "4-2": 227.39, "4-3": 240.48, "4-4": 253.58, "4-5": 266.67 }, gear: [[0, 0, 0], [7, 7, 0], [14, 14, 1], [21, 21, 1], [28, 28, 2], [35, 35, 2], [42, 42, 3], [49, 49, 3], [56, 56, 4], [63, 63, 4], [70, 70, 5]] },
  mia: { stars: { "4": 201.22, "5": 290.23, "4-1": 214.3, "4-2": 227.39, "4-3": 240.48, "4-4": 253.58, "4-5": 266.67 }, gear: [[0, 0, 0], [7, 7, 0], [14, 14, 1], [21, 21, 1], [28, 28, 2], [35, 35, 2], [42, 42, 3], [49, 49, 3], [56, 56, 4], [63, 63, 4], [70, 70, 5]] },
  greg: { stars: { "4": 201.22, "5": 290.23, "4-1": 214.3, "4-2": 227.39, "4-3": 240.48, "4-4": 253.58, "4-5": 266.67 }, gear: [[0, 0, 0], [7, 7, 0], [14, 14, 1], [21, 21, 1], [28, 28, 2], [35, 35, 2], [42, 42, 3], [49, 49, 3], [56, 56, 4], [63, 63, 4], [70, 70, 5]] },
  ahmose: { stars: { "4": 256.72, "5": 370.3, "4-1": 273.41, "4-2": 290.12, "4-3": 306.82, "4-4": 323.53, "4-5": 340.23 }, gear: [[0, 0, 0], [9.25, 9.25, 0], [18.5, 18.5, 1], [27.75, 27.75, 1], [37, 37, 2], [46.25, 46.25, 2], [55.5, 55.5, 3], [64.75, 64.75, 3], [74, 74, 4], [83.25, 83.25, 4], [92.5, 92.5, 5]] },
  reina: { stars: { "4": 256.72, "5": 370.3, "4-1": 273.41, "4-2": 290.12, "4-3": 306.82, "4-4": 323.53, "4-5": 340.23 }, gear: [[0, 0, 0], [9.25, 9.25, 0], [18.5, 18.5, 1], [27.75, 27.75, 1], [37, 37, 2], [46.25, 46.25, 2], [55.5, 55.5, 3], [64.75, 64.75, 3], [74, 74, 4], [83.25, 83.25, 4], [92.5, 92.5, 5]] },
  lynn: { stars: { "4": 256.72, "5": 370.3, "4-1": 273.41, "4-2": 290.12, "4-3": 306.82, "4-4": 323.53, "4-5": 340.23 }, gear: [[0, 0, 0], [9.25, 9.25, 0], [18.5, 18.5, 1], [27.75, 27.75, 1], [37, 37, 2], [46.25, 46.25, 2], [55.5, 55.5, 3], [64.75, 64.75, 3], [74, 74, 4], [83.25, 83.25, 4], [92.5, 92.5, 5]] },
  hector: { stars: { "4": 308.07, "5": 444.36, "4-1": 328.09, "4-2": 348.14, "4-3": 368.19, "4-4": 388.23, "4-5": 408.28 }, gear: [[0, 0, 0], [11.1, 11.1, 0], [22.2, 22.2, 1], [33.3, 33.3, 1], [44.4, 44.4, 2], [55.5, 55.5, 2], [66.6, 66.6, 3], [77.7, 77.7, 3], [88.8, 88.8, 4], [99.9, 99.9, 4], [111, 111, 5]] },
  norah: { stars: { "4": 308.07, "5": 444.36, "4-1": 328.09, "4-2": 348.14, "4-3": 368.19, "4-4": 388.23, "4-5": 408.28 }, gear: [[0, 0, 0], [11.1, 11.1, 0], [22.2, 22.2, 1], [33.3, 33.3, 1], [44.4, 44.4, 2], [55.5, 55.5, 2], [66.6, 66.6, 3], [77.7, 77.7, 3], [88.8, 88.8, 4], [99.9, 99.9, 4], [111, 111, 5]] },
  gwen: { stars: { "4": 308.07, "5": 444.36, "4-1": 328.09, "4-2": 348.14, "4-3": 368.19, "4-4": 388.23, "4-5": 408.28 }, gear: [[0, 0, 0], [11.1, 11.1, 0], [22.2, 22.2, 1], [33.3, 33.3, 1], [44.4, 44.4, 2], [55.5, 55.5, 2], [66.6, 66.6, 3], [77.7, 77.7, 3], [88.8, 88.8, 4], [99.9, 99.9, 4], [111, 111, 5]] },
  "wu-ming": { stars: { "4": 374.68, "5": 540.43, "4-1": 399.03, "4-2": 423.41, "4-3": 447.8, "4-4": 472.18, "4-5": 496.56 }, gear: [[0, 0, 0], [13.35, 13.35, 0], [26.7, 26.7, 1], [40.05, 40.05, 1], [53.4, 53.4, 2], [66.75, 66.75, 2], [80.1, 80.1, 3], [93.45, 93.45, 3], [106.8, 106.8, 4], [120.15, 120.15, 4], [133.5, 133.5, 5]] },
  renee: { stars: { "4": 374.68, "5": 540.43, "4-1": 399.03, "4-2": 423.41, "4-3": 447.8, "4-4": 472.18, "4-5": 496.56 }, gear: [[0, 0, 0], [13.35, 13.35, 0], [26.7, 26.7, 1], [40.05, 40.05, 1], [53.4, 53.4, 2], [66.75, 66.75, 2], [80.1, 80.1, 3], [93.45, 93.45, 3], [106.8, 106.8, 4], [120.15, 120.15, 4], [133.5, 133.5, 5]] },
  wayne: { stars: { "4": 374.68, "5": 540.43, "4-1": 399.03, "4-2": 423.41, "4-3": 447.8, "4-4": 472.18, "4-5": 496.56 }, gear: [[0, 0, 0], [13.35, 13.35, 0], [26.7, 26.7, 1], [40.05, 40.05, 1], [53.4, 53.4, 2], [66.75, 66.75, 2], [80.1, 80.1, 3], [93.45, 93.45, 3], [106.8, 106.8, 4], [120.15, 120.15, 4], [133.5, 133.5, 5]] },
  edith: { stars: { "4": 451, "5": 650.52, "4-1": 480.32, "4-2": 509.67, "4-3": 539.01, "4-4": 568.36, "4-5": 597.71 }, gear: [[0, 0, 0], [16.05, 16.05, 0], [32.1, 32.1, 1], [48.15, 48.15, 1], [64.2, 64.2, 2], [80.25, 80.25, 2], [96.3, 96.3, 3], [112.35, 112.35, 3], [128.4, 128.4, 4], [144.45, 144.45, 4], [160.5, 160.5, 5]] },
  gordon: { stars: { "4": 451, "5": 650.52, "4-1": 480.32, "4-2": 509.67, "4-3": 539.01, "4-4": 568.36, "4-5": 597.71 }, gear: [[0, 0, 0], [16.05, 16.05, 0], [32.1, 32.1, 1], [48.15, 48.15, 1], [64.2, 64.2, 2], [80.25, 80.25, 2], [96.3, 96.3, 3], [112.35, 112.35, 3], [128.4, 128.4, 4], [144.45, 144.45, 4], [160.5, 160.5, 5]] },
  bradley: { stars: { "4": 451, "5": 650.52, "4-1": 480.32, "4-2": 509.67, "4-3": 539.01, "4-4": 568.36, "4-5": 597.71 }, gear: [[0, 0, 0], [16.05, 16.05, 0], [32.1, 32.1, 1], [48.15, 48.15, 1], [64.2, 64.2, 2], [80.25, 80.25, 2], [96.3, 96.3, 3], [112.35, 112.35, 3], [128.4, 128.4, 4], [144.45, 144.45, 4], [160.5, 160.5, 5]] },
  gatot: { stars: { "4": 541.2, "5": 780.62, "4-1": 576.38, "4-2": 611.6, "4-3": 646.82, "4-4": 682.03, "4-5": 717.25 }, gear: [[0, 0, 0], [19.3, 19.3, 0], [38.6, 38.6, 1], [57.9, 57.9, 1], [77.2, 77.2, 2], [96.5, 96.5, 2], [115.8, 115.8, 3], [135.1, 135.1, 3], [154.4, 154.4, 4], [173.7, 173.7, 4], [193, 193, 5]] },
  sonya: { stars: { "4": 541.2, "5": 780.62, "4-1": 576.38, "4-2": 611.6, "4-3": 646.82, "4-4": 682.03, "4-5": 717.25 }, gear: [[0, 0, 0], [19.3, 19.3, 0], [38.6, 38.6, 1], [57.9, 57.9, 1], [77.2, 77.2, 2], [96.5, 96.5, 2], [115.8, 115.8, 3], [135.1, 135.1, 3], [154.4, 154.4, 4], [173.7, 173.7, 4], [193, 193, 5]] },
  hendrik: { stars: { "4": 541.2, "5": 780.62, "4-1": 576.38, "4-2": 611.6, "4-3": 646.82, "4-4": 682.03, "4-5": 717.25 }, gear: [[0, 0, 0], [19.3, 19.3, 0], [38.6, 38.6, 1], [57.9, 57.9, 1], [77.2, 77.2, 2], [96.5, 96.5, 2], [115.8, 115.8, 3], [135.1, 135.1, 3], [154.4, 154.4, 4], [173.7, 173.7, 4], [193, 193, 5]] },
  magnus: { stars: { "4": 652.22, "5": 940.75, "4-1": 694.61, "4-2": 737.05, "4-3": 779.5, "4-4": 821.94, "4-5": 864.38 }, gear: [[0, 0, 0], [23.2, 23.2, 0], [46.4, 46.4, 1], [69.6, 69.6, 1], [92.8, 92.8, 2], [116, 116, 2], [139.2, 139.2, 3], [162.4, 162.4, 3], [185.6, 185.6, 4], [208.8, 208.8, 4], [232, 232, 5]] },
  fred: { stars: { "4": 652.22, "5": 940.75, "4-1": 694.61, "4-2": 737.05, "4-3": 779.5, "4-4": 821.94, "4-5": 864.38 }, gear: [[0, 0, 0], [23.2, 23.2, 0], [46.4, 46.4, 1], [69.6, 69.6, 1], [92.8, 92.8, 2], [116, 116, 2], [139.2, 139.2, 3], [162.4, 162.4, 3], [185.6, 185.6, 4], [208.8, 208.8, 4], [232, 232, 5]] },
  xura: { stars: { "4": 652.22, "5": 940.75, "4-1": 694.61, "4-2": 737.05, "4-3": 779.5, "4-4": 821.94, "4-5": 864.38 }, gear: [[0, 0, 0], [23.2, 23.2, 0], [46.4, 46.4, 1], [69.6, 69.6, 1], [92.8, 92.8, 2], [116, 116, 2], [139.2, 139.2, 3], [162.4, 162.4, 3], [185.6, 185.6, 4], [208.8, 208.8, 4], [232, 232, 5]] },
  gregory: { stars: { "4": 770.17, "5": 1110.89, "4-1": 820.23, "4-2": 870.35, "4-3": 920.47, "4-4": 970.58, "4-5": 1020.7 }, gear: [[0, 0, 0], [27.75, 27.75, 0], [55.5, 55.5, 1], [83.25, 83.25, 1], [111, 111, 2], [138.75, 138.75, 2], [166.5, 166.5, 3], [194.25, 194.25, 3], [222, 222, 4], [249.75, 249.75, 4], [277.5, 277.5, 5]] },
  freya: { stars: { "4": 770.17, "5": 1110.89, "4-1": 820.23, "4-2": 870.35, "4-3": 920.47, "4-4": 970.58, "4-5": 1020.7 }, gear: [[0, 0, 0], [27.75, 27.75, 0], [55.5, 55.5, 1], [83.25, 83.25, 1], [111, 111, 2], [138.75, 138.75, 2], [166.5, 166.5, 3], [194.25, 194.25, 3], [222, 222, 4], [249.75, 249.75, 4], [277.5, 277.5, 5]] },
  blanchette: { stars: { "4": 770.17, "5": 1110.89, "4-1": 820.23, "4-2": 870.35, "4-3": 920.47, "4-4": 970.58, "4-5": 1020.7 }, gear: [[0, 0, 0], [27.75, 27.75, 0], [55.5, 55.5, 1], [83.25, 83.25, 1], [111, 111, 2], [138.75, 138.75, 2], [166.5, 166.5, 3], [194.25, 194.25, 3], [222, 222, 4], [249.75, 249.75, 4], [277.5, 277.5, 5]] }
};

// ../production/data/heroes.json
var heroes_default = {
  schema: 1,
  heroes: [
    { id: "natalia", name: "Natalia", ja: "\u30CA\u30BF\u30EA\u30A2", generation: 1, rarity: "SSR", type: "infantry", attackDefense: 200.16, skills: [{ name: "Wildling Roar", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageTakenDown", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0 }], ja: "\u91CE\u6027\u306E\u5B88\u8B77" }, { name: "Queen Of The Wild", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u7363\u7FA4\u306E\u738B" }, { name: "Call Of The Wild", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u91CE\u7363\u53EC\u559A" }], weapon: { name: "Gale Force", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u4E0D\u6557\u306E\u8ECD" } },
    { id: "jeronimo", name: "Jeronimo", ja: "\u30B8\u30A7\u30ED\u30CB\u30E2", generation: 1, rarity: "SSR", type: "infantry", attackDefense: 260.2, skills: [{ name: "Battle Manifesto", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6C7A\u8D77\u96C6\u4F1A" }, { name: "Swordmentor", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5263\u8853\u6307\u5C0E" }, { name: "EXpert Swordsmanship", status: "modeled", phase: "turn", every: 4, effects: [{ kind: "damageUp", values: [6, 12, 18, 24, 30], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 0 }], ja: "\u7DF4\u9054\u306A\u308B\u5263\u6280" }], weapon: { name: "Battle Stance", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u771F\u5B9F\u306E\u8853" } },
    { id: "molly", name: "Molly", ja: "\u30B8\u30E3\u30B9\u30DF\u30F3", generation: 1, rarity: "SSR", type: "lancer", attackDefense: 200.16, skills: [{ name: "Calling Of The Storm", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageTakenDown", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0 }], ja: "\u96EA\u9727\u306E\u5E87\u8B77" }, { name: "Ice Dominion", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], effects: [{ kind: "strikeUp", values: [10, 20, 30, 40, 50], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u6C37\u7D50\u306E\u9818\u57DF" }, { name: "Youthful Rage", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u4E0D\u6A5F\u5ACC\u5C11\u5973" }], weapon: { name: "Winter Fang", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u96EA\u306E\u5E87\u8B77" } },
    { id: "zinman", name: "Zinman", ja: "\u30B8\u30F3\u30DE\u30F3", generation: 1, rarity: "SSR", type: "marksman", attackDefense: 200.16, skills: [{ name: "Implacable", status: "modeled", phase: "start", effects: [{ kind: "defenseUp", values: [2, 4, 6, 8, 10], to: "own", mask: 7, vs: 7, hitMask: 7 }, { kind: "healthUp", values: [2, 4, 6, 8, 10], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5805\u56FA" }, { name: "Bastionist", status: "noncombat", ja: "\u5EFA\u7BC9\u306E\u82B8\u8853" }, { name: "Positional Battler", status: "modeled", phase: "start", effects: [{ kind: "lethalityUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u9663\u5730\u6226\u306E\u5F37\u8005" }], weapon: { name: "Woodpecker", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u653B\u6483\u306F\u6700\u5927\u306E\u9632\u5FA1" } },
    { id: "flint", name: "Flint", ja: "\u30D5\u30EA\u30F3\u30C8", generation: 2, rarity: "SSR", type: "infantry", attackDefense: 240.19, skills: [{ name: "Pyromaniac", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [20, 40, 60, 80, 100], to: "own", mask: 1, vs: 7, hitMask: 7 }], ja: "\u91CE\u706B" }, { name: "Burning Resolve", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u68EE\u6797\u706B\u707D" }, { name: "Immolation", status: "modeled", phase: "start", effects: [{ kind: "lethalityUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u707C\u71B1\u306E\u9B42" }], weapon: { name: "Fortress Spear", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u7ADC\u306E\u5410\u606F" } },
    { id: "philly", name: "Philly", ja: "\u30D5\u30EC\u30F3\u30C0\u30FC", generation: 2, rarity: "SSR", type: "lancer", attackDefense: 240.19, skills: [{ name: "Vigor Tactics", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [3, 6, 9, 12, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }, { kind: "defenseUp", values: [2, 4, 6, 8, 10], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5F37\u5065\u306E\u79D8\u8A23" }, { name: "Dosage Boost", status: "modeled", phase: "attack", chance: [25, 25, 25, 25, 25], effects: [{ kind: "strikeUp", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u5F37\u5316\u85AC\u5264" }, { name: "Numbing Spores", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageTakenDown", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0 }], ja: "\u5C02\u5FC3\u306E\u795E\u85AC" }], weapon: { name: "Guardian Bloom", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "healthUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6551\u6025\u8A13\u7DF4" } },
    { id: "alonso", name: "Alonso", ja: "\u30A2\u30ED\u30F3\u30BE", generation: 2, rarity: "SSR", type: "marksman", attackDefense: 240.19, skills: [{ name: "Onslaught", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "lethalityUp", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0 }], ja: "\u6CE2\u703E\u4E07\u4E08" }, { name: "Iron Strength", status: "modeled", phase: "attack", chance: [20, 20, 20, 20, 20], effects: [{ kind: "damageDown", values: [10, 20, 30, 40, 50], to: "target", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 1, refresh: true }], ja: "\u92FC\u9244\u610F\u5FD7" }, { name: "Poison Harpoon", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], effects: [{ kind: "strikeUp", values: [10, 20, 30, 40, 50], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u6BD2\u306E\u929B" }], weapon: { name: "Razor Volley", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "damageUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u929B\u5F37\u5316" } },
    { id: "logan", name: "Logan", ja: "\u30ED\u30FC\u30AC\u30F3", generation: 3, rarity: "SSR", type: "infantry", attackDefense: 290.23, skills: [{ name: "Lion Strike", status: "modeled", phase: "start", effects: [{ kind: "attackDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6012\u308C\u308B\u7345\u5B50\u306E\u5A01" }, { name: "Lion Intimidation", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u731B\u304D\u7345\u5B50\u306E\u5A01\u5687" }, { name: "Leader Inspiration", status: "modeled", phase: "start", effects: [{ kind: "healthUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30EA\u30FC\u30C0\u30FC\u306E\u9F13\u821E" }], weapon: { name: "Iron Den", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "defenseUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u9244\u8155\u306E\u5B88\u308A" } },
    { id: "mia", name: "Mia", ja: "\u30DF\u30A2", generation: 3, rarity: "SSR", type: "lancer", attackDefense: 290.23, skills: [{ name: "Bad Luck Streak", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], effects: [{ kind: "damageTakenUp", values: [10, 20, 30, 40, 50], to: "target", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1, refresh: true }], ja: "\u4E0D\u5E78\u306E\u9023\u9396" }, { name: "Lucky Charm", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], effects: [{ kind: "strikeUp", values: [10, 20, 30, 40, 50], to: "actor", mask: 7, vs: 7, hitMask: 1, uses: 1 }], ja: "\u5E78\u904B\u306E\u52A0\u8B77" }, { name: "Ritual Deciphering", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageTakenDown", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0, refresh: true }], ja: "\u79D8\u5100\u306E\u89E3\u8AAD" }], weapon: { name: "Precision Drive", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5BBF\u547D\u306E\u96C6\u7D50" } },
    { id: "greg", name: "Greg", ja: "\u30B0\u30EC\u30C3\u30B0", generation: 3, rarity: "SSR", type: "marksman", attackDefense: 290.23, skills: [{ name: "Sword Of Justice", status: "modeled", phase: "turn", chance: [20, 20, 20, 20, 20], effects: [{ kind: "damageUp", values: [8, 16, 24, 32, 40], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 3, delay: 0, refresh: true }], ja: "\u6B63\u7FA9\u306E\u5263" }, { name: "Deterrence Of Law", status: "modeled", phase: "attack", chance: [20, 20, 20, 20, 20], effects: [{ kind: "damageDown", values: [10, 20, 30, 40, 50], to: "enemy", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 1, refresh: true }], ja: "\u5F8B\u4EE4\u306E\u8105\u5A01" }, { name: "Law And Order", status: "modeled", phase: "start", effects: [{ kind: "healthUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u79E9\u5E8F\u306E\u5E87\u8B77" }], weapon: { name: "Vital Surge", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "healthUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6B63\u7FA9\u306E\u30E9\u30C3\u30D1" } },
    { id: "ahmose", name: "Ahmose", ja: "\u30A2\u30AF\u30E2\u30B9", generation: 4, rarity: "SSR", type: "infantry", attackDefense: 370.29, skills: [{ name: "Viper Formation", status: "modeled", phase: "attack", every: 4, actorMask: 1, effects: [{ kind: "skip", values: [0, 0, 0, 0, 0], to: "own", mask: 1, vs: 7, hitMask: 7, rounds: 1, delay: 1 }, { kind: "damageTakenDown", values: [10, 15, 20, 25, 30], to: "own", mask: 6, vs: 7, hitMask: 7, rounds: 2, delay: 1 }, { kind: "damageTakenDown", values: [10, 25, 40, 55, 70], to: "own", mask: 1, vs: 7, hitMask: 7, rounds: 2, delay: 1 }], ja: "\u30DE\u30E0\u30B7\u65B9\u9663" }, { name: "Prayer Of Flame", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [20, 40, 60, 80, 100], to: "own", mask: 1, vs: 7, hitMask: 7 }], ja: "\u706B\u306E\u7948\u9858" }, { name: "Blade Of Light", status: "modeled", phase: "attack", actorMask: 1, effects: [{ kind: "extra", values: [12, 24, 36, 48, 60], to: "own", mask: 1, vs: 7, hitMask: 7, target: 0 }, { kind: "damageTakenUp", values: [5, 10, 15, 20, 25], to: "target", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1 }], ja: "\u5149\u935B\u306E\u5203" }], weapon: { name: "Guardians Vitality", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "healthUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5B88\u8B77\u8005\u306E\u8A93\u3044" } },
    { id: "reina", name: "Reina", ja: "\u30EC\u30A4\u30CA", generation: 4, rarity: "SSR", type: "lancer", attackDefense: 370.29, skills: [{ name: "Assassins Instinct", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [10, 15, 20, 25, 30], to: "own", mask: 7, vs: 7, hitMask: 1 }], ja: "\u6697\u6BBA\u8005\u306E\u672C\u80FD" }, { name: "Swift Jive", status: "modeled", phase: "incoming", chance: [4, 8, 12, 16, 20], actorMask: 7, targetMask: 7, effects: [{ kind: "dodge", values: [0, 0, 0, 0, 0], to: "target", mask: 7, vs: -1, hitMask: 7, uses: 1 }], ja: "\u6B8B\u50CF\u306E\u8DB3\u8DE1" }, { name: "Shadow Blade", status: "modeled", phase: "attack", chance: [25, 25, 25, 25, 25], actorMask: 2, effects: [{ kind: "extra", values: [120, 140, 160, 180, 200], to: "own", mask: 2, vs: -2, hitMask: 7, target: 0 }], ja: "\u5F71\u5203" }], weapon: { name: "Lancers Edge", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u708E\u306E\u5982\u304D\u7565\u596A" } },
    { id: "lynn", name: "Lynn", ja: "\u30EA\u30AA\u30F3", generation: 4, rarity: "SSR", type: "marksman", attackDefense: 370.29, skills: [{ name: "Song Of Lion", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageUp", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0, refresh: true }], ja: "\u7345\u5B50\u306E\u6B4C" }, { name: "Melancholic Ballad", status: "modeled", phase: "start", effects: [{ kind: "damageDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u60B2\u3057\u304D\u97F3\u8272" }, { name: "Oonai Cadenza", status: "modeled", phase: "attack", every: 3, actorMask: 4, effects: [{ kind: "attackUp", values: [1, 2, 3, 4, 5], to: "own", mask: 4, vs: 7, hitMask: 7 }], ja: "\u30AA\u30FC\u30CA\u30A4\u306E\u30AB\u30C7\u30F3\u30C4\u30A1" }], weapon: { name: "Silent Threat", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30A4\u30E9\u30CE\u30F3\u306E\u57F7\u5FF5" } },
    { id: "hector", name: "Hector", ja: "\u30D8\u30AF\u30C8\u30FC", generation: 5, rarity: "SSR", type: "infantry", attackDefense: 444.35, skills: [{ name: "Survival Instincts", status: "modeled", phase: "turn", chance: [40, 40, 40, 40, 40], effects: [{ kind: "damageTakenDown", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0, refresh: true }], ja: "\u751F\u5B58\u672C\u80FD" }, { name: "Rampant", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [100, 125, 150, 175, 200], to: "own", mask: 1, vs: 7, hitMask: 7, uses: 10, decay: 0.85 }, { kind: "damageUp", values: [20, 40, 60, 80, 100], to: "own", mask: 4, vs: 7, hitMask: 7, uses: 10, decay: 0.85 }], ja: "\u96F7\u306E\u7A81\u6483" }, { name: "Blitz", status: "modeled", phase: "attack", chance: [25, 25, 25, 25, 25], effects: [{ kind: "strikeUp", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u75BE\u98A8\u731B\u8972" }], weapon: { name: "Bulwark Commander", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u96E3\u653B\u4E0D\u843D" } },
    { id: "norah", name: "Norah", ja: "\u30CE\u30E9", generation: 5, rarity: "SSR", type: "lancer", attackDefense: 444.35, skills: [{ name: "Combined Arms", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [3, 6, 9, 12, 15], to: "own", mask: 5, vs: 7, hitMask: 7 }, { kind: "damageUp", values: [3, 6, 9, 12, 15], to: "own", mask: 5, vs: 7, hitMask: 7 }], ja: "\u591A\u5175\u7A2E\u6226\u8853" }, { name: "Sneak Strike", status: "modeled", phase: "attack", chance: [20, 20, 20, 20, 20], actorMask: 2, effects: [{ kind: "extra", values: [20, 40, 60, 80, 100], to: "own", mask: 2, vs: 7, hitMask: 7, rounds: 1, delay: 0, target: 7 }], ja: "\u6025\u6240\u7A81\u304D" }, { name: "Momentum", status: "modeled", phase: "attack", every: 5, actorMask: 2, effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 1 }, { kind: "damageTakenDown", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 1 }], ja: "\u8FFD\u6483\u653B\u52E2" }], weapon: { name: "Steadfast Guard", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "defenseUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u51B7\u9759\u6C88\u7740" } },
    { id: "gwen", name: "Gwen", ja: "\u30B0\u30A8\u30F3", generation: 5, rarity: "SSR", type: "marksman", attackDefense: 444.35, skills: [{ name: "Eagle Vision", status: "modeled", phase: "attack", actorMask: 7, effects: [{ kind: "damageTakenUp", values: [5, 10, 15, 20, 25], to: "target", mask: 7, vs: 7, hitMask: 7, refresh: false, uses: 1 }], ja: "\u30DB\u30FC\u30AF\u30A2\u30A4" }, { name: "Air Dominance", status: "modeled", phase: "attack", every: 5, actorMask: 7, effects: [{ kind: "extra", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 7, target: 0 }, { kind: "damageTakenUp", values: [5, 7.5, 10, 12.5, 15], to: "target", mask: 7, vs: 7, hitMask: 7, after: true, refresh: true }], ja: "\u7A7A\u4E2D\u5236\u5727" }, { name: "Blastmaster", status: "modeled", phase: "attack", every: 4, actorMask: 4, effects: [{ kind: "extra", values: [10, 20, 30, 40, 50], to: "own", mask: 4, vs: 7, hitMask: 7, target: 7 }], ja: "\u7A7A\u4E2D\u5236\u5727" }], weapon: { name: "Lethal Precision", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30B9\u30C8\u30E9\u30A4\u30AB\u30FC" } },
    { id: "wu-ming", name: "Wu Ming", ja: "\u7121\u540D", generation: 6, rarity: "SSR", type: "infantry", attackDefense: 540.43, skills: [{ name: "Shadows Evasion", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [5, 10, 15, 20, 25], to: "own", mask: 1, vs: 7, hitMask: 3 }, { kind: "damageTakenDown", values: [6, 12, 18, 24, 30], to: "own", mask: 1, vs: 7, hitMask: 4 }], ja: "\u907F\u98A8\u88DC\u96E8" }, { name: "Crescent Uplift", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u534A\u6708\u98DB\u7FD4" }, { name: "Elemental Resonance", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 4 }], ja: "\u56DB\u8C61\u660E\u6670" }], weapon: { name: "Iron Bastion", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "defenseUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u7D4C\u7D61\u6D44\u5316" } },
    { id: "renee", name: "Renee", ja: "\u30EC\u30CD", generation: 6, rarity: "SSR", type: "lancer", attackDefense: 540.43, skills: [{ name: "Nightmare Trace", status: "modeled", phase: "roundAttack", every: 2, effects: [{ kind: "extra", values: [40, 80, 120, 160, 200], to: "actor", mask: 7, vs: -2, hitMask: 7, delay: 1, target: 0 }], actorMask: 2, ja: "\u5922\u306E\u75D5\u8DE1" }, { name: "Dreamcatcher", status: "modeled", phase: "roundAttack", every: 2, effects: [{ kind: "damageUp", values: [30, 60, 90, 120, 150], to: "own", mask: 2, vs: -2, hitMask: 7, rounds: 1, delay: 1, refresh: true }], actorMask: 2, ja: "\u30C9\u30EA\u30FC\u30E0\u30A4\u30FC\u30BF\u30FC" }, { name: "Dreamslice", status: "modeled", phase: "roundAttack", every: 2, effects: [{ kind: "damageUp", values: [15, 30, 45, 60, 75], to: "own", mask: 7, vs: -2, hitMask: 7, rounds: 1, delay: 1, refresh: true }], actorMask: 2, ja: "\u5922\u306E\u6B20\u7247" }], weapon: { name: "Dreamfang Rally", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u7F8E\u3057\u3044\u5E7B\u60F3" } },
    { id: "wayne", name: "Wayne", ja: "\u30A6\u30A7\u30A4\u30F3", generation: 6, rarity: "SSR", type: "marksman", attackDefense: 540.43, skills: [{ name: "Thunder Strike", status: "modeled", phase: "turn", every: 4, effects: [{ kind: "extra", values: [20, 40, 60, 80, 100], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0, target: 0 }], ja: "\u30B5\u30F3\u30C0\u30FC\u30B5\u30D7\u30E9\u30A4\u30BA" }, { name: "Roundabout Hit", status: "modeled", phase: "attack", every: 2, actorMask: 4, effects: [{ kind: "extra", values: [8, 16, 24, 32, 40], to: "actor", mask: 7, vs: 7, hitMask: 7, target: 2 }, { kind: "extra", values: [4, 8, 12, 16, 20], to: "actor", mask: 7, vs: 7, hitMask: 7, target: 4 }], ja: "\u8FC2\u56DE\u653B\u6483" }, { name: "Fleet", status: "modeled", phase: "attack", chance: [5, 10, 15, 20, 25], effects: [{ kind: "strikeUp", values: [100, 100, 100, 100, 100], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u96FB\u5149\u77F3\u706B" }], weapon: { name: "Tactical Edge", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5148\u624B\u5FC5\u52DD" } },
    { id: "edith", name: "Edith", ja: "\u30A8\u30C7\u30A3\u30B9", generation: 7, rarity: "SSR", type: "infantry", attackDefense: 650.52, skills: [{ name: "Strategic Balance", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 4, vs: 7, hitMask: 7 }, { kind: "damageUp", values: [4, 8, 12, 16, 20], to: "own", mask: 2, vs: 7, hitMask: 7 }], ja: "\u653B\u5B88\u4E21\u7ACB" }, { name: "Ironclad", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 1, vs: 7, hitMask: 7 }], ja: "\u9285\u982D\u9244\u8155" }, { name: "Steel Sentinel", status: "modeled", phase: "start", effects: [{ kind: "healthUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u92FC\u7532\u8B77\u4F53" }], weapon: { name: "Fortworks", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "healthUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5805\u56FA\u306A\u5DE5\u4E8B" } },
    { id: "gordon", name: "Gordon", ja: "\u30B4\u30FC\u30C9\u30F3", generation: 7, rarity: "SSR", type: "lancer", attackDefense: 650.52, skills: [{ name: "Venom Infusion", status: "modeled", phase: "attack", every: 2, actorMask: 2, effects: [{ kind: "damageDown", values: [4, 8, 12, 16, 20], to: "target", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1 }, { kind: "extra", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 7, delay: 0, target: 0 }], ja: "\u6BD2\u306E\u5203" }, { name: "Chemical Terror", status: "modeled", phase: "turn", every: 3, effects: [{ kind: "damageUp", values: [0, 60, 90, 120, 150], to: "own", mask: 2, vs: 7, hitMask: 7, rounds: 1, delay: 0, refresh: true }, { kind: "damageDown", values: [6, 12, 18, 24, 30], to: "enemy", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 0, refresh: true }], ja: "\u6BD2\u306E\u6050\u6016" }, { name: "Toxic Release", status: "modeled", phase: "turn", every: 4, effects: [{ kind: "damageTakenUp", values: [6, 12, 18, 24, 30], to: "enemy", mask: 1, vs: 7, hitMask: 7, rounds: 2, delay: 0, refresh: true }, { kind: "damageDown", values: [6, 12, 18, 24, 30], to: "enemy", mask: 4, vs: 7, hitMask: 7, rounds: 2, delay: 0, refresh: true }], ja: "\u5287\u6BD2\u306E\u9727" }], weapon: { name: "Bio Assault", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6BD2\u306E\u4FB5\u7565" } },
    { id: "bradley", name: "Bradley", ja: "\u30D6\u30E9\u30C3\u30C9\u30EA\u30FC", generation: 7, rarity: "SSR", type: "marksman", attackDefense: 650.52, skills: [{ name: "Veterans Might", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u8001\u5175\u306E\u8A87\u308A" }, { name: "Power Shot", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [6, 12, 18, 24, 30], to: "own", mask: 7, vs: 2, hitMask: 7 }, { kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 1, hitMask: 7 }], ja: "\u6B63\u9762\u7A81\u7834" }, { name: "Tactical Assistance", status: "modeled", phase: "turn", every: 4, effects: [{ kind: "damageUp", values: [6, 12, 18, 24, 30], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 0, refresh: true }], ja: "\u6226\u5C40\u6D1E\u5BDF" }], weapon: { name: "Siege Insight", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u7CBE\u5BC6\u306A\u5E03\u9663" } },
    { id: "gatot", name: "Gatot", ja: "\u30AC\u30C8", generation: 8, rarity: "SSR", type: "infantry", attackDefense: 780.62, skills: [{ name: "Golden Guard", status: "modeled", phase: "start", effects: [{ kind: "defenseUp", values: [6, 12, 18, 24, 30], to: "own", mask: 1, vs: 7, hitMask: 7 }], ja: "\u9EC4\u91D1\u306E\u8FD1\u885B" }, { name: "Kings Bestowal", status: "modeled", phase: "attack", actorMask: 1, effects: [{ kind: "protection", values: [6, 12, 18, 24, 30], to: "actor", mask: 1, vs: 7, hitMask: 7, delay: 1, rounds: 1 }], ja: "\u5217\u738B\u306E\u6069\u6075" }, { name: "Royal Legion", status: "modeled", phase: "start", effects: [{ kind: "attackDown", values: [5, 10, 15, 20, 25], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u738B\u8005\u306E\u5E2B" }], weapon: { name: "Indestructible City", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "defenseUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u4E0D\u6EC5\u306E\u57CE" } },
    { id: "sonya", name: "Sonya", ja: "\u30BD\u30CB\u30E4", generation: 8, rarity: "SSR", type: "lancer", attackDefense: 780.62, skills: [{ name: "Treasure Hunter", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30C8\u30EC\u30B8\u30E3\u30FC\u30CF\u30F3\u30BF\u30FC" }, { name: "Bounty Temptation", status: "modeled", phase: "attack", every: 2, actorMask: 2, effects: [{ kind: "extra", values: [15, 30, 45, 60, 75], to: "actor", mask: 7, vs: -2, hitMask: 7, target: 0 }, { kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1, refresh: true }], ja: "\u8CDE\u91D1\u306E\u8A98\u60D1" }, { name: "Torrential Impact", status: "modeled", phase: "turn", every: 5, effects: [{ kind: "extra", values: [50, 100, 150, 200, 250], to: "own", mask: 2, vs: 7, hitMask: 7, target: 0, stun: 1 }], ja: "\u6FC0\u6D41\u885D\u6483", actorMask: 2 }], weapon: { name: "Vortex Turret", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6E26\u6F6E\u7832\u53F0" } },
    { id: "hendrik", name: "Hendrik", ja: "\u30D8\u30F3\u30C9\u30EA\u30C3\u30AF", generation: 8, rarity: "SSR", type: "marksman", attackDefense: 780.62, skills: [{ name: "Worms Ravage", status: "modeled", phase: "start", effects: [{ kind: "defenseDown", values: [5, 10, 15, 20, 25], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u8815\u866B\u306E\u304B\u307F\u3064\u304D" }, { name: "Armor Of Barnacles", status: "modeled", phase: "turn", every: 4, effects: [{ kind: "defenseUp", values: [6, 12, 18, 24, 30], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 2, delay: 0 }], ja: "\u30D5\u30B8\u30C4\u30DC\u306E\u93A7" }, { name: "Dragons Heir", status: "modeled", phase: "turn", every: 3, effects: [{ kind: "extra", values: [8, 16, 24, 32, 40], to: "own", mask: 4, vs: 7, hitMask: 7, target: 7 }], ja: "\u30C0\u30B4\u30F3\u306E\u5F8C\u7D99\u8005", actorMask: 4 }], weapon: { name: "Abyssal Blessing", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6DF1\u6DF5\u306E\u52A0\u8B77" } },
    { id: "magnus", name: "Magnus", ja: "\u30DE\u30B0\u30CC\u30B9", generation: 9, rarity: "SSR", type: "infantry", attackDefense: 940.75, skills: [{ name: "Rapacious", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6012\u308A\u306E\u6CE2" }, { name: "Iron Phalanx", status: "modeled", phase: "attack", chance: [40, 40, 40, 40, 40], actorMask: 1, effects: [{ kind: "defenseUp", values: [10, 20, 30, 40, 50], to: "own", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1, refresh: true }], ja: "\u92FC\u9244\u9663\u5F62" }, { name: "Iceman", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [2, 4, 6, 8, 10], to: "own", mask: 1, vs: 7, hitMask: 7 }, { kind: "damageUp", values: [2, 4, 6, 8, 10], to: "own", mask: 4, vs: 7, hitMask: 7 }], ja: "\u6C37\u6D77\u6226\u8853" }], weapon: { name: "Valoric Inspiration", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "healthUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u82F1\u970A\u306E\u610F\u5FD7" } },
    { id: "fred", name: "Fred", ja: "\u30D5\u30EC\u30C3\u30C9", generation: 9, rarity: "SSR", type: "lancer", attackDefense: 940.75, skills: [{ name: "Hydraulic Suppression", status: "modeled", phase: "start", effects: [{ kind: "lethalityDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u653E\u6C34\u7832\u5236\u5727" }, { name: "Acidification", status: "modeled", phase: "start", effects: [{ kind: "damageTakenUp", values: [4, 8, 12, 16, 20], to: "enemy", mask: 1, vs: 7, hitMask: 7 }], ja: "\u9178\u6027\u6EB6\u6DB2" }, { name: "Floodbringer", status: "modeled", phase: "attack", every: 4, actorMask: 2, effects: [{ kind: "extra", values: [40, 80, 120, 160, 200], to: "actor", mask: 7, vs: -2, hitMask: 7, target: 0 }, { kind: "damageDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1, refresh: true }], ja: "\u731B\u70C8\u306A\u653B\u52E2" }], weapon: { name: "Call Of The Firefighter", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u82F1\u5091\u306E\u9F13\u821E" } },
    { id: "xura", name: "Xura", ja: "\u30B7\u30E5\u30E9", generation: 9, rarity: "SSR", type: "marksman", attackDefense: 940.75, skills: [{ name: "Fungal Fog", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u9727\u306E\u80DE\u5B50" }, { name: "Piercing Arrow", status: "modeled", phase: "attack", every: 2, actorMask: 4, effects: [{ kind: "extra", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 7, target: 0 }, { kind: "damageTakenUp", values: [5, 10, 15, 20, 25], to: "target", mask: 7, vs: 7, hitMask: 7, rounds: 1, delay: 1, refresh: true }], ja: "\u8CAB\u901A\u306E\u77E2" }, { name: "Unorthodoxy", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [3, 6, 9, 12, 15], to: "own", mask: 4, vs: 7, hitMask: 7 }, { kind: "damageUp", values: [2, 4, 6, 8, 10], to: "own", mask: 4, vs: 7, hitMask: 7 }], ja: "\u5909\u5E7B\u81EA\u5728" }], weapon: { name: "Gaiac Hymn", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "attackUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5927\u5730\u306E\u795D\u798F" } },
    { id: "gregory", name: "Gregory", ja: "\u30B0\u30EC\u30B4\u30EA\u30FC", generation: 10, rarity: "SSR", type: "infantry", attackDefense: 1110.88, skills: [{ name: "Legion Of The Sun", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [3, 6, 9, 12, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }, { kind: "defenseUp", values: [2, 4, 6, 8, 10], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u707C\u71B1\u306E\u8ECD\u56E3" }, { name: "Charged Assault", status: "modeled", phase: "attack", chance: [5, 10, 15, 20, 25], effects: [{ kind: "strikeUp", values: [100, 100, 100, 100, 100], to: "actor", mask: 7, vs: -2, hitMask: 1, uses: 1 }], ja: "\u5236\u5727\u7A81\u6483" }, { name: "Unbroken", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 1, vs: 7, hitMask: 7 }], ja: "\u92FC\u9244\u306E\u9632\u58C1" }], weapon: { name: "Day Of The Guard", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u707C\u71B1\u306E\u5805\u57CE" } },
    { id: "freya", name: "Freya", ja: "\u30D5\u30EC\u30A4\u30E4", generation: 10, rarity: "SSR", type: "lancer", attackDefense: 1110.88, skills: [{ name: "Fog Of War", status: "modeled", phase: "start", effects: [{ kind: "attackDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5915\u66AE\u308C\u306E\u9727" }, { name: "Blood Moon Scythe", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], actorMask: 2, effects: [{ kind: "extra", values: [20, 40, 60, 80, 100], to: "actor", mask: 7, vs: -2, hitMask: 7, target: 0 }], ja: "\u65B0\u6708\u306E\u938C" }, { name: "Nights Vengeance", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [3, 6, 9, 12, 15], to: "own", mask: 5, vs: 7, hitMask: 7 }, { kind: "damageUp", values: [3, 6, 9, 12, 15], to: "own", mask: 5, vs: 7, hitMask: 7 }], ja: "\u75BE\u98A8\u306E\u4E00\u6483" }], weapon: { name: "Defender Of The Watch", status: "modeled", phase: "start", mode: "garrison", effects: [{ kind: "defenseUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u95C7\u591C\u306E\u898B\u5F35\u308A" } },
    { id: "blanchette", name: "Blanchette", ja: "\u30D6\u30E9\u30F3\u30B7\u30E5", generation: 10, rarity: "SSR", type: "marksman", attackDefense: 1110.88, skills: [{ name: "Armed To The Teeth", status: "modeled", phase: "start", effects: [{ kind: "lethalityUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u771F\u7D05\u306E\u5203" }, { name: "Blood Hunter", status: "modeled", phase: "turn", every: 3, effects: [{ kind: "extra", values: [15, 30, 45, 60, 75], to: "own", mask: 4, vs: 7, hitMask: 7, target: 0 }], ja: "\u71BE\u7D05\u7206\u88C2", actorMask: 4 }, { name: "Crimson Sniper", status: "modeled", phase: "attack", every: 2, actorMask: 4, effects: [{ kind: "extra", values: [8, 16, 24, 32, 40], to: "actor", mask: 7, vs: 7, hitMask: 7, target: 2 }, { kind: "extra", values: [4, 8, 12, 16, 20], to: "actor", mask: 7, vs: 7, hitMask: 7, target: 4 }], ja: "\u9ED2\u7D05\u306E\u72D9\u6483" }], weapon: { name: "Lightning Strike", status: "modeled", phase: "start", mode: "rally", effects: [{ kind: "lethalityUp", values: [5, 7.5, 10, 12.5, 15], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u708E\u7D05\u306E\u96F7\u9706" } },
    { id: "sergey", name: "Sergey", ja: "\u30BB\u30EB\u30B2\u30A4", generation: 0, rarity: "SR", type: "infantry", attackDefense: 140.11, skills: [{ name: "Defenders Edge", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30D7\u30ED\u30C6\u30AF\u30C8" }, { name: "Weaken", status: "modeled", phase: "start", effects: [{ kind: "attackDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5F31\u4F53\u5316\u6253\u6483" }] },
    { id: "patrick", name: "Patrick", ja: "\u30D1\u30C8\u30EA\u30C3\u30AF", generation: 0, rarity: "SR", type: "lancer", attackDefense: 140.11, skills: [{ name: "Super Nutrients", status: "modeled", phase: "start", effects: [{ kind: "healthUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5E78\u305B\u30B0\u30EB\u30E1" }, { name: "Caloric Booster", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30AB\u30ED\u30EA\u30FC\u5438\u53CE" }] },
    { id: "jessie", name: "Jessie", ja: "\u30B8\u30A7\u30B7\u30FC", generation: 0, rarity: "SR", type: "lancer", attackDefense: 140.11, skills: [{ name: "Stand Of Arms", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5B8C\u5168\u6B66\u88C5" }, { name: "Bulwarks", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u30E1\u30AB\u30CB\u30C3\u30AF\u30D0\u30EA\u30A2" }] },
    { id: "lumak-bokan", name: "Lumak Bokan", ja: "\u30DC\u30FC\u30AC\u30F3", generation: 0, rarity: "SR", type: "lancer", attackDefense: 140.11, skills: [{ name: "Tactical Deception", status: "modeled", phase: "start", effects: [{ kind: "damageDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u8A98\u60D1\u6226\u8853" }, { name: "Emerald Warrior", status: "noncombat", ja: "\u30A8\u30E1\u30E9\u30EB\u30C9\u306E\u52C7\u8005" }] },
    { id: "ling-xue", name: "Ling Xue", ja: "\u30EA\u30F3\u30BB\u30C4", generation: 0, rarity: "SR", type: "lancer", attackDefense: 140.11, skills: [{ name: "Fearsome Aura", status: "modeled", phase: "start", effects: [{ kind: "attackDown", values: [4, 8, 12, 16, 20], to: "enemy", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5A01\u98A8\u516B\u9762" }, { name: "Total Control", status: "noncombat", ja: "\u6574\u8ECD\u7D4C\u6B66" }] },
    { id: "bahiti", name: "Bahiti", ja: "\u30D0\u30B7\u30C6\u30A3", generation: 0, rarity: "SR", type: "marksman", attackDefense: 140.11, skills: [{ name: "Sixth Sense", status: "modeled", phase: "start", effects: [{ kind: "damageTakenDown", values: [4, 8, 12, 16, 20], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5371\u967A\u4E88\u77E5" }, { name: "Fluorescence", status: "modeled", phase: "attack", chance: [50, 50, 50, 50, 50], effects: [{ kind: "strikeUp", values: [10, 20, 30, 40, 50], to: "actor", mask: 7, vs: 7, hitMask: 1, uses: 1 }], ja: "\u904B\u5426\u5929\u8CE6" }] },
    { id: "gina", name: "Gina", ja: "\u30B8\u30FC\u30CA", generation: 0, rarity: "SR", type: "marksman", attackDefense: 110.09, skills: [{ name: "Endurance Training", status: "noncombat", ja: "\u5F37\u976D\u30DC\u30C7\u30A3" }, { name: "Quick Paced", status: "noncombat", ja: "\u8FC5\u901F\u884C\u52D5" }] },
    { id: "seo-yoon", name: "Seo-yoon", ja: "\u30BD\u30E6\u30F3", generation: 0, rarity: "SR", type: "marksman", attackDefense: 140.11, skills: [{ name: "Rallying Beat", status: "modeled", phase: "start", effects: [{ kind: "attackUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u5F81\u4F10\u306E\u9663\u592A\u9F13" }, { name: "Non Combat Placeholder", status: "noncombat", ja: "\u6CBB\u7652\u306E\u821E" }] },
    { id: "jasser", name: "Jasser", ja: "\u30B8\u30E3\u30BB\u30EB", generation: 0, rarity: "SR", type: "marksman", attackDefense: 140.11, skills: [{ name: "Tactical Genius", status: "modeled", phase: "start", effects: [{ kind: "damageUp", values: [5, 10, 15, 20, 25], to: "own", mask: 7, vs: 7, hitMask: 7 }], ja: "\u6226\u8853\u6F14\u7FD2" }, { name: "Non Combat Placeholder", status: "noncombat", ja: "\u535A\u5B66\u591A\u8B58" }] },
    { id: "eugene", name: "Eugene", ja: "\u30E6\u30FC\u30B8\u30FC\u30F3", generation: 0, rarity: "R", type: "infantry", attackDefense: 90.07, skills: [{ name: "Woodland Inheritor", status: "noncombat", ja: "\u4E00\u5B50\u76F8\u4F1D" }, { name: "Logging", status: "noncombat", ja: "\u4F10\u63A1\u540D\u4EBA" }] },
    { id: "smith", name: "Smith", ja: "\u30B9\u30DF\u30B9", generation: 0, rarity: "R", type: "infantry", attackDefense: 90.07, skills: [{ name: "City Iron Mine Output", status: "noncombat", ja: "\u5584\u306F\u6025\u3052" }, { name: "Iron Gathering", status: "noncombat", ja: "\u935B\u6CBB\u8077\u4EBA" }] },
    { id: "charlie", name: "Charlie", ja: "\u30C1\u30E3\u30FC\u30EA\u30FC", generation: 0, rarity: "R", type: "lancer", attackDefense: 90.07, skills: [{ name: "Demolitions Expert", status: "noncombat", ja: "\u767A\u7834\u6280\u58EB" }, { name: "Coal Extraction", status: "noncombat", ja: "\u63A1\u6398\u306E\u30B3\u30C4" }] },
    { id: "cloris", name: "Cloris", ja: "\u30AF\u30E9\u30EA\u30B9", generation: 0, rarity: "R", type: "marksman", attackDefense: 90.07, skills: [{ name: "City Hunter\u2019s Hut Output", status: "noncombat", ja: "\u30D9\u30C6\u30E9\u30F3\u72E9\u4EBA" }, { name: "Meat Gathering", status: "noncombat", ja: "\u6355\u98DF\u8005" }] }
  ],
  joiners: [
    "jessie",
    "jasser",
    "seo-yoon",
    "jeronimo",
    "bradley",
    "sonya",
    "sergey",
    "patrick",
    "bahiti",
    "lumak-bokan",
    "ling-xue",
    "wu-ming",
    "norah",
    "hendrik",
    "gwen",
    "renee"
  ]
};

// ../production/data/hero-presets.json
var hero_presets_default = [
  {
    generation: 1,
    attack: ["jeronimo", "molly", "zinman"],
    defense: ["jeronimo", "molly", "zinman"],
    variants: {
      attack: [
        { style: "\u5F13\u5BC4\u308A", heroes: ["jeronimo", "molly", "zinman"], ratios: [30, 20, 50], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "molly", "zinman"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13\u5BC4\u308A", heroes: ["jeronimo", "molly", "zinman"], ratios: [60, 10, 30], source: "guide" }
      ]
    }
  },
  {
    generation: 2,
    attack: ["jeronimo", "philly", "alonso"],
    defense: ["flint", "philly", "alonso"],
    variants: {
      attack: [
        { style: "\u76FE\u5F13\u5BC4\u308A", heroes: ["jeronimo", "philly", "alonso"], ratios: [50, 10, 40], source: "guru" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["flint", "philly", "zinman"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13\u5BC4\u308A", heroes: ["flint", "philly", "zinman"], ratios: [60, 10, 30], source: "guide" }
      ]
    }
  },
  {
    generation: 3,
    attack: ["jeronimo", "mia", "greg"],
    defense: ["logan", "mia", "greg"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "mia", "greg"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["jeronimo", "mia", "alonso"], ratios: [50, 0, 50], source: "guru" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["logan", "philly", "zinman"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u5F13\u5165\u308A\u6DF7\u6210", heroes: ["logan", "philly", "greg"], ratios: [50, 20, 30], source: "guide" }
      ]
    }
  },
  {
    generation: 4,
    attack: ["jeronimo", "reina", "lynn"],
    defense: ["ahmose", "reina", "lynn"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "reina", "greg"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["jeronimo", "mia", "alonso"], ratios: [48, 4, 48], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["ahmose", "reina", "lynn"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["ahmose", "philly", "lynn"], ratios: [50, 2, 48], source: "guide" }
      ]
    }
  },
  {
    generation: 5,
    attack: ["hector", "norah", "gwen"],
    defense: ["logan", "norah", "lynn"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "norah", "greg"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["jeronimo", "mia", "gwen"], ratios: [48, 4, 48], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["hector", "norah", "zinman"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["hector", "molly", "lynn"], ratios: [40, 0, 60], source: "guru" }
      ]
    }
  },
  {
    generation: 6,
    attack: ["wu-ming", "renee", "gwen"],
    defense: ["wu-ming", "norah", "wayne"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "renee", "greg"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["jeronimo", "mia", "gwen"], ratios: [50, 0, 50], source: "guru" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["wu-ming", "norah", "zinman"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["logan", "philly", "wayne"], ratios: [40, 0, 60], source: "guide" }
      ]
    }
  },
  {
    generation: 7,
    attack: ["edith", "gordon", "bradley"],
    defense: ["edith", "gordon", "bradley"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["edith", "gordon", "bradley"], ratios: [60, 40, 0], source: "guru" },
        { style: "\u76FE\u5F13", heroes: ["jeronimo", "mia", "wayne"], ratios: [50, 0, 50], source: "guru" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["edith", "gordon", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["edith", "philly", "bradley"], ratios: [40, 0, 60], source: "guide" }
      ]
    }
  },
  {
    generation: 8,
    attack: ["gatot", "gordon", "hendrik"],
    defense: ["gatot", "sonya", "hendrik"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["jeronimo", "gordon", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["edith", "mia", "hendrik"], ratios: [48, 4, 48], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["gatot", "sonya", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["gatot", "philly", "bradley"], ratios: [40, 0, 60], source: "guide" }
      ]
    }
  },
  {
    generation: 9,
    attack: ["magnus", "fred", "hendrik"],
    defense: ["gatot", "fred", "xura"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["magnus", "fred", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["magnus", "mia", "hendrik"], ratios: [48, 4, 48], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["magnus", "sonya", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["magnus", "philly", "xura"], ratios: [40, 0, 60], source: "guide" }
      ]
    }
  },
  {
    generation: 10,
    attack: ["magnus", "fred", "blanchette"],
    defense: ["gregory", "freya", "xura"],
    variants: {
      attack: [
        { style: "\u76FE\u69CD", heroes: ["gregory", "fred", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["gregory", "mia", "blanchette"], ratios: [48, 4, 48], source: "guide" }
      ],
      defense: [
        { style: "\u76FE\u69CD", heroes: ["gregory", "freya", "bradley"], ratios: [60, 40, 0], source: "guide" },
        { style: "\u76FE\u5F13", heroes: ["gregory", "philly", "xura"], ratios: [40, 2, 58], source: "guide" }
      ]
    }
  }
];

// ../production/data/model.json
var model_default = {
  id: "solo-v1",
  soloId: "solo-v2",
  lossScale: 0.01,
  counterMultiplier: 1.1,
  infantryDefenseAgainstLancers: 1.1,
  ambushChance: 0.2,
  volleyChance: 0.1,
  crystalShield: [{ fc: 3, chance: 0.25, divisor: 1.36 }, { fc: 5, chance: 0.375, divisor: 1.36 }],
  bodyOfLight: [{ fc: 8, defense: 1.04, shieldDamage: 0.9 }, { fc: 10, defense: 1.06, shieldDamage: 0.85 }],
  crystalLance: [{ fc: 3, chance: 0.1, extra: 1 }, { fc: 5, chance: 0.15, extra: 1 }],
  incandescentField: [{ fc: 8, chance: 0.1, damage: 0.5 }, { fc: 10, chance: 0.15, damage: 0.5 }],
  crystalGunpowder: [{ fc: 3, chance: 0.2, extra: 0.5 }, { fc: 5, chance: 0.3, extra: 0.5 }, { fc: 8, chance: 0.3, extra: 0.75 }, { fc: 10, chance: 0.3, extra: 0.875 }],
  flameCharge: [{ fc: 8, attack: 1.04 }, { fc: 10, attack: 1.06 }]
};

// ../production/data/whiteout-troop-stats-skills.json
var whiteout_troop_stats_skills_default = {
  schema_version: 1,
  game: "Whiteout Survival",
  source: {
    name: "WoSTools\uFF08\u975E\u516C\u5F0F\uFF09",
    urls: { infantry: "https://wostools.net/wiki/troops/infantry", lancers: "https://wostools.net/wiki/troops/lancers", marksmen: "https://wostools.net/wiki/troops/marksmen" },
    verification: "\u30B2\u30FC\u30E0\u5185\u672A\u7167\u5408\u3002\u63A8\u5B9A\u7528\u306E\u57FA\u790E\u5024\u3067\u3042\u308A\u3001\u5B9F\u6226\u306E\u30D0\u30D5\u5F8C\u306E\u5024\u3067\u306F\u306A\u3044\u3002\u5168FC\u3068Tier\u306E\u7D44\u5408\u305B\u306E\u89E3\u653E\u53EF\u5426\u306F\u672A\u78BA\u8A8D\u3002"
  },
  fire_crystal_stat_columns: ["fc_level", "power", "defense", "attack", "health", "lethality"],
  fire_crystal_stats: {
    Infantry: {
      T10: [[0, 66, 13, 10, 15, 10], [1, 71, 14, 11, 16, 10], [2, 76, 16, 12, 17, 11], [3, 83, 17, 13, 18, 12], [4, 88, 18, 13, 19, 13], [5, 94, 20, 14, 20, 13], [6, 99, 21, 14, 21, 13], [7, 104, 22, 15, 22, 14], [8, 110, 23, 15, 23, 15], [9, 115, 25, 16, 24, 15], [10, 121, 26, 18, 25, 16]],
      T11: [[0, 80, 15, 12, 17, 12], [1, 86, 16, 13, 18, 12], [2, 92, 17, 14, 19, 13], [3, 100, 18, 15, 20, 14], [4, 106, 19, 15, 21, 15], [5, 114, 22, 16, 22, 15], [6, 120, 23, 17, 23, 16], [7, 126, 24, 17, 24, 16], [8, 135, 25, 18, 25, 17], [9, 141, 27, 18, 26, 17], [10, 148, 28, 19, 27, 18]],
      T12: [[0, 96, 18, 15, 20, 15], [1, 103, 19, 16, 21, 15], [2, 110, 20, 17, 22, 16], [3, 120, 21, 18, 23, 17], [4, 127, 22, 18, 24, 18], [5, 137, 25, 19, 25, 18], [6, 145, 26, 20, 26, 19], [7, 154, 27, 20, 27, 19], [8, 162, 28, 21, 28, 20], [9, 170, 30, 21, 29, 20], [10, 178, 31, 22, 30, 21]]
    },
    lancers: {
      T10: [[0, 66, 11, 13, 11, 14], [1, 71, 12, 14, 11, 15], [2, 76, 13, 16, 12, 16], [3, 83, 14, 17, 13, 17], [4, 88, 14, 18, 13, 18], [5, 94, 15, 20, 14, 19], [6, 99, 15, 21, 14, 20], [7, 104, 16, 22, 15, 21], [8, 110, 17, 23, 15, 22], [9, 115, 17, 25, 16, 23], [10, 121, 19, 26, 17, 24]],
      T11: [[0, 80, 13, 15, 13, 16], [1, 86, 14, 16, 13, 17], [2, 92, 15, 18, 14, 18], [3, 100, 16, 19, 15, 19], [4, 106, 16, 20, 15, 20], [5, 114, 17, 22, 16, 21], [6, 120, 17, 23, 16, 22], [7, 126, 18, 24, 17, 23], [8, 135, 19, 25, 17, 24], [9, 141, 19, 27, 18, 25], [10, 148, 21, 28, 20, 26]],
      T12: [[0, 96, 16, 18, 16, 19], [1, 103, 17, 19, 16, 20], [2, 110, 18, 21, 17, 21], [3, 120, 19, 22, 18, 22], [4, 127, 19, 23, 18, 23], [5, 137, 20, 25, 19, 24], [6, 145, 20, 26, 19, 25], [7, 154, 21, 27, 20, 26], [8, 162, 22, 28, 20, 27], [9, 170, 22, 30, 21, 28], [10, 178, 24, 31, 23, 29]]
    },
    marksmen: {
      T10: [[0, 66, 10, 14, 10, 15], [1, 71, 11, 15, 11, 16], [2, 76, 12, 17, 12, 17], [3, 83, 13, 18, 13, 18], [4, 88, 14, 19, 13, 19], [5, 94, 14, 21, 14, 20], [6, 99, 15, 22, 14, 21], [7, 104, 15, 23, 15, 22], [8, 110, 16, 24, 15, 23], [9, 115, 17, 26, 16, 24], [10, 121, 19, 27, 17, 25]],
      T11: [[0, 80, 12, 16, 12, 17], [1, 86, 13, 17, 13, 18], [2, 92, 14, 19, 14, 19], [3, 100, 15, 20, 15, 20], [4, 106, 16, 21, 15, 21], [5, 114, 16, 23, 16, 22], [6, 120, 17, 24, 16, 23], [7, 126, 18, 25, 17, 24], [8, 135, 19, 26, 18, 25], [9, 141, 19, 28, 18, 26], [10, 148, 21, 30, 20, 27]],
      T12: [[0, 96, 15, 19, 15, 20], [1, 103, 16, 20, 16, 21], [2, 110, 17, 22, 17, 22], [3, 120, 18, 23, 18, 23], [4, 127, 19, 24, 18, 24], [5, 137, 19, 26, 19, 25], [6, 145, 20, 27, 19, 26], [7, 154, 21, 28, 20, 27], [8, 162, 22, 29, 21, 28], [9, 170, 22, 31, 21, 29], [10, 178, 24, 33, 23, 30]]
    }
  },
  skills: {
    infantry: [
      { name: "Master Brawler", unlock: "T1", effect: "\u69CD\u5175\u3078\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+10%" },
      { name: "Bands of Steel", unlock: "T7", effect: "\u69CD\u5175\u306B\u5BFE\u3059\u308B\u9632\u5FA1+10%" },
      { name: "Crystal Shield I", unlock: "FC3", effect: "25%\u306E\u78BA\u7387\u306736 damage\u3092\u8EFD\u6E1B", uncertainty: "36 damage\u306E\u5358\u4F4D\u3068\u8A08\u7B97\u65B9\u6CD5\u306F\u8981\u78BA\u8A8D" },
      { name: "Crystal Shield II", unlock: "FC5", effect: "37.5%\u306E\u78BA\u7387\u306736 damage\u3092\u8EFD\u6E1B", uncertainty: "\u5358\u4F4D\u3068\u8A08\u7B97\u65B9\u6CD5\u306F\u8981\u78BA\u8A8D" },
      { name: "Body of Light I", unlock: "FC8", effect: "\u6B69\u5175\u9632\u5FA1+4%\u3002\u76FE\u767A\u52D5\u6642\u3001\u8FFD\u52A0\u3067\u30C0\u30E1\u30FC\u30B810%\u8EFD\u6E1B" },
      { name: "Body of Light II", unlock: "FC10", effect: "\u6B69\u5175\u9632\u5FA1+6%\u3002\u76FE\u767A\u52D5\u6642\u3001\u8FFD\u52A0\u3067\u30C0\u30E1\u30FC\u30B815%\u8EFD\u6E1B" },
      { name: "Indomitable Wall", unlock: "T12", effect: "\u958B\u6226\u6642\u3001\u6575\u5175\u30C0\u30E1\u30FC\u30B8\u30925\u30BF\u30FC\u30F3\u8EFD\u6E1B", levels_percent: [0.6, 1.2, 1.8], note: "\u96C6\u7D50\u30FB\u99D0\u5C6F\u3067\u6700\u59278\u4EBA\u3001\u4E0A\u4F4D\u30EC\u30D9\u30EB\u512A\u5148" }
    ],
    lancers: [
      { name: "Charge", unlock: "T1", effect: "\u5F13\u5175\u3078\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+10%" },
      { name: "Ambusher", unlock: "T7", effect: "20%\u306E\u78BA\u7387\u3067\u6B69\u5175\u306E\u5F8C\u308D\u306E\u5F13\u5175\u3092\u653B\u6483" },
      { name: "Crystal Lance I", unlock: "FC3", effect: "10%\u306E\u78BA\u7387\u30672\u500D\u30C0\u30E1\u30FC\u30B8" },
      { name: "Crystal Lance II", unlock: "FC5", effect: "15%\u306E\u78BA\u7387\u30672\u500D\u30C0\u30E1\u30FC\u30B8" },
      { name: "Incandescent Field I", unlock: "FC8", effect: "\u88AB\u653B\u6483\u664210%\u306E\u78BA\u7387\u3067\u88AB\u30C0\u30E1\u30FC\u30B8\u534A\u6E1B" },
      { name: "Incandescent Field II", unlock: "FC10", effect: "\u88AB\u653B\u6483\u664215%\u306E\u78BA\u7387\u3067\u88AB\u30C0\u30E1\u30FC\u30B8\u534A\u6E1B" },
      { name: "Meridian Phalanx", unlock: "T12", effect: "\u958B\u6226\u6642\u3001\u6B69\u5175\u306E\u88AB\u30C0\u30E1\u30FC\u30B8\u3092\u6E1B\u3089\u3057\u5F13\u5175\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8\u3092\u5897\u3084\u3059\u30025\u30BF\u30FC\u30F3", levels_percent: [1, 2, 3], note: "\u96C6\u7D50\u30FB\u99D0\u5C6F\u3067\u6700\u59278\u4EBA\u3001\u4E0A\u4F4D\u30EC\u30D9\u30EB\u512A\u5148" }
    ],
    Marksmen: [
      { name: "Ranged Strike", unlock: "T1", effect: "\u6B69\u5175\u3078\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+10%" },
      { name: "Volley", unlock: "T7", effect: "10%\u306E\u78BA\u7387\u30672\u56DE\u653B\u6483" },
      { name: "Crystal Gunpowder I", unlock: "FC3", effect: "20%\u306E\u78BA\u7387\u306750%\u591A\u304F\u30C0\u30E1\u30FC\u30B8" },
      { name: "Crystal Gunpowder II", unlock: "FC5", effect: "30%\u306E\u78BA\u7387\u306750%\u591A\u304F\u30C0\u30E1\u30FC\u30B8" },
      { name: "Flame Charge I", unlock: "FC8", effect: "\u57FA\u672C\u653B\u6483+4%\u3002Crystal Gunpowder\u767A\u52D5\u6642\u306B\u8FFD\u52A0\u30C0\u30E1\u30FC\u30B825%" },
      { name: "Flame Charge II", unlock: "FC10", effect: "\u57FA\u672C\u653B\u6483+6%\u3002Crystal Gunpowder\u767A\u52D5\u6642\u306B\u8FFD\u52A0\u30C0\u30E1\u30FC\u30B837.5%" },
      { name: "Starfire", unlock: "T12", effect: "5\u30BF\u30FC\u30F3\u3054\u3068\u306B\u5F13\u5175\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8\u5897\u52A0", levels_percent: [0.5, 1, 1.5], note: "\u96C6\u7D50\u30FB\u99D0\u5C6F\u3067\u6700\u59278\u4EBA\u3002\u52B9\u679C\u306F\u91CD\u8907\u3057\u9AD8\u30EC\u30D9\u30EB\u512A\u5148" }
    ]
  },
  skill_notes: [
    "T11\u56FA\u6709\u30B9\u30AD\u30EB\u306F\u53C2\u7167\u30DA\u30FC\u30B8\u306B\u8A18\u8F09\u306A\u3057\u3002\u4E0D\u5728\u3068\u306F\u65AD\u5B9A\u3057\u306A\u3044\u3002",
    "unlock\u306F\u51FA\u5178\u306E\u8868\u8A18\u3002\u30B9\u30AD\u30EB\u306E\u7D99\u627F\u30FB\u7F6E\u63DB\u30FB\u91CD\u8907\u3068\u767A\u52D5\u6761\u4EF6\u306F\u30B2\u30FC\u30E0\u5185\u3067\u8981\u78BA\u8A8D\u3002",
    "levels_percent\u306F\u30B9\u30AD\u30EBLv1\u3001Lv2\u3001Lv3\u306E\u9806\u3002\u6570\u5024\u306F\u975E\u516C\u5F0F\u60C5\u5831\u3067\u30B2\u30FC\u30E0\u5185\u7167\u5408\u524D\u3002"
  ]
};

// ../production/backend/hero-model.mjs
var heroes = new Map(heroes_default.heroes.map((hero) => [hero.id, hero]));
var joiners = new Set(heroes_default.joiners);
var joinerAliases = /* @__PURE__ */ new Map([
  ["jasser", "jessie"],
  ["jeronimo", "jessie"],
  ["bradley", "seo-yoon"],
  ["bahiti", "sergey"]
]);
var types = ["infantry", "lancer", "marksman"];
var kinds = [
  "attackUp",
  "attackDown",
  "defenseUp",
  "defenseDown",
  "lethalityUp",
  "lethalityDown",
  "healthUp",
  "healthDown",
  "damageUp",
  "damageDown",
  "damageTakenUp",
  "damageTakenDown",
  "skip",
  "dodge",
  "extra",
  "protection",
  "strikeUp"
];
var phase = ["start", "turn", "attack", "incoming", "engage", "roundAttack"];
var subject = ["own", "enemy", "actor", "target"];
var widgetStats = ["attackUp", "defenseUp", "lethalityUp", "healthUp"];
var isDamageWeapon = (weapon) => weapon?.effects[0].kind === "damageUp";
var InputError = class extends Error {
};
var describeSkill = ({ ja, status: status2 }) => ({ name: ja, status: status2 });
var heroOptions = heroes_default.heroes.map((hero) => ({
  id: hero.id,
  name: hero.ja,
  generation: hero.generation,
  rarity: hero.rarity,
  type: hero.type,
  skills: hero.skills.map(describeSkill),
  weapon: hero.weapon ? {
    ...describeSkill(hero.weapon),
    mode: hero.weapon.mode,
    stat: isDamageWeapon(hero.weapon) ? null : widgetStats.indexOf(hero.weapon.effects[0].kind),
    values: hero.weapon.effects[0].values
  } : null
}));
function joinerEffect(hero, rank) {
  const values = hero.skills[0].effects.map((effect) => effect.values[rank - 1]);
  const [value, second] = values;
  switch (joinerAliases.get(hero.id) ?? hero.id) {
    case "jessie":
    case "sonya":
      return `\u5473\u65B9\u5168\u90E8\u968A\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8 +${value}%`;
    case "seo-yoon":
      return `\u5473\u65B9\u5168\u90E8\u968A\u306E\u653B\u6483\u529B +${value}%`;
    case "sergey":
      return `\u5473\u65B9\u5168\u90E8\u968A\u306E\u88AB\u30C0\u30E1\u30FC\u30B8 \u2212${value}%`;
    case "patrick":
      return `\u5473\u65B9\u5168\u90E8\u968A\u306EHP +${value}%`;
    case "lumak-bokan":
      return `\u6575\u5168\u90E8\u968A\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8 \u2212${value}%`;
    case "ling-xue":
      return `\u6575\u5168\u90E8\u968A\u306E\u653B\u6483\u529B \u2212${value}%`;
    case "wu-ming":
      return `\u5473\u65B9\u76FE\u5175\u306E\u88AB\u30C0\u30E1\u30FC\u30B8 \u2212${value}%\uFF08\u901A\u5E38\uFF09\uFF0F\u2212${second}%\uFF08\u30B9\u30AD\u30EB\uFF09`;
    case "norah":
      return `\u5473\u65B9\u76FE\u30FB\u5F13\u5175\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8 +${second}%\uFF0F\u88AB\u30C0\u30E1\u30FC\u30B8 \u2212${value}%`;
    case "hendrik":
      return `\u6575\u5168\u90E8\u968A\u306E\u9632\u5FA1\u529B \u2212${value}%`;
    case "renee":
      return `\u69CD\u5175\u304C2\u30BF\u30FC\u30F3\u3054\u3068\u306B\u5370\u3092\u4ED8\u3051\u3001\u6B21\u306E\u30BF\u30FC\u30F3\u306B\u69CD\u5175\u30C0\u30E1\u30FC\u30B8 ${value}% \u3092\u8FFD\u52A0`;
    case "gwen":
      return `\u5473\u65B9\u306E\u653B\u6483\u3067\u6A19\u7684\u306E\u88AB\u30C0\u30E1\u30FC\u30B8 +${value}%`;
  }
}
function getHeroOptions() {
  return {
    heroes: heroOptions,
    // At fixed rank 5 Sonya is a weaker version of Jessie's team damage bonus.
    joiners: [...joiners].filter((id) => !joinerAliases.has(id) && id !== "sonya").map((id) => ({ id, name: heroes.get(id).ja, effect: joinerEffect(heroes.get(id), 5) })),
    presets: hero_presets_default
  };
}
function level(value, minimum = 0) {
  if (!Number.isInteger(value) || value < minimum || value > 5) {
    throw new InputError(`\u30B9\u30AD\u30EB\u6BB5\u968E\u306F ${minimum}\u301C5 \u306E\u6574\u6570\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002`);
  }
  return value;
}
function list(value, max, label3) {
  if (value === void 0) return [];
  if (!Array.isArray(value) || value.length > max) throw new InputError(`${label3}\u306F${max}\u4EBA\u307E\u3067\u6307\u5B9A\u3067\u304D\u307E\u3059\u3002`);
  return value;
}
function soloEffectKind(hero, skill, effect) {
  if (hero.id === "lynn" && skill.name === "Song Of Lion") return "lethalityUp";
  if (effect.kind === "strikeUp" && ["hector", "philly", "mia"].includes(hero.id)) return "extra";
  return effect.kind;
}
function resolveHeroes(sides5, mode) {
  const added = [[0, 0, 0], [0, 0, 0]];
  const accepted = [[], []];
  const widgets = added.map(() => ({
    included: widgetStats.map(() => 0),
    separate: widgetStats.map(() => 0)
  }));
  const notes = /* @__PURE__ */ new Set();
  const rules = [];
  const keys = /* @__PURE__ */ new Map();
  function addSkill(side, hero, skill, skillLevel, joinerSlot = null) {
    if (!skillLevel || skill.status === "noncombat") return;
    if (skill.status === "pending") {
      notes.add(`${hero.ja}\u300C${skill.ja}\u300D\u306F\u672A\u53CD\u6620\u3067\u3059\u3002`);
      return;
    }
    if (skill.status === "partial") notes.add(`${hero.ja}\u300C${skill.ja}\u300D\u306F\u4E00\u90E8\u306E\u52B9\u679C\u306E\u307F\u53CD\u6620\u3057\u3066\u3044\u307E\u3059\u3002`);
    rules.push({
      // Keep the wire order, including separate copies of the same joiner.
      skill: {
        side,
        heroId: hero.id,
        heroName: hero.ja,
        joinerSlot,
        skillNumber: hero.skills.indexOf(skill) + 1,
        skillName: skill.ja,
        phase: skill.phase,
        status: skill.status,
        every: skill.every ?? 1,
        actorMask: skill.actorMask ?? 7,
        chancePct: skill.chance?.[skillLevel - 1] ?? 100,
        openingUses: skill.phase === "start" ? skill.effects[0].uses ?? null : null
      },
      header: [
        side,
        phase.indexOf(skill.phase),
        skill.every ?? 1,
        (skill.chance?.[skillLevel - 1] ?? 100) / 100,
        skill.actorMask ?? 7,
        skill.targetMask ?? 7,
        skill.effects.length
      ],
      effects: skill.effects.map((effect, index) => {
        const key = `${side}:${hero.id}:${skill.name}:${index}`;
        if (!keys.has(key)) keys.set(key, keys.size);
        const kind = mode === "expedition" ? soloEffectKind(hero, skill, effect) : effect.kind;
        return [
          keys.get(key),
          kinds.indexOf(kind),
          subject.indexOf(effect.to),
          effect.mask,
          effect.vs,
          effect.hitMask,
          effect.rounds ?? 0,
          effect.delay ?? 0,
          effect.uses ?? 0,
          Number(effect.refresh ?? false),
          effect.target ?? 0,
          effect.values[skillLevel - 1] / 100,
          effect.decay ?? 1,
          effect.stun ?? 0,
          Number(effect.after ?? false)
        ];
      })
    });
  }
  for (const [side, settings2] of sides5.entries()) {
    if (settings2 !== void 0 && (!settings2 || typeof settings2 !== "object" || Array.isArray(settings2))) {
      throw new InputError("\u82F1\u96C4\u7DE8\u6210\u306E\u5F62\u5F0F\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002");
    }
    const roster = list(settings2?.leaders, 3, "\u4E3B\u5C06\u306E\u82F1\u96C4");
    const candidates = list(settings2?.joiners, 20, "\u4E57\u308A\u82F1\u96C4\u5019\u88DC");
    if (mode === "exploration" && roster.length) throw new InputError("\u5730\u5E95\u63A2\u691C\u306E\u6226\u5831\u6BD4\u8F03\u306F\u82F1\u96C4\u306A\u3057\u3067\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    if (mode !== "rally" && candidates.length) throw new InputError("\u4E57\u308A\u82F1\u96C4\u3092\u6307\u5B9A\u3067\u304D\u308B\u306E\u306F\u96C6\u7D50\u30FB\u99D0\u5C6F\u3067\u3059\u3002");
    const seen = /* @__PURE__ */ new Set();
    for (const slot of roster) {
      const hero = heroes.get(slot?.id);
      if (!hero || hero.rarity !== "SSR") throw new InputError("\u4E3B\u82F1\u96C4\u306F\u767B\u9332\u6E08\u307F\u306ESSR\u82F1\u96C4\u304B\u3089\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      if (seen.has(hero.type)) throw new InputError("\u4E3B\u5C06\u306E\u82F1\u96C4\u306F\u76FE\u30FB\u69CD\u30FB\u5F13\u3054\u3068\u306B1\u4EBA\u307E\u3067\u3067\u3059\u3002");
      seen.add(hero.type);
      if (slot.levels !== void 0 && (!Array.isArray(slot.levels) || slot.levels.length !== hero.skills.length || Array.from(slot.levels).some((rank) => rank !== 5))) {
        throw new InputError("\u4E3B\u82F1\u96C4\u306E\u9060\u5F81\u30B9\u30AD\u30EB\u306FLv.5\u56FA\u5B9A\u3067\u3059\u3002");
      }
      hero.skills.forEach((skill) => addSkill(side, hero, skill, 5));
      if (settings2.addHeroStats === true) added[side][types.indexOf(hero.type)] = hero.attackDefense;
      const weapon = level(slot.weapon ?? 0);
      const treatment = slot.weaponStats;
      if (treatment !== void 0 && treatment !== "included" && treatment !== "separate") {
        throw new InputError("\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306E\u53CD\u6620\u65B9\u6CD5\u304C\u4E0D\u660E\u3067\u3059\u3002");
      }
      if (treatment !== void 0 && !weapon) throw new InputError("\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306E\u6BB5\u968E\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      if (!weapon) continue;
      if (!hero.weapon) throw new InputError("\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u304C\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002");
      const role2 = side === 0 ? "rally" : "garrison";
      if (mode !== "rally" || hero.weapon.mode !== role2) {
        if (treatment !== void 0) throw new InputError(`${hero.ja}\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306F\u3001\u3053\u306E\u6226\u95D8\u306E\u5F79\u5272\u3067\u306F\u767A\u52D5\u3057\u307E\u305B\u3093\u3002`);
        notes.add(`${hero.ja}\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306F\u3001\u3053\u306E\u6226\u95D8\u306E\u5F79\u5272\u3067\u306F\u767A\u52D5\u3057\u307E\u305B\u3093\u3002`);
      } else if (isDamageWeapon(hero.weapon)) {
        addSkill(side, hero, hero.weapon, weapon);
      } else if (treatment === void 0) {
        addSkill(side, hero, hero.weapon, weapon);
      } else {
        for (const effect of hero.weapon.effects) {
          const stat = widgetStats.indexOf(effect.kind);
          if (stat < 0 || hero.weapon.phase !== "start" || effect.to !== "own" || effect.mask !== 7 || effect.vs !== 7 || effect.hitMask !== 7) {
            throw new InputError("\u3053\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306F\u30B9\u30C6\u30FC\u30BF\u30B9\u3078\u306E\u500B\u5225\u53CD\u6620\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002");
          }
          widgets[side][treatment][stat] += effect.values[weapon - 1] / 100;
        }
      }
    }
    const selected = candidates.map((slot, order) => {
      if (!joiners.has(slot?.id)) throw new InputError("\u4E3B\u8981\u306A\u4E57\u308A\u82F1\u96C4\u306E\u4E00\u89A7\u304B\u3089\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      return { hero: heroes.get(slot.id), level: level(slot.level ?? 5, 1), order };
    }).sort((a, b) => b.level - a.level || a.order - b.order).slice(0, 4);
    for (const { hero, level: rank } of selected) {
      addSkill(side, hero, hero.skills[0], rank, accepted[side].length + 1);
      accepted[side].push({ name: hero.ja, id: hero.id, level: rank, skill: hero.skills[0].ja, effect: joinerEffect(hero, rank) });
    }
  }
  const wire = [String(rules.length), ...rules.flatMap((rule) => [
    rule.header.join(" "),
    ...rule.effects.map((effect) => effect.join(" "))
  ])];
  return { wire, skills: rules.map((rule) => rule.skill), added, accepted, widgets, notes: [...notes] };
}

// ../production/frontend/troop-allocation.js
var maxPerType = 1e7;
var defaultTroopRatio = Object.freeze([50, 20, 30]);
function battleModeLabel(mode) {
  return mode === "rally" ? "\u96C6\u7D50" : "\u5358\u9A0E";
}
function defaultArmyTotal(battleMode) {
  return battleMode === "rally" ? 15e5 : 15e4;
}
function allocateTroops(total2, weights) {
  const max = Math.max(...weights);
  if (!Number.isInteger(total2) || total2 < 1 || total2 > 3 * maxPerType || max <= 0 || weights.some((weight) => !Number.isFinite(weight) || weight < 0)) return null;
  const scaled = weights.map((weight) => weight / max);
  const sum2 = scaled.reduce((a, b) => a + b, 0);
  const exact = scaled.map((weight) => total2 * weight / sum2);
  const counts = exact.map(Math.floor);
  const remaining = total2 - counts.reduce((a, b) => a + b, 0);
  const order = exact.map((value, i) => ({ i, fraction: value - counts[i] }));
  order.sort((a, b) => b.fraction - a.fraction || a.i - b.i);
  for (const { i } of order.slice(0, remaining)) counts[i]++;
  return counts;
}

// ../production/backend/simulation-model.mjs
var troopTypes = ["infantry", "lancers", "marksmen"];
var profilesByType = troopTypes.map((type) => {
  const [key] = Object.keys(whiteout_troop_stats_skills_default.fire_crystal_stats).filter((name) => name.toLowerCase() === type);
  return Object.entries(whiteout_troop_stats_skills_default.fire_crystal_stats[key]).flatMap(([tier, rows]) => rows.map(([fc, power, defense, attack, hp, lethality]) => ({
    id: `${tier}-FC${fc}`,
    tier,
    fc,
    power,
    attributes: [attack, defense, lethality, hp]
  })));
});
var normalizeMode = (mode) => mode === "arena" ? "expedition" : mode;
var modelId = (mode) => normalizeMode(mode) === "expedition" ? model_default.soloId : model_default.id;
var soloBase = {
  T10: [[472, 1416], [1416, 472], [1888, 354]],
  T11: [[551, 1653], [1653, 551], [2204, 413]]
};
var soloProfiles = profilesByType.map((profiles2, type) => profiles2.filter((profile) => soloBase[profile.tier]).map((profile) => {
  const [attack, health] = soloBase[profile.tier][type];
  const fc = profile.fc;
  const scale = fc === 0 ? 1 : 1.04 * 1.05 ** Math.min(fc - 1, 6) * 1.04 ** Math.max(fc - 7, 0);
  return { ...profile, attributes: [Math.round(attack * scale), 10, 10, Math.round(health * scale)] };
}));
var maxSeed = 18446744073709551615n;
var attributesCount = 4;
function intBetween(value, min, max, label3) {
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    throw new InputError(`${label3}\u306F${min}\u301C${max}\u306E\u6574\u6570\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002`);
  }
  return value;
}
function parseSeed(value) {
  if (value === void 0) return "1";
  if (typeof value === "number" && Number.isSafeInteger(value)) value = String(value);
  if (typeof value !== "string" || !/^\d{1,20}$/.test(value) || BigInt(value) > maxSeed) {
    throw new InputError("\u30B7\u30FC\u30C9\u306F0\u301C18446744073709551615\u306E\u6574\u6570\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  return BigInt(value).toString();
}
function bonusFactor(value) {
  if (!Number.isFinite(value) || value <= -100 || value > 1e5) {
    throw new InputError("\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306F\u2212100%\u3088\u308A\u5927\u304D\u304F\u3001100,000%\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  return 1 + value / 100;
}
function atLevel(rules, fc) {
  return rules.findLast((rule) => rule.fc <= fc) ?? {};
}
function prepareUnit(unit, type, heroBonus, widgets, profiles2) {
  const count2 = intBetween(unit?.count, 0, 1e7, "\u5175\u6570");
  if (count2 === 0) return { count: count2, wire: "0 1 1 0 0 0 0 0 1 1 0 1 1", fc: 0, tier: null };
  const profile = profiles2[type].find((candidate) => candidate.id === unit.profile);
  if (!profile) throw new InputError("\u5175\u58EB\u306E\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u304C\u672A\u8A2D\u5B9A\u304B\u3001\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002");
  if (!Array.isArray(unit.bonuses) || unit.bonuses.length !== attributesCount) {
    throw new InputError("\u653B\u6483\u30FB\u9632\u5FA1\u30FB\u6BBA\u50B7\u30FBHP\u306E4\u9805\u76EE\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  unit.bonuses.forEach(bonusFactor);
  const [attack, defense, lethality, hp] = profile.attributes.map((value, i) => {
    const leaderBonus = i < 2 ? heroBonus : 0;
    const combined = bonusFactor(unit.bonuses[i] + leaderBonus);
    const { included, separate } = widgets;
    if (!included[i] && !separate[i]) return value * combined;
    const entered = bonusFactor(unit.bonuses[i]) * (1 + separate[i] / (1 + included[i]));
    const extraLeader = leaderBonus / 100 * (1 + included[i] + separate[i]);
    return value * (entered + extraLeader);
  });
  const { fc, tier } = profile;
  const shield = type === 0 ? atLevel(model_default.crystalShield, fc) : {};
  const body = type === 0 ? atLevel(model_default.bodyOfLight, fc) : {};
  const field = type === 1 ? atLevel(model_default.incandescentField, fc) : {};
  const flame = type === 2 ? atLevel(model_default.flameCharge, fc) : {};
  const extra = type === 0 ? {} : atLevel(type === 1 ? model_default.crystalLance : model_default.crystalGunpowder, fc);
  const wire = [
    count2,
    attack * lethality * (flame.attack ?? 1),
    defense * hp * (body.defense ?? 1),
    type === 1 ? model_default.ambushChance : 0,
    type === 2 ? model_default.volleyChance : 0,
    extra.chance ?? 0,
    extra.extra ?? 0,
    shield.chance ?? 0,
    shield.divisor ?? 1,
    body.shieldDamage ?? 1,
    field.chance ?? 0,
    field.damage ?? 1,
    attack / hp
  ].join(" ");
  return { count: count2, wire, fc, tier };
}
function prepareSide(units, heroBonus, widgets, profiles2) {
  if (!Array.isArray(units) || units.length !== troopTypes.length) {
    throw new InputError("\u4E21\u8ECD\u306B\u76FE\u30FB\u69CD\u30FB\u5F13\u306E3\u67A0\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  const side = units.map((unit, type) => prepareUnit(unit, type, heroBonus[type], widgets, profiles2));
  if (side.every((unit) => unit.count === 0)) {
    throw new InputError("\u5404\u8ECD\u306B\u5C11\u306A\u304F\u3068\u30821\u4EBA\u306E\u5175\u58EB\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  return side;
}
function prepareSimulation(input) {
  const seed = parseSeed(input?.seed);
  const trials = intBetween(input?.trials ?? 1e4, 1, 1e5, "\u8A66\u884C\u56DE\u6570");
  const mode = normalizeMode(input?.mode ?? "expedition");
  if (!["expedition", "exploration", "rally"].includes(mode)) throw new InputError("\u6226\u95D8\u5F62\u5F0F\u304C\u4E0D\u660E\u3067\u3059\u3002");
  const heroes4 = resolveHeroes([input?.attackHeroes, input?.defenseHeroes], mode);
  const armies2 = [input?.attack, input?.defense];
  const hasT12 = armies2.some((army) => Array.isArray(army) && army.some((unit) => unit?.count > 0 && typeof unit.profile === "string" && unit.profile.startsWith("T12-")));
  const profiles2 = mode === "expedition" && !hasT12 ? soloProfiles : profilesByType;
  const sides5 = armies2.map((army, i) => prepareSide(army, heroes4.added[i], heroes4.widgets[i], profiles2));
  const units = sides5.flat();
  const args = [
    [trials, seed, model_default.lossScale, model_default.counterMultiplier, model_default.infantryDefenseAgainstLancers].join(" "),
    ...units.map((unit) => unit.wire),
    ...heroes4.wire
  ].join("\n") + "\n";
  return { args, trials, decorate(result) {
    for (const output of [result.sample, result.summary]) {
      if (output.heroSkills?.length !== heroes4.skills.length) {
        throw new Error("\u82F1\u96C4\u30B9\u30AD\u30EB\u306E\u96C6\u8A08\u3068\u7DE8\u6210\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002\u8A08\u7B97\u30A8\u30F3\u30B8\u30F3\u3092\u518D\u30D3\u30EB\u30C9\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      }
      for (const side of output.sides) side.heroSkillActivations = [];
      heroes4.skills.forEach(({ side, ...skill }, i) => {
        if (skill.skillNumber === 0) return;
        output.sides[side].heroSkillActivations.push({ ...skill, ...output.heroSkills[i] });
      });
      delete output.heroSkills;
    }
    for (const [index, side] of result.sample.sides.entries()) {
      side.initial = sides5[index].map((unit) => unit.count);
      result.summary.sides[index].initial = side.initial;
      side.totalSurvivors = side.survivors.reduce((sum2, count2) => sum2 + count2, 0);
      if (mode === "exploration") {
        side.wounded = 0;
        side.lightWounded = 0;
        side.powerChange = -66 * side.totalLoss;
      }
    }
    result.model = modelId(mode);
    result.notes = heroes4.notes;
    result.joiners = heroes4.accepted;
    if (units.some((unit, i) => i % 3 === 0 && unit.fc >= 3)) {
      result.notes.push("\u6676\u76FE\u306E\u8EFD\u6E1B\u306F\u3001\u767A\u52D5\u6642\u306E\u88AB\u30C0\u30E1\u30FC\u30B8\u30921.36\u3067\u5272\u308B\u66AB\u5B9A\u51E6\u7406\u3067\u3059\u3002");
    }
    if (hasT12) {
      if (mode === "expedition") result.notes.push("T12\u3092\u542B\u3080\u305F\u3081\u4E21\u8ECD\u306E\u5175\u58EB\u306B\u5F93\u6765\u306E\u57FA\u790E\u5024\u3092\u4F7F\u7528\u3057\u307E\u3057\u305F\u3002");
      result.notes.push("T12\u306E\u7814\u7A76\u30B9\u30AD\u30EB\u30FB\u96C6\u7D50\u99D0\u5C6F\u52B9\u679C\u306F\u5358\u9A0E\u306E\u66AB\u5B9A\u30E2\u30C7\u30EB\u3067\u306F\u9069\u7528\u3057\u307E\u305B\u3093\u3002");
    }
    return result;
  } };
}
function getOptions() {
  const mode = "expedition";
  const counts = allocateTroops(defaultArmyTotal(mode), defaultTroopRatio);
  const defaultArmy = () => counts.map((count2) => ({
    count: count2,
    profile: "T11-FC8",
    bonuses: [1e3, 1e3, 1e3, 1e3]
  }));
  return {
    ...getHeroOptions(),
    profiles: profilesByType,
    defaults: { mode, attack: defaultArmy(), defense: defaultArmy() },
    model: modelId(mode)
  };
}

// ../production/backend/optimizer-input.mjs
var types2 = ["infantry", "lancer", "marksman"];
var sides = ["attack", "defense"];
var sideNames = ["\u653B\u6483\u5074", "\u9632\u885B\u5074"];
var heroes2 = new Map(heroes_default.heroes.map((hero) => [hero.id, hero]));
var options = getHeroOptions();
var profiles = getOptions().profiles.map((rows) => new Set(rows.map((row) => row.id)));
var widgetKinds = ["attackUp", "defenseUp", "lethalityUp", "healthUp"];
var effects = /* @__PURE__ */ new Set([
  ...widgetKinds,
  "attackDown",
  "defenseDown",
  "lethalityDown",
  "healthDown",
  "damageUp",
  "damageDown",
  "damageTakenUp",
  "damageTakenDown",
  "skip",
  "dodge",
  "extra",
  "protection",
  "strikeUp"
]);
var phases = /* @__PURE__ */ new Set(["start", "turn", "attack", "incoming", "engage", "roundAttack"]);
var aliases = /* @__PURE__ */ new Map([["jasser", "jessie"], ["jeronimo", "jessie"], ["bradley", "seo-yoon"], ["bahiti", "sergey"]]);
var canonicalJoiner = (id) => aliases.get(id) ?? id;
var configVersion = "optimizer-v4";
function isModeled(skill, index = 4) {
  return skill?.status === "modeled" && phases.has(skill.phase) && skill.effects?.length > 0 && skill.effects.every((effect) => effects.has(effect.kind) && ["own", "enemy", "actor", "target"].includes(effect.to) && ["mask", "vs", "hitMask"].every((key) => Number.isInteger(effect[key])) && Number.isFinite(effect.values?.[index]));
}
var leaders = options.heroes.filter(({ id, rarity }) => rarity === "SSR" && heroes2.get(id).skills.every((skill) => skill.status === "noncombat" || isModeled(skill))).map((hero) => ({ ...hero, maxAttackDefense: heroes2.get(hero.id).attackDefense, progression: hero_progression_default[hero.id] }));
var joiners2 = options.joiners.filter(({ id }) => isModeled(heroes2.get(id).skills[0]));
var leaderIds = new Set(leaders.map(({ id }) => id));
var joinerIds = new Set(joiners2.map(({ id }) => id));
var optimizerOptions = { configVersion, leaders, joiners: joiners2 };
function assert(test, message, field) {
  if (test) return;
  const error2 = new InputError(message);
  error2.field = field;
  throw error2;
}
var shape = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).every((key) => keys.includes(key));
var tuple = (value, length, valid) => Array.isArray(value) && value.length === length && value.every(valid);
var unique = (value) => Array.isArray(value) && new Set(value).size === value.length;
var buff = (value) => [0, 10, 20, null].includes(value);
var target = (value) => value === "same" || value !== null && buff(value);
var source = (value) => ["included", "separate", null].includes(value);
var validBonus = (value) => Number.isFinite(value) && value > -100 && value <= 1e5;
var points = (value) => Number.isFinite(value) && value >= 0 && value <= 1e5;
var total = (units) => units.reduce((sum2, unit) => sum2 + unit.count, 0);
var role = (side) => side === 0 ? "rally" : "garrison";
function validateArmy(army, label3, mode) {
  assert(shape(army, ["units", "original", "heroes", "joiners", "city"]), label3 + "\u306E\u5165\u529B\u5F62\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002", label3);
  assert(
    tuple(army.units, 3, (unit, type) => shape(unit, ["count", "profile", "bonuses"]) && Number.isInteger(unit.count) && unit.count >= 0 && unit.count <= 1e7 && profiles[type].has(unit.profile) && tuple(unit.bonuses, 4, validBonus)) && total(army.units) > 0,
    label3 + "\u306E\u5175\u6570\u30FB\u30C6\u30A3\u30A2\u30FB4\u5C5E\u6027\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    label3 + ".units"
  );
  assert(
    tuple(army.original, 3, (id, type) => id === null || leaderIds.has(id) && heroes2.get(id).type === types2[type]),
    label3 + "\u306E\u958B\u59CB\u6642\u82F1\u96C4\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    label3 + ".original"
  );
  assert(Array.isArray(army.heroes) && army.heroes.length <= leaders.length, label3 + "\u306E\u82F1\u96C4\u60C5\u5831\u304C\u4E0D\u6B63\u3067\u3059\u3002", label3 + ".heroes");
  const metadata2 = /* @__PURE__ */ new Map();
  for (const row of army.heroes) {
    assert(
      shape(row, ["id", "base", "gearLevel", "gear", "rank", "baseSource", "gearSource", "skillSource"]) && leaderIds.has(row.id) && !metadata2.has(row.id) && (row.base === null || row.base === "max" || tuple(row.base, 2, points)) && (row.gear === null || tuple(row.gear, 2, points)) && (row.gearLevel === null || Number.isInteger(row.gearLevel) && row.gearLevel >= 0) && [null, 0, 1, 2, 3, 4, 5].includes(row.rank) && [row.baseSource, row.gearSource, row.skillSource].every(source) && !(row.gearLevel === 0 && (row.rank > 0 || row.gear?.some(Boolean))),
      label3 + "\u306E\u82F1\u96C4\u88DC\u6B63\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      label3 + ".heroes"
    );
    metadata2.set(row.id, row);
  }
  assert(army.original.every((id) => !id || metadata2.has(id)), label3 + "\u306E\u958B\u59CB\u6642\u82F1\u96C4\u306E\u88DC\u6B63\u6B04\u304C\u3042\u308A\u307E\u305B\u3093\u3002", label3 + ".heroes");
  assert(
    Array.isArray(army.joiners) && army.joiners.length <= (mode === "rally" ? 4 : 0),
    label3 + "\u306E\u4E57\u308A\u82F1\u96C4\u67A0\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    label3 + ".joiners"
  );
  army.joiners = army.joiners.map(canonicalJoiner);
  assert(
    army.joiners.every((id) => joinerIds.has(id) && army.joiners.filter((other) => other === id).length <= 2),
    label3 + "\u306E\u4E57\u308A\u82F1\u96C4\u306F\u5B9F\u88C5\u6E08\u307F\u306E\u5019\u88DC\u304B\u3089\u540C\u4E00\u82F1\u96C42\u4EBA\u307E\u3067\u3067\u3059\u3002",
    label3 + ".joiners"
  );
  const { city } = army;
  assert(
    shape(city, ["input", "target", "otherPct", "enemyDown"]) && shape(city.enemyDown, ["input", "target"]) && tuple(city.input, 4, buff) && tuple(city.target, 4, target) && tuple(city.otherPct, 4, validBonus) && tuple(city.enemyDown.input, 2, buff) && tuple(city.enemyDown.target, 2, target),
    label3 + "\u306E\u90FD\u5E02\u30A2\u30A4\u30C6\u30E0\u6B04\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    label3 + ".city"
  );
  return metadata2;
}
function expandOptimizerInput(raw) {
  const v3 = raw?.version === 3;
  if (!v3 && raw?.version !== 2) return raw;
  const input = structuredClone(raw);
  input.version = 1;
  for (const key of sides) {
    const army = input[key];
    const label3 = key === "attack" ? "\u653B\u6483\u5074" : "\u9632\u885B\u5074";
    assert(
      shape(army, ["units", "original", "heroes", "joiners", "city", "skillSource", "baseSource"]) && ["included", "separate"].includes(army.skillSource) && ["included", "separate"].includes(army.baseSource) && Array.isArray(army.heroes) && army.heroes.length <= leaders.length && shape(army.city, ["input", "target", "enemyDown"]),
      label3 + "\u306E\u82F1\u96C4\u307E\u305F\u306F\u90FD\u5E02\u30A2\u30A4\u30C6\u30E0\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002",
      key
    );
    const own = key === input.own;
    army.heroes = army.heroes.map((row) => {
      const fields = v3 ? ["id", "star", "gearLevel"] : ["id", "rank"];
      const values = hero_progression_default[row?.id];
      assert(
        shape(row, fields) && leaderIds.has(row.id) && values && (v3 ? typeof row.star === "string" && Object.hasOwn(values.stars, row.star) && Number.isInteger(row.gearLevel) && row.gearLevel >= 0 && row.gearLevel <= 10 : [0, 1, 2, 3, 4, 5].includes(row.rank)),
        label3 + "\u306E\u661F\u6BB5\u968E\u3068\u5C02\u7528\u88C5\u5099Lv.\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
        key + ".heroes"
      );
      const gearLevel = v3 ? row.gearLevel : 10;
      const [lethality, health, skill] = values.gear[gearLevel];
      const base = v3 && row.star !== "5" ? Array(2).fill(values.stars[row.star]) : "max";
      return {
        id: row.id,
        base,
        gearLevel,
        gear: [lethality, health],
        rank: v3 ? skill : own ? row.rank : 5,
        baseSource: army.baseSource,
        gearSource: "included",
        skillSource: army.skillSource
      };
    });
    delete army.skillSource;
    delete army.baseSource;
    army.city.otherPct = [0, 0, 0, 0];
  }
  if (Array.isArray(input[input.own]?.units) && input[input.own].units.length === 3 && input[input.own].units.every((unit) => Number.isInteger(unit?.count) && unit.count >= 0)) {
    const units = input[input.own].units;
    const counts = allocateTroops(total(units), [50, 20, 30]);
    counts?.forEach((count2, i) => {
      units[i].count = count2;
    });
  }
  assert(
    input.search?.ratios === true && (input.search.joiners === "fixed" || input.search.joiners?.slots === 4),
    "\u5175\u58EB\u6BD4\u7387\u306F\u63A2\u7D22\u5BFE\u8C61\u3067\u3059\u3002\u4E57\u308A\u82F1\u96C4\u3092\u63A2\u7D22\u3059\u308B\u5834\u5408\u306F4\u67A0\u3067\u3059\u3002",
    "search"
  );
  return input;
}
function normalize(raw) {
  raw = expandOptimizerInput(raw);
  assert(shape(raw, ["version", "mode", "own", "quality", "seed", "attack", "defense", "search", "maxRallies"]) && raw.version === 1 && ["expedition", "rally"].includes(normalizeMode(raw.mode)) && sides.includes(raw.own) && ["standard", "high"].includes(raw.quality) && typeof raw.seed === "string", "\u63A2\u7D22\u6761\u4EF6\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002", "settings");
  const input = structuredClone(raw);
  input.mode = normalizeMode(input.mode);
  assert(input.maxRallies === void 0 || input.mode === "rally" && input.own === "defense" && [3, 5, 10].includes(input.maxRallies), "\u9023\u7D9A\u9632\u885B\u306F\u96C6\u7D50\u30FB\u99D0\u5C6F\u306E\u9632\u885B\u5074\u3067\u3001\u6700\u59273\u30FB5\u30FB10\u56DE\u304B\u3089\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002", "maxRallies");
  input.seed = parseSeed(input.seed);
  const own = sides.indexOf(input.own);
  const armies2 = sides.map((name) => input[name]);
  const metadata2 = armies2.map((army, index) => validateArmy(army, sideNames[index], input.mode));
  const { search } = input;
  assert(
    shape(search, ["leaders", "joiners", "ratios"]) && typeof search.ratios === "boolean" && tuple(search.leaders, 3, (ids, i) => ids === "fixed" || unique(ids) && ids.length > 0 && ids.every((id) => leaderIds.has(id) && metadata2[own].has(id) && heroes2.get(id).type === types2[i])),
    "\u76FE\u30FB\u69CD\u30FB\u5F13\u3054\u3068\u306E\u63A2\u7D22\u5BFE\u8C61\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    "search.leaders"
  );
  const j = search.joiners;
  assert(
    j === "fixed" || input.mode === "rally" && shape(j, ["ids", "slots"]) && unique(j.ids) && j.ids.length > 0 && j.ids.every((id) => joinerIds.has(id)) && [1, 2, 3, 4].includes(j.slots) && j.ids.length * 2 >= j.slots,
    "\u4E57\u308A\u82F1\u96C4\u306E\u5BFE\u8C61\u3068\u53C2\u52A0\u67A0\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u540C\u4E00\u82F1\u96C4\u306F2\u4EBA\u307E\u3067\u3067\u3059\u3002",
    "search.joiners"
  );
  const context = { input, own, armies: armies2, metadata: metadata2, total: total(armies2[own].units) };
  const baseline = originalCandidate(context);
  materialize(context, baseline);
  search.leaders.forEach((ids, type) => {
    if (ids === "fixed") return;
    for (const id of ids) {
      const leaderIds2 = [...baseline.leaderIds];
      leaderIds2[type] = id;
      materialize(context, { ...baseline, leaderIds: leaderIds2 });
    }
  });
  return context;
}
function widgetRates(context, side, ids, includedOnly) {
  const rates2 = [0, 0, 0, 0];
  if (context.input.mode !== "rally") return rates2;
  for (const id of ids) {
    const weapon = heroes2.get(id)?.weapon;
    if (weapon?.mode !== role(side)) continue;
    const row = context.metadata[side].get(id);
    const label3 = sideNames[side] + " " + heroes2.get(id).ja;
    assert(row.rank !== null, label3 + "\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u6BB5\u968E\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002", sides[side] + ".heroes");
    if (row.rank === 0 || isDamageWeapon(weapon)) continue;
    assert(!includedOnly || row.skillSource, label3 + "\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u304C\u5165\u529B\uFF05\u306B\u542B\u307E\u308C\u308B\u304B\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002", sides[side] + ".heroes");
    for (const effect of weapon.effects) {
      const index = widgetKinds.indexOf(effect.kind);
      assert(
        isModeled(weapon, row.rank - 1) && index >= 0 && effect.to === "own" && effect.mask === 7 && effect.vs === 7 && effect.hitMask === 7 && weapon.phase === "start",
        label3 + "\u306E\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306F\u88DC\u6B63\u306B\u672A\u5BFE\u5FDC\u3067\u3059\u3002",
        sides[side] + ".heroes"
      );
      if (!includedOnly || row.skillSource === "included") rates2[index] += effect.values[row.rank - 1] / 100;
    }
  }
  return rates2;
}
function component(row, gear) {
  if (gear) return row.gearLevel === 0 ? [0, 0] : row.gear;
  if (row.base === "max") return Array(2).fill(heroes2.get(row.id).attackDefense);
  return row.base;
}
function difference(context, side, original, next, attribute) {
  const metadata2 = context.metadata[side];
  const old = metadata2.get(original);
  const current = metadata2.get(next);
  const gear = attribute >= 2;
  const field = gear ? "gearSource" : "baseSource";
  const title = gear ? "\u88C5\u5099\u672C\u4F53\u306E\u6BBA\u50B7\u30FBHP" : "\u82F1\u96C4\u672C\u4F53\u306E\u653B\u6483\u30FB\u9632\u5FA1";
  const label3 = sideNames[side] + " " + (heroes2.get(original)?.ja ?? "") + " " + title;
  assert(
    !old || old[field] || gear && old.gearLevel === 0,
    label3 + "\u306E\u5165\u529B\u6642\u306E\u5185\u8A33\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    sides[side] + ".heroes"
  );
  if (original === next && (!old || old[field] === "included")) return 0;
  const from = old?.[field] === "included" ? component(old, gear) : [0, 0];
  const to = current ? component(current, gear) : [0, 0];
  assert(from && to, label3 + "\u306E\u5B9F\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u4EA4\u63DB\u5148 " + (heroes2.get(next)?.ja ?? "\u306A\u3057") + "\uFF09\u3002", sides[side] + ".heroes");
  return (to[attribute % 2] - from[attribute % 2]) / 100;
}
function correctedBonus(bonus2, old, next, delta) {
  assert(old > 0 && next > 0, "\u7279\u6B8A\u88DC\u6B63\u306E\u5408\u8A08\u500D\u7387\u304C\u6B63\u306E\u5024\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002", "city");
  const base = (1 + bonus2 / 100) / old + delta;
  const result = old === next && delta === 0 ? bonus2 : 100 * (base * next - 1);
  assert(base > 0 && validBonus(result), "\u88DC\u6B63\u5F8C\u306E\u30B9\u30C6\u30FC\u30BF\u30B9\u304C\u7BC4\u56F2\u5916\u3067\u3059\u3002\u5143\u306E\u30DC\u30FC\u30CA\u30B9\u3068\u88DC\u6B63\u306E\u5185\u8A33\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002", "bonuses");
  return result;
}
var targetValue = (before, after) => after === "same" ? before : after;
function materialize(context, candidate, { provenance = true } = {}) {
  const { armies: armies2, own, input } = context;
  const result = { mode: input.mode, seed: input.seed };
  const applied = provenance ? structuredClone(input) : null;
  const breakdown = [];
  for (let side = 0; side < 2; side++) {
    const key = sides[side];
    const army = armies2[side];
    const { city } = army;
    const incoming = armies2[1 - side].city.enemyDown;
    const selected = side === own ? candidate.leaderIds : army.original;
    const joins = side === own ? candidate.joinerIds : army.joiners;
    const included = widgetRates(context, side, army.original, true);
    const next = widgetRates(context, side, selected, false);
    const counts = side === own ? candidate.counts : army.units.map((unit) => unit.count);
    const cityDetail = city.input.map((c, i) => {
      const d = i < 2 ? incoming.input[i] : 0;
      const t = targetValue(c, city.target[i]);
      const u = i < 2 ? targetValue(d, incoming.target[i]) : 0;
      return { c, d, t, u, i: included[i], w: next[i], r: city.otherPct[i] / 100 };
    });
    result[key] = army.units.map((unit, type) => ({
      ...unit,
      count: counts[type],
      bonuses: unit.bonuses.map((bonus2, i) => {
        const delta = difference(context, side, army.original[type], selected[type], i);
        const { c, d, t, u, i: included2, w, r } = cityDetail[i];
        if ([c, d, t, u].some((value) => value === null)) {
          assert(
            city.target[i] === "same" && (i >= 2 || incoming.target[i] === "same") && delta === 0 && included2 === w,
            sideNames[side] + "\u306E\u90FD\u5E02\u30A2\u30A4\u30C6\u30E0\uFF08\u5165\u529B\u6642\uFF09\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
            key + ".city"
          );
          return bonus2;
        }
        return correctedBonus(bonus2, 1 + included2 + (c - d) / 100 + r, 1 + w + (t - u) / 100 + r, delta);
      })
    }));
    const active2 = selected.filter(Boolean);
    const leaders2 = active2.map((id) => {
      const skill = heroes2.get(id).weapon;
      const rank = context.metadata[side].get(id).rank;
      return input.mode === "rally" && skill?.mode === role(side) && isDamageWeapon(skill) && rank > 0 ? { id, weapon: rank, weaponStats: "separate" } : { id };
    });
    result[key + "Heroes"] = { leaders: leaders2, addHeroStats: false, joiners: joins.map((id) => ({ id })) };
    if (!provenance) continue;
    const newArmy = applied[key];
    newArmy.units = result[key];
    newArmy.original = selected;
    newArmy.joiners = joins;
    newArmy.city.input = cityDetail.map((row) => row.t);
    newArmy.city.enemyDown.input = city.enemyDown.input.map((c, i) => targetValue(c, city.enemyDown.target[i]));
    newArmy.heroes = newArmy.heroes.map((row) => active2.includes(row.id) ? { ...row, baseSource: "included", gearSource: "included", skillSource: "included" } : row);
    const base = army.units.map((unit, type) => ({
      ...unit,
      bonuses: unit.bonuses.map((bonus2, stat) => {
        const { c, d, i, r } = cityDetail[stat];
        if (c === null || d === null) return null;
        const hero = context.metadata[side].get(army.original[type]);
        const gear = stat >= 2;
        const source2 = gear ? hero?.gearSource : hero?.baseSource;
        const points3 = source2 === "included" ? component(hero, gear)?.[stat % 2] : 0;
        if (points3 === void 0) return null;
        const old = 1 + i + (c - d) / 100 + r;
        const clean = (100 + bonus2) / old - points3 - 100;
        return old > 0 && validBonus(clean) ? clean : null;
      })
    }));
    breakdown.push({ city: cityDetail, before: army.units, base, after: result[key] });
  }
  return { result, applied, breakdown };
}
function originalCandidate(context) {
  const army = context.armies[context.own];
  return {
    leaderIds: army.original,
    joinerIds: army.joiners,
    counts: army.units.map((row) => row.count),
    ratio: army.units.map((row) => row.count * 100 / context.total)
  };
}
function ratioCounts(context, ratio) {
  const counts = allocateTroops(context.total, ratio);
  return counts && counts.every((value) => value <= 1e7) ? counts : null;
}
function transferInput(context, candidate) {
  const { result, applied, breakdown } = materialize(context, candidate);
  const simulation = structuredClone(result);
  for (let i = 0; i < 2; i++) {
    const key = sides[i];
    for (const slot of simulation[key + "Heroes"].leaders) {
      const rank = context.metadata[i].get(slot.id)?.rank;
      if (rank > 0 && context.input.mode === "rally" && heroes2.get(slot.id).weapon?.mode === role(i)) {
        slot.weapon = rank;
        slot.weaponStats = isDamageWeapon(heroes2.get(slot.id).weapon) ? "separate" : "included";
      }
    }
  }
  return { simulation, applied, breakdown };
}

// engine-client.js
var BattleProcess = class {
  constructor() {
    this.worker = new Worker(new URL("./engine-worker.js", import.meta.url), { type: "module" });
    this.worker.onmessage = ({ data: { error: error2, result } }) => {
      const pending = this.pending;
      this.pending = null;
      if (error2) pending?.reject(new Error(error2));
      else pending?.resolve(result);
    };
    this.worker.onerror = () => this.close("\u8A08\u7B97\u30A8\u30F3\u30B8\u30F3\u3092\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");
    this.worker.onmessageerror = () => this.close("\u8A08\u7B97\u7D50\u679C\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002");
  }
  run(wire, level2 = 0) {
    if (this.error) return Promise.reject(this.error);
    if (this.pending) return Promise.reject(new Error("\u8A08\u7B97\u4E2D\u3067\u3059\u3002"));
    return new Promise((resolve, reject) => {
      this.worker.postMessage({ wire, level: level2 });
      this.pending = { resolve, reject };
    });
  }
  close(message = "\u8A08\u7B97\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002") {
    if (this.error) return;
    this.error = new Error(message);
    this.worker.terminate();
    this.pending?.reject(this.error);
    this.pending = null;
  }
};
var concurrency = () => 1;

// ../production/backend/optimizer-search.mjs
var settings = {
  standard: { steps: [5], trials: [200, 800, 2e3, 8e3], keep: 24, budget: 6e3, rounds: 2 },
  high: { steps: [5, 1], trials: [500, 2500, 1e4, 9e4], keep: 48, budget: 12e3, rounds: 4 }
};
function nextSeed(seed) {
  const cut = (x) => BigInt.asUintN(64, x);
  let n = cut(seed + 0x9e3779b97f4a7c15n);
  n = cut((n ^ n >> 30n) * 0xbf58476d1ce4e5b9n);
  n = cut((n ^ n >> 27n) * 0x94d049bb133111ebn);
  return n ^ n >> 31n;
}
function neighbors(ratio, step) {
  return ratio.flatMap((value, i) => value < step ? [] : ratio.flatMap((_, j) => i === j ? [] : [ratio.map((n, k) => n + (k === j ? step : k === i ? -step : 0))]));
}
function ratioGrid(step) {
  const rows = [[50, 20, 30]];
  const visited = /* @__PURE__ */ new Set(["50,20,30"]);
  for (let i = 0; i < rows.length; i++) {
    for (const ratio of neighbors(rows[i], step)) {
      const key = ratio.join(",");
      if (visited.has(key)) continue;
      visited.add(key);
      rows.push(ratio);
    }
  }
  return rows;
}
function joinerGrid(ids, slots) {
  const rows = [];
  function visit(idIndex, remaining, picked) {
    if (remaining === 0) return rows.push(picked);
    if (idIndex === ids.length || (ids.length - idIndex) * 2 < remaining) return;
    for (let n = 0; n <= Math.min(remaining, 2); n++) {
      visit(idIndex + 1, remaining - n, [...picked, ...Array(n).fill(ids[idIndex])]);
    }
  }
  visit(0, slots, []);
  return rows;
}
var groupKey = (row) => JSON.stringify(row.leaderIds);
var keyOf = (row) => JSON.stringify([row.leaderIds, row.joinerIds, row.counts]);
var sum = (values) => values.reduce((a, b) => a + b, 0);
var cmp = (a, b) => b.winRate - a.winRate || b.meanGap - a.meanGap || a.meanLoss - b.meanLoss || a.key - b.key;
var compareDefense = (a, b) => b.defense.score - a.defense.score || b.defense.meanRepelled - a.defense.meanRepelled || a.key - b.key;
var groupsOf = (rows) => {
  const groups = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = groupKey(row);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return [...groups.values()];
};
function finalRanking(rows, own) {
  let pending = [...rows].sort(cmp);
  const ownOutcome = String(own);
  const pairedWins = new Map(rows.map((row) => {
    const words = new Uint32Array(Math.ceil(row.winBits.length / 32));
    let wins = 0;
    for (let i = 0; i < row.winBits.length; i++) {
      if (row.winBits[i] !== ownOutcome) continue;
      words[i >>> 5] |= 1 << (i & 31);
      wins++;
    }
    return [row, { words, wins }];
  }));
  const ranked = [];
  let group = 0;
  while (pending.length) {
    const lead = pending[0];
    const near = [];
    const other = [];
    const a = pairedWins.get(lead);
    const trials = lead.winBits.length;
    for (const row of pending) {
      const b = pairedWins.get(row);
      const difference3 = a.wins - b.wins;
      let squares = 0;
      for (let i = 0; i < a.words.length; i++) {
        let bits = a.words[i] ^ b.words[i];
        bits -= bits >>> 1 & 1431655765;
        bits = (bits & 858993459) + (bits >>> 2 & 858993459);
        squares += Math.imul(bits + (bits >>> 4) & 252645135, 16843009) >>> 24;
      }
      const variance = trials >= 2 ? (squares - difference3 ** 2 / trials) / (trials - 1) : 0;
      const same = difference3 <= 1.96 * Math.sqrt(Math.max(0, variance) * trials);
      (same ? near : other).push(row);
    }
    group++;
    near.sort((a2, b) => b.meanGap - a2.meanGap || a2.meanLoss - b.meanLoss || cmp(a2, b));
    ranked.push(...near.map((row) => ({ ...row, tieGroup: near.length > 1 ? group : null })));
    pending = other;
  }
  return ranked;
}
var Search = class {
  constructor(context, post2) {
    this.context = context;
    this.post = post2;
    this.config = settings[context.input.quality];
    this.maxRallies = context.input.maxRallies;
    this.compare = this.maxRallies ? compareDefense : cmp;
    this.enemyTotal = sum(context.armies[1 - context.own].units.map((unit) => unit.count));
    const { search } = context.input;
    const baseline = originalCandidate(context);
    this.leaderAxes = search.leaders.map((ids, i) => ids === "fixed" ? [baseline.leaderIds[i]] : [...ids].sort());
    this.leaders = this.leaderAxes[0].flatMap((a) => this.leaderAxes[1].flatMap((b) => this.leaderAxes[2].map((c) => [a, b, c])));
    this.joins = search.joiners === "fixed" ? [baseline.joinerIds] : joinerGrid([...search.joiners.ids].sort(), search.joiners.slots);
    this.joinKeys = new Set(this.joins.map((list4) => list4.join(",")));
    this.rows = /* @__PURE__ */ new Map();
    this.byId = /* @__PURE__ */ new Map();
    this.baseline = this.add(baseline);
    this.coarse = this.config.trials[0];
    this.seeds = [BigInt(context.input.seed)];
    for (let i = 1; i <= sum(this.config.trials.slice(2)); i++) this.seeds.push(nextSeed(this.seeds[i - 1]));
    this.concurrency = concurrency();
    this.battles = 0;
    this.invalid = 0;
    this.top = [];
    this.groups = [];
    this.cache = /* @__PURE__ */ new Map();
  }
  add(candidate) {
    if (!candidate.counts) return null;
    const hash = keyOf(candidate);
    if (this.rows.has(hash)) {
      const existing = this.rows.get(hash);
      const step = this.config.steps.at(-1);
      if (existing === this.baseline && !existing.targetRatio && candidate.ratio.every((n) => n % step === 0)) existing.targetRatio = candidate.ratio;
      return existing;
    }
    const row = { ...candidate, key: this.rows.size + 1, played: 0, wins: 0, totals: [0, 0], limit: 0 };
    this.rows.set(hash, row);
    this.byId.set(row.key, row);
    return row;
  }
  candidate(leaderIds2, joinerIds2, ratio) {
    const counts = this.context.input.search.ratios ? ratioCounts(this.context, ratio) : this.baseline.counts;
    return { leaderIds: leaderIds2, joinerIds: joinerIds2, ratio, counts };
  }
  eligible(row) {
    return this.leaderAxes.every((list4, i) => list4.includes(row.leaderIds[i])) && this.joinKeys.has(row.joinerIds.join(",")) && (!this.context.input.search.ratios || this.onGrid(row));
  }
  onGrid(row) {
    const step = this.config.steps.at(-1);
    return row.ratio.some((n) => n % step !== 0) ? this.gridCounts?.has(row.counts.join(",")) : true;
  }
  rowView(row, data = row.final ?? row) {
    const { leaderIds: leaderIds2, joinerIds: joinerIds2, counts, ratio, targetRatio, key, played, final, limit } = row;
    const { evaluationTrials, wins, winRate, meanSelf, meanEnemy, meanGap, meanLoss, tieGroup, defense } = data;
    const distribution = final ? row.details?.summary.survivorDistribution : null;
    const median2 = distribution?.trials ? distribution.sides.map((side) => side.median) : [];
    const medianSelf = median2[this.context.own] ?? null;
    const medianEnemy = median2[1 - this.context.own] ?? null;
    return {
      key,
      leaderIds: leaderIds2,
      joinerIds: joinerIds2,
      counts,
      ratio: targetRatio ?? ratio,
      totalTrials: played + (final?.evaluationTrials ?? 0),
      stage: final ? "final" : "qualifying",
      evaluationTrials,
      wins,
      winRate,
      meanSelf,
      meanEnemy,
      meanGap,
      meanLoss,
      medianSelf,
      medianEnemy,
      defense,
      tieGroup: tieGroup ?? null,
      eligible: this.eligible(row) && !limit && !final?.limit,
      limited: Boolean(limit || final?.limit)
    };
  }
  snapshot(phase2) {
    this.phase = phase2;
    this.post({
      phase: phase2,
      battleCount: this.battles,
      candidateCount: this.evaluated ?? 0,
      invalid: this.invalid,
      baseline: this.baseline.played ? this.rowView(this.baseline) : null,
      top: this.top,
      limitedCount: [...this.rows.values()].filter((row) => row.limit || row.final?.limit).length
    });
  }
  prepared(row, seed, trials) {
    const key = groupKey(row);
    if (!this.cache.has(key)) {
      this.cache.set(key, materialize(this.context, row, { provenance: false }).result);
    }
    const input = this.cache.get(key);
    return prepareSimulation({
      ...input,
      seed,
      trials,
      [this.context.input.own]: input[this.context.input.own].map((unit, i) => ({ ...unit, count: row.counts[i] })),
      [this.context.input.own + "Heroes"]: {
        ...input[this.context.input.own + "Heroes"],
        joiners: row.joinerIds.map((id) => ({ id }))
      }
    });
  }
  measures(wins, totals, trials) {
    const meanSelf = totals[this.context.own] / trials;
    const meanEnemy = totals[1 - this.context.own] / trials;
    return {
      evaluationTrials: trials,
      wins,
      winRate: wins / trials,
      meanSelf,
      meanEnemy,
      meanGap: meanSelf - meanEnemy,
      meanLoss: this.context.total - meanSelf
    };
  }
  defenseMeasures({ winsByRound, limited, enemySurvivorsOnFailure, defenseSurvivorsOnClear, medianSurvivorsByRound }, trials) {
    const validTrials = trials - limited;
    const clears = winsByRound.at(-1);
    const failures = validTrials - clears;
    const repelled = sum(winsByRound);
    const residual = failures - enemySurvivorsOnFailure / this.enemyTotal + defenseSurvivorsOnClear / this.context.total;
    return { evaluationTrials: trials, limit: limited, defense: {
      score: validTrials ? (repelled + residual) / validTrials : null,
      meanRepelled: validTrials ? repelled / validTrials : null,
      validTrials,
      winsByRound,
      clears,
      failures,
      medianSurvivorsByRound,
      enemyRemainingRate: failures ? enemySurvivorsOnFailure / failures / this.enemyTotal : null,
      defenseRemainingRate: clears ? defenseSurvivorsOnClear / clears / this.context.total : null
    } };
  }
  async evaluate(rows, target2, phase2, full = false) {
    const queue = [...new Set(rows.filter(Boolean))].filter((row) => full ? !row.final : row.played < target2);
    if (!queue.length) return;
    this.snapshot(phase2);
    let index = 0;
    let last = 0;
    await Promise.all(Array.from({ length: Math.min(queue.length, this.pool.length) }, async (_, worker) => {
      while (index < queue.length) {
        const row = queue[index++];
        const offset = full ? this.config.trials[2] : row.played;
        const trials = full ? target2 : target2 - offset;
        const seed = String(this.seeds[offset]);
        const { args, decorate } = this.prepared(row, seed, trials);
        const level2 = (this.maxRallies ? 3 : 1) + Number(full);
        const wire = this.maxRallies ? this.maxRallies + "\n" + args : args;
        const output = await this.pool[worker].run(wire, level2);
        this.battles += output.battles ?? trials;
        if (this.maxRallies) {
          if (full) {
            row.final = this.defenseMeasures(output, trials);
            row.finalSeed = seed;
          } else {
            if (!row.played) this.evaluated = (this.evaluated ?? 0) + 1;
            row.played += trials;
            const previous = row.defenseTotals;
            if (previous) {
              output.winsByRound = output.winsByRound.map((wins, round) => wins + previous.winsByRound[round]);
              output.limited += previous.limited;
              output.enemySurvivorsOnFailure += previous.enemySurvivorsOnFailure;
              output.defenseSurvivorsOnClear += previous.defenseSurvivorsOnClear;
            }
            row.defenseTotals = output;
            Object.assign(row, this.defenseMeasures(output, row.played));
            if (!row.coarse) row.coarse = { score: row.defense.score, meanRepelled: row.defense.meanRepelled, trials: row.played, limit: row.limit };
          }
        } else if (full) {
          const { summary, wins: winBits, totals } = output;
          delete output.wins;
          delete output.totals;
          const own = this.context.input.own;
          row.final = { ...this.measures(summary.outcomes[own].count, totals, trials), winBits, limit: summary.outcomes.limit.count };
          row.details = decorate(output);
          row.finalSeed = seed;
        } else {
          if (!row.played) this.evaluated = (this.evaluated ?? 0) + 1;
          row.played += trials;
          row.limit += output.outcomes[3];
          row.totals = row.totals.map((n, i) => n + output.totals[i]);
          Object.assign(row, this.measures(row.wins + output.outcomes[this.context.own], row.totals, row.played));
          if (!row.coarse) row.coarse = { winRate: row.winRate, trials: row.played, limit: row.limit };
        }
        if (Date.now() - last > 500) {
          last = Date.now();
          this.snapshot(phase2);
        }
      }
    }));
    if (!full) {
      this.top = queue.filter((row) => !row.limit && this.eligible(row)).sort(this.compare).slice(0, 10).map((row) => this.rowView(row));
    }
    this.snapshot(phase2);
  }
  async withPool(fn) {
    this.pool = Array.from({ length: this.concurrency }, () => new BattleProcess());
    try {
      return await fn();
    } finally {
      this.pool.forEach((process) => process.close());
    }
  }
  select(rows, count2) {
    const sorted = [...new Set(rows)].filter((row) => row && !row.limit && this.eligible(row)).sort(this.compare);
    const keep = new Set(sorted.slice(0, Math.ceil(count2 / 2)));
    const diversity = (row) => groupKey(row) + Math.sign(row.ratio[1] - row.ratio[2]);
    const seen = new Set([...keep].map(diversity));
    for (const row of sorted) {
      if (keep.size >= count2) break;
      if (!seen.has(diversity(row))) {
        keep.add(row);
        seen.add(diversity(row));
      }
    }
    for (const row of sorted) {
      if (keep.size >= count2) break;
      keep.add(row);
    }
    return [...keep];
  }
  async qualify(rows, phase2) {
    const { trials, keep } = this.config;
    await this.evaluate(rows, trials[0], phase2);
    const middle = this.select(rows, keep * 4);
    await this.evaluate(middle, trials[1], phase2);
    return this.select(middle, keep);
  }
  async run() {
    const { context, config, baseline, leaders: leaders2, joins } = this;
    const { ratios: ratios2 } = context.input.search;
    const fine = ratios2 ? ratioGrid(config.steps.at(-1)) : [baseline.ratio];
    this.gridCounts = new Set(fine.map((ratio) => ratioCounts(context, ratio)?.join(",")));
    const full = leaders2.length * joins.length * fine.length <= config.budget;
    const points3 = full ? fine : ratios2 ? ratioGrid(10) : [baseline.ratio];
    const usable = points3.filter((ratio) => !ratios2 || ratioCounts(context, ratio));
    this.invalid = points3.length - usable.length;
    if (!usable.length) throw new Error("\u5175\u7A2E\u3054\u3068\u306E\u4E0A\u9650\u5185\u306B\u53CE\u307E\u308B\u63A2\u7D22\u6BD4\u7387\u304C\u3042\u308A\u307E\u305B\u3093\u3002");
    const initial = /* @__PURE__ */ new Set();
    const insert = (l, j, r) => initial.add(this.add(this.candidate(l, j, r)));
    const firstJoin = [...baseline.joinerIds].sort();
    const baseJoin = joins.find((list4) => list4.join(",") === firstJoin.join(",")) ?? joins[0];
    if (full) {
      for (const l of leaders2) for (const j of joins) for (const r of usable) insert(l, j, r);
    } else {
      let gcd = function(a, b) {
        while (b) [a, b] = [b, a % b];
        return a;
      };
      leaders2.forEach((l) => insert(l, baseJoin, usable[0]));
      joins.forEach((j, i) => insert(leaders2[i % leaders2.length], j, usable[i % usable.length]));
      usable.forEach((r, i) => insert(leaders2[i % leaders2.length], baseJoin, r));
      const size = leaders2.length * joins.length * usable.length;
      let stride = Number(this.seeds[1] % BigInt(size)) || 1;
      while (gcd(stride, size) !== 1) stride++;
      let offset = Number(this.seeds[2] % BigInt(size));
      for (let i = 0; i < size && initial.size < config.budget; i++) {
        const l = offset % leaders2.length;
        const rest = Math.floor(offset / leaders2.length);
        insert(leaders2[l], joins[rest % joins.length], usable[Math.floor(rest / joins.length)]);
        offset = (offset + stride) % size;
      }
    }
    await this.withPool(async () => {
      let roots = await this.qualify([baseline, ...initial], "\u7C97\u3044\u6BD4\u7387\u3092\u6BD4\u8F03");
      if (!full && joins.length > 1) {
        const rows = this.expand(roots, (row) => joins.map((j) => this.candidate(row.leaderIds, j, row.ratio)));
        roots = await this.qualify(rows, "\u4E57\u308A\u82F1\u96C4\u3092\u6BD4\u8F03");
      }
      if (!full) {
        for (const step of ratios2 ? config.steps : [0]) {
          for (let round = 0; round < config.rounds; round++) {
            const before = roots.map((row) => row.key).sort().join(",");
            const label3 = step ? `\u6BD4\u7387\u3092${step}%\u523B\u307F\u3067\u6BD4\u8F03` : "\u82F1\u96C4\u3092\u5165\u308C\u66FF\u3048\u3066\u6BD4\u8F03";
            if (step) roots = await this.qualify(this.expand(roots, (row) => neighbors(row.ratio, step).map((r) => this.candidate(row.leaderIds, row.joinerIds, r))), label3);
            roots = await this.qualify(this.expand(roots, (row) => this.leaderAxes.flatMap((ids, i) => ids.map((id) => this.candidate(row.leaderIds.map((old, j) => j === i ? id : old), row.joinerIds, row.ratio)))), label3);
            if (joins.length > 1) roots = await this.qualify(this.expand(roots, (row) => joins.filter((list4) => {
              const rest = [...row.joinerIds];
              return list4.filter((id) => {
                const index = rest.indexOf(id);
                if (index < 0) return true;
                rest.splice(index, 1);
                return false;
              }).length <= 1;
            }).map((j) => this.candidate(row.leaderIds, j, row.ratio))), label3);
            if (before === roots.map((row) => row.key).sort().join(",")) break;
          }
        }
      }
      await this.finish();
    });
  }
  expand(roots, generate) {
    const rows = new Set(roots);
    const lists = roots.map(generate);
    const max = Math.max(0, ...lists.map((list4) => list4.length));
    let added = 0;
    for (let i = 0; i < max && added < this.config.budget; i++) {
      for (const list4 of lists) {
        if (!list4[i]) continue;
        const row = this.add(list4[i]);
        if (!row) continue;
        if (!rows.has(row) && !row.played) added++;
        rows.add(row);
        if (added >= this.config.budget) break;
      }
    }
    return [...rows];
  }
  async finish() {
    const [, middle, finalQual, final] = this.config.trials;
    const eligible = () => [...this.rows.values()].filter((row) => row.played && !row.limit && this.eligible(row));
    const groups = groupsOf(eligible().sort(this.compare));
    const additions = [];
    for (const group of groups) {
      if (group.length >= 5) continue;
      const root = group[0];
      const alternatives = [
        ...this.joins.map((j) => this.candidate(root.leaderIds, j, root.ratio)),
        ...(this.context.input.search.ratios ? neighbors(root.ratio, this.config.steps.at(-1)) : []).map((r) => this.candidate(root.leaderIds, root.joinerIds, r))
      ];
      const selected = new Set(group);
      for (const candidate of alternatives) {
        const row = this.add(candidate);
        if (row && this.eligible(row)) {
          selected.add(row);
          if (!row.played) additions.push(row);
        }
        if (selected.size >= 5) break;
      }
    }
    await this.evaluate(additions, this.coarse, "\u4E3B\u82F1\u96C4\u5225\u306E\u5019\u88DC\u3092\u88DC\u5145");
    await this.evaluate(groupsOf(eligible().sort(this.compare)).flatMap((group) => group.slice(0, 10)), middle, "\u4E3B\u82F1\u96C4\u5225\u306B\u8A55\u4FA1");
    const middleRows = eligible().filter((row) => row.played >= middle).sort(this.compare);
    const perGroup = groupsOf(middleRows).map((group) => group.slice(0, 5));
    const qualify = [.../* @__PURE__ */ new Set([...middleRows.slice(0, 4 * this.config.keep), ...perGroup.slice(0, 10).flat(), this.baseline])];
    await this.evaluate(qualify, finalQual, "\u6C7A\u52DD\u5019\u88DC\u3092\u9078\u629C");
    const finalists = qualify.filter((row) => !row.limit && this.eligible(row)).sort(this.compare);
    const winningGroups = groupsOf(finalists);
    const topKeys = new Set(finalists.slice(0, 20).map(groupKey));
    const comparisonGroups = new Set(winningGroups.slice(0, 10).map((group) => groupKey(group[0])));
    topKeys.forEach((key) => comparisonGroups.add(key));
    const chosen = [.../* @__PURE__ */ new Set([
      this.baseline,
      ...finalists.slice(0, 20),
      ...winningGroups.filter((g) => comparisonGroups.has(groupKey(g[0]))).flatMap((g) => g.slice(0, 5))
    ])];
    for (const group of perGroup) {
      if (!comparisonGroups.has(groupKey(group[0]))) continue;
      const count2 = chosen.filter((row) => this.eligible(row) && groupKey(row) === groupKey(group[0])).length;
      chosen.push(...group.filter((row) => !chosen.includes(row)).slice(0, Math.max(0, 5 - count2)));
    }
    await this.evaluate(chosen, finalQual, "\u6C7A\u52DD\u5019\u88DC\u3092\u63C3\u3048\u308B");
    await this.evaluate(chosen, final, "\u5225\u30B7\u30FC\u30C9\u3067\u6700\u7D42\u8A55\u4FA1", true);
    const evaluated = chosen.filter((row) => !row.limit && !row.final.limit && this.eligible(row)).map((row) => ({ ...row.final, key: row.key }));
    const ranking = this.maxRallies ? evaluated.sort(this.compare) : finalRanking(evaluated, this.context.own);
    const views = ranking.map((rank) => this.rowView(this.byId.get(rank.key), rank));
    this.top = views.slice(0, 10);
    const finalGroups = groupsOf(views).map((group) => group.slice(0, 5));
    const keys = new Set(finalGroups.map((group) => groupKey(group[0])));
    this.groups = [...finalGroups, ...perGroup.filter((group) => !keys.has(groupKey(group[0]))).map((group) => group.slice().sort(this.compare).map((row) => this.rowView(row, row)))];
    const { own } = this.context;
    for (const group of this.groups) {
      const input = this.cache.get(groupKey(group[0]));
      const battleBonuses = [own, 1 - own].map((side) => input[sides[side]].map((unit) => unit.bonuses));
      group[0] = { ...group[0], battleBonuses };
    }
    this.snapshot("\u63A2\u7D22\u5B8C\u4E86");
  }
  map(key) {
    const root = this.byId.get(key);
    if (!root?.played) return null;
    const ratios2 = this.context.input.search.ratios ? ratioGrid(this.config.steps.at(-1)) : [root.ratio];
    const points3 = ratios2.map((ratio) => {
      const spec = this.candidate(root.leaderIds, root.joinerIds, ratio);
      const row = this.rows.get(keyOf(spec));
      return { ratio, counts: spec.counts, key: row?.key ?? null, ...row?.coarse ?? {} };
    });
    return {
      key,
      step: this.config.steps.at(-1),
      fixed: !this.context.input.search.ratios,
      maxRallies: this.maxRallies,
      points: points3,
      missing: points3.filter((point) => point.counts && point.trials === void 0).length
    };
  }
  async fillMap(key) {
    const root = this.byId.get(key);
    const map = this.map(key);
    if (!map) throw new Error("\u6BD4\u7387\u30DE\u30C3\u30D7\u306E\u7DE8\u6210\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002");
    const top = this.top;
    try {
      await this.withPool(() => this.evaluate(map.points.filter((p) => p.counts && p.trials === void 0).map((p) => this.add(this.candidate(root.leaderIds, root.joinerIds, p.ratio))), this.coarse, "\u6BD4\u7387\u30DE\u30C3\u30D7\u3092\u8FFD\u52A0\u8A08\u7B97"));
    } finally {
      this.top = top;
    }
  }
  detail(key) {
    const row = this.byId.get(key);
    if (!row?.played) return null;
    const { simulation, applied, breakdown } = transferInput(this.context, row);
    simulation.seed = row.finalSeed ?? this.context.input.seed;
    simulation.trials = row.final?.evaluationTrials ?? row.played;
    return { row: this.rowView(row), simulation, applied, breakdown, result: row.details ?? null };
  }
};

// ../production/backend/optimizer-task.mjs
function startSearch(input, { onMessage, onExit }) {
  const send = (type, data, id) => onMessage({ type, data, id });
  const search = new Search(normalize(input), (data) => send("progress", data));
  let stopped = false;
  async function handle2({ type, id, key, offset, limit, filter }) {
    try {
      if (type === "cancel") {
        stopped = true;
        search.pool?.forEach((process) => process.close());
        onExit();
        return;
      }
      if (type === "groups") {
        const groups = search.groups.filter((group) => group[0].leaderIds.every((id2, index) => !filter[index] || id2 === filter[index]));
        send("reply", { groups: groups.slice(offset, offset + limit), total: groups.length }, id);
      }
      if (type === "detail") send("reply", search.detail(key), id);
      if (type === "archive") {
        const details = {};
        for (const row of search.byId.values()) {
          if (row.final) details[row.key] = search.detail(row.key);
        }
        const maps = Object.fromEntries(search.top.map((row) => [row.key, search.map(row.key)]));
        send("reply", { groups: search.groups, details, maps }, id);
      }
      if (type === "map") send("reply", search.map(key), id);
      if (type === "run" || type === "fill") {
        if (type === "run") await search.run();
        else await search.fillMap(key);
        if (!stopped) send("completed", { top: search.top, phase: "\u63A2\u7D22\u5B8C\u4E86" });
      }
    } catch (error2) {
      if (!stopped) send(id ? "replyError" : "failed", error2.message, id);
    }
  }
  handle2({ type: "run" });
  return handle2;
}

// ../production/backend/optimizer.mjs
var endpoint = "/api/optimizer";
var active = /* @__PURE__ */ new Set(["queued", "running", "mapping", "cancelling"]);
var ttl = 30 * 60 * 1e3;
var requestId = 0;
function makeOptimizerRoutes(send, read) {
  const jobs = /* @__PURE__ */ new Map();
  const purge = () => {
    for (const job of jobs.values()) {
      if (!active.has(job.status.state) && Date.now() - job.touched >= ttl) {
        job.post({ type: "cancel" });
        jobs.delete(job.id);
      }
    }
  };
  const sweep = setInterval(purge, 6e4);
  sweep.unref?.();
  function start(input) {
    const id = newId();
    const job = { id, touched: Date.now(), pending: /* @__PURE__ */ new Map(), status: {
      state: "queued",
      model: modelId(input.mode),
      configVersion: optimizerOptions.configVersion,
      phase: "\u6E96\u5099\u4E2D",
      battleCount: 0,
      candidateCount: 0,
      top: [],
      maxRallies: input.maxRallies,
      notes: [
        "\u90FD\u5E02\u30A2\u30A4\u30C6\u30E0\u306E\u5408\u6210\u306F\u66AB\u5B9A\u3067\u3059\u3002\u305D\u306E\u4ED6\u306E\u52B9\u679C\u306F\u5165\u529B\u5024\u306B\u542B\u307E\u308C\u308B\u3082\u306E\u3068\u3057\u3066\u6271\u3044\u307E\u3059\u3002",
        input.mode === "rally" ? "\u96C6\u7D50\u30FB\u99D0\u5C6F\u306E\u518D\u73FE\u7CBE\u5EA6\u306F\u5B9F\u6E2C\u78BA\u8A8D\u524D\u3067\u3059\u3002" : "\u5358\u9A0E\u306E\u63A8\u5B9A\u57FA\u790E\u5024\u306FT10\u30FBT11\u304C\u5BFE\u8C61\u3067\u3059\u3002T12\u3092\u542B\u3080\u5834\u5408\u306F\u4E21\u8ECD\u306B\u5F93\u6765\u306E\u57FA\u790E\u5024\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002"
      ]
    } };
    const fail = (error2) => {
      Object.assign(job.status, { state: "failed", error: error2 });
    };
    const onMessage = ({ type, data, id: id2 }) => {
      const status2 = job.status;
      if (type === "progress" && status2.state !== "cancelling") {
        if (status2.state === "mapping") {
          const { top, ...progress } = data;
          Object.assign(status2, progress);
        } else Object.assign(status2, data, { state: "running" });
      }
      if (type === "completed" && status2.state !== "cancelling") Object.assign(status2, data, { state: "completed" });
      if (type === "failed" && status2.state !== "cancelling") fail(data);
      const pending = job.pending.get(id2);
      if (!pending) return;
      job.pending.delete(id2);
      if (type === "replyError") pending.reject(new Error(data));
      else pending.resolve(data);
    };
    const onExit = () => {
      if (job.status.state === "cancelling") job.status.state = "cancelled";
      else if (active.has(job.status.state)) fail("\u63A2\u7D22\u30D7\u30ED\u30BB\u30B9\u304C\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002");
      for (const pending of job.pending.values()) pending.reject(new Error("\u63A2\u7D22\u30D7\u30ED\u30BB\u30B9\u304C\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002"));
      job.pending.clear();
    };
    job.post = startSearch(input, { onMessage, onError: (error2) => fail(error2.message), onExit });
    jobs.set(id, job);
    return job;
  }
  function ask(job, type, args) {
    return new Promise((resolve, reject) => {
      const id = ++requestId;
      job.pending.set(id, { resolve, reject });
      job.post({ type, id, ...args });
    });
  }
  async function route2(request3, response, url) {
    const path = url.pathname;
    const method = request3.method;
    purge();
    try {
      if (method === "POST" && path === endpoint + "/preview") {
        const { input, candidate } = await read(request3, 131072) ?? {};
        const context = normalize(input);
        let spec = originalCandidate(context);
        if (candidate) {
          const { leaderIds: leaderIds2, joinerIds: joinerIds2, ratio } = candidate;
          const { search: search2 } = context.input;
          if (!Array.isArray(leaderIds2) || leaderIds2.length !== 3 || !leaderIds2.every((id, i) => search2.leaders[i] === "fixed" ? id === spec.leaderIds[i] : search2.leaders[i].includes(id)) || !Array.isArray(joinerIds2) || (search2.joiners === "fixed" ? joinerIds2.join(",") !== spec.joinerIds.join(",") : joinerIds2.length !== search2.joiners.slots || joinerIds2.some((id) => !search2.joiners.ids.includes(id) || joinerIds2.filter((other) => other === id).length > 2))) {
            throw new InputError("\u6307\u5B9A\u7DE8\u6210\u304C\u63A2\u7D22\u7BC4\u56F2\u5916\u3067\u3059\u3002");
          }
          if (search2.ratios) {
            const step2 = settings[input.quality].steps.at(-1);
            if (!Array.isArray(ratio) || ratio.length !== 3 || ratio.some((n) => !Number.isInteger(n) || n < 0 || n % step2) || ratio.reduce((a, b) => a + b, 0) !== 100 || !ratioCounts(context, ratio)) throw new InputError("\u6BD4\u7387\u304C\u63A2\u7D22\u7BC4\u56F2\u5916\u3067\u3059\u3002");
          }
          spec = {
            leaderIds: leaderIds2,
            joinerIds: joinerIds2,
            ratio: search2.ratios ? ratio : spec.ratio,
            counts: search2.ratios ? ratioCounts(context, ratio) : spec.counts
          };
        }
        const { search } = context.input;
        const step = settings[input.quality].steps.at(-1);
        const grid = 100 / step;
        return send(response, 200, { ...materialize(context, spec), scope: {
          leaderCombinations: search.leaders.reduce((n, ids) => n * (ids === "fixed" ? 1 : ids.length), 1),
          joinerTypes: search.joiners === "fixed" ? 0 : search.joiners.ids.length,
          ratioPoints: search.ratios ? (grid + 1) * (grid + 2) / 2 : 1
        } });
      }
      if (method === "POST" && path === endpoint + "/jobs") {
        const { input } = normalize(await read(request3, 131072));
        if ([...jobs.values()].some((job3) => active.has(job3.status.state))) return send(response, 409, { error: "\u5225\u306E\u63A2\u7D22\u304C\u5B9F\u884C\u4E2D\u3067\u3059\u3002" });
        if (jobs.size >= 3) {
          const oldest = [...jobs.values()].sort((a, b) => a.touched - b.touched)[0];
          oldest.post({ type: "cancel" });
          jobs.delete(oldest.id);
        }
        const job2 = start(input);
        return send(response, 202, { jobId: job2.id, model: job2.status.model, configVersion: job2.status.configVersion });
      }
      const match = /^\/api\/optimizer\/jobs\/([\da-f-]{36})(?:\/(groups|map|candidates|archive)(?:\/(\d+))?)?$/.exec(path);
      const job = match && jobs.get(match[1]);
      if (!job) return send(response, 404, { error: "\u63A2\u7D22\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u671F\u9650\u5207\u308C\u306E\u5834\u5408\u306F\u518D\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002" });
      job.touched = Date.now();
      const action2 = match[2];
      if (method === "GET" && !action2) return send(response, 200, job.status);
      if (method === "DELETE" && !action2) {
        if (active.has(job.status.state) && job.status.state !== "cancelling") {
          job.status.state = "cancelling";
          job.post({ type: "cancel" });
        }
        return send(response, 200, job.status);
      }
      if (["failed", "cancelled", "cancelling"].includes(job.status.state)) {
        return send(response, 409, { error: "\u7D42\u4E86\u6E08\u307F\u306E\u63A2\u7D22\u3067\u3059\u3002\u518D\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002" });
      }
      if (method === "GET" && action2 === "archive") {
        if (job.status.state !== "completed") return send(response, 409, { error: "\u63A2\u7D22\u5B8C\u4E86\u5F8C\u306B\u4FDD\u5B58\u3067\u304D\u307E\u3059\u3002" });
        const snapshot = { ...job.status };
        const archive = await ask(job, "archive", {});
        return send(response, 200, { snapshot, ...archive });
      }
      if (method === "GET" && action2 === "groups") {
        const offset = Math.max(0, Math.trunc(Number(url.searchParams.get("offset"))) || 0);
        const limit = Math.min(50, Math.max(1, Math.trunc(Number(url.searchParams.get("limit"))) || 20));
        const filter = ["infantry", "lancer", "marksman"].map((type) => url.searchParams.get(type));
        return send(response, 200, await ask(job, "groups", { offset, limit, filter }));
      }
      if (method === "GET" && (action2 === "candidates" || action2 === "map")) {
        const data = await ask(job, action2 === "map" ? "map" : "detail", { key: Number(match[3] ?? url.searchParams.get("key")) });
        return data ? send(response, 200, data) : send(response, 404, { error: "\u7DE8\u6210\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002" });
      }
      if (method === "POST" && action2 === "map") {
        if (job.status.state !== "completed" || [...jobs.values()].some((job2) => active.has(job2.status.state))) {
          return send(response, 409, { error: "\u63A2\u7D22\u304C\u7D42\u308F\u3063\u3066\u304B\u3089\u8FFD\u52A0\u8A08\u7B97\u3057\u3066\u304F\u3060\u3055\u3044\u3002" });
        }
        const { key } = await read(request3) ?? {};
        const map = await ask(job, "map", { key });
        if (!map) return send(response, 404, { error: "\u7DE8\u6210\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002" });
        if (map.missing) {
          job.status.state = "mapping";
          job.post({ type: "fill", key });
        }
        return send(response, 202, job.status);
      }
      return send(response, 404, { error: "\u6307\u5B9A\u3055\u308C\u305F\u64CD\u4F5C\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002" });
    } catch (error2) {
      if (error2 instanceof InputError) return send(response, 400, { error: error2.message, fields: [error2.field].filter(Boolean) });
      console.error(error2);
      return send(response, 500, { error: "\u63A2\u7D22\u306E\u51E6\u7406\u3092\u5B8C\u4E86\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002" });
    }
  }
  route2.close = () => {
    clearInterval(sweep);
    for (const job of jobs.values()) job.post({ type: "cancel" });
  };
  return route2;
}

// ../mobile/optimizer-api.js
var route = makeOptimizerRoutes(
  (_, status2, data) => ({ status: status2, data }),
  (request3) => JSON.parse(request3.body)
);
async function request(path, { method = "GET", body, signal } = {}) {
  signal?.throwIfAborted();
  const url = new URL(path, "https://localhost");
  const { status: status2, data } = await route({ method, body }, null, url);
  signal?.throwIfAborted();
  if (status2 >= 400) throw new Error(data.error);
  return JSON.parse(JSON.stringify(data));
}

// ../production/frontend/heroes.js
var select = (id) => document.getElementById(id);
var types3 = ["infantry", "lancer", "marksman"];
var troops = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var weaponStatNames = ["\u653B\u6483\u529B", "\u9632\u5FA1\u529B", "\u6BBA\u50B7\u529B", "HP"];
var states = [];
function node(tag, text = "", className = "") {
  const element2 = document.createElement(tag);
  element2.textContent = text;
  element2.className = className;
  return element2;
}
function labelFor(text, input) {
  const label3 = node("label", text);
  label3.append(input);
  return label3;
}
function makeLeader(box, catalog, byId, index, side, clearPreset) {
  const field = node("div", "", "hero-leader");
  const picker = node("select");
  picker.add(new Option("\u306A\u3057", ""));
  for (const hero of catalog.filter((hero2) => hero2.rarity === "SSR" && hero2.type === types3[index])) {
    picker.add(new Option(`S${hero.generation}: ${hero.name}`, hero.id));
  }
  const slots = node("div", "", "hero-levels");
  field.append(labelFor(`${troops[index]}\u306E\u82F1\u96C4`, picker), slots);
  box.append(field);
  const state = { picker, weapon: null, treatment: null, syncWeapon: null };
  function update() {
    const hero = byId.get(picker.value);
    slots.replaceChildren();
    state.weapon = null;
    state.treatment = null;
    state.syncWeapon = null;
    if (hero?.weapon?.mode !== (side === 0 ? "rally" : "garrison")) return;
    state.treatment = node("select", "", "weapon-treatment");
    state.treatment.add(new Option("\u9069\u7528\u3092\u6307\u5B9A\u3057\u306A\u3044", "off"));
    const statName = hero.weapon.stat === null ? "\u4E0E\u30C0\u30E1\u30FC\u30B8" : weaponStatNames[hero.weapon.stat];
    if (hero.weapon.stat !== null) state.treatment.add(new Option("\u5165\u529B\uFF05\u306B\u53CD\u6620\u6E08\u307F", "included"));
    state.treatment.add(new Option("\u5165\u529B\uFF05\u3068\u5225\u306B\u8A08\u7B97", "separate"));
    state.weapon = node("select", "", "weapon-rank");
    state.weapon.required = true;
    state.weapon.add(new Option("\u6BB5\u968E\u3092\u9078\u629E", ""));
    hero.weapon.values.forEach((rate3, index2) => {
      const rank = index2 + 1;
      state.weapon.add(new Option(`${rank}\uFF08${statName} +${rate3}%\uFF09`, rank));
    });
    const wrapper = node("div", "", "weapon-controls");
    const scope = side === 0 ? "\u96C6\u7D50" : "\u99D0\u5C6F";
    const rankLabel = labelFor("\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u6BB5\u968E", state.weapon);
    wrapper.append(labelFor(`\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u300C${hero.weapon.name}\u300D\uFF08${scope}\u30FB${statName}\uFF09`, state.treatment), rankLabel);
    state.syncWeapon = () => {
      wrapper.hidden = select("mode").value !== "rally";
      state.treatment.disabled = wrapper.hidden;
      rankLabel.hidden = wrapper.hidden || state.treatment.value === "off";
      state.weapon.disabled = rankLabel.hidden;
    };
    state.treatment.addEventListener("input", state.syncWeapon);
    state.syncWeapon();
    slots.append(wrapper);
  }
  state.set = (id) => {
    if (picker.value === id) return;
    picker.value = id;
    update();
  };
  picker.addEventListener("change", () => {
    clearPreset();
    update();
  });
  return state;
}
function joinerChoices(pool, position) {
  const choices = node("details", "", "joiner-picker");
  const line = node("summary", "", "joiner-choice");
  const menu = node("div", "", "joiner-menu");
  const none = { id: "", name: "\u306A\u3057", effect: "" };
  const state = { element: choices, id: "", set(id) {
    const item = pool.find((choice) => choice.id === id) ?? none;
    state.id = item.id;
    line.replaceChildren(node("span", item.name), node("span", item.effect));
  } };
  for (const item of [none, ...pool]) {
    const option = node("button", "", "joiner-choice");
    option.type = "button";
    option.append(node("span", item.name), node("span", item.effect));
    option.addEventListener("click", () => {
      state.set(item.id);
      choices.open = false;
      line.focus();
      choices.dispatchEvent(new Event("input", { bubbles: true }));
    });
    menu.append(option);
  }
  line.append(node("span", none.name), node("span"));
  line.setAttribute("aria-label", `\u4E57\u308A\u82F1\u96C4 ${position}`);
  choices.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && choices.open) {
      event.preventDefault();
      choices.open = false;
      line.focus();
    }
  });
  choices.addEventListener("toggle", () => {
    if (!choices.open) return;
    for (const other of document.querySelectorAll(".joiner-picker[open]")) {
      if (other !== choices) other.open = false;
    }
  });
  choices.append(line, menu);
  return state;
}
var presetSources = {
  guide: ["Whiteout Guide Notes", "https://blog.astris.kr/en/posts/2dc448e2-5fb3-4356-85d6-fe8aa7999e44"],
  guru: ["WoS Guru", "https://wosguru.com/heroes"]
};
function recommendedPresets(presets, role2) {
  return presets.flatMap((item) => {
    const { generation } = item;
    const standard = {
      style: "\u6DF7\u6210",
      heroes: item[role2],
      source: "standard"
    };
    return [standard, ...item.variants[role2]].map((variant, index) => ({
      ...variant,
      generation,
      id: index ? `${generation}-${index}` : String(generation)
    }));
  });
}
function populatePresets(picker, presets, role2, byId) {
  picker.replaceChildren(new Option("\u624B\u52D5", ""));
  const groups = /* @__PURE__ */ new Map();
  const available = /* @__PURE__ */ new Map();
  for (const item of recommendedPresets(presets, role2)) {
    if (!item.heroes.every((id) => byId.has(id))) continue;
    if (!groups.has(item.generation)) {
      const group = node("optgroup");
      group.label = `S${item.generation}`;
      groups.set(item.generation, group);
      picker.append(group);
    }
    const names = item.heroes.map((hero) => byId.get(hero).name).join("\u30FB");
    groups.get(item.generation).append(new Option(`S${item.generation}: ${names}\uFF08${item.style}\uFF09`, item.id));
    available.set(item.id, item);
  }
  return available;
}
function makeHeroSettings(catalog, joiners4, presets) {
  const byId = new Map(catalog.map((hero) => [hero.id, hero]));
  ["\u653B\u6483\u5074", "\u9632\u885B\u5074"].forEach((name, side) => {
    const role2 = side === 0 ? "attack" : "defense";
    const box = node("section", "", "hero-side");
    box.append(node("h3", name));
    const preset = node("select", "", "hero-preset");
    const available = populatePresets(preset, presets, role2, byId);
    const presetNote = node("p", "", "note hero-preset-note");
    presetNote.hidden = true;
    box.append(labelFor("\u4E16\u4EE3\u5225\u304A\u3059\u3059\u3081\u7DE8\u6210", preset), presetNote);
    function clearPreset() {
      preset.value = "";
      presetNote.hidden = true;
    }
    const leaders2 = troops.map((_, i) => makeLeader(box, catalog, byId, i, side, clearPreset));
    preset.addEventListener("change", () => {
      const item = available.get(preset.value);
      if (!item) return clearPreset();
      leaders2.forEach((leader, i) => leader.set(item.heroes[i]));
      const source2 = node("a");
      const [sourceName, sourceUrl] = item.source === "standard" ? ["\u30A2\u30EB\u30C6\u30DE\uFF08\u82F1\u96C4\u7DE8\u6210\uFF09", `https://altema.jp/whiteoutsurvival/dai${item.generation}sedai`] : presetSources[item.source];
      source2.href = sourceUrl;
      source2.target = "_blank";
      source2.rel = "noopener";
      source2.textContent = sourceName;
      presetNote.replaceChildren(source2);
      if (item.ratios) presetNote.prepend(`\u51FA\u5178\u306E\u6BD4\u7387\uFF08\u53C2\u8003\uFF09 \u76FE\uFF0F\u69CD\uFF0F\u5F13 ${item.ratios.join("\uFF0F")}% \xB7 `);
      presetNote.hidden = false;
    });
    const addStats = node("input");
    addStats.type = "checkbox";
    const statsLabel = labelFor("\u82F1\u96C4\u306E\u6700\u5927\u653B\u6483\u30FB\u9632\u5FA1\u3092\u52A0\u7B97", addStats);
    statsLabel.className = "hero-toggle";
    box.append(statsLabel, node("p", "\u5165\u529B\u3057\u305F\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306B\u82F1\u96C4\u306E\u52B9\u679C\u304C\u542B\u307E\u308C\u3066\u3044\u306A\u3044\u5834\u5408\u306B\u9078\u3073\u307E\u3059\u3002", "note"));
    const weaponNote = node("p", "\u6226\u95D8\u30E1\u30FC\u30EB\u306E\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306B\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306E\u52B9\u679C\u304C\u542B\u307E\u308C\u308B\u5834\u5408\u306F\u300C\u5165\u529B\uFF05\u306B\u53CD\u6620\u6E08\u307F\u300D\u3092\u9078\u3073\u307E\u3059\u3002", "note");
    weaponNote.hidden = true;
    box.append(weaponNote);
    const panel = node("fieldset", "", "joiner-panel");
    panel.append(node("legend", "\u4E57\u308A\u82F1\u96C4\uFF08\u53C2\u52A0\u9806\uFF09"), node("p", "\u7B2C1\u9060\u5F81\u30B9\u30AD\u30EB\u3092\u6700\u59274\u4EF6\u63A1\u7528\u3057\u307E\u3059\u3002", "note"));
    const joins = [];
    const addButton = node("button", "\u5019\u88DC\u3092\u8FFD\u52A0", "add-joiner");
    addButton.type = "button";
    const add = () => {
      const choice = joinerChoices(joiners4, joins.length + 1);
      joins.push(choice);
      panel.insertBefore(choice.element, addButton);
      addButton.disabled = joins.length >= 20;
    };
    panel.append(addButton);
    addButton.addEventListener("click", add);
    for (let i = 0; i < 4; i++) add();
    box.append(panel);
    select("hero-sides").append(box);
    states.push({ leaders: leaders2, addStats, joins, panel, add, weaponNote, preset, presetNote, addButton });
  });
}
function syncHeroMode() {
  const rally = select("mode").value === "rally";
  if (rally) select("hero-config").open = true;
  for (const state of states) {
    state.panel.hidden = !rally;
    state.weaponNote.hidden = !rally;
    for (const leader of state.leaders) {
      leader.syncWeapon?.();
    }
  }
}
function heroInput(index, mode) {
  const settings2 = states[index];
  return {
    leaders: settings2.leaders.filter((state) => state.picker.value).map((state) => {
      const treatment = mode === "rally" ? state.treatment?.value : "off";
      return treatment && treatment !== "off" ? { id: state.picker.value, weapon: Number(state.weapon.value), weaponStats: treatment } : { id: state.picker.value };
    }),
    addHeroStats: settings2.addStats.checked,
    joiners: mode === "rally" ? settings2.joins.filter((state) => state.id).map((state) => ({ id: state.id })) : []
  };
}
function setHeroInput(side, settings2, catalog) {
  const state = states[side];
  const byType = new Map(settings2.leaders.map((slot) => [catalog.find((hero) => hero.id === slot.id)?.type, slot]));
  state.leaders.forEach((leader, i) => {
    const slot = byType.get(types3[i]);
    leader.set(slot?.id ?? "");
    if (leader.treatment) {
      leader.treatment.value = slot?.weaponStats ?? "off";
      leader.weapon.value = slot?.weapon ?? "";
      leader.syncWeapon();
    }
  });
  state.addStats.checked = settings2.addHeroStats;
  while (state.joins.length < settings2.joiners.length) state.add();
  state.joins.forEach((joiner, i) => joiner.set(settings2.joiners[i]?.id));
  const preset = state.panel.parentElement.querySelector(".hero-preset");
  preset.value = "";
  state.panel.parentElement.querySelector(".hero-preset-note").hidden = true;
}
function heroDraft(index) {
  const { leaders: leaders2, joins, preset, addStats } = states[index];
  return {
    leaders: leaders2.map((item) => [item.picker.value, item.treatment?.value, item.weapon?.value]),
    joins: joins.map((item) => item.id),
    preset: preset.value,
    stats: addStats.checked
  };
}
function restoreHeroDraft(index, saved) {
  const state = states[index];
  state.preset.value = saved.preset;
  state.preset.dispatchEvent(new Event("change"));
  state.addStats.checked = saved.stats;
  state.leaders.forEach((leader, i) => {
    const [id, treatment, rank] = saved.leaders[i];
    leader.set(id);
    if (leader.treatment) {
      leader.treatment.value = treatment;
      leader.weapon.value = rank;
      leader.syncWeapon();
    }
  });
  while (state.joins.length > saved.joins.length) state.joins.pop().element.remove();
  state.addButton.disabled = state.joins.length >= 20;
  state.joins.forEach((item, i) => item.set(saved.joins[i]));
}

// ../production/frontend/workflow.js
var figures = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 2 });
var format = (value) => Number.isFinite(value) ? figures.format(value) : "\u2014";
function element(tag, text = "", className = "") {
  const node3 = document.createElement(tag);
  node3.className = className;
  node3.textContent = text;
  return node3;
}
function action(text, listener, className = "secondary") {
  const button2 = element("button", text, className);
  button2.type = "button";
  button2.addEventListener("click", listener);
  return button2;
}
function statTable(units, caption = "") {
  const table3 = element("table", "", "summary-stats");
  if (caption) table3.createCaption().textContent = caption;
  const head = table3.createTHead().insertRow();
  for (const title of ["\u5175\u7A2E", "\u653B\u6483", "\u9632\u5FA1", "\u6BBA\u50B7", "HP"]) {
    const cell = element("th", title);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table3.createTBody();
  units.forEach(({ bonuses }, index) => {
    const row = body.insertRow();
    const name = element("th", ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"][index]);
    name.scope = "row";
    row.append(name);
    bonuses.forEach((value) => {
      row.insertCell().textContent = Number.isFinite(value) ? format(value) + "%" : "\u2014";
    });
  });
  return table3;
}
function teamCard(title, role2, input, extra, status2, onEdit, showStats) {
  const { units, heroes: heroes4, joins } = input;
  const count2 = units.reduce((sum2, unit) => sum2 + unit.count, 0);
  const card = element("article", "", "team-summary");
  const header = element("header", "", "team-summary-head");
  const heading2 = element("h3", title);
  if (role2) heading2.append(element("small", role2));
  const indicator = element("span", status2 === "confirmed" ? "\u78BA\u8A8D\u6E08\u307F" : "\u8981\u78BA\u8A8D", "workflow-state");
  indicator.dataset.state = status2;
  header.append(heading2);
  if (status2) header.append(indicator);
  const totals = element("div", "", "team-metrics");
  const ratios2 = (input.ratios ?? units.map((unit) => count2 ? 100 * unit.count / count2 : 0)).map(format).join(" / ");
  for (const [label3, value] of [["\u7DCF\u5175\u58EB\u6570", format(count2)], ["\u76FE\uFF0F\u69CD\uFF0F\u5F13\uFF08%\uFF09", ratios2]]) {
    const block = element("div");
    block.append(element("span", label3), element("strong", value));
    totals.append(block);
  }
  const fields = element("dl", "", "team-fields");
  const profile = units.map((unit) => unit.profile.replace("-", " / "));
  const joining = [...new Set(joins)].map((name) => {
    const quantity = joins.filter((candidate) => candidate === name).length;
    return name + (quantity > 1 ? "\xD7" + quantity : "");
  }).join("\u3001");
  const rows = [
    ["\u4E3B\u82F1\u96C4", heroes4.join(" / ")],
    ...input.rally ? [["\u4E57\u308A\u82F1\u96C4", joining || "\u306A\u3057"]] : [],
    ["\u5175\u58EB", new Set(profile).size === 1 ? profile[0] : profile.join(" / ")],
    ["\u5175\u7A2E\u5225\u4EBA\u6570", units.map((unit) => format(unit.count)).join(" / ")],
    ...extra
  ];
  for (const [label3, value] of rows) {
    const row = element("div");
    row.append(element("dt", label3), element("dd", value));
    fields.append(row);
  }
  card.append(header, totals, fields);
  if (showStats) card.append(statTable(units, "\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9"));
  if (onEdit) card.append(action(status2 === "confirmed" ? "\u90E8\u968A\u6761\u4EF6\u3092\u7DE8\u96C6" : "\u90E8\u968A\u6761\u4EF6\u3092\u78BA\u8A8D", onEdit));
  return card;
}
function scrollToResults(panel) {
  if (!panel.getClientRects().length) {
    panel.dataset.scrollPending = "";
    return;
  }
  delete panel.dataset.scrollPending;
  const tab = panel.closest(".show-report")?.querySelector(".battle-tabs [aria-selected=true]");
  if (tab?.getClientRects().length) {
    tab.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  const title = panel.querySelector(".panel-title");
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
  panel.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}
function setupPages(workspace, results2, navigate) {
  const pages = workspace.querySelectorAll(".battle-tabs button");
  const [inputTab, resultTab] = pages;
  function showPage(report) {
    resultTab.disabled = results2.hidden;
    workspace.classList.toggle("show-report", report);
    const current = report ? resultTab : inputTab;
    for (const tab of pages) {
      tab.setAttribute("aria-selected", tab === current);
      tab.tabIndex = tab === current ? 0 : -1;
    }
    if (report) return scrollToResults(results2);
    delete results2.dataset.scrollPending;
    if (!workspace.hidden) {
      inputTab.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  pages.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.getAttribute("aria-selected") === "true") return;
      const change = () => showPage(tab === resultTab);
      if (tab === resultTab) navigate(tab.textContent, change);
      else change();
    });
    tab.addEventListener("keydown", (event) => {
      const other = tab === inputTab ? resultTab : inputTab;
      const next = { ArrowLeft: other, ArrowRight: other, Home: inputTab, End: resultTab }[event.key];
      if (!next) return;
      event.preventDefault();
      next.click();
    });
  });
  return showPage;
}
function workflow(form2, inputs, { title, steps, read, editor, render: render2, start, mainAction, busyLabel, onRefresh }) {
  const confirmed = /* @__PURE__ */ new Map();
  const frame = element("div", "", "workflow");
  const content = element("div", "", "workflow-content");
  const results2 = form2.parentElement.querySelector(".results");
  const sidebar = element("aside", "", "workflow-sidebar");
  sidebar.setAttribute("aria-label", "\u8A2D\u5B9A\u306E\u9032\u6357");
  const progress = element("output");
  const sidebarHead = element("header", "", "workflow-sidebar-head");
  sidebarHead.append(element("h3", "\u8A2D\u5B9A\u306E\u9032\u6357"), progress);
  const bar = element("progress");
  bar.max = steps.filter((step) => step.value).length;
  bar.setAttribute("aria-label", "\u78BA\u8A8D\u6E08\u307F\u306E\u8A2D\u5B9A\u6570");
  const list4 = element("div", "", "workflow-steps");
  sidebar.append(sidebarHead, bar, list4);
  const main = element("div", "", "workflow-main");
  const top = element("header", "", "workflow-head");
  const heading2 = element("h2", title);
  top.append(heading2);
  if (mainAction) top.append(mainAction);
  const summary = element("div", "", "workflow-summary");
  const footer = element("div", "", "workflow-footer");
  const actions = element("div", "", "workflow-actions");
  const dock = element("div", "", "battle-action");
  const startLabel = start.textContent;
  dock.append(start);
  actions.append(dock);
  footer.append(actions);
  const feedback = element("div", "", "workflow-feedback");
  main.append(top, summary, footer, feedback);
  const backdrop = element("div", "", "workflow-backdrop");
  backdrop.hidden = true;
  backdrop.setAttribute("aria-hidden", "true");
  const drawer = element("section", "", "workflow-drawer");
  drawer.id = form2.id + "-drawer";
  drawer.hidden = true;
  drawer.setAttribute("role", "dialog");
  const drawerHeader = element("header", "", "workflow-drawer-head");
  const drawerTitle = element("h2");
  drawerTitle.id = drawer.id + "-title";
  drawerTitle.tabIndex = -1;
  drawer.setAttribute("aria-labelledby", drawerTitle.id);
  const close = action("\xD7", () => dismiss(), "drawer-close");
  close.setAttribute("aria-label", "\u8A2D\u5B9A\u3092\u9589\u3058\u308B");
  drawerHeader.append(drawerTitle, close);
  const body = element("div", "", "workflow-drawer-body");
  const drawerFooter = element("footer", "", "workflow-drawer-foot");
  const validation = element("p", "", "workflow-pending");
  validation.setAttribute("role", "alert");
  const confirm = action("\u3053\u306E\u6761\u4EF6\u3092\u78BA\u5B9A", () => confirmStep(), "primary");
  drawerFooter.append(validation, confirm);
  drawer.append(drawerHeader, body, drawerFooter);
  form2.before(frame);
  frame.append(sidebar, content);
  content.append(form2, results2);
  inputs.append(main, backdrop, drawer);
  form2.classList.add("workflow-form");
  let active2 = null;
  let origin = null;
  let busy = false;
  let ready = false;
  const mobile = matchMedia("(max-width: 760px)");
  let baseline, nextStep, guiding = false;
  let exitDraft;
  start.addEventListener("click", (event) => {
    if (!nextStep) return;
    event.preventDefault();
    open(nextStep.id, start, true, { guide: true });
  });
  const editable = steps.filter((step) => step.value);
  const byId = new Map(steps.map((step) => [step.id, step]));
  const controls = /* @__PURE__ */ new Map();
  for (const step of steps) {
    const section = element("div", "", "workflow-editor");
    section.hidden = true;
    section.append(...step.nodes);
    body.append(section);
    step.section = section;
    if (step.shortcut) continue;
    const icon = element("span", "", "step-indicator");
    icon.setAttribute("aria-hidden", "true");
    const text = element("span", step.label, "step-name");
    const status2 = element("small");
    const button2 = action("", (event) => open(step.id, event.currentTarget), "workflow-step");
    button2.append(icon, text, status2);
    button2.setAttribute("aria-controls", drawer.id);
    const label3 = element("span", "", "step-label");
    label3.append(text, status2);
    button2.append(label3);
    controls.set(step.id, { button: button2, status: status2 });
    list4.append(button2);
  }
  const snapshot = (value) => JSON.stringify(value);
  const draft = () => snapshot([read(), editor(), [...confirmed.keys()]]);
  let lastRun;
  function completed() {
    lastRun = draft();
  }
  function navigate(label3, proceed) {
    if (!active2 && (busy || draft() === lastRun)) return proceed();
    const dialog = element("dialog", "", "discard-dialog navigation-dialog");
    const question = "\u300C" + label3 + "\u300D\u306B\u5207\u308A\u66FF\u3048\u307E\u3059\u304B\uFF1F";
    dialog.setAttribute("aria-label", question);
    const close2 = () => {
      dialog.close();
      dialog.remove();
    };
    dialog.append(
      element("h3", question),
      element("p", "\u623B\u308B\u3068\u3001\u5165\u529B\u306E\u7D9A\u304D\u304B\u3089\u518D\u958B\u3067\u304D\u307E\u3059\u3002"),
      action("\u5165\u529B\u3092\u7D9A\u3051\u308B", close2),
      action("\u5207\u308A\u66FF\u3048\u308B", () => {
        close2();
        proceed();
      }, "primary")
    );
    dialog.addEventListener("cancel", close2, { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }
  function state(step, input) {
    if (!confirmed.has(step.id)) return "review";
    return confirmed.get(step.id) === snapshot(step.value(input)) ? "confirmed" : "review";
  }
  function capture(step, input) {
    const value = step.value(input);
    confirmed.set(step.id, snapshot(value));
  }
  function review(ids) {
    ids.forEach((id) => confirmed.delete(id));
    refresh();
  }
  function refresh() {
    const input = read();
    const waiting = editable.filter((step) => state(step, input) !== "confirmed");
    ready = waiting.length === 0;
    for (const [id, { button: button2, status: status2 }] of controls) {
      const step = byId.get(id);
      const condition = state(step, input);
      button2.dataset.state = condition;
      button2.setAttribute("aria-expanded", active2?.id === id);
      if (active2?.id === id) button2.setAttribute("aria-current", "step");
      else button2.removeAttribute("aria-current");
      status2.textContent = condition === "confirmed" ? "\u78BA\u8A8D\u6E08\u307F" : "\u8981\u78BA\u8A8D";
    }
    const done = editable.length - waiting.length;
    bar.value = done;
    progress.textContent = done + " / " + editable.length + " \u78BA\u8A8D\u6E08\u307F";
    nextStep = waiting[0];
    start.textContent = busy ? busyLabel(input) : nextStep ? nextStep.label + "\u3092\u78BA\u8A8D" : startLabel;
    start.disabled = busy;
    render2(summary, {
      value(id) {
        return byId.get(id).value(input);
      },
      state(id) {
        return state(byId.get(id), input);
      },
      open
    });
    onRefresh?.(input, ready, busy);
  }
  function setInert() {
    main.inert = results2.inert = Boolean(active2);
    sidebar.inert = Boolean(active2);
    const tabs = form2.closest("[role=tabpanel]").querySelector(".battle-tabs");
    if (tabs) tabs.inert = Boolean(active2);
  }
  function open(id, anchor = controls.get(id)?.button, focus = true, options4 = {}) {
    if (active2 && id !== active2.id) {
      if (exitDraft) return dismiss();
      return leave(() => show(id, anchor, focus, options4), id);
    }
    show(id, anchor, focus, options4);
  }
  function show(id, anchor, focus, options4) {
    const step = byId.get(id);
    if (!step || busy) return;
    const switched = active2 && active2 !== step;
    active2 = step;
    origin = anchor;
    guiding = Boolean(options4.guide);
    exitDraft = options4.exit;
    baseline = step.save?.();
    confirm.textContent = step.label + "\u3092\u78BA\u5B9A";
    step.enter?.(options4, (other) => state(byId.get(other), read()));
    drawer.dataset.step = step.id;
    drawerTitle.textContent = step.label;
    validation.textContent = "";
    confirm.hidden = !step.value;
    steps.forEach((item) => {
      item.section.hidden = item !== step;
    });
    drawer.hidden = false;
    backdrop.hidden = false;
    setInert();
    body.scrollTop = 0;
    if (switched && !mobile.matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      step.section.animate(
        [{ opacity: 0.4, transform: "translateX(8px)" }, { opacity: 1, transform: "translateX(0)" }],
        { duration: 170, easing: "cubic-bezier(.2,0,0,1)" }
      );
    }
    if (focus) drawerTitle.focus({ preventScroll: true });
    for (const [key, item] of controls) item.button.setAttribute("aria-expanded", key === id);
    if (options4.field) focusField(options4.field);
  }
  function leave(proceed, destination) {
    if (!active2?.save) return proceed();
    if (snapshot(baseline) === snapshot(active2.save())) return proceed();
    const other = byId.get(destination);
    askDiscard(active2.label, () => {
      active2.restore(baseline);
      proceed();
    }, other?.army && active2.army ? () => confirmStep(destination) : null);
  }
  function dismiss(options4 = {}) {
    leave(() => finish(options4));
  }
  function finish({ restore = true, committed = false } = {}) {
    if (!active2) return;
    const fallback = controls.get(active2.id)?.button;
    const anchor = origin;
    const exit = exitDraft;
    exitDraft = null;
    active2 = null;
    drawer.hidden = true;
    backdrop.hidden = true;
    setInert();
    refresh();
    const equivalent = anchor?.dataset.openKey && summary.querySelector('[data-open-key="' + anchor.dataset.openKey + '"]');
    if (restore) (equivalent || (anchor?.isConnected ? anchor : fallback))?.focus({ preventScroll: true });
    exit?.(committed);
  }
  function reveal(field) {
    for (let parent = field.parentElement; parent && parent !== form2; parent = parent.parentElement) {
      if (parent instanceof HTMLDetailsElement) parent.open = true;
    }
  }
  function focusField(field) {
    reveal(field);
    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: "center" });
  }
  function confirmStep(destination) {
    if (!active2?.value || busy) return;
    const invalid = [...active2.section.querySelectorAll("input,select,textarea")].find((field) => field.willValidate && !field.validity.valid);
    const error2 = active2.validate?.(read());
    if (error2 || invalid) {
      const field = error2?.field ?? invalid;
      validation.textContent = error2?.message ?? error2 ?? invalid.validationMessage;
      if (field) focusField(field);
      return;
    }
    active2.commit?.(baseline);
    const input = read();
    capture(active2, input);
    if (destination) return show(destination, origin, true, {});
    const after = editable.indexOf(active2) + 1;
    const next = [...editable.slice(after), ...editable.slice(0, after)].find((step) => state(step, input) !== "confirmed");
    if (next && guiding) show(next.id, start, true, { guide: true });
    else finish({ committed: true });
  }
  function changed() {
    validation.textContent = "";
  }
  function setBusy(value) {
    busy = value;
    for (const { button: button2 } of controls.values()) button2.disabled = busy;
    refresh();
  }
  form2.addEventListener("invalid", (event) => {
    const step = steps.find((item) => item.section.contains(event.target));
    if (!step) return;
    if (!active2) open(step.id, void 0, false);
    reveal(event.target);
  }, true);
  form2.addEventListener("submit", (event) => {
    if (!ready || busy || active2) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (active2?.value) confirmStep();
    }
  }, true);
  form2.addEventListener("input", () => queueMicrotask(changed));
  form2.addEventListener("change", () => queueMicrotask(changed));
  backdrop.addEventListener("click", () => dismiss());
  document.addEventListener("keydown", (event) => {
    if (!active2 || form2.closest("[hidden]") || document.querySelector("dialog[open]")) return;
    if (event.key === "Escape" && !event.defaultPrevented) {
      event.preventDefault();
      dismiss();
    }
  });
  swipeDown(drawerHeader, dismiss);
  let touch;
  drawer.addEventListener("touchstart", (event) => {
    const { clientX, clientY } = event.touches[0];
    touch = clientX < 24 && event.touches.length === 1 ? [clientX, clientY] : null;
  }, { passive: true });
  drawer.addEventListener("touchend", (event) => {
    const { clientX, clientY } = event.changedTouches[0];
    if (touch && clientX - touch[0] > 80 && Math.abs(clientY - touch[1]) < 50) dismiss();
    touch = null;
  });
  refresh();
  completed();
  return {
    navigate,
    completed,
    showPage: setupPages(frame.parentElement, results2, navigate),
    get editing() {
      return Boolean(active2);
    },
    accept(id) {
      capture(byId.get(id), read());
      refresh();
    },
    open,
    close: dismiss,
    review,
    refresh,
    setBusy,
    actions,
    feedback,
    setMainAction(button2) {
      top.append(button2);
    }
  };
}
function askDiscard(label3, discard, commit) {
  const dialog = element("dialog", "", "discard-dialog");
  dialog.setAttribute("aria-label", label3 + "\u306E\u5909\u66F4");
  const choose = (text, callback, style) => action(text, () => {
    dialog.close();
    callback?.();
  }, style);
  dialog.append(element("h3", label3 + "\u306E\u5909\u66F4\u3092\u3069\u3046\u3057\u307E\u3059\u304B\uFF1F"));
  if (commit) dialog.append(choose(label3 + "\u3092\u78BA\u5B9A\u3057\u3066\u5207\u308A\u66FF\u3048\u308B", commit, "primary"));
  dialog.append(
    choose(commit ? "\u5909\u66F4\u3092\u7834\u68C4\u3057\u3066\u5207\u308A\u66FF\u3048\u308B" : "\u5909\u66F4\u3092\u7834\u68C4", discard, "secondary discard"),
    choose("\u7DE8\u96C6\u3092\u7D9A\u3051\u308B")
  );
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
function swipeDown(header, dismiss) {
  let start;
  header.addEventListener("touchstart", (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  header.addEventListener("touchend", (event) => {
    const end = event.changedTouches[0];
    if (start && end.clientY - start.clientY > 64 && Math.abs(end.clientX - start.clientX) < 50) dismiss();
    start = null;
  });
}

// ../production/frontend/battle-editor.js
var troops2 = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var attributes = ["\u653B\u6483", "\u9632\u5FA1", "\u6BBA\u50B7", "HP"];
function ratioFields(fields, side, adjust, onChange) {
  let values, original, beforeEdit, total2, lastIndex;
  const live = element("p", "", "adjustment");
  live.setAttribute("role", "status");
  const rows = fields.map((field, i) => {
    const row = element("div", "", "ratio-line");
    const name = element("strong", troops2[i]);
    const count2 = element("small");
    const label3 = side + "\u306E" + troops2[i] + "\u6BD4\u7387";
    field.setAttribute("aria-label", label3 + "\uFF08%\uFF09");
    field.inputMode = "decimal";
    const step = (amount) => {
      const button2 = action(amount > 0 ? "\uFF0B" : "\u2212", () => {
        set(i, values[i] + amount);
        announce(i);
      });
      button2.setAttribute("aria-label", label3 + "\u30921\u30DD\u30A4\u30F3\u30C8" + (amount > 0 ? "\u5897\u3084\u3059" : "\u6E1B\u3089\u3059"));
      return button2;
    };
    const less = step(-1), more = step(1);
    field.closest("label").replaceWith(row);
    row.append(name, less, field, element("span", "%"), more, count2);
    field.addEventListener("focus", () => {
      beforeEdit = values;
    });
    field.addEventListener("input", () => {
      if (Number.isFinite(field.valueAsNumber)) set(i, field.valueAsNumber, true);
    });
    field.addEventListener("blur", () => {
      beforeEdit = void 0;
      if (!Number.isFinite(field.valueAsNumber)) return;
      const corrected = field.valueAsNumber !== values[i];
      field.value = values[i];
      if (lastIndex === i) announce(i, corrected);
    });
    return { row, count: count2, less, more };
  });
  rows.at(-1).row.after(live);
  function announce(i, corrected = false) {
    const changes = values.flatMap((value, j) => value === original[j] || i === j ? [] : [troops2[j] + " " + original[j] + "% \u2192 " + value + "%"]);
    live.textContent = (corrected ? troops2[i] + "\u3092" + values[i] + "%\u306B\u88DC\u6B63\u3002" : "") + (changes.length ? "\u81EA\u52D5\u8ABF\u6574\u3000" + changes.join("\u3001") : "");
  }
  function paint(active2, countsOnly = false) {
    const counts = allocateTroops(total2, values);
    rows.forEach(({ less, more, count: count2 }, i) => {
      if (!countsOnly && i !== active2) fields[i].value = values[i];
      less.disabled = values[i] <= 0;
      more.disabled = values[i] >= 100;
      count2.textContent = counts ? format(counts[i]) + "\u4EBA" + (counts[i] === 0 ? "\uFF08\u5BFE\u8C61\u5916\uFF09" : "") : "\u2014";
    });
  }
  function set(index, value, typing = false) {
    const base = beforeEdit ?? values;
    if (lastIndex !== index) original = base;
    lastIndex = index;
    values = adjust(base, index, value);
    paint(typing ? index : void 0);
    onChange(values);
  }
  return {
    reset(ratios2, sum2) {
      original = values = ratios2;
      lastIndex = void 0;
      total2 = sum2;
      beforeEdit = void 0;
      live.textContent = "";
      paint();
    },
    total(sum2) {
      total2 = sum2;
      paint(null, true);
    },
    valid: () => fields.every((field) => field.validity.valid)
  };
}
function fold(title, ...nodes) {
  const details = element("details", "", "editor-fold");
  const header = element("summary", title);
  header.append(element("small"));
  details.append(header, ...nodes);
  return details;
}
function arrangeArmy(section, side, army) {
  const controls = section.querySelector(".army-controls");
  const hint = element("p", "", "note");
  controls.before(hint);
  const fields = [];
  section.querySelectorAll(".unit").forEach((unit, i) => {
    unit.querySelector(".count").inputMode = "numeric";
    unit.querySelectorAll(".bonus").forEach((field, j) => {
      fields.push(field);
      field.setAttribute("aria-label", side + "\u306E" + troops2[i] + attributes[j] + "\uFF08%\uFF09");
      field.required = true;
      field.inputMode = "decimal";
    });
  });
  const sign = action("\u6B63\u8CA0\u3092\u5207\u308A\u66FF\u3048\u308B", () => {
    if (active2.value) active2.value = -active2.valueAsNumber;
    active2.dispatchEvent(new Event("input", { bubbles: true }));
    active2.focus();
  }, "secondary sign-toggle");
  let active2;
  section.addEventListener("focusin", (event) => {
    if (event.target === sign) return;
    if (!event.target.matches(".bonus")) return sign.remove();
    active2 = event.target;
    sign.textContent = active2.getAttribute("aria-label").replace("\uFF08%\uFF09", "") + "\u306E\u6B63\u8CA0\u3092\u5207\u308A\u66FF\u3048\u308B";
    active2.closest(".unit").append(sign);
  });
  controls.querySelector(".ratio-total").inputMode = "numeric";
  return {
    fields,
    enter(mode, rallyLabel) {
      sign.remove();
      hint.textContent = mode === "rally" ? rallyLabel + "\u5F8C\u306E\u5408\u8A08\u5175\u6570\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002" : "";
      army.begin();
    },
    validate() {
      const invalid = section.querySelector("input:invalid, select:invalid");
      if (!invalid) return null;
      let message = invalid.validationMessage;
      if (invalid.matches(".bonus")) {
        message = invalid.getAttribute("aria-label").replace("\uFF08%\uFF09", "") + "\u306F\u2212100%\u3088\u308A\u5927\u304D\u304F\u3001100,000%\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      } else if (invalid.matches(".ratio-total") && !invalid.validity.customError) {
        message = side + "\u306E\u7DCF\u5175\u58EB\u6570\u30921\u301C30,000,000\u4EBA\u306E\u6574\u6570\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      } else if (invalid.matches(".ratio")) message = invalid.getAttribute("aria-label") + "\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      else if (invalid.matches(".count")) message = side + "\u306E\u5175\u6570\u30920\u301C10,000,000\u4EBA\u306E\u6574\u6570\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      return { field: invalid, message };
    }
  };
}

// ../production/frontend/army-input.js
var maxPerType2 = 1e7;
var ratioScale = 1e8;
var fullRatio = 100 * ratioScale;
var troopNames = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var number = new Intl.NumberFormat("ja-JP");
var select2 = (id) => document.getElementById(id);
function adjustRatios(previous, index, value) {
  const remainderIndex = index === 2 ? 1 : 2;
  const keptIndex = 3 - index - remainderIndex;
  const ratio = Math.round(Math.min(100, Math.max(0, value)) * ratioScale);
  const kept = Math.min(Math.round(previous[keptIndex] * ratioScale), fullRatio - ratio);
  const adjusted = [];
  adjusted[index] = ratio / ratioScale;
  adjusted[keptIndex] = kept / ratioScale;
  adjusted[remainderIndex] = (fullRatio - ratio - kept) / ratioScale;
  return adjusted;
}
function ratiosFromCounts(counts, sum2) {
  return sum2 ? adjustRatios([0, counts[1] / sum2 * 100, 0], 0, counts[0] / sum2 * 100) : defaultTroopRatio;
}
function makeArmy(side, sideName, profiles2, defaults, onEdit, { prefix = "", editEmpty = false, totalOnly = false } = {}) {
  const container = select2(`${prefix}${side}-rows`);
  const controls = select2("army-controls").content.firstElementChild.cloneNode(true);
  container.before(controls);
  const mode = controls.querySelector(".count-mode");
  const bulk = controls.querySelector(".bulk-profile");
  const ratios2 = controls.querySelector(".ratios");
  const total2 = ratios2.querySelector(".ratio-total");
  const weights = [...ratios2.querySelectorAll(".ratio")];
  const battle = !prefix;
  const section = container.parentElement;
  let savedRatio;
  let customTotal = false;
  let ratioValues = defaultTroopRatio;
  const output = select2(`${prefix}${side}-total`);
  const option = ({ id, tier, fc }) => new Option(`${tier} / FC${fc}`, id);
  bulk.add(new Option("\u5175\u7A2E\u3054\u3068\u306B\u6307\u5B9A", ""));
  for (const profile of profiles2[0]) {
    if (profiles2.every((list4) => list4.some((item) => item.id === profile.id))) bulk.add(option(profile));
  }
  const rows = troopNames.map((name, i) => {
    const row = select2("unit-template").content.firstElementChild.cloneNode(true);
    row.querySelector("legend").textContent = name;
    row.setAttribute("aria-label", `${sideName} ${name}`);
    const count2 = row.querySelector(".count");
    const profile = row.querySelector(".profile");
    const bonuses = [...row.querySelectorAll(".bonus")];
    for (const item of profiles2[i]) profile.add(option(item));
    profile.value = defaults[i].profile;
    count2.value = defaults[i].count;
    bonuses.forEach((field, j) => {
      field.value = defaults[i].bonuses[j];
    });
    container.append(row);
    return { count: count2, profile, bonuses };
  });
  const stepper = battle ? ratioFields(weights, sideName, adjustRatios, (values) => {
    ratioValues = values;
    updateRatios();
  }) : null;
  function updateTotals() {
    let sum2 = 0;
    for (const { count: count2, profile, bonuses } of rows) {
      sum2 += Number(count2.value);
      for (const field of [profile, ...bonuses]) field.disabled = !editEmpty && Number(count2.value) === 0;
      if (battle) for (const field of bonuses) {
        field.setCustomValidity(field.valueAsNumber <= -100 ? "\u2212100%\u3088\u308A\u5927\u304D\u3044\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002" : "");
      }
    }
    output.textContent = `${number.format(sum2)} \u4EBA`;
  }
  function updateBulk() {
    const common = rows[0].profile.value;
    bulk.value = rows.every((row) => row.profile.value === common) ? common : "";
  }
  function updateRatios() {
    total2.setCustomValidity("");
    const counts = allocateTroops(total2.valueAsNumber, ratioValues);
    if (counts?.some((count2) => count2 > maxPerType2)) {
      total2.setCustomValidity(troopNames[counts.findIndex((count2) => count2 > maxPerType2)] + "\u304C1,000\u4E07\u4EBA\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u7DCF\u5175\u58EB\u6570\u304B\u6BD4\u7387\u3092\u4E0B\u3052\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    rows.forEach(({ count: count2 }, i) => {
      count2.value = counts?.[i] ?? "";
    });
    updateTotals();
    stepper?.total(total2.valueAsNumber);
  }
  function syncMode(saved) {
    const active2 = mode.value === "ratio";
    ratios2.hidden = !active2;
    for (const field of [total2, ...weights]) field.disabled = !active2;
    for (const { count: count2 } of rows) count2.readOnly = active2;
    if (!active2 && battle && total2.value) savedRatio = ratioValues;
    if (active2) {
      const counts = rows.map((row) => Number(row.count.value));
      const sum2 = counts.reduce((a, b) => a + b, 0);
      total2.value = sum2 || "";
      ratioValues = totalOnly ? defaultTroopRatio : saved?.ratios ?? savedRatio ?? ratiosFromCounts(counts, sum2);
      stepper?.reset(ratioValues, sum2);
      weights.forEach((field, i) => {
        field.value = ratioValues[i];
      });
      updateRatios();
    }
  }
  mode.addEventListener("input", () => syncMode());
  total2.addEventListener("input", () => {
    customTotal = true;
    updateRatios();
  });
  if (!battle) weights.forEach((field, index) => {
    let beforeEdit;
    field.addEventListener("focus", () => {
      beforeEdit = ratioValues;
    });
    field.addEventListener("input", () => {
      if (!Number.isFinite(field.valueAsNumber)) return;
      ratioValues = adjustRatios(beforeEdit ?? ratioValues, index, field.valueAsNumber);
      weights.forEach((other, i) => {
        if (i !== index) other.value = ratioValues[i];
      });
      updateRatios();
    });
    field.addEventListener("blur", () => {
      field.value = ratioValues[index];
      beforeEdit = void 0;
    });
  });
  controls.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && weights.includes(event.target) && Number.isFinite(event.target.valueAsNumber)) {
      event.target.blur();
    }
  });
  bulk.addEventListener("input", () => {
    if (battle && bulk.value && new Set(rows.map((row) => row.profile.value)).size > 1 && !window.confirm("\u76FE\u5175\u30FB\u69CD\u5175\u30FB\u5F13\u5175\u306E\u8A2D\u5B9A\u3092\u3059\u3079\u3066" + bulk.selectedOptions[0].text + "\u306B\u5909\u66F4\u3057\u307E\u3059\u304B\uFF1F")) return updateBulk();
    if (bulk.value) for (const { profile } of rows) profile.value = bulk.value;
    else updateBulk();
  });
  (battle ? section : container).addEventListener("input", (event) => {
    if (event.target.matches(".count")) {
      customTotal = true;
      savedRatio = void 0;
    }
    updateTotals();
    updateBulk();
    onEdit();
  });
  if (!battle) controls.addEventListener("input", onEdit);
  if (totalOnly) {
    mode.value = "ratio";
    mode.closest("label").hidden = true;
    for (const field of weights) {
      field.closest("label").hidden = true;
      field.required = false;
    }
    for (const { count: count2 } of rows) {
      count2.closest("label").hidden = true;
      count2.required = false;
    }
    controls.classList.add("total-only");
    container.classList.add("total-only-units");
  }
  syncMode();
  updateTotals();
  updateBulk();
  return {
    begin() {
      if (mode.value === "ratio") stepper?.reset(ratioValues, total2.valueAsNumber);
      updateTotals();
    },
    draft() {
      return {
        units: this.read(),
        editor: this.editor(),
        customTotal,
        savedRatio,
        raw: [...section.querySelectorAll("input[type=number]")].map((field) => field.value)
      };
    },
    restore(saved) {
      this.write(saved.units, saved.editor, saved.customTotal);
      savedRatio = saved.savedRatio;
    },
    get customTotal() {
      return customTotal;
    },
    setDefaultTotal: (value) => {
      if (customTotal) return;
      if (mode.value === "ratio") {
        total2.value = value;
        updateRatios();
      } else {
        const counts = allocateTroops(value, savedRatio ?? rows.map(({ count: count2 }) => Number(count2.value)));
        rows.forEach(({ count: count2 }, i) => {
          count2.value = counts[i];
        });
        updateTotals();
      }
    },
    editor() {
      const counts = rows.map((row) => Number(row.count.value));
      const sum2 = counts.reduce((a, b) => a + b, 0);
      const values = mode.value === "ratio" ? ratioValues : ratiosFromCounts(counts, sum2);
      return { mode: mode.value, total: sum2, ratios: [...values] };
    },
    write(units, editor, custom = true) {
      customTotal = custom;
      total2.value = "";
      savedRatio = void 0;
      rows.forEach(({ count: count2, profile, bonuses }, i) => {
        count2.value = units[i].count;
        profile.value = units[i].profile;
        bonuses.forEach((field, j) => {
          field.value = units[i].bonuses[j];
        });
      });
      mode.value = totalOnly || editor?.mode === "ratio" ? "ratio" : "direct";
      syncMode(editor);
      updateTotals();
      updateBulk();
    },
    read: () => rows.map(({ count: count2, profile, bonuses }) => ({
      count: Number(count2.value),
      profile: profile.value,
      bonuses: bonuses.map((field) => editEmpty ? field.valueAsNumber : Number(field.value))
    })),
    setBonuses(values) {
      rows.flatMap((row) => row.bonuses).forEach((field, i) => {
        field.value = values[i];
      });
      updateTotals();
    }
  };
}

// ../production/frontend/stat-glyphs.js
var glyphs = {
  "0": [
    ".....###..../...#######../..#########./.##########./.####...####/.###....####/.###.....###/.###.....###/####.....###/.###.....###/.###....####/.####..#####/..#########./..#########./....#####...",
    "....####..../..########../.#########../.##########./####....###./####....####/####....####/###.....####/####....####/####....####/####....###./.####..####./.##########./..########../...#####....",
    "...######.../..#########./.##########./.####...####/.###....####/.###.....###/.###.....###/####.....###/####.....###/.###....####/.####...####/.##########./..#########./...#######../.....##.....",
    "....####..../..########../.##########./.##########./#####..#####/####....####/####....####/####....####/####....####/####....####/####....####/#####..#####/.##########./.##########./..########../....###....."
  ],
  "1": [
    ".####/#####/#####/..###/..###/..###/..###/..###/..###/..###/..###/..###/..###/...##",
    ".####/#####/#####/.####/..###/..###/..###/..###/..###/..###/..###/..###/..###/..###",
    ".#####/######/######/..####/..####/..####/..####/..####/..####/..####/..####/..####/..####/...###",
    ".####./######/######/..####/..####/..####/..####/..####/..####/..####/..####/..####/..####/...##.",
    ".#####/######/######/.#####/..####/..####/..####/..####/..####/..####/..####/..####/..####/..###."
  ],
  "2": [
    "....###..../.########../.#########./.##########/.......####/.......####/.......###./......####./.....####../....####.../...#####.../..#####..../.##########/###########/.##########",
    ".....##..../.#########./.#########./.##########/.......####/.......####/.......####/......####./.....####../....#####../...#####.../..#####..../.##########/###########/.##########",
    "..#######../.#########./.##########/.......####/.......####/.......####/......####./......###../.....####../...#####.../..#####..../.#########./##########./##########.",
    "..#######../.##########/.##########/.......####/.......####/.......####/.......###./......####./.....####../....####.../..#####..../.##########/###########/.##########/...###..#..",
    "..######.../.#########./###########/###########/.......####/.......####/......#####/......####./.....#####./....#####../..######.../.########../###########/###########/###########"
  ],
  "3": [
    "...###..../########../#########./###.#####./......###./......###./...######./..#######./...#######/......####/......####/......####/#########./#########./#######...",
    "......#..../.########../.#########./.#########./.......###./.......###./....######./...#######./....######./.......####/.......####/.......####/.#########./##########./.########..",
    ".########../##########./.#########./.......###./......####./....######./...#######./....######./......#####/.......####/.......####/##########./##########./.#######...",
    "....##..../########../#########./#########./......###./......###./...######./..#######./...#######/.....#####/......####/......####/##########/#########./########..",
    ".....#####.../...########../..##########./...#########./.........###./........####./.....#######./.....#######./.....########/........#####/##.......####/##.##...#####/#############/..##########./...########.."
  ],
  "4": [
    "......#####.../......######../.....#######../....########../....#######.../...####.###.../...###..###.../..####..###.../.####...####../.############./##############/##############/.###########../........###.../.........#....",
    ".......###../......#####./.....######./....#######./....#######./...########./..#########./..####.####./.####..####./#####..####./############/############/############/.......#####/........###.",
    ".......#####../......######../.....#######../.....#######../....########../...#########../...####.####../..####..####../.#####..####../.#############/##############/.#############/...##########./........####.."
  ],
  "5": [
    ".#####..../########../########../######..../###......./####....../########../#########./....#####./......####/......####/......####/#########./#########./#######...",
    "..#####..../.########../##########./#########../####......./#####....../########.../.#########./..#..#####./......#####/.......####/.#....####./##########./#########../.#######...",
    ".########../.########../.########../.###......./.####....../.########../.#########./..########./.......####/.......####/.......####/.#########./##########./.#######...",
    "..###....../.#########./.#########./.########../.###......./.####....../.#######.../.#########./..#########/.......####/.......####/.......####/.#########./##########./.#######...",
    ".########../##########./##########./#########../####......./#####....../########.../##########./##########./......#####/......#####/##....####./##########./##########./#########../..#####....",
    ".########../##########./##########./#########../####......./#####....../########.../##########./##########./......#####/......#####/.#....#####/##########./##########./#########../..#####....",
    "##########/##########/#########./####....../####....../########../#########./##########/......####/......####/......####/##########/##########/#########./..#####..."
  ],
  "6": [
    ".....###..../...#######../..#########./.##########./.####......./####......../#########.../###########./###########./####....####/####....####/.####...####/.##########./..#########./...######...",
    ".....###..../...#######../..#########./.##########./####.....#../####......../#########.../##########../###########./####...#####/####....####/#####..#####/.##########./..#########./...######..."
  ],
  "7": [
    "##########./###########/###########/......####./......####./......###../.....####../.....###.../....####.../....####.../....###..../...####..../...####..../...###.....",
    "##########/##########/##########/......####/......####/......###./.....####./.....###../....####../....####../....###.../...####.../...####.../...###..../...##.....",
    "##########./###########/###########/##########./......####./.....#####./.....####../.....####../....#####../....####.../...#####.../...####..../...####..../..#####..../..####....."
  ],
  "8": [
    "....####..../..########../..#########./.##########./.####...###./.####...###./..#########./..#########./.##########./####....####/####....####/#####...####/.###########/.##########./...######...",
    "....###..../..#######../.#########./##########./####...####/####...###./.#########./.#########./##########./####...####/###.....###/####...####/###########/.#########./..#######..",
    ".....###..../..########../.##########./.##########./.###....###./.####...###./.##########./..########../.##########./####...#####/####....####/####....####/############/.##########./..########..",
    "......#..../..#######../.#########./.##########/####...####/####...###./.#########./.#########./##########./####...####/####....###/####...####/###########/##########./..#######..",
    ".....##...../..########../.##########./.##########./.####..####./.####..####./.##########./.##########./.##########./#####..#####/####....####/####....####/############/.##########./..########../...######...",
    "......#...../..########../.##########./.##########./.####..####./.####..####./.##########./.##########./.##########./#####..#####/####....####/####....####/############/.##########./..#########./....#####..."
  ],
  "9": [
    "....###...../.########.../.#########../###########./###....####./###.....###./####...####./############/.###########/.......####./.......####./......#####./.#########../.########.../..######....",
    "....##....../..#######.../.#########../###########./####...####./###.....###./#####..#####/############/.###########/...########./.......####./......#####./.#########../.#########../.#######....",
    "..#######.../.#########../.##########./####....###./####....####/####....####/.###########/.###########/...#########/........###./.......####./.##########./.#########../..#######...",
    "..#######.../.#########../.##########./####....####/####....####/####....####/.###########/..##########/....########/........####/.......####./.##########./.#########../..#######...",
    "....####..../..########../.##########./###########./#####..#####/####....####/#####..#####/############/.###########/..##########/.......#####/..##...#####/.##########./.##########./.########.../...####....."
  ],
  "+": [
    "...#.../..##.../..###../#######/######./..##.../..##.../...#...",
    "...#../..##../..###./######/######/..##../..##../..##..",
    "...##../...##../..###../#######/######./...##../...##../...#...",
    "...##.../...##.../...##.../########/########/...##.../...##...",
    "...##..../...##..../..####.../########./#########/..####.../...##..../...##....",
    "...##.../...##.../...##.../########/########/..####../...##.../...##..."
  ],
  ".": [
    "###/###/.#.",
    "##./###",
    ".##/###/.#.",
    ".##/###",
    "###/###/###",
    ".##/###/###"
  ],
  "%": [
    "...#.........#../.#####......###./#######....####./###.###...####../#######...###.../.######..###..../..####..###...../.......###....../......###...#.../.....###..#####./....###..#######/...####..###.###/..####...###.###/.####.....######/..##.......###..",
    ".#####......###../#######....####../###..##....###.../###.###...###..../.######..###...../..####..###....../.......###......./......###......../.....###..#####../....###..#######./...####..###.####/..####...###.###./.####.....######./..##.......####..",
    ".######.....###../.#######...####../####.###...####../########..###..../.######..####..../..###...###....../........##......./.......##......../.....####..#####./....####..#######/....###..###.####/..#####..########/..####....######./..###......####..",
    ".#####......###../#######....####../###..##....###.../###.###...###..../.######..###...../..####..###....../.......###......./......###......../.....###..#####../....####.#######./...####..###.####/..####...###.###./.#####...#######./..###......####..",
    ".######....#####./#######....#####./########..#####../########.#####.../########.####..../.######.####...../...##..####....../......####......./.....###########./....####.#######./...####..########/..#####..########/.#####...#######./.####.....######./..#..........#...",
    ".#####......####./########...#####./########..#####../########..####.../########.####..../.######.####...../.......####....../......####......./.....####.#####../....####.#######./...#####.########/..#####..###.####/.#####...#######./.####.....######./..##........##..."
  ]
};

// ../production/frontend/stat-reader.js
var gridW = 12;
var gridH = 16;
var digits = "0123456789";
var rowsExpected = 12;
var upperBowlPenalty = 0.09;
var errorMessage = "\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E12\u884C\u3092\u898B\u3064\u3051\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5DE6\u53F3\u4E21\u5217\u306812\u884C\u304C\u5199\u3063\u305F\u753B\u50CF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
function raster(get2, width, height) {
  const shape2 = new Uint8Array(gridW * gridH);
  for (let y = 0; y < gridH; y++) {
    for (let x = 0; x < gridW; x++) {
      const sampleX = Math.floor((x + 0.5) * width / gridW);
      const sampleY = Math.floor((y + 0.5) * height / gridH);
      shape2[y * gridW + x] = get2(sampleX, sampleY);
    }
  }
  return shape2;
}
function reference(mask) {
  const rows = mask.split("/");
  const width = rows[0].length;
  return {
    shape: raster((x, y) => Number(rows[y][x] === "#"), width, rows.length),
    aspect: width / rows.length,
    height: rows.length / 15
  };
}
var templates = Object.fromEntries(Object.entries(glyphs).map(([key, shapes]) => [key, shapes.map(reference)]));
templates["-"] = [reference("#######/#######/#######")];
function difference2(a, b) {
  let union = 0;
  let different = 0;
  for (let i = 0; i < a.length; i++) {
    union += a[i] | b[i];
    different += a[i] ^ b[i];
  }
  return union ? different / union : 1;
}
function upperBowl(get2, width, height) {
  const center = Math.floor(width * 0.55);
  let openRows = 0;
  let enclosedRows = 0;
  for (let y = Math.ceil(height * 0.23); y < Math.ceil(height * 0.43); y++) {
    if (get2(center, y)) continue;
    let left = center - 1;
    let right = center + 1;
    while (left >= 0 && !get2(left, y)) left--;
    while (right < width && !get2(right, y)) right++;
    if (left < 0) continue;
    if (right === width) openRows++;
    else if (right - left > 2 && right + 1 < width && get2(right + 1, y)) enclosedRows++;
  }
  if (openRows && enclosedRows < 2) return "6";
  if (enclosedRows >= 2 && !openRows) return "8";
  return null;
}
function colorMask(data, width, height, left, right) {
  const span = right - left;
  const ink = new Uint8Array(span * height);
  for (let y = 0; y < height; y++) {
    let i = (y * width + left) * 4;
    for (let x = 0; x < span; x++, i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const green = g - r >= 17 && g - b >= 18 && g > 95 && r < 190;
      const red = r - g >= 34 && r - b >= 28 && r > 115 && g < 195;
      ink[y * span + x] = Number((green || red) && data[i + 3] > 127);
    }
  }
  return { ink, span, height };
}
function bands({ ink, span, height }, width) {
  const minInk = Math.max(3, Math.round(width * 0.012));
  const spans = [];
  let first = null;
  for (let y = 0; y <= height; y++) {
    let filled = 0;
    if (y < height) for (let x = 0; x < span; x++) filled += ink[y * span + x];
    if (filled >= minInk) {
      if (first === null) first = y;
    } else if (first !== null) {
      const size = y - first;
      if (size >= Math.max(4, width * 9e-3) && size <= width * 0.06) {
        spans.push({ first, end: y, size, center: (first + y) / 2 });
      }
      first = null;
    }
  }
  return spans;
}
function pairedRows(left, right, width) {
  const pairs = [];
  for (const l of left) {
    const r = right.find((other) => Math.abs(other.center - l.center) < Math.max(2, l.size / 2) && other.size / l.size >= 0.65 && other.size / l.size <= 1.55);
    if (r) pairs.push({ left: l, right: r, center: (l.center + r.center) / 2 });
  }
  const candidates = [];
  for (let start = 0; start <= pairs.length - rowsExpected; start++) {
    const seq = pairs.slice(start, start + rowsExpected);
    const step = (seq.at(-1).center - seq[0].center) / (rowsExpected - 1);
    const textHeight = seq.map((pair) => pair.left.size).sort((a, b) => a - b)[6];
    if (step < textHeight * 2.1 || step > textHeight * 4.5 || step < width * 0.028) continue;
    if (seq.every((pair, i) => Math.abs(pair.center - seq[0].center - i * step) <= step * 0.12 && Math.abs(pair.left.size - textHeight) <= textHeight * 0.38)) {
      candidates.push(seq);
    }
  }
  return candidates;
}
function rowReader({ ink, span, height }, band) {
  const top = Math.max(0, band.first - 2);
  const bottom = Math.min(height, band.end + 2);
  const get2 = (x, y) => ink[y * span + x];
  const columns = Array.from({ length: span }, (_, x) => {
    let y0 = bottom;
    let y1 = top;
    for (let y = top; y < bottom; y++) {
      if (!get2(x, y)) continue;
      y0 = Math.min(y, y0);
      y1 = y + 1;
    }
    return { y0, y1 };
  });
  const filled = (x) => columns[x]?.y1 > top;
  const first = columns.findIndex((col) => col.y1 > top);
  if (first < 0) return { value: null, review: true };
  const last = columns.findLastIndex((col) => col.y1 > top);
  const size = band.size;
  const cuts = /* @__PURE__ */ new Map();
  function next(x) {
    while (x <= last && !filled(x)) x++;
    return x;
  }
  function edges(start) {
    if (cuts.has(start)) return cuts.get(start);
    const items = [];
    let y0 = bottom;
    let y1 = top;
    for (let end = start + 1; end <= Math.min(last + 1, start + Math.ceil(size * 1.45)); end++) {
      y0 = Math.min(y0, columns[end - 1].y0);
      y1 = Math.max(y1, columns[end - 1].y1);
      if (!filled(end - 1)) continue;
      const w = end - start;
      const h = y1 - y0;
      const aspect = w / h;
      const shape2 = raster((x, y) => get2(start + x, y0 + y), w, h);
      let seam = 0;
      if (filled(end)) for (let y = y0; y < y1; y++) seam += get2(end - 1, y) & get2(end, y);
      const matches = {};
      for (const [char, candidates] of Object.entries(templates)) {
        let best2 = Infinity;
        for (const template of candidates) {
          const heightR = h / size / template.height;
          const aspectR = aspect / template.aspect;
          if (heightR < 0.57 || heightR > 1.65 || aspectR < 0.62 || aspectR > 1.53) continue;
          const score2 = difference2(shape2, template.shape) + Math.abs(Math.log(aspectR)) * 0.38 + Math.abs(Math.log(heightR)) * 0.22;
          best2 = Math.min(score2, best2);
        }
        if (best2 <= 0.6) matches[char] = best2;
      }
      const six = matches["6"];
      const eight = matches["8"];
      if (six !== void 0 && eight !== void 0 && Math.abs(six - eight) <= upperBowlPenalty) {
        const bowl = upperBowl((x, y) => get2(start + x, y0 + y), w, h);
        if (bowl) matches[bowl === "6" ? "8" : "6"] += upperBowlPenalty;
      }
      items.push({ end: next(end), matches, cut: seam / size * 0.27 });
    }
    cuts.set(start, items);
    return items;
  }
  const terminal = last + 1;
  const options4 = [];
  for (const signed of [true, false]) {
    for (let count2 = 1; count2 <= 5; count2++) {
      let walk = function(position, slot) {
        if (slot === tokens.length) return position === terminal ? [{ text: "", cost: 0, worst: 0 }] : [];
        const key = slot * (span + 1) + position;
        if (cache.has(key)) return cache.get(key);
        const best2 = /* @__PURE__ */ new Map();
        for (const edge of edges(position)) {
          for (const char of tokens[slot]) {
            const score2 = edge.matches[char];
            if (score2 === void 0) continue;
            for (const tail of walk(edge.end, slot + 1)) {
              const text = char + tail.text;
              const cost = score2 + edge.cut + tail.cost;
              if (!best2.has(text) || best2.get(text).cost > cost) {
                best2.set(text, { text, cost, worst: Math.max(score2, tail.worst) });
              }
            }
          }
        }
        const ranked = [...best2.values()].sort((a, b) => a.cost - b.cost).slice(0, 2);
        cache.set(key, ranked);
        return ranked;
      };
      const tokens = [...signed ? ["+-"] : [], ...Array(count2).fill(digits), ".", digits, "%"];
      const cache = /* @__PURE__ */ new Map();
      for (const value2 of walk(first, 0)) {
        options4.push({ ...value2, score: value2.cost / tokens.length + (signed ? 0 : 0.045) });
      }
    }
  }
  options4.sort((a, b) => a.score - b.score);
  const best = options4[0];
  if (!best || best.score > 0.34 || best.worst > 0.53) return { value: null, review: true };
  const value = Number(best.text.slice(0, -1));
  if (!Number.isFinite(value) || value <= -100 || value > 1e5) return { value: null, review: true };
  const second = options4.find((item) => Number(item.text.slice(0, -1)) !== value);
  return { value, review: best.worst > 0.34 || Boolean(second && second.score - best.score < 0.016) };
}
function readStatPixels({ data, width, height }) {
  if (width < 240 || width > 1e3 || height < 180 || height > 3200 || data.length !== width * height * 4) {
    throw new Error("\u753B\u50CF\u306E\u30B5\u30A4\u30BA\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  const left = colorMask(data, width, height, Math.round(width * 0.095), Math.round(width * 0.4));
  const right = colorMask(data, width, height, Math.round(width * 0.59), Math.round(width * 0.92));
  const candidates = pairedRows(bands(left, width), bands(right, width), width);
  if (candidates.length !== 1) throw new Error(errorMessage);
  const rows = candidates[0].map((pair) => [rowReader(left, pair.left), rowReader(right, pair.right)]);
  const readable = [0, 1].map((column) => rows.filter((row) => row[column].value !== null).length);
  if (readable[0] + readable[1] < 18 && Math.max(...readable) < 10) {
    throw new Error("\u6570\u5024\u306E\u5B57\u5F62\u3092\u5341\u5206\u306B\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5143\u306E\u89E3\u50CF\u5EA6\u306E\u753B\u50CF\u3067\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  return rows;
}
async function readStatImage(file) {
  if (file.size > 20 * 1024 * 1024) throw new Error("\u753B\u50CF\u306F20 MB\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  let image;
  try {
    image = await createImageBitmap(file);
  } catch {
    throw new Error("\u753B\u50CF\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002JPEG\u3001PNG\u3001WebP\u3067\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  try {
    const scale = Math.min(1, 591 / image.width, 3200 / image.height);
    const width = Math.round(image.width * scale);
    const height = Math.round(image.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(image, 0, 0, width, height);
    return readStatPixels(ctx.getImageData(0, 0, width, height));
  } finally {
    image.close();
  }
}

// ../production/frontend/stat-import.js
var attributes2 = ["\u653B\u6483\u529B", "\u9632\u5FA1\u529B", "\u6BBA\u50B7\u529B", "HP"];
var troopTypes2 = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var entries = troopTypes2.flatMap((type) => attributes2.map((attribute) => type + attribute));
var sourceColumns = { both: [0, 1], left: [0], right: [1] };
function selectedStats(rows, selection, swapped) {
  if (rows.length !== entries.length) return null;
  const sides5 = [null, null];
  for (const column of sourceColumns[selection]) {
    const values = rows.map((row) => row[column]);
    if (!values.every((value) => Number.isFinite(value) && value > -100 && value <= 1e5)) return null;
    sides5[swapped ? 1 - column : column] = values;
  }
  return sides5;
}
function heading(row, text, scope) {
  const th = document.createElement("th");
  th.textContent = text;
  th.scope = scope;
  row.append(th);
}
function connectStatImport(apply, prefix = "", { target: target2, column, onChange, current, names = ["\u653B\u6483\u5074", "\u9632\u885B\u5074"] } = {}) {
  const select5 = (id) => document.getElementById(prefix + id);
  const picker = select5("stat-image");
  const preview = select5("stat-preview");
  const table3 = select5("stat-preview-table");
  const selection = select5("stat-columns");
  const swap = select5("stat-swap");
  const normal = select5("stat-normal");
  const button2 = select5("stat-apply");
  const status2 = select5("stat-status");
  const warning = select5("stat-error");
  let request3 = 0;
  let fields = [];
  let reviewIndex = -1;
  const jump = document.createElement("button");
  jump.type = "button";
  jump.hidden = true;
  jump.textContent = "\u6B21\u306E\u8981\u78BA\u8A8D\u3078";
  jump.addEventListener("click", () => {
    const candidates = fields.flat();
    const following = candidates.map((_, i) => (reviewIndex + i + 1) % candidates.length).find((i) => !candidates[i].disabled && candidates[i].closest(".stat-review"));
    if (following === void 0) return;
    reviewIndex = following;
    candidates[following].focus();
    candidates[following].scrollIntoView({ block: "center" });
  });
  if (current) {
    const scroll = table3.closest(".table-scroll");
    if (target2 === void 0) {
      const controls = button2.closest(".stat-preview-actions");
      scroll.before(controls);
      scroll.after(button2);
    }
    scroll.before(jump);
  }
  if (target2 !== void 0) {
    selection.querySelector('option[value="both"]').remove();
    selection.value = column ?? (target2 === 0 ? "left" : "right");
    swap.closest("fieldset").hidden = true;
  }
  button2.hidden = !apply;
  function showError(message = "") {
    warning.textContent = message;
    warning.hidden = !message;
  }
  function showPreview(rows) {
    table3.replaceChildren();
    const header = table3.createTHead().insertRow();
    ["\u9805\u76EE", "\u5DE6\u5217 (%)", "\u53F3\u5217 (%)"].forEach((text) => heading(header, text, "col"));
    const body = table3.createTBody();
    reviewIndex = -1;
    fields = rows.map((row, index) => {
      if (current && index % 4 === 0) {
        const title = body.insertRow();
        heading(title, troopTypes2[index / 4], "row");
        title.cells[0].colSpan = 3;
        title.className = "stat-group";
      }
      const tr = body.insertRow();
      heading(tr, current ? attributes2[index % 4] : entries[index], "row");
      return row.map(({ value, review }, column2) => {
        const cell = tr.insertCell();
        const field = document.createElement("input");
        field.type = "number";
        field.step = "any";
        field.setAttribute("aria-label", `${entries[index]} ${column2 === 0 ? "\u5DE6\u5217" : "\u53F3\u5217"}\u306E\u30D1\u30FC\u30BB\u30F3\u30C8`);
        field.value = value === null ? "" : value.toFixed(1);
        cell.append(field);
        const annotation = document.createElement("span");
        annotation.className = "stat-review-note";
        annotation.id = `${prefix}stat-review-${index}-${column2}`;
        field.setAttribute("aria-describedby", annotation.id);
        cell.append(annotation);
        if (current) cell.append(document.createElement("small"));
        function check2(unconfirmed) {
          const number3 = field.valueAsNumber;
          const missing = !Number.isFinite(number3);
          const out = number3 <= -100 || number3 > 1e5;
          cell.classList.toggle("stat-review", unconfirmed || missing || out);
          annotation.textContent = missing ? "\u624B\u5165\u529B" : out ? "\u7BC4\u56F2\u5916" : unconfirmed ? "\u8981\u78BA\u8A8D" : "";
        }
        check2(review);
        field.addEventListener("input", () => {
          check2(false);
          updateButton();
        });
        field.addEventListener("keydown", (event) => {
          if (event.key === "Enter") event.preventDefault();
        });
        return field;
      });
    });
    normal.checked = true;
    preview.hidden = false;
    updateButton();
  }
  function values() {
    return fields.map((row) => row.map((field) => field.valueAsNumber));
  }
  function updateButton() {
    const columns = sourceColumns[selection.value];
    for (const row of fields) {
      row.forEach((field, column2) => {
        field.disabled = !columns.includes(column2);
      });
    }
    const ready = read() !== null;
    const count2 = columns.length * entries.length;
    const sideNames3 = swap.checked ? [names[1], names[0]] : names;
    const mappings = columns.map((column2) => `${column2 === 0 ? "\u5DE6\u5217" : "\u53F3\u5217"}\u3092${sideNames3[column2]}`);
    if (current && fields.length) {
      const original = current();
      const targets = [0, 1].map((col) => target2 ?? (swap.checked ? 1 - col : col));
      for (const col of [0, 1]) {
        const selected = columns.includes(col);
        const side = targets[col];
        table3.tHead.rows[0].cells[col + 1].textContent = (col ? "\u53F3\u5217" : "\u5DE6\u5217") + (selected ? " \u2192 " + names[side] : "\uFF08\u5BFE\u8C61\u5916\uFF09");
        fields.forEach((row, i) => {
          const field = row[col];
          field.parentElement.querySelector("small").textContent = selected ? "\u73FE\u5728 " + original[side][i] + "%" : "";
          field.setAttribute("aria-label", entries[i] + (col ? " \u53F3\u5217" : " \u5DE6\u5217") + " " + names[side] + "\uFF08%\uFF09");
        });
      }
      jump.hidden = !table3.querySelector(".stat-review input:enabled");
      button2.textContent = (columns.length === 2 ? "\u4E21\u8ECD" : names[targets[columns[0]]]) + "\u306E" + count2 + "\u9805\u76EE\u3092\u53CD\u6620";
    } else button2.textContent = count2 + "\u9805\u76EE\u3092\u5165\u529B";
    button2.disabled = !ready;
    status2.textContent = ready ? target2 === void 0 ? `${mappings.join("\u3001")}\u306B\u5165\u529B\u3057\u307E\u3059\u3002` : "\u9078\u3093\u3060\u5217\u3092\u5165\u529B\u3067\u304D\u307E\u3059\u3002" : "\u9078\u3093\u3060\u5217\u306B\u2212100%\u3088\u308A\u5927\u304D\u304F100,000%\u4EE5\u4E0B\u306E\u6570\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
    onChange?.();
  }
  selection.addEventListener("change", updateButton);
  swap.addEventListener("change", updateButton);
  normal.addEventListener("change", updateButton);
  picker.addEventListener("change", async () => {
    const file = picker.files[0];
    if (!file) return;
    const id = ++request3;
    picker.value = "";
    preview.hidden = true;
    table3.replaceChildren();
    fields = [];
    onChange?.();
    showError();
    status2.textContent = "\u753B\u50CF\u3092\u8AAD\u307F\u53D6\u308A\u4E2D\u2026";
    try {
      const rows = await readStatImage(file);
      if (id === request3) showPreview(rows);
    } catch (err) {
      if (id !== request3) return;
      status2.textContent = "";
      showError(err.message);
    }
  });
  function read() {
    if (target2 === void 0) return selectedStats(values(), selection.value, swap.checked);
    const selected = selectedStats(values(), selection.value, false);
    if (!selected) return null;
    const result = [null, null];
    result[target2] = selected[sourceColumns[selection.value][0]];
    return result;
  }
  function reset() {
    request3++;
    picker.value = "";
    preview.hidden = true;
    table3.replaceChildren();
    fields = [];
    status2.textContent = "";
    showError();
    onChange?.();
  }
  button2.addEventListener("click", () => {
    const sides5 = read();
    if (!sides5 || !apply) return;
    apply(sides5);
    reset();
    status2.textContent = `${sourceColumns[selection.value].length * entries.length}\u9805\u76EE\u3092\u5165\u529B\u3057\u307E\u3057\u305F\u3002`;
  });
  return { read, reset, refresh() {
    if (fields.length) updateButton();
  } };
}

// ../production/frontend/stat-workflow.js
function mailMarkup(prefix, title) {
  const template = document.getElementById("stat-import-template");
  const panel = template.content.firstElementChild.cloneNode(true);
  for (const node3 of [panel, ...panel.querySelectorAll("[id]")]) node3.id = prefix + node3.id;
  for (const node3 of panel.querySelectorAll("[name]")) node3.name = prefix + node3.name;
  panel.querySelector("summary").textContent = title;
  return panel;
}
function makeBattleMail(apply, goToArmy, current, { prefix = "", names = ["\u653B\u6483\u5074", "\u9632\u885B\u5074"] } = {}) {
  const single = mailMarkup(prefix, "\u753B\u50CF\u304B\u3089\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u3092\u5165\u529B");
  const direction = single.querySelector(".stat-direction");
  direction.querySelector("legend").textContent = names.join("\u30FB") + "\u306E\u5272\u308A\u5F53\u3066";
  direction.querySelectorAll("label").forEach((label3, i) => {
    label3.append(" \u5DE6\u304C" + names[i] + "\u3001\u53F3\u304C" + names[1 - i]);
  });
  const dualPrefix = (index) => prefix + "dual-" + index + "-";
  const dual = names.map((name, index) => mailMarkup(dualPrefix(index), name + "\u306E\u753B\u50CF"));
  const manual = element("section", "", "mail-input-route");
  manual.append(element("p", "\u753B\u50CF\u3092\u4F7F\u308F\u305A\u3001" + names.join("\u3068") + "\u306E\u6570\u5024\u3092\u5165\u529B\u3057\u307E\u3059\u3002", "note"));
  const links = element("div", "", "workflow-actions");
  names.forEach((title, index) => {
    links.append(action(title + "\u306E\u5165\u529B\u6B04\u3092\u958B\u304F", () => goToArmy(index)));
  });
  manual.append(links);
  const one = element("section", "", "mail-input-route");
  const two = element("section", "", "mail-input-route");
  for (const panel of [single, ...dual]) panel.open = true;
  dual.forEach((panel, i) => {
    const help = panel.querySelector(".note");
    help.textContent = "\u5DE6\u53F3\u306E\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B912\u884C\u304C\u5199\u3063\u305F\u6226\u95D8\u30E1\u30FC\u30EB\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
    const picker = panel.querySelector("input[type=file]").closest("label");
    const column = panel.querySelector("select").closest("label");
    column.className = "mail-source-column";
    column.querySelector("select").setAttribute("aria-label", names[i] + "\u306B\u4F7F\u3046\u5217");
    picker.after(column);
  });
  one.append(element("p", "1\u679A\u306E\u6226\u95D8\u30E1\u30FC\u30EB\u3092\u9078\u3073\u3001\u5DE6\u53F3\u306E\u5217\u3092\u4E21\u8ECD\u306B\u5272\u308A\u5F53\u3066\u307E\u3059\u3002", "note"), single);
  two.append(element("p", "\u6226\u95D8\u30E1\u30FC\u30EB\u30922\u679A\u9078\u3073\u3001\u305D\u308C\u305E\u308C\u53D6\u308A\u8FBC\u3080\u5217\u3092\u6307\u5B9A\u3057\u307E\u3059\u3002", "note"), ...dual);
  const section = element("div", "", "mail-routes");
  const modes2 = element("div", "", "mail-mode-buttons");
  modes2.setAttribute("role", "group");
  modes2.setAttribute("aria-label", "\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u5165\u529B\u65B9\u6CD5");
  const panels = [manual, one, two];
  const buttons = ["\u624B\u5165\u529B", "\u753B\u50CF1\u679A", "\u753B\u50CF2\u679A"].map((title, index) => action(title, () => selectMode(index), "secondary"));
  modes2.append(...buttons);
  section.append(modes2, element("p", "\u5DE6\u53F3\u306B\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u304C12\u884C\u305A\u3064\u5199\u3063\u305F\u753B\u50CF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u753B\u50CF\u306F\u7AEF\u672B\u5185\u3067\u51E6\u7406\u3057\u307E\u3059\u3002", "note"), ...panels);
  const applyBoth = action("\u4E21\u8ECD\u306E24\u9805\u76EE\u3092\u53CD\u6620", () => {
    const values = readers.map((reader, index) => reader.read()?.[index]);
    if (!values.every(Boolean)) return;
    apply(values);
    readers.forEach((reader) => reader.reset());
  });
  applyBoth.disabled = true;
  two.append(applyBoth);
  function update() {
    applyBoth.disabled = readers.length !== 2 || !readers.every((reader) => reader.read());
  }
  const readers = [];
  function selectMode(index) {
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
    buttons.forEach((button2, i) => button2.setAttribute("aria-pressed", i === index));
  }
  selectMode(1);
  let singleReader;
  return {
    section,
    refresh() {
      [singleReader, ...readers].forEach((reader) => reader.refresh());
    },
    connect() {
      singleReader = connectStatImport(apply, prefix, { current, names });
      dual.forEach((_, index) => readers.push(connectStatImport(
        null,
        dualPrefix(index),
        { target: index, onChange: update, current, names }
      )));
      update();
    }
  };
}
function makeSideMail(prefix, title, apply, column) {
  const panel = mailMarkup(prefix, title);
  return {
    panel,
    connect() {
      connectStatImport((values) => apply(values[0]), prefix, { target: 0, column });
    }
  };
}

// ../production/frontend/optimizer-controls.js
var sides2 = ["attack", "defense"];
var sideNames2 = ["\u653B\u6483\u5074", "\u9632\u885B\u5074"];
var types4 = ["infantry", "lancer", "marksman"];
var troopNames2 = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var stats = ["\u653B\u6483", "\u9632\u5FA1", "\u6BBA\u50B7", "HP"];
var node2 = (tag, text = "", className = "") => Object.assign(document.createElement(tag), { textContent: text, className });
var button = (text, action2, className = "secondary") => {
  const element2 = node2("button", text, className);
  element2.type = "button";
  if (action2) element2.addEventListener("click", action2);
  return element2;
};
function select3(entries2, value) {
  const element2 = node2("select");
  for (const [id, label3] of entries2) element2.add(new Option(label3, id));
  if (value !== void 0) element2.value = value;
  return element2;
}
function label(title, control) {
  const element2 = node2("label", title);
  element2.append(control);
  return element2;
}
function disclosure(title, ...children) {
  const details = node2("details");
  details.append(node2("summary", title), ...children);
  return details;
}
function table(headings, className = "") {
  const element2 = node2("table", "", className);
  const header = element2.createTHead().insertRow();
  for (const name of headings) {
    const cell = node2("th", name);
    cell.scope = "col";
    header.append(cell);
  }
  element2.createTBody();
  return element2;
}
var rates = [["0", "\u306A\u3057"], ["10", "10%"], ["20", "20%"]];
var buffNames = [
  "\u90E8\u968A\u653B\u6483\u529B\u4E0A\u6607",
  "\u90E8\u968A\u9632\u5FA1\u529B\u4E0A\u6607",
  "\u90E8\u968A\u6BBA\u50B7\u529B\u4E0A\u6607",
  "\u90E8\u968AHP\u4E0A\u6607",
  "\u6575\u90E8\u968A\u653B\u6483\u529B\u4F4E\u4E0B",
  "\u6575\u90E8\u968A\u9632\u5FA1\u529B\u4F4E\u4E0B"
];
var percentOptions = (after) => after ? [["same", "\u5165\u529B\u3068\u540C\u3058"], ...rates] : rates;
var parseRate = (field) => field.value === "same" ? "same" : Number(field.value);
function makeCity(key) {
  const grid = table(["\u52B9\u679C", "\u5165\u529B\u6642", "\u2192 \u8A66\u7B97\u6642"], "opt-city");
  const body = grid.tBodies[0];
  const row = body.insertRow();
  row.className = "opt-bulk";
  const heading2 = node2("th", "\u4E0A\u6607\u30FB\u4F4E\u4E0B\u4E00\u62EC");
  heading2.scope = "row";
  row.append(heading2);
  const bulk = [false, true].map((after) => {
    const options4 = percentOptions(after).map(([id, text]) => [id, {
      "0": "\u3059\u3079\u3066\u306A\u3057",
      "10": "\u3059\u3079\u306610%",
      "20": "\u3059\u3079\u306620%"
    }[id] ?? text]);
    const box = select3([["", "\u4E00\u62EC\u5909\u66F4"], ...options4]);
    box.options[0].disabled = true;
    box.setAttribute("aria-label", "\u4E0A\u6607\u30FB\u4F4E\u4E0B\u4E00\u62EC " + (after ? "\u8A66\u7B97\u6642" : "\u5165\u529B\u6642"));
    row.insertCell().append(box);
    return box;
  });
  const controls = buffNames.map((name) => {
    const row2 = body.insertRow();
    const head = node2("th", name);
    head.scope = "row";
    row2.append(head);
    return [false, true].map((after) => {
      const box = select3(percentOptions(after));
      box.setAttribute("aria-label", name + (after ? " \u8A66\u7B97\u6642" : " \u5165\u529B\u6642"));
      row2.insertCell().append(box);
      return box;
    });
  });
  function syncBulk() {
    bulk.forEach((box, i) => {
      const first = controls[0][i].value;
      box.value = controls.every((fields) => fields[i].value === first) ? first : "";
    });
  }
  bulk.forEach((box, i) => box.addEventListener("input", () => {
    controls.forEach((fields) => {
      fields[i].value = box.value;
    });
  }));
  grid.addEventListener("input", syncBulk);
  const info = node2("span", "", "opt-info");
  const help = node2("span", "", "opt-tooltip");
  help.id = "opt-city-help-" + key;
  help.setAttribute("role", "tooltip");
  help.textContent = "\u5165\u529B\u6642\u306F\u3001\u5165\u529B\u30B9\u30C6\u30FC\u30BF\u30B9\u306B\u3059\u3067\u306B\u53CD\u6620\u3055\u308C\u305F\u30A2\u30A4\u30C6\u30E0\u3067\u3059\u3002\u8A66\u7B97\u6642\u306F\u3001\u4ECA\u56DE\u306E\u6226\u95D8\u3067\u4F7F\u3046\u30A2\u30A4\u30C6\u30E0\u3067\u3059\u3002\u5909\u66F4\u3059\u308B\u3068\u5165\u529B\u6642\u306E\u52B9\u679C\u3092\u53D6\u308A\u9664\u304D\u3001\u8A66\u7B97\u6642\u306E\u52B9\u679C\u306B\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002\u6575\u3078\u306E\u4F4E\u4E0B\u306F\u76F8\u624B\u5074\u306E\u653B\u6483\u30FB\u9632\u5FA1\u306B\u304B\u304B\u308A\u307E\u3059\u3002";
  const trigger = button("!", (event) => event.stopPropagation(), "opt-info-button");
  trigger.setAttribute("aria-label", "\u5165\u529B\u6642\u3068\u8A66\u7B97\u6642\u306E\u8AAC\u660E");
  trigger.setAttribute("aria-describedby", help.id);
  info.append(trigger, help);
  const title = node2("div", "", "opt-section-title");
  title.append(node2("h4", "\u30D0\u30D5\u4F7F\u7528"), info);
  const element2 = node2("section", "", "opt-section");
  element2.append(title, grid);
  syncBulk();
  return {
    element: element2,
    read: () => ({
      input: controls.slice(0, 4).map((fields) => parseRate(fields[0])),
      target: controls.slice(0, 4).map((fields) => parseRate(fields[1])),
      enemyDown: {
        input: controls.slice(4).map((fields) => parseRate(fields[0])),
        target: controls.slice(4).map((fields) => parseRate(fields[1]))
      }
    }),
    write(city) {
      const inputs = city ? [...city.input, ...city.enemyDown.input] : [];
      const targets = city ? [...city.target, ...city.enemyDown.target] : [];
      controls.forEach(([a, b], i) => {
        a.value = inputs[i] ?? "0";
        b.value = targets[i] ?? "same";
      });
      syncBulk();
    },
    resetInput(down = false) {
      (down ? controls.slice(4) : controls.slice(0, 4)).forEach(([field]) => {
        field.value = "0";
      });
      syncBulk();
    }
  };
}
var maxGrowth = { star: "5", gearLevel: 10 };
var starChoices = [["4", "4"], ...[1, 2, 3, 4, 5].map((tier) => [`4-${tier}`, `4-${tier}`])];
var gearChoices = Array.from({ length: 10 }, (_, i) => [i, String(i)]);
var skillSources = [["included", "\u5165\u529B\uFF05\u306B\u53CD\u6620\u6E08\u307F"], ["separate", "\u5165\u529B\uFF05\u3068\u5225\u306B\u8A08\u7B97"]];
var isRallyWeapon = (hero, role2, mode) => mode === "rally" && hero?.weapon?.mode === (role2 === "attack" ? "rally" : "garrison");
function makeControls(container, options4, edit) {
  const pool = options4.optimizer;
  const byId = new Map(pool.leaders.map((hero) => [hero.id, hero]));
  const form2 = node2("form", "", "workspace-panel");
  form2.id = "optimizer-form";
  const inputs = node2("fieldset");
  const tools = node2("div", "", "opt-toolbar");
  const mode = select3([["expedition", "\u5358\u9A0E"], ["rally", "\u96C6\u7D50"]]);
  const own = select3([["attack", "\u653B\u6483\u5074"], ["defense", "\u9632\u885B\u5074"]]);
  const objective = select3([["win", "1\u6226\u306E\u52DD\u7387\u3092\u6700\u5927\u5316"], ["defense", "\u9023\u7D9A\u9632\u885B\u56DE\u6570\u3092\u6700\u5927\u5316"]]);
  const maxRallies = select3([["3", "3\u56DE"], ["5", "5\u56DE"], ["10", "10\u56DE"]], "10");
  const objectiveLabel = label("\u63A2\u7D22\u76EE\u7684", objective);
  const maxRalliesLabel = label("\u6700\u5927\u96C6\u7D50\u56DE\u6570", maxRallies);
  const quality = select3([["standard", "\u6A19\u6E96 \xB7 5% / \u6700\u592710,000\u8A66\u884C"], ["high", "\u9AD8\u7CBE\u5EA6 \xB7 1% / \u6700\u5927100,000\u8A66\u884C"]]);
  for (const field of [mode, own, quality]) field.required = true;
  const seed = Object.assign(node2("input"), { value: "1", pattern: "[0-9]{1,20}", inputMode: "numeric", required: true });
  tools.append(label("\u6226\u95D8\u5F62\u5F0F", mode), label("\u81EA\u8ECD\u306E\u5F79\u5272", own), label("\u63A2\u7D22\u7CBE\u5EA6", quality), label("\u30B7\u30FC\u30C9", seed));
  const actions = node2("div", "", "opt-buttons");
  const teams = node2("div", "", "armies opt-teams");
  inputs.append(actions, tools, teams);
  form2.append(inputs);
  container.append(form2);
  const enemyRole = () => sides2[1 - sides2.indexOf(own.value)];
  const roleAt = (i) => i === 0 ? own.value : enemyRole();
  const armies2 = ["own", "enemy"].map((key, i) => {
    const box = node2("section", "", "opt-team");
    box.dataset.team = key;
    const title = node2("div", "", "army-title");
    const name = node2("h3", i === 0 ? "\u81EA\u8ECD" : "\u4EEE\u60F3\u6575");
    const count2 = node2("output");
    count2.id = `opt-${key}-total`;
    title.append(name, count2);
    box.setAttribute("aria-label", name.textContent);
    const preset = select3([]);
    preset.className = "hero-preset";
    const presetLabel = label("\u304A\u3059\u3059\u3081\u7DE8\u6210", preset);
    const originals = types4.map((type) => select3([["", "\u306A\u3057"], ...pool.leaders.filter((hero) => hero.type === type).map((hero) => [hero.id, `S${hero.generation}: ${hero.name}`])]));
    const picks = node2("div", "", "opt-mini opt-leaders");
    const originalGrowth = originals.map((field, j) => {
      const rank = node2("div", "", "opt-rank");
      const cell = node2("div");
      cell.append(label(troopNames2[j] + (i === 0 ? "\u306E\u958B\u59CB\u6642\u82F1\u96C4" : "\u82F1\u96C4"), field), rank);
      picks.append(cell);
      return rank;
    });
    const source2 = select3(skillSources, "separate");
    source2.required = true;
    const sourceLabel = label("\u5165\u529B\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u9060\u5F81\u5C02\u7528\u30B9\u30AD\u30EB\u88DC\u6B63", source2);
    const note = node2("p", "\u5165\u529B\uFF05\u306B\u306F\u3001\u9078\u3093\u3060\u661F\u30FB\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB\u306E\u82F1\u96C4\u672C\u4F53\u3068\u88C5\u5099\u672C\u4F53\u304C\u542B\u307E\u308C\u308B\u524D\u63D0\u3067\u3059\u3002", "note");
    const sourceNote = node2("p", "\u5358\u9A0E\u6226\u306E\u30E1\u30FC\u30EB\u3092\u4F7F\u3046\u5834\u5408\u3082\u3001\u88C5\u5099\u672C\u4F53\u306E\u6BBA\u50B7\u30FBHP\u3068\u9060\u5F81\u5C02\u7528\u30B9\u30AD\u30EB\u3092\u533A\u5225\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u9060\u5F81\u5C02\u7528\u30B9\u30AD\u30EB\u306F\u6226\u95D8\u5F62\u5F0F\u3068\u5F79\u5272\u306B\u5FDC\u3058\u3066\u6271\u3044\u307E\u3059\u3002", "note");
    const joiners4 = Array.from({ length: 4 }, () => select3([["", "\u306A\u3057"], ...pool.joiners.map((hero) => [hero.id, hero.name])]));
    const joinPicks = node2("div", "", "opt-mini");
    joiners4.forEach((field, j) => {
      field.addEventListener("change", () => {
        field.title = pool.joiners.find((hero) => hero.id === field.value)?.effect ?? "";
      });
      joinPicks.append(label("\u4E57\u308A\u82F1\u96C4 " + (j + 1), field));
    });
    const joinPanel = disclosure(i === 0 ? "\u958B\u59CB\u6642\u306E\u4E57\u308A\u82F1\u96C4" : "\u4E57\u308A\u82F1\u96C4", joinPicks);
    const city = makeCity(key);
    const rows = node2("div", "", "army-grid");
    rows.id = `opt-${key}-rows`;
    const units = disclosure("\u5175\u58EB\u30B9\u30C6\u30FC\u30BF\u30B9", rows);
    units.open = true;
    box.append(title);
    if (i === 1) box.append(presetLabel);
    box.append(picks, note, joinPanel, units, sourceLabel, sourceNote);
    teams.append(box);
    const army = makeArmy(key, name.textContent, options4.profiles, options4.defaults[sides2[i]], edit, {
      prefix: "opt-",
      editEmpty: true,
      totalOnly: i === 0
    });
    return {
      box,
      name,
      originals,
      originalGrowth,
      joiners: joiners4,
      joinPanel,
      city,
      army,
      units,
      preset,
      source: source2,
      note,
      growth: /* @__PURE__ */ new Map(),
      baseSource: "included"
    };
  });
  const [player, enemy] = armies2;
  const scope = node2("section", "", "opt-scope");
  scope.append(node2("h4", "\u81EA\u8ECD\u306E\u63A2\u7D22\u7BC4\u56F2"), node2("p", "\u5175\u58EB\u6BD4\u7387\u306F\u76FE\uFF0F\u69CD\uFF0F\u5F13 50 : 20 : 30 \u3092\u57FA\u6E96\u306B\u63A2\u7D22\u3057\u307E\u3059\u3002", "note"));
  player.box.append(scope);
  const fixed = [["fixed", "\u56FA\u5B9A"], ["search", "\u63A2\u7D22"]];
  const leaderScope = types4.map(() => select3(fixed));
  const joinScope = select3(fixed);
  const checks = types4.map(() => /* @__PURE__ */ new Map());
  const joinChecks = /* @__PURE__ */ new Map();
  const drawers = [];
  function checkboxList(items, map, pane, heroType) {
    const grid = node2("div", "", "opt-checks");
    const mark = (value) => {
      map.forEach(({ field }) => {
        field.checked = value;
      });
      redraw();
      edit();
    };
    for (const hero of items) {
      const holder = node2("div", "", "opt-candidate");
      const field = Object.assign(node2("input"), { type: "checkbox", value: hero.id });
      map.set(hero.id, { field });
      const item = label(heroType ? `S${hero.generation}: ${hero.name}` : hero.name, field);
      if (!heroType) {
        item.classList.add("candidate-joiner");
        const name = node2("span", hero.name);
        item.replaceChildren(field, name, node2("small", hero.effect, "note"));
      }
      holder.append(item);
      if (heroType) {
        const rank = node2("div", "", "opt-rank");
        map.get(hero.id).rank = rank;
        holder.append(rank);
      }
      grid.append(holder);
    }
    pane.append(button("\u3059\u3079\u3066\u9078\u629E", () => mark(true)), button("\u89E3\u9664", () => mark(false)), grid);
    pane.addEventListener("change", (event) => {
      if (event.target.type === "checkbox") redraw();
    });
  }
  leaderScope.forEach((field, i) => {
    const section = node2("div", "", "opt-scope-row");
    const controls = node2("div");
    const list4 = disclosure("\u5019\u88DC\u3092\u9078\u629E", controls);
    checkboxList(pool.leaders.filter((hero) => hero.type === types4[i]), checks[i], controls, true);
    section.append(label(troopNames2[i], field), list4);
    scope.append(section);
    drawers.push(list4);
    field.addEventListener("input", () => {
      const id = player.originals[i].value;
      if (id && ![...checks[i].values()].some((item) => item.field.checked)) checks[i].get(id).field.checked = true;
      list4.open = field.value === "search";
      redraw();
    });
  });
  const joinSection = node2("div", "", "opt-scope-row");
  const joining = node2("div");
  joining.append(node2("p", "4\u67A0\u56FA\u5B9A\u3001\u540C\u3058\u82F1\u96C4\u306F\u6700\u59272\u4EBA\u3002\u5019\u88DC\u30922\u7A2E\u985E\u4EE5\u4E0A\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002", "note"));
  checkboxList(pool.joiners, joinChecks, joining, false);
  const joinList = disclosure("\u5019\u88DC\u3092\u9078\u629E", joining);
  joinSection.append(label("\u4E57\u308A\u82F1\u96C4", joinScope), joinList);
  scope.append(joinSection);
  const readGrowth = (army, id) => army.growth.get(id) ?? maxGrowth;
  function drawGrowth(container2, army, hero) {
    container2.replaceChildren();
    if (!hero) return;
    const state = { ...readGrowth(army, hero.id) };
    const fields = node2("div", "", "growth-controls");
    const star = makeGrowthSelect("\u661F\u6BB5\u968E", "\u661F5\uFF08\u6700\u5927\uFF09", "5", starChoices, state.star);
    const gear = makeGrowthSelect("\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB", "Lv.10\uFF08\u6700\u5927\uFF09", 10, gearChoices, state.gearLevel);
    function sync() {
      army.growth.set(hero.id, { star: star.read(), gearLevel: Number(gear.read()) });
    }
    function makeGrowthSelect(title, caption, maximum, choices, value) {
      const custom = select3(choices, value === maximum ? choices[0][0] : value);
      const mode2 = select3([["max", caption], ["custom", "\u6307\u5B9A\u3059\u308B"]], value === maximum ? "max" : "custom");
      const detail = label(title + "\u306E\u5024", custom);
      detail.hidden = mode2.value === "max";
      for (const [field, suffix] of [[mode2, title], [custom, title + "\u306E\u5024"]]) {
        field.setAttribute("aria-label", hero.name + "\u306E" + suffix);
      }
      mode2.addEventListener("input", () => {
        detail.hidden = mode2.value === "max";
        sync();
      });
      custom.addEventListener("input", sync);
      fields.append(label(title, mode2), detail);
      return { read: () => mode2.value === "max" ? maximum : custom.value };
    }
    container2.append(fields);
  }
  let available = /* @__PURE__ */ new Map();
  function updateObjective() {
    const eligible = mode.value === "rally" && own.value === "defense";
    objectiveLabel.hidden = objective.disabled = !eligible;
    maxRalliesLabel.hidden = maxRallies.disabled = !eligible || objective.value !== "defense";
  }
  function syncPresets() {
    available = populatePresets(enemy.preset, options4.presets, enemyRole(), byId);
  }
  function redraw() {
    updateObjective();
    armies2.forEach((army, i) => {
      army.name.textContent = i === 0 ? `\u63A2\u7D22\u5BFE\u8C61\u30FB\u81EA\u8ECD\uFF08${sideNames2[sides2.indexOf(roleAt(i))]}\uFF09` : `\u4EEE\u60F3\u6575\uFF08${sideNames2[sides2.indexOf(roleAt(i))]}\uFF09`;
      army.joinPanel.hidden = mode.value !== "rally";
      army.note.textContent = army.baseSource === "separate" ? "\u9078\u3093\u3060\u661F\u306E\u653B\u9632\u3092\u5225\u306B\u52A0\u7B97\u3057\u307E\u3059\u3002\u88C5\u5099\u672C\u4F53\u306F\u5165\u529B\uFF05\u306B\u542B\u307E\u308C\u308B\u524D\u63D0\u3067\u3059\u3002" : "\u5165\u529B\uFF05\u306B\u306F\u3001\u9078\u3093\u3060\u661F\u30FB\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB\u306E\u82F1\u96C4\u672C\u4F53\u3068\u88C5\u5099\u672C\u4F53\u304C\u542B\u307E\u308C\u308B\u524D\u63D0\u3067\u3059\u3002";
      army.originalGrowth.forEach((container2, j) => drawGrowth(
        container2,
        army,
        byId.get(army.originals[j].value)
      ));
    });
    const originals = player.originals.map((field) => field.value);
    const candidateIds2 = [];
    drawers.forEach((list4, i) => {
      const active2 = leaderScope[i].value === "search";
      list4.hidden = !active2;
      let checked = 0;
      checks[i].forEach(({ field, rank }, id) => {
        if (field.checked) checked++;
        if (field.checked && active2) candidateIds2.push(id);
        const hero = active2 && field.checked && id !== originals[i] ? byId.get(id) : null;
        drawGrowth(rank, player, hero, own.value, "candidate-" + i);
      });
      list4.querySelector("summary").textContent = `\u5019\u88DC\u3092\u9078\u629E\uFF08${checked}\u4EBA\uFF09`;
    });
    for (const [i, army] of armies2.entries()) {
      const ids = army.originals.map((field) => field.value);
      if (!i) ids.push(...candidateIds2);
      if (ids.some((id) => isRallyWeapon(byId.get(id), roleAt(i), mode.value) && byId.get(id).weapon.stat === null)) {
        army.note.textContent += " \u30A2\u30ED\u30F3\u30BE\u306E\u300C\u929B\u5F37\u5316\u300D\u306F\u96C6\u7D50\u6642\u306E\u4E0E\u30C0\u30E1\u30FC\u30B8\u306B\u5225\u9014\u9069\u7528\u3057\u307E\u3059\u3002";
      }
    }
    joinSection.hidden = mode.value !== "rally";
    joinList.hidden = joinScope.value !== "search";
  }
  function applyPreset() {
    const preset = available.get(enemy.preset.value);
    if (!preset) return;
    enemy.originals.forEach((field, i) => {
      field.value = preset.heroes[i];
    });
    enemy.units.open = true;
    redraw();
    edit();
  }
  enemy.preset.addEventListener("change", applyPreset);
  own.addEventListener("input", () => {
    const preset = enemy.preset.value;
    syncPresets();
    if (preset && available.has(preset)) {
      enemy.preset.value = preset;
      applyPreset();
    }
    redraw();
  });
  mode.addEventListener("input", () => {
    const total2 = defaultArmyTotal(mode.value);
    for (const { army } of armies2) army.setDefaultTotal(total2);
    redraw();
  });
  objective.addEventListener("input", updateObjective);
  for (const field of player.originals) field.addEventListener("input", redraw);
  for (const field of enemy.originals) field.addEventListener("input", () => {
    enemy.preset.value = "";
    redraw();
  });
  joinScope.addEventListener("input", () => {
    joinList.open = joinScope.value === "search";
    redraw();
  });
  function applyBonuses(index, bonuses) {
    const army = armies2[index];
    army.army.setBonuses(bonuses);
    army.city.resetInput();
    armies2[1 - index].city.resetInput(true);
    army.baseSource = "included";
    army.source.value = "separate";
    army.units.open = true;
    redraw();
    edit();
  }
  armies2.forEach((army, index) => {
    const mail = makeSideMail(
      `opt-${index}-`,
      "\u6226\u95D8\u30E1\u30FC\u30EB\u306E\u753B\u50CF\u304B\u3089\u53D6\u308A\u8FBC\u3080",
      (bonuses) => applyBonuses(index, bonuses),
      index === 0 ? "left" : "right"
    );
    army.units.after(mail.panel);
    mail.connect();
  });
  form2.addEventListener("input", (event) => {
    if (!event.target.closest('details[id$="stat-import"]')) edit();
  });
  form2.addEventListener("invalid", (event) => {
    for (let parent = event.target.parentElement; parent && parent !== form2; parent = parent.parentElement) {
      if (parent instanceof HTMLDetailsElement) parent.open = true;
    }
  }, true);
  syncPresets();
  redraw();
  function read() {
    const input = {
      version: 3,
      mode: mode.value,
      own: own.value,
      quality: quality.value,
      seed: seed.value,
      ...!maxRallies.disabled ? { maxRallies: Number(maxRallies.value) } : {},
      search: {
        leaders: leaderScope.map((field, i) => field.value === "fixed" ? "fixed" : [...checks[i]].filter(([, item]) => item.field.checked).map(([id]) => id)),
        joiners: mode.value !== "rally" || joinScope.value === "fixed" ? "fixed" : { ids: [...joinChecks].filter(([, item]) => item.field.checked).map(([id]) => id), slots: 4 },
        ratios: true
      }
    };
    armies2.forEach((army, i) => {
      const original = army.originals.map((field) => field.value || null);
      const ids = /* @__PURE__ */ new Set([...original.filter(Boolean), ...i === 0 ? input.search.leaders.flatMap((ids2) => ids2 === "fixed" ? [] : ids2) : []]);
      input[roleAt(i)] = {
        units: army.army.read(),
        original,
        heroes: [...ids].map((id) => ({ id, ...readGrowth(army, id) })),
        joiners: mode.value === "rally" ? army.joiners.map((field) => field.value).filter(Boolean) : [],
        city: army.city.read(),
        skillSource: army.source.value,
        baseSource: army.baseSource
      };
    });
    return input;
  }
  function editor() {
    return Object.fromEntries(armies2.map((army, index) => [roleAt(index), army.army.editor()]));
  }
  function setOriginals(army, originals, joiners4) {
    army.originals.forEach((field, i) => {
      field.value = originals[i] ?? "";
    });
    army.joiners.forEach((field, i) => {
      field.value = joiners4[i] ?? "";
      field.title = pool.joiners.find((hero) => hero.id === field.value)?.effect ?? "";
    });
  }
  function setScope(search) {
    leaderScope.forEach((field, i) => {
      const ids = search?.leaders[i] ?? "fixed";
      field.value = ids === "fixed" ? "fixed" : "search";
      drawers[i].open = field.value === "search";
      checks[i].forEach((item, id) => {
        item.field.checked = ids !== "fixed" && ids.includes(id);
      });
    });
    const joins = search?.joiners ?? "fixed";
    joinScope.value = joins === "fixed" ? "fixed" : "search";
    joinList.open = joinScope.value === "search";
    joinChecks.forEach((item, id) => {
      item.field.checked = joins !== "fixed" && joins.ids.includes(id);
    });
  }
  function setRunSettings(input) {
    own.value = input.own;
    quality.value = input.quality;
    objective.value = input.maxRallies ? "defense" : "win";
    maxRallies.value = String(input.maxRallies ?? 10);
  }
  function restore(input, editors = {}) {
    mode.value = input.mode;
    seed.value = input.seed;
    setRunSettings(input);
    syncPresets();
    armies2.forEach((army, index) => {
      const side = roleAt(index);
      const data = input[side];
      army.army.write(data.units, editors[side]);
      army.baseSource = data.baseSource;
      army.source.value = data.skillSource;
      army.city.write(data.city);
      setOriginals(army, data.original, data.joiners);
      army.growth.clear();
      for (const { id, star, gearLevel } of data.heroes) army.growth.set(id, { star, gearLevel });
    });
    setScope(input.search);
    redraw();
    edit();
  }
  function normalizeWeapons(units, weaponSlots, source2, city, role2) {
    const values = units.map((unit) => ({ ...unit, bonuses: [...unit.bonuses] }));
    if (source2 === "included") return values;
    const included = [0, 0, 0, 0];
    for (const slot of weaponSlots) {
      const weapon = byId.get(slot.id)?.weapon;
      if (weapon?.stat === null || !slot.weapon || slot.weaponStats !== "included" || !isRallyWeapon(byId.get(slot.id), role2, mode.value)) continue;
      included[weapon.stat] += weapon.values[slot.weapon - 1];
    }
    return values.map((unit) => ({ ...unit, bonuses: unit.bonuses.map((bonus2, i) => {
      if (!included[i]) return bonus2;
      const ownCity = city?.[role2].input[i] ?? 0;
      const enemyCity = i < 2 ? city?.[role2 === "attack" ? "defense" : "attack"].enemyDown.input[i] ?? 0 : 0;
      const base = 100 + ownCity - enemyCity;
      return (100 + bonus2) * base / (base + included[i]) - 100;
    }) }));
  }
  function write(simulation, ownRole, applied) {
    mode.value = simulation.mode;
    seed.value = simulation.seed;
    const sameRole = applied?.own === ownRole;
    setRunSettings({
      own: ownRole,
      quality: applied?.quality ?? quality.value,
      maxRallies: sameRole ? applied.maxRallies : void 0
    });
    syncPresets();
    const city = applied ? Object.fromEntries(sides2.map((key) => [key, applied[key].city])) : null;
    armies2.forEach((army, i) => {
      const key = roleAt(i);
      const prior = applied?.[key];
      const settings3 = simulation[key + "Heroes"];
      const slots = settings3.leaders.filter((slot) => isRallyWeapon(byId.get(slot.id), key, mode.value));
      const established = slots.filter((slot) => slot.weapon > 0 && byId.get(slot.id).weapon.stat !== null);
      army.source.value = established.length && established.every((slot) => slot.weaponStats === "included") ? "included" : "separate";
      army.army.write(normalizeWeapons(simulation[key], slots, army.source.value, city, key));
      army.baseSource = settings3.addHeroStats ? "separate" : "included";
      army.growth.clear();
      army.city.write(prior?.city);
      const original = prior?.original ?? types4.map((type) => settings3.leaders.find((slot) => byId.get(slot.id)?.type === type)?.id ?? null);
      setOriginals(army, original, settings3.joiners.map((slot) => slot.id));
      for (const slot of settings3.leaders) {
        const applicable = isRallyWeapon(byId.get(slot.id), key, mode.value);
        army.growth.set(slot.id, { star: "5", gearLevel: slot.weapon ? 2 * slot.weapon : applicable ? 0 : 10 });
      }
      for (const hero of prior?.heroes ?? []) {
        const catalog = byId.get(hero.id);
        const star = Array.isArray(hero.base) ? starChoices.find(([key2]) => hero.base.every((value) => value === catalog.progression.stars[key2]))?.[0] : "5";
        army.growth.set(hero.id, { star: star ?? "5", gearLevel: hero.gearLevel ?? 10 });
      }
    });
    setScope(sameRole ? applied.search : void 0);
    redraw();
    edit();
  }
  const settings2 = node2("div", "", "editor-pair");
  settings2.append(mode.closest("label"), own.closest("label"), objectiveLabel, maxRalliesLabel);
  const runSettings = node2("div", "", "editor-pair");
  runSettings.append(quality.closest("label"), seed.closest("label"));
  const buffs = armies2.map((army, i) => {
    const block = node2("section", "", "buff-side");
    block.append(node2("h3", i === 0 ? "\u81EA\u8ECD" : "\u4EEE\u60F3\u6575"), army.city.element);
    return block;
  });
  scope.remove();
  tools.remove();
  return { form: form2, inputs, actions, read, write, editor, restore, applyBonuses, parts: { settings: settings2, runSettings, armies: armies2, buffs, scope } };
}

// ../production/frontend/ratio-map.js
var pct = new Intl.NumberFormat("ja-JP", { style: "percent", maximumFractionDigits: 1 });
var integer = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });
var score = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 4 });
function renderRatioMap(container, data, selected, open, fill, frozen) {
  container.replaceChildren();
  const plot = node2("canvas");
  const metric = data.maxRallies ? "\u7DCF\u5408\u30B9\u30B3\u30A2" : "\u52DD\u7387";
  const value = (point) => data.maxRallies ? point.score : point.winRate;
  const format2 = data.maxRallies ? score : pct;
  const unit = data.maxRallies ? "\u8A66\u884C" : "\u6226";
  const maximum = data.maxRallies ? data.maxRallies + 1 : 1;
  plot.width = 620;
  plot.height = 500;
  plot.setAttribute("role", "img");
  plot.setAttribute("aria-label", `\u5175\u58EB\u6BD4\u7387\u3068${metric}\u306E\u30D2\u30FC\u30C8\u30DE\u30C3\u30D7\u3002\u5EA7\u6A19\u3068${metric}\u306F\u4E0B\u306E\u8868\u3067\u3082\u53C2\u7167\u3067\u304D\u307E\u3059\u3002`);
  const context = plot.getContext("2d");
  const left = 62;
  const top = 25;
  const width = 485;
  const height = 395;
  const x = (shield) => left + width * shield / 100;
  const y = (lance) => top + height * (100 - lance) / 100;
  const colors = (rate3) => `hsl(198 52% ${95 - rate3 * 66}%)`;
  const size = [Math.max(3, width * data.step / 100 - 1), Math.max(3, height * data.step / 100 - 1)];
  context.font = "15px sans-serif";
  context.lineWidth = 1;
  for (let v = 0; v <= 100; v += 20) {
    context.fillStyle = "#52606b";
    context.textAlign = "center";
    context.fillText(String(v), x(v), y(0) + 23);
    context.textAlign = "right";
    context.fillText(String(v), x(0) - 13, y(v) + 5);
  }
  context.textAlign = "center";
  context.fillText("\u76FE\u5175 %", x(50), y(0) + 50);
  context.save();
  context.translate(left - 48, y(50));
  context.rotate(-Math.PI / 2);
  context.fillText("\u69CD\u5175 %", 0, 0);
  context.restore();
  context.strokeStyle = "#ccd2d7";
  context.beginPath();
  context.moveTo(x(0), y(0));
  context.lineTo(x(0), y(100));
  context.lineTo(x(100), y(0));
  context.closePath();
  context.stroke();
  const sorted = [...data.points].sort((a, b) => a.ratio[1] - b.ratio[1] || a.ratio[0] - b.ratio[0]);
  const measured = sorted.filter((point) => point.trials && !point.limit);
  const best = measured.reduce((a, b) => {
    if (!a || value(b) > value(a)) return b;
    if (data.maxRallies && value(b) === value(a) && b.meanRepelled > a.meanRepelled) return b;
    return a;
  }, null);
  for (const point of sorted) {
    const [a, b] = point.ratio;
    context.fillStyle = point.trials && !point.limit ? colors(value(point) / maximum) : point.counts ? "#dadddf" : "#f4f5f6";
    context.fillRect(x(a) - size[0] / 2, y(b) - size[1] / 2, ...size);
    if ((!point.trials || point.limit) && size[0] >= 8) {
      context.strokeStyle = "#aeb7bd";
      context.beginPath();
      context.moveTo(x(a) - size[0] / 2, y(b) + size[1] / 2);
      context.lineTo(x(a) + size[0] / 2, y(b) - size[1] / 2);
      context.stroke();
    }
  }
  for (const [point, color, sign] of [[best, "#a34a32", "+"], [selected, "#172b37", "\u25CB"]]) {
    if (!point) continue;
    context.fillStyle = color;
    context.font = "bold 23px sans-serif";
    context.textAlign = "center";
    context.fillText(sign, x(point.ratio[0]), y(point.ratio[1]) + 8);
  }
  const legend = node2("div", "", "opt-map-legend");
  legend.append(
    node2("span", format2.format(0)),
    node2("span", "", "opt-map-scale"),
    node2("span", format2.format(maximum)),
    node2("span", `\u7070\u8272\uFF1D\u672A\u63A2\u7D22\u30FB\u5224\u5B9A\u4FDD\u7559\u3000\u25CB \u9078\u629E\u4E2D\u3000\uFF0B \u30DE\u30C3\u30D7\u6700\u9AD8${metric}`)
  );
  const readout = node2("p", "", "opt-map-readout");
  const describe2 = (point) => {
    const ratio = point.ratio.map((n) => Number(n.toFixed(2))).join(" / ");
    const counts = point.counts?.map((n) => integer.format(n)).join(" / ") ?? "\u5175\u6570\u4E0A\u9650\u5916";
    const result = point.trials ? point.limit ? "\u8A08\u7B97\u4E0A\u9650\u5230\u9054" : `${format2.format(value(point))}\uFF08${integer.format(point.trials)}${unit}\uFF09` : "\u672A\u63A2\u7D22";
    return `${ratio}  \xB7  ${counts}\u4EBA  \xB7  ${result}`;
  };
  readout.textContent = describe2(sorted.find((point) => point.ratio.join(",") === selected.ratio.join(",")) ?? best ?? sorted[0]);
  const choose = (point) => {
    readout.textContent = describe2(point);
    if (point.trials && point.key) open(point.key);
  };
  plot.addEventListener("click", (event) => {
    const rect = plot.getBoundingClientRect();
    const a = (event.clientX - rect.left) * plot.width / rect.width;
    const b = (event.clientY - rect.top) * plot.height / rect.height;
    const point = sorted.reduce((nearest, p) => {
      const length = Math.hypot(x(p.ratio[0]) - a, y(p.ratio[1]) - b);
      return length < nearest.length ? { p, length } : nearest;
    }, { length: 19 }).p;
    if (point) choose(point);
  });
  const details = node2("details");
  details.append(node2("summary", "\u5EA7\u6A19\u5225\u306E\u6570\u5024"));
  const list4 = table(["\u76FE\uFF0F\u69CD\uFF0F\u5F13", metric, data.maxRallies ? "\u8A66\u884C\u6570" : "\u6226\u6570"]);
  const paging = node2("div", "", "opt-buttons");
  let offset = 0;
  const back = button("\u524D\u3078", () => {
    offset -= 25;
    page();
  });
  const forward = button("\u6B21\u3078", () => {
    offset += 25;
    page();
  });
  paging.append(back, forward);
  function page() {
    list4.tBodies[0].replaceChildren();
    for (const point of sorted.slice(offset, offset + 25)) {
      const row = list4.tBodies[0].insertRow();
      row.insertCell().append(button(point.ratio.map((n) => Number(n.toFixed(2))).join(" / "), () => choose(point), "opt-link"));
      row.insertCell().textContent = point.trials ? point.limit ? "\u8A08\u7B97\u4E0A\u9650" : format2.format(value(point)) : "\u672A\u63A2\u7D22";
      row.insertCell().textContent = point.trials ? integer.format(point.trials) : "\u2014";
    }
    back.disabled = offset === 0;
    forward.disabled = offset + 25 >= sorted.length;
  }
  page();
  details.append(list4, paging);
  const actions = node2("div", "", "opt-buttons");
  actions.append(node2("span", data.fixed ? "\u6BD4\u7387\u56FA\u5B9A" : `\u672A\u63A2\u7D22 ${integer.format(data.missing)}\u70B9`, "note"));
  if (data.missing && !frozen) actions.append(button("\u3053\u306E\u7DE8\u6210\u306E\u5168\u6BD4\u7387\u3092\u8ABF\u3079\u308B", fill));
  container.append(actions, plot, legend, readout, details);
}

// ../production/frontend/optimizer-results.js
var int = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });
var percent = new Intl.NumberFormat("ja-JP", { style: "percent", maximumFractionDigits: 2 });
var bonus = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 2 });
var scoreFormat = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 4 });
var winRankingNote = "\u52DD\u7387\u3092\u540C\u7B49\u3068\u5224\u5B9A\u3057\u305F\u5019\u88DC\u306F\u3001\u81EA\u8ECD\u3068\u6575\u306E\u5E73\u5747\u6B8B\u5B58\u5175\u6570\u306E\u5DEE\u304C\u5927\u304D\u3044\u9806\u306B\u4E26\u3073\u307E\u3059\u3002\u5DEE\u304C\u540C\u3058\u5834\u5408\u306F\u81EA\u8ECD\u306E\u5E73\u5747\u640D\u5931\u304C\u5C11\u306A\u3044\u9806\u3067\u3059\u3002";
var defenseRankingNote = "\u7DCF\u5408\u30B9\u30B3\u30A2\u306F\u5E73\u5747\u6483\u7834\u56DE\u6570\u3068\u6B8B\u5B58\u8A55\u4FA1\u306E\u5408\u8A08\u3067\u3059\u3002\u540C\u70B9\u306E\u5834\u5408\u306F\u5E73\u5747\u6483\u7834\u56DE\u6570\u304C\u591A\u3044\u9806\u3067\u3059\u3002";
function battleStats(first, archive) {
  let { battleBonuses } = first;
  if (!battleBonuses) {
    const saved = archive?.details[first.key];
    if (!saved) return node2("p", "\u3053\u306E\u7D44\u306E\u6226\u95D8\u6642\u306E\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306F\u8A18\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002", "note");
    const own = saved.applied.own === "defense" ? 1 : 0;
    battleBonuses = [own, 1 - own].map((side) => saved.breakdown[side].after.map((unit) => unit.bonuses));
  }
  const [self, enemy] = battleBonuses;
  const element2 = table(["\u5175\u7A2E\u30FB\u9805\u76EE", "\u81EA\u8ECD", "\u4EEE\u60F3\u6575"], "opt-battle-stats");
  element2.createCaption().textContent = "\u6226\u95D8\u6642\u306E\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9";
  self.forEach((unit, type) => unit.forEach((value, index) => {
    const row = element2.tBodies[0].insertRow();
    const heading2 = node2("th", troopNames2[type] + " " + stats[index]);
    heading2.scope = "row";
    row.append(heading2);
    const opponent = enemy[type][index];
    const cells = [value, opponent].map((number3) => {
      const cell = row.insertCell();
      cell.textContent = bonus.format(number3) + "%";
      return cell;
    });
    if (cells[0].textContent === cells[1].textContent) return;
    const higher = value > opponent ? 0 : 1;
    cells[higher].className = "is-higher";
    cells[1 - higher].className = "is-lower";
  }));
  return element2;
}
function makeResults(container, options4, helpers) {
  const { request: request3, apply, renderBattle, onError, fillMap, archive } = helpers;
  const hasDetail = (key) => !archive || Object.hasOwn(archive.details, key);
  const names = new Map([...options4.heroes, ...options4.joiners].map((hero) => [hero.id, hero.name]));
  const heroNames = (row) => row.leaderIds.map((id) => names.get(id) ?? "\u306A\u3057").join(" / ");
  const joinNames = (row) => row.joinerIds.length ? [...new Set(row.joinerIds)].map((id) => {
    const count2 = row.joinerIds.filter((other) => other === id).length;
    return names.get(id) + (count2 > 1 ? `\xD7${count2}` : "");
  }).join("\u3001") : "\u2014";
  const root = node2("section", "", "workspace-panel results opt-results");
  root.hidden = true;
  root.append(node2("h2", "\u63A2\u7D22\u7D50\u679C", "panel-title"));
  const progress = node2("p", "", "note");
  progress.setAttribute("role", "status");
  const comparison2 = node2("div", "", "opt-compare");
  const tabs = node2("div", "", "workspace-tabs opt-result-tabs");
  const rankingNote = node2("p", "", "note");
  rankingNote.hidden = true;
  const ranking = node2("div", "", "table-scroll");
  const groups = node2("div");
  const map = node2("div", "", "opt-map");
  const detail = node2("section", "", "opt-detail");
  const notes = node2("p", "", "note");
  root.append(progress, comparison2, tabs, rankingNote, ranking, groups, map, detail, notes);
  container.append(root);
  let endpoint3;
  let snapshot;
  let selected;
  let stale = false;
  let pane = 0;
  let detailRequest = 0;
  let groupRequest = 0;
  let mapRequest = 0;
  let offset = 0;
  let detailKey;
  let loadingKey;
  const scoreText = (row) => row.defense ? scoreFormat.format(row.defense.score) : percent.format(row.winRate);
  const searchFilter = types4.map((type, i) => select3([["", "\u3059\u3079\u3066"], ...options4.optimizer.leaders.filter((h) => h.type === type).map((h) => [h.id, h.name])]));
  const groupControls = node2("div", "", "opt-toolbar");
  searchFilter.forEach((field, i) => {
    groupControls.append(label(troopNames2[i], field));
    field.addEventListener("change", () => {
      offset = 0;
      showGroups().catch(onError);
    });
  });
  const groupContent = node2("div");
  groups.append(groupControls, groupContent);
  const panels = [ranking, groups, map];
  const tabButtons = ["\u7DCF\u5408\u4E0A\u4F4D10\u4EF6", "\u4E3B\u82F1\u96C4\u5225", "\u6BD4\u7387\u30DE\u30C3\u30D7"].map((text, i) => button(text, () => {
    selectPane(i);
  }, ""));
  if (archive) {
    tabButtons[1].hidden = !archive.hasGroups;
    tabButtons[2].hidden = true;
  }
  tabs.append(...tabButtons);
  function updateRankingNote() {
    rankingNote.textContent = snapshot?.maxRallies ? defenseRankingNote : winRankingNote;
    rankingNote.hidden = pane !== 0 || !snapshot?.top.length || !snapshot.maxRallies && !snapshot.top.some((row) => row.tieGroup);
  }
  function selectPane(index) {
    pane = index;
    updateRankingNote();
    panels.forEach((panel, i) => {
      panel.hidden = i !== pane;
    });
    tabButtons.forEach((field, i) => field.setAttribute("aria-pressed", i === pane));
    if (pane === 1) showGroups().catch(onError);
    if (pane === 2) showMap().catch(onError);
  }
  function rowsTable(rows) {
    const headings = snapshot.maxRallies ? ["\u7DCF\u5408\u30B9\u30B3\u30A2", "\u5E73\u5747\u6483\u7834\u56DE\u6570", "\u521D\u6226\u9632\u885B\u7387", `${snapshot.maxRallies}\u56DE\u9632\u885B\u7387`, "\u8A55\u4FA1\u8A66\u884C\u6570"] : ["\u52DD\u7387", "\u81EA\u8ECD\u751F\u5B58\uFF08\u4E2D\u592E\u5024\uFF09", "\u6575\u751F\u5B58\uFF08\u4E2D\u592E\u5024\uFF09", "\u8A55\u4FA1\u6226\u6570"];
    const element2 = table(["\u9806\u4F4D", "\u4E3B\u82F1\u96C4\uFF08\u76FE\uFF0F\u69CD\uFF0F\u5F13\uFF09", "\u4E57\u308A\u82F1\u96C4", "\u76FE\uFF0F\u69CD\uFF0F\u5F13 %", ...headings], "opt-ranking");
    rows.forEach((row, index) => {
      const tr = element2.tBodies[0].insertRow();
      tr.classList.toggle("selected", selected?.key === row.key);
      if (hasDetail(row.key)) {
        const rank = button(String(index + 1), () => open(row.key).catch(onError), "opt-link");
        rank.setAttribute("aria-label", `${index + 1}\u4F4D ${heroNames(row)}\u306E\u8A73\u7D30`);
        tr.insertCell().append(rank);
        const title = button(heroNames(row), () => open(row.key).catch(onError), "opt-link");
        tr.insertCell().append(title);
      } else {
        tr.insertCell().textContent = index + 1;
        tr.insertCell().textContent = heroNames(row);
      }
      const defense = row.defense;
      const metrics = defense ? [
        scoreText(row),
        scoreFormat.format(defense.meanRepelled) + "\u56DE",
        percent.format(defense.winsByRound[0] / defense.validTrials),
        percent.format(defense.clears / defense.validTrials),
        int.format(row.evaluationTrials)
      ] : [
        scoreText(row),
        row.medianSelf == null ? "\u2014" : int.format(row.medianSelf),
        row.medianEnemy == null ? "\u2014" : int.format(row.medianEnemy),
        int.format(row.evaluationTrials) + "\u6226"
      ];
      for (const value of [joinNames(row), row.ratio.map((n) => bonus.format(n)).join(" / "), ...metrics]) {
        tr.insertCell().textContent = value;
      }
      if (row.tieGroup) tr.cells[4].title = "\u52DD\u7387\u540C\u7B49\u306E\u5019\u88DC\u304C\u3042\u308A\u307E\u3059";
    });
    return element2;
  }
  async function showGroups() {
    if (snapshot?.state !== "completed" && snapshot?.state !== "mapping") {
      groupContent.textContent = "\u63A2\u7D22\u5B8C\u4E86\u5F8C\u306B\u8868\u793A\u3057\u307E\u3059\u3002";
      return;
    }
    const requestId2 = ++groupRequest;
    const query = new URLSearchParams({ offset, limit: 10 });
    types4.forEach((type, i) => {
      if (searchFilter[i].value) query.set(type, searchFilter[i].value);
    });
    const { groups: data, total: total2 } = archive ? archive.filterGroups(searchFilter.map((field) => field.value), offset, 10) : await request3(endpoint3 + "/groups?" + query);
    if (requestId2 !== groupRequest) return;
    groupContent.replaceChildren();
    if (!data.length) groupContent.append(node2("p", "\u6761\u4EF6\u306B\u5408\u3046\u7D44\u307F\u5408\u308F\u305B\u304C\u3042\u308A\u307E\u305B\u3093\u3002", "note"));
    const leading = table(["\u4E3B\u82F1\u96C4\u306E\u7D44\u307F\u5408\u308F\u305B", snapshot.maxRallies ? "\u7D44\u5185\u9996\u4F4D\u306E\u7DCF\u5408\u30B9\u30B3\u30A2" : "\u7D44\u5185\u9996\u4F4D\u306E\u52DD\u7387", "\u8A55\u4FA1\u6BB5\u968E"]);
    for (const rows of data) {
      const row = leading.tBodies[0].insertRow();
      row.insertCell().textContent = heroNames(rows[0]);
      row.insertCell().textContent = scoreText(rows[0]);
      row.insertCell().textContent = rows[0].stage === "final" ? "\u6700\u7D42\u8A55\u4FA1" : "\u4E88\u9078\u306E\u307F";
    }
    const leadingScroll = node2("div", "", "table-scroll");
    leadingScroll.append(leading);
    if (data.length) groupContent.append(leadingScroll);
    data.forEach((rows, i) => {
      const wrap = node2("div", "", "table-scroll");
      wrap.append(rowsTable(rows));
      const section = disclosure(heroNames(rows[0]) + (rows[0].stage === "final" ? "" : "\uFF08\u4E88\u9078\u306E\u307F\uFF09"), wrap);
      section.append(battleStats(rows[0], archive));
      section.open = i === 0;
      groupContent.append(section);
    });
    const buttons = node2("div", "", "opt-buttons");
    const back = button("\u524D\u306E\u7D44", () => {
      offset -= 10;
      showGroups().catch(onError);
    });
    const forward = button("\u6B21\u306E\u7D44", () => {
      offset += 10;
      showGroups().catch(onError);
    });
    back.disabled = offset === 0;
    forward.disabled = offset + 10 >= total2;
    buttons.append(back, node2("span", `${total2}\u7D44`, "note"), forward);
    if (total2) groupContent.append(buttons);
  }
  async function showMap() {
    const id = ++mapRequest;
    if (!selected || !["completed", "mapping"].includes(snapshot?.state)) {
      map.textContent = "\u63A2\u7D22\u5B8C\u4E86\u5F8C\u3001\u7DE8\u6210\u3092\u9078\u3076\u3068\u8868\u793A\u3057\u307E\u3059\u3002";
      return;
    }
    const key = selected.key;
    const data = archive ? archive.maps[key] : await request3(endpoint3 + "/map?key=" + key);
    if (id !== mapRequest) return;
    renderRatioMap(map, data, selected, (chosen) => {
      if (hasDetail(chosen)) open(chosen).catch(onError);
    }, () => fillMap(key), !!archive || stale || snapshot.state !== "completed");
  }
  function renderBreakdown(panel, breakdown, own) {
    const teams = node2("div", "", "armies opt-breakdown");
    const order = own === "defense" ? [1, 0] : [0, 1];
    order.forEach((side) => {
      const { city, before, after } = breakdown[side];
      const section = node2("section");
      const cityTable = table(["\u5C5E\u6027", "\u5165\u529B\u6642 \u4E0A\u6607 \u2212 \u4F4E\u4E0B", "\u8A66\u7B97\u6642 \u4E0A\u6607 \u2212 \u4F4E\u4E0B"]);
      const value = (up, down) => up === null || down === null ? "\u672A\u78BA\u8A8D" : `${up}% \u2212 ${down}% \uFF1D ${up - down}%`;
      city.forEach(({ c, d, t, u }, i) => {
        const row = cityTable.tBodies[0].insertRow();
        for (const text of [stats[i], value(c, d), value(t, u)]) row.insertCell().textContent = text;
      });
      const bonuses = table(["\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9", "\u5165\u529B\u5024", "\u88DC\u6B63\u5F8C"]);
      before.forEach((unit, type) => unit.bonuses.forEach((n, i) => {
        const row = bonuses.tBodies[0].insertRow();
        for (const text of [
          troopNames2[type] + stats[i],
          bonus.format(n) + "%",
          bonus.format(after[type].bonuses[i]) + "%"
        ]) row.insertCell().textContent = text;
      }));
      section.append(node2("h4", sideNames2[side] + (side === order[0] ? "\uFF08\u81EA\u8ECD\uFF09" : "\uFF08\u4EEE\u60F3\u6575\uFF09")), cityTable, bonuses);
      teams.append(section);
    });
    panel.append(teams);
  }
  function renderDefense(panel, { defense, limited }) {
    const rateText = (rate3) => rate3 == null ? "\u2014" : percent.format(rate3);
    const summary = table(["\u7D42\u4E86\u6761\u4EF6", "\u5E73\u5747\u6B8B\u5B58\u7387", "\u8A72\u5F53\u8A66\u884C\u6570"]);
    for (const [label3, rate3, count2] of [
      ["\u9632\u885B\u5931\u6557\u6642\u306E\u6575", defense.enemyRemainingRate, defense.failures],
      [`${snapshot.maxRallies}\u56DE\u9632\u885B\u6210\u529F\u6642\u306E\u81EA\u8ECD`, defense.defenseRemainingRate, defense.clears]
    ]) {
      const row = summary.tBodies[0].insertRow();
      for (const value of [label3, rateText(rate3), int.format(count2)]) row.insertCell().textContent = value;
    }
    const rounds = table(["\u9023\u7D9A\u6483\u7834\u56DE\u6570", "\u9632\u885B\u7387", "\u9632\u885B\u6210\u529F\u8A66\u884C\u6570", "\u81EA\u8ECD\u6B8B\u5B58\u4E2D\u592E\u5024\uFF08\u76FE\uFF0F\u69CD\uFF0F\u5F13\uFF09"]);
    defense.winsByRound.forEach((count2, i) => {
      const row = rounds.tBodies[0].insertRow();
      const medians = defense.medianSurvivorsByRound?.[i];
      const rate3 = defense.validTrials ? count2 / defense.validTrials : null;
      for (const value of [
        `${i + 1}\u56DE\u4EE5\u4E0A`,
        rateText(rate3),
        int.format(count2),
        medians ? medians.map((n) => int.format(n)).join(" / ") : "\u2014"
      ]) row.insertCell().textContent = value;
    });
    const section = node2("div", "", "table-scroll");
    if (limited) section.append(node2("p", "\u8A08\u7B97\u4E0A\u9650\u306B\u9054\u3057\u305F\u8A66\u884C\u304C\u3042\u308B\u305F\u3081\u9806\u4F4D\u306E\u5BFE\u8C61\u5916\u3067\u3059\u3002", "note"));
    section.append(node2("h4", "\u9023\u7D9A\u9632\u885B\u306E\u5185\u8A33"), summary, rounds);
    panel.append(section);
  }
  async function open(key) {
    const stamp = ++detailRequest;
    loadingKey = key;
    try {
      const response = archive ? archive.details[key] : await request3(endpoint3 + "/candidates/" + key);
      if (stamp !== detailRequest) return;
      selected = response.row;
      if (archive) {
        tabButtons[2].hidden = !Object.hasOwn(archive.maps, key);
        if (pane === 2 && tabButtons[2].hidden) selectPane(0);
      }
      detailKey = key;
      ranking.replaceChildren(rowsTable(snapshot.top));
      detail.replaceChildren();
      const actions = node2("div", "", "opt-buttons");
      actions.append(node2("h3", heroNames(selected)));
      const transferLabel = selected.defense ? "\u521D\u6226\u306E\u6761\u4EF6\u3092\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306B\u53CD\u6620" : "\u6226\u95D8\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306B\u53CD\u6620";
      const transfer = button(transferLabel, () => apply(response.simulation, response.applied));
      transfer.disabled = stale || !["completed", "mapping"].includes(snapshot.state);
      if (apply && response.simulation && response.applied) actions.append(transfer);
      const unit = selected.defense ? "\u8A66\u884C" : "\u6226";
      detail.append(actions, node2("p", `\u76FE\uFF0F\u69CD\uFF0F\u5F13 ${selected.ratio.map((n) => bonus.format(n)).join(" / ")}%\u3000${joinNames(selected)}\u3000\u8A55\u4FA1 ${int.format(selected.evaluationTrials)}${unit} / \u7D2F\u8A08 ${int.format(selected.totalTrials)}${unit}`, "note"));
      if (selected.defense) {
        renderDefense(detail, selected);
      } else if (response.result) {
        const results2 = node2("div", "", "result-sides");
        if (archive) results2.id = "history-optimizer-sides";
        detail.append(results2);
        renderBattle(response.result, response.simulation.mode, results2, response.applied.own);
      } else {
        detail.append(node2("p", "\u4E88\u9078\u306E\u8A55\u4FA1\u3067\u3059\u3002\u6B8B\u5B58\u5175\u6570\u5206\u5E03\u3068\u30B9\u30AD\u30EB\u767A\u52D5\u56DE\u6570\u306F\u6700\u7D42\u8A55\u4FA1\u6E08\u307F\u306E\u7DE8\u6210\u306B\u8868\u793A\u3057\u307E\u3059\u3002", "note"));
      }
      const adjustments = disclosure("\u30B9\u30C6\u30FC\u30BF\u30B9\u88DC\u6B63\u524D\u5F8C");
      renderBreakdown(adjustments, response.breakdown, response.applied.own);
      detail.append(adjustments);
      if (pane === 2) await showMap();
    } finally {
      if (stamp === detailRequest) loadingKey = void 0;
    }
  }
  return {
    root,
    reset(path) {
      endpoint3 = path;
      snapshot = null;
      selected = detailKey = loadingKey = void 0;
      detailRequest++;
      groupRequest++;
      mapRequest++;
      stale = false;
      delete root.dataset.scrollPending;
      root.hidden = false;
      progress.textContent = "\u63A2\u7D22\u4E2D\u2026";
      notes.textContent = "";
      detail.replaceChildren();
      comparison2.replaceChildren();
      ranking.replaceChildren();
      searchFilter.forEach((field) => {
        field.value = "";
      });
      offset = 0;
      selectPane(0);
    },
    markStale() {
      stale = true;
      delete root.dataset.scrollPending;
      if (!root.hidden && snapshot) {
        progress.textContent = "\u6761\u4EF6\u5909\u66F4\u524D\u306E\u63A2\u7D22\u7D50\u679C";
        detail.querySelector("button")?.setAttribute("disabled", "");
        if (pane === 2) showMap().catch(onError);
      }
    },
    preview(data) {
      const preview = disclosure("\u958B\u59CB\u6642\u7DE8\u6210\u306E\u88DC\u6B63\u5185\u8A33");
      preview.id = "optimizer-preview";
      preview.open = true;
      preview.append(node2("p", `\u4E3B\u82F1\u96C4 ${int.format(data.scope.leaderCombinations)}\u901A\u308A\u3000\u4E57\u308A\u5019\u88DC ${data.scope.joinerTypes}\u7A2E\u3000\u6BD4\u7387\u683C\u5B50 ${int.format(data.scope.ratioPoints)}\u70B9`, "note"));
      renderBreakdown(preview, data.breakdown, data.applied.own);
      return preview;
    },
    async update(data) {
      const previous = snapshot?.state;
      snapshot = data;
      progress.textContent = stale ? "\u6761\u4EF6\u5909\u66F4\u524D\u306E\u63A2\u7D22\u7D50\u679C" : `${data.phase}\u3000${int.format(data.candidateCount)}\u7DE8\u6210\u3000${int.format(data.battleCount)}\u6226`;
      if (data.state === "cancelled") progress.textContent += "\uFF08\u505C\u6B62\u30FB\u66AB\u5B9A\uFF09";
      if (data.state === "failed") progress.textContent += "\uFF08\u4E2D\u65AD\uFF09";
      notes.textContent = [data.model, ...data.notes, data.limitedCount ? `\u8A08\u7B97\u4E0A\u9650\u306B\u9054\u3057\u305F ${int.format(data.limitedCount)}\u7DE8\u6210\u3092\u9806\u4F4D\u304B\u3089\u9664\u5916\u3002` : ""].filter(Boolean).join("\u3000");
      updateRankingNote();
      const empty = {
        completed: "\u9806\u4F4D\u3092\u78BA\u5B9A\u3067\u304D\u308B\u5019\u88DC\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
        cancelled: "\u9806\u4F4D\u304C\u51FA\u308B\u524D\u306B\u63A2\u7D22\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002",
        failed: "\u63A2\u7D22\u3092\u5B8C\u4E86\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
      };
      ranking.replaceChildren(data.top.length ? rowsTable(data.top) : node2("p", empty[data.state] ?? "\u5019\u88DC\u3092\u8A55\u4FA1\u4E2D\u3067\u3059\u3002", "note"));
      comparison2.replaceChildren();
      if (data.baseline) {
        const a = node2("div");
        a.append(node2("span", "\u958B\u59CB\u6642\u7DE8\u6210"), node2("strong", data.baseline.limited ? "\u5224\u5B9A\u4FDD\u7559" : scoreText(data.baseline)));
        if (data.state === "completed" && hasDetail(data.baseline.key)) a.append(button("\u8A73\u7D30", () => open(data.baseline.key).catch(onError)));
        comparison2.append(a);
      }
      if (data.top[0]) {
        const b = node2("div");
        const gain = data.baseline && !data.baseline.limited ? data.maxRallies ? data.top[0].defense.score - data.baseline.defense.score : (data.top[0].winRate - data.baseline.winRate) * 100 : null;
        b.append(
          node2("span", data.state === "completed" ? "\u63A2\u7D22\u7BC4\u56F2\u5185\u306E\u6700\u826F\u5019\u88DC" : "\u66AB\u5B9A\u9996\u4F4D"),
          node2("strong", scoreText(data.top[0]))
        );
        if (data.state === "completed" && gain !== null) {
          const difference3 = data.maxRallies ? scoreFormat.format(gain) : `${bonus.format(gain)} pt`;
          b.append(node2("span", `${gain > 0 ? "+" : ""}${difference3}`));
        }
        comparison2.append(b);
      }
      if (data.state === "completed" && previous !== "completed") {
        if (pane === 1) await showGroups();
        if (snapshot !== data) return;
        const key = loadingKey ?? detailKey ?? data.top[0]?.key;
        if (key !== void 0 && hasDetail(key) && previous !== "mapping") await open(key);
        else if (pane === 2) await showMap();
      }
    }
  };
}

// ../production/frontend/optimizer-workflow.js
function buffText(city) {
  const names = ["\u653B\u6483", "\u9632\u5FA1", "\u6BBA\u50B7", "HP", "\u6575\u653B\u6483\u2193", "\u6575\u9632\u5FA1\u2193"];
  const input = [...city.input, ...city.enemyDown.input];
  const trial = [...city.target, ...city.enemyDown.target];
  const describe2 = (values) => values.map((value, index) => value ? names[index] + " " + value + "%" : "").filter(Boolean).join("\u3001") || "\u306A\u3057";
  return describe2(input) + " \u2192 " + describe2(trial.map((value, i) => value === "same" ? input[i] : value));
}
function setupOptimizerWorkflow(controls, options4, { start, preview, copyHere, onBasePreview }) {
  const { form: form2, inputs, parts, read } = controls;
  const names = new Map([...options4.heroes, ...options4.joiners].map((hero) => [hero.id, hero.name]));
  const armyValues = (input, own) => {
    const role2 = own ? input.own : input.own === "attack" ? "defense" : "attack";
    const { city, heroes: heroes4, ...army } = input[role2];
    return { ...army, heroes: heroes4.filter((hero) => army.original.includes(hero.id)), role: role2, mode: input.mode };
  };
  let flow;
  const sides5 = ["own", "enemy"];
  const mailButton = action("\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u5165\u529B\u65B9\u6CD5", () => flow.open("mail", mailButton));
  function editStat(index) {
    const field = parts.armies[index].box.querySelector(".bonus");
    flow.open(sides5[index], mailButton, true, { field });
  }
  const mail = makeBattleMail(
    (values) => {
      values.forEach((bonuses, index) => {
        if (bonuses) controls.applyBonuses(index, bonuses);
      });
      flow.review(sides5.filter((_, index) => values[index]));
      editStat(values.findIndex(Boolean));
    },
    editStat,
    () => parts.armies.map(({ army }) => army.read().flatMap((unit) => unit.bonuses)),
    { prefix: "opt-mail-", names: ["\u81EA\u8ECD", "\u4EEE\u60F3\u6575"] }
  );
  const steps = [
    { id: "mode", label: "\u6226\u95D8\u5F62\u5F0F", nodes: [parts.settings], value: (input) => [input.mode, input.own, input.maxRallies] },
    ...sides5.map((side, index) => ({
      id: side,
      label: index === 0 ? "\u81EA\u8ECD" : "\u4EEE\u60F3\u6575",
      nodes: [parts.armies[index].box],
      value: (input) => armyValues(input, index === 0),
      validate: (input) => armyValues(input, index === 0).units.some((unit) => unit.count > 0) ? "" : "\u7DCF\u5175\u58EB\u6570\u30921\u4EBA\u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    })),
    { id: "buff", label: "\u30D0\u30D5\u4F7F\u7528", nodes: parts.buffs, value: (input) => [input[input.own].city, input[input.own === "attack" ? "defense" : "attack"].city] },
    {
      id: "scope",
      label: "\u63A2\u7D22\u7BC4\u56F2",
      nodes: [parts.scope],
      value: (input) => ({ search: input.search, growth: input[input.own].heroes.filter((hero) => !input[input.own].original.includes(hero.id)) }),
      validate: (input) => {
        if (input.search.leaders.some((ids) => ids !== "fixed" && !ids.length)) return "\u63A2\u7D22\u3059\u308B\u5175\u7A2E\u3054\u3068\u306B\u82F1\u96C4\u30921\u4EBA\u4EE5\u4E0A\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
        if (input.search.joiners !== "fixed" && input.search.joiners.ids.length < 2) return "\u4E57\u308A\u82F1\u96C4\u30922\u7A2E\u985E\u4EE5\u4E0A\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002";
        return "";
      }
    },
    { id: "trials", label: "\u8A66\u884C\u8A2D\u5B9A", nodes: [parts.runSettings], value: (input) => [input.quality, input.seed] },
    { id: "mail", label: "\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u5165\u529B\u65B9\u6CD5", nodes: [mail.section], shortcut: true, enter: mail.refresh }
  ];
  let baselineKey;
  let baseline;
  let failure = "";
  let controller;
  const baselinePanel = element("section", "", "base-summary");
  function requestBase(current) {
    if (["mode", "own", "buff"].some((step) => current.state(step) !== "confirmed")) {
      controller?.abort();
      baselineKey = void 0;
      baseline = void 0;
      failure = "\u81EA\u8ECD\u30FB\u6226\u95D8\u5F62\u5F0F\u30FB\u30D0\u30D5\u4F7F\u7528\u3092\u78BA\u5B9A\u3059\u308B\u3068\u57FA\u790E\u5024\u3092\u8868\u793A\u3057\u307E\u3059\u3002";
      return;
    }
    const input = read();
    input.search = { leaders: ["fixed", "fixed", "fixed"], joiners: "fixed", ratios: true };
    for (const role2 of ["attack", "defense"]) {
      const army = input[role2];
      army.heroes = army.heroes.filter((hero) => army.original.includes(hero.id));
    }
    input.quality = "standard";
    input.seed = "1";
    const key = JSON.stringify(input);
    if (key === baselineKey) return;
    baselineKey = key;
    baseline = void 0;
    failure = "";
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal;
    onBasePreview(input, signal).then((data) => {
      if (signal.aborted) return;
      baseline = data.breakdown[input.own === "attack" ? 0 : 1].base;
      flow?.refresh();
    }).catch((error2) => {
      if (signal.aborted) return;
      failure = error2.message;
      flow?.refresh();
    });
  }
  function renderBase(current) {
    requestBase(current);
    const columns = element("div", "", "base-columns");
    const before = element("div");
    if (baseline?.some((unit) => unit.bonuses.some(Number.isFinite))) {
      before.append(statTable(baseline, "\u82F1\u96C4\u30FB\u5C02\u7528\u88C5\u5099\u30FB\u30D0\u30D5\u88DC\u6B63\u524D\u306E\u57FA\u790E\u5024"));
    } else {
      before.append(element("p", failure || (baseline ? "\u5165\u529B\u5024\u3068\u88DC\u6B63\u306E\u5185\u8A33\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002" : "\u57FA\u790E\u5024\u3092\u78BA\u8A8D\u4E2D\u2026"), "note"));
    }
    const buff2 = current.value("buff")[0];
    const army = current.value("own");
    const source2 = element(
      "p",
      "\u5165\u529B\u6642 \xB7 \u82F1\u96C4\u672C\u4F53 " + (army.baseSource === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97") + " \uFF0F \u88C5\u5099\u672C\u4F53 \u53CD\u6620\u6E08\u307F" + (army.mode === "rally" ? " \uFF0F 4\u5C5E\u6027\u306E\u5C02\u7528\u30B9\u30AD\u30EB " + (army.skillSource === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97") : ""),
      "note"
    );
    before.append(source2);
    const after = element("div");
    after.append(element("h4", "\u5019\u88DC\u7DE8\u6210\u3067\u9069\u7528\u3059\u308B\u88DC\u6B63"));
    const list4 = element("dl", "", "team-fields");
    for (const [title, value] of [
      ["\u82F1\u96C4\u672C\u4F53", "\u661F\u6BB5\u968E\u306B\u5FDC\u3058\u305F\u653B\u6483\u30FB\u9632\u5FA1"],
      ["\u5C02\u7528\u88C5\u5099", army.mode === "rally" ? "\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB\u306B\u5FDC\u3058\u305F\u6BBA\u50B7\u30FBHP\u3068\u3001\u5F79\u5272\u306B\u5408\u3046\u5C02\u7528\u30B9\u30AD\u30EB" : "\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB\u306B\u5FDC\u3058\u305F\u6BBA\u50B7\u30FBHP"],
      ["\u30D0\u30D5\u4F7F\u7528", buffText(buff2)]
    ]) {
      const row = element("div");
      row.append(element("dt", title), element("dd", value));
      list4.append(row);
    }
    after.append(list4);
    columns.append(before, after);
    const head = element("header", "", "base-head");
    head.append(element("h3", "\u81EA\u8ECD\u306E\u30B9\u30C6\u30FC\u30BF\u30B9\u88DC\u6B63"), preview);
    baselinePanel.replaceChildren(head, columns);
    return baselinePanel;
  }
  flow = workflow(form2, inputs, {
    title: "\u6700\u9069\u90E8\u968A\u63A2\u7D22",
    steps,
    read,
    editor: controls.editor,
    start,
    mainAction: copyHere,
    busyLabel: () => "\u63A2\u7D22\u4E2D\u2026",
    render(summary, current) {
      const panel = element("section", "", "conditions");
      const [mode, own, maxRallies] = current.value("mode");
      const head = element("header", "", "conditions-head");
      const role2 = own === "attack" ? "\u653B\u6483" : "\u9632\u885B";
      const objective = maxRallies ? `\u3000\uFF5C\u3000\u9023\u7D9A\u9632\u885B\u30FB\u6700\u5927${maxRallies}\u56DE` : "";
      head.append(element("h3", "\u90E8\u968A\u6761\u4EF6"), element("span", `${battleModeLabel(mode)}\u3000\uFF5C\u3000\u81EA\u8ECD\u304C${role2}${objective}`));
      const teams = element("div", "", "summary-teams");
      const scope = current.value("scope").search;
      const leaderCount = scope.leaders.flatMap((ids) => ids === "fixed" ? [] : ids).length;
      const scopeText = current.state("scope") !== "confirmed" ? "\u8981\u78BA\u8A8D" : (leaderCount ? "\u4E3B\u82F1\u96C4 " + leaderCount + "\u4EBA" : "\u4E3B\u82F1\u96C4\u56FA\u5B9A") + (scope.joiners === "fixed" ? "" : " \uFF0F \u4E57\u308A\u82F1\u96C4 " + scope.joiners.ids.length + "\u7A2E") + " \uFF0F \u6BD4\u7387";
      for (const [index, id] of ["own", "enemy"].entries()) {
        const army = current.value(id);
        const extra = [["\u30D0\u30D5\u4F7F\u7528", buffText(current.value("buff")[index])]];
        if (!index) extra.push(["\u63A2\u7D22\u7BC4\u56F2", scopeText]);
        if (mode === "rally" || army.skillSource === "included") {
          extra.push(["4\u5C5E\u6027\u306E\u5C02\u7528\u30B9\u30AD\u30EB\u88DC\u6B63", army.skillSource === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97"]);
        }
        teams.append(teamCard(index ? "\u4EEE\u60F3\u6575" : "\u81EA\u8ECD", army.role === "attack" ? "\u653B\u6483\u5074" : "\u9632\u885B\u5074", {
          units: army.units,
          heroes: army.original.map((id2) => names.get(id2) ?? "\u306A\u3057"),
          joins: army.joiners.map((id2) => names.get(id2)),
          rally: army.mode === "rally"
        }, extra, current.state(id), (event) => current.open(id, event.currentTarget), false));
      }
      const [quality, seed] = current.value("trials");
      const foot = element("div", "", "summary-trials");
      foot.append(element("strong", "\u8A66\u884C\u8A2D\u5B9A"), element(
        "span",
        (quality === "standard" ? "\u6A19\u6E96 \xB7 5%\u523B\u307F \xB7 \u6700\u592710,000\u8A66\u884C\uFF0F\u5019\u88DC" : "\u9AD8\u7CBE\u5EA6 \xB7 1%\u523B\u307F \xB7 \u6700\u5927100,000\u8A66\u884C\uFF0F\u5019\u88DC") + "\u3000\u30B7\u30FC\u30C9 " + seed
      ));
      panel.append(head, teams, renderBase(current), foot);
      summary.replaceChildren(panel);
    }
  });
  mail.connect();
  flow.setMainAction(mailButton);
  return flow;
}

// ../production/frontend/optimizer.js
var endpoint2 = "/api/optimizer";
var post = (data) => ({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
var get = (id) => document.getElementById(id);
var isActive = (state) => ["queued", "running", "mapping", "cancelling"].includes(state);
function connectOptimizer(options4, { readSimulation, applySimulation, renderBattle, battleFlow: battleFlow2, library: library2 }) {
  const names = ["battle", "optimizer", "history"];
  const tabs = names.map((id) => get("tab-" + id));
  const panels = names.map((id) => get(id + "-workspace"));
  const positions = names.map(() => 0);
  let settings2;
  function tab(index, focus = false, historyId) {
    const previous = panels.findIndex((panel) => !panel.hidden);
    positions[previous] = window.scrollY;
    tabs.forEach((field, i) => {
      field.setAttribute("aria-selected", i === index);
      field.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus({ preventScroll: true });
    if (index === 2) {
      positions[2] = 0;
      library2.refreshHistory(historyId);
    }
    if (index !== previous) {
      const drawer = panels[index].querySelector(".workflow-drawer:not([hidden])");
      if (drawer) drawer.querySelector("h2").focus({ preventScroll: true });
      window.scrollTo(0, positions[index]);
      const pending = panels[index].querySelector(".results[data-scroll-pending]:not([hidden])");
      if (pending) scrollToResults(pending);
    }
  }
  function navigate(index, focus) {
    const current = panels.findIndex((panel) => !panel.hidden);
    if (index === current) return;
    const flow = [battleFlow2, settings2][current];
    const change = () => tab(index, focus);
    if (flow) flow.navigate(tabs[index].textContent, change);
    else change();
  }
  tabs.forEach((field, i) => {
    field.addEventListener("click", () => navigate(i, false));
    field.addEventListener("keydown", (event) => {
      const index = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (index === void 0) return;
      event.preventDefault();
      navigate(index, true);
    });
  });
  let job;
  let run;
  let carried;
  let busy = false;
  let poll;
  const error2 = node2("p", "", "opt-error");
  error2.setAttribute("role", "alert");
  error2.hidden = true;
  const status2 = node2("p", "", "note opt-status");
  status2.setAttribute("role", "status");
  const onError = (message) => {
    const text = message instanceof Error ? message.message : message;
    error2.textContent = text || "";
    error2.hidden = !text;
  };
  const controls = makeControls(panels[1], options4, () => {
    results2.markStale();
    get("optimizer-preview")?.remove();
    if (!busy) onError();
    queueMicrotask(() => settings2?.refresh());
  });
  function apply(simulation, applied) {
    if (battleFlow2.editing) return onError("\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306E\u5165\u529B\u3092\u78BA\u5B9A\u3059\u308B\u304B\u9589\u3058\u3066\u304F\u3060\u3055\u3044\u3002");
    if (get("battle-inputs").disabled) return onError("\u8A66\u7B97\u306E\u7D42\u4E86\u5F8C\u306B\u5F15\u304D\u7D99\u3044\u3067\u304F\u3060\u3055\u3044\u3002");
    carried = { simulation: structuredClone(simulation), applied };
    applySimulation(simulation);
    tab(0, true);
    window.scrollTo(0, 0);
  }
  library2.connectHistory({ renderBattle, apply, show: (index, id) => tab(index, true, id) });
  const results2 = makeResults(panels[1], options4, {
    request,
    onError,
    renderBattle,
    apply,
    async fillMap(key) {
      try {
        onError();
        const state = await request(job + "/map", post({ key }));
        setBusy(isActive(state.state));
        if (busy) refresh();
      } catch (failure) {
        onError(failure);
      }
    }
  });
  results2.root.id = "optimizer-results";
  function transfer() {
    if (busy) return;
    if (get("battle-inputs").disabled) {
      return library2.notify("\u8A66\u7B97\u306E\u7D42\u4E86\u5F8C\u306B\u5F15\u304D\u7D99\u3044\u3067\u304F\u3060\u3055\u3044\u3002");
    }
    if (battleFlow2.editing || settings2.editing) {
      return library2.notify("\u7DE8\u96C6\u4E2D\u306E\u6761\u4EF6\u3092\u78BA\u5B9A\u3059\u308B\u304B\u9589\u3058\u3066\u304B\u3089\u5F15\u304D\u7D99\u3044\u3067\u304F\u3060\u3055\u3044\u3002");
    }
    const input = readSimulation();
    if (sides2.some((side) => input[side + "Heroes"].joiners.length > 4)) {
      return library2.notify("\u63A2\u7D22\u306B\u5F15\u304D\u7D99\u3050\u306B\u306F\u3001\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306E\u4E57\u308A\u82F1\u96C4\u3092\u5404\u8ECD4\u67A0\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    const same = carried && ["mode", "attack", "defense", "attackHeroes", "defenseHeroes"].every((key) => JSON.stringify(input[key]) === JSON.stringify(carried.simulation[key]));
    const applied = same ? carried.applied : null;
    const dialog = node2("dialog", "", "discard-dialog navigation-dialog");
    const question = "\u63A2\u7D22\u3067\u3069\u3061\u3089\u3092\u81EA\u8ECD\u306B\u3057\u307E\u3059\u304B\uFF1F";
    dialog.setAttribute("aria-label", question);
    dialog.append(node2("h3", question), node2("p", "\u3082\u3046\u4E00\u65B9\u306F\u4EEE\u60F3\u6575\u3068\u3057\u3066\u5F15\u304D\u7D99\u304E\u307E\u3059\u3002"));
    for (const [index, side] of sides2.entries()) {
      const position = index === 0 ? "\u5DE6" : "\u53F3";
      dialog.append(button(`${position}\u306E${sideNames2[index]}\u3092\u81EA\u8ECD\u306B\u3059\u308B`, () => {
        dialog.close();
        controls.write(input, side, applied);
        settings2.showPage(false);
        settings2.review(["mode", "own", "enemy", "buff", "scope", "trials"]);
        tab(1, true);
        window.scrollTo(0, 0);
        status2.textContent = `${sideNames2[index]}\u3092\u81EA\u8ECD\u3068\u3057\u3066\u5F15\u304D\u7D99\u304E\u307E\u3057\u305F\u3002\u5C02\u7528\u30B9\u30AD\u30EB\u3068\u30D0\u30D5\u4F7F\u7528\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002`;
      }));
    }
    const cancel = button("\u30AD\u30E3\u30F3\u30BB\u30EB", () => dialog.close());
    cancel.autofocus = true;
    dialog.append(cancel);
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }
  const copy = button("\u63A2\u7D22\u306B\u5F15\u304D\u7D99\u3050", transfer);
  battleFlow2.actions.prepend(copy);
  const copyHere = button("\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u304B\u3089\u5F15\u304D\u7D99\u3050", transfer);
  const preview = button("\u88DC\u6B63\u524D\u5F8C\u306E\u8A73\u7D30", async () => {
    onError();
    if (!controls.form.reportValidity()) return;
    const input = controls.read();
    try {
      const data = await request(endpoint2 + "/preview", post({ input }));
      if (JSON.stringify(input) !== JSON.stringify(controls.read())) return;
      get("optimizer-preview")?.remove();
      const panel = results2.preview(data);
      settings2.feedback.append(panel);
      panel.scrollIntoView({ block: "nearest" });
    } catch (failure) {
      onError(failure);
    }
  });
  const start = node2("button", "\u63A2\u7D22\u958B\u59CB", "primary");
  start.type = "submit";
  start.id = "optimizer-start";
  const stop = button("\u505C\u6B62", async () => {
    stop.disabled = true;
    try {
      await request(job, { method: "DELETE" });
    } catch (failure) {
      onError(failure);
      stop.disabled = false;
    }
  });
  stop.disabled = true;
  stop.hidden = true;
  settings2 = setupOptimizerWorkflow(controls, options4, {
    start,
    preview,
    copyHere,
    onBasePreview(input, signal) {
      return request(endpoint2 + "/preview", { ...post({ input }), signal });
    }
  });
  library2.register("optimizer", {
    flow: settings2,
    results: results2.root,
    read: controls.read,
    editor: controls.editor,
    busy: () => busy,
    apply(input, editor, record) {
      clearTimeout(poll);
      job = run = void 0;
      controls.restore(input, editor);
      library2.clearResult("optimizer");
      results2.root.hidden = true;
      settings2.showPage(false);
      status2.textContent = "";
      settings2.review(record.kind === "scope" ? ["scope"] : record.kind === "profile" ? [record.own === record.side ? "own" : "enemy", "buff", "scope"] : ["mode", "own", "enemy", "buff", "scope", "trials"]);
    }
  });
  controls.actions.remove();
  const feedback = node2("div", "", "optimizer-job-feedback");
  feedback.append(status2, error2, stop);
  controls.form.append(feedback);
  stop.classList.add("opt-stop");
  function setBusy(value) {
    busy = value;
    copy.disabled = value;
    copyHere.disabled = value;
    settings2.setBusy(value);
    controls.inputs.disabled = value;
    stop.disabled = !value;
    stop.hidden = !value;
  }
  async function refresh() {
    clearTimeout(poll);
    const currentJob = job;
    try {
      const state = await request(currentJob);
      if (job !== currentJob) return;
      setBusy(isActive(state.state));
      if (state.error) onError(state.error);
      status2.textContent = busy ? `${state.phase} \xB7 ${state.candidateCount.toLocaleString("ja-JP")}\u7DE8\u6210` : "";
      const updated = results2.update(state);
      if (state.state === "completed") {
        settings2.completed();
        const path = currentJob + "/archive";
        const displayed = request(path).catch(() => null);
        library2.result(run, async () => await displayed ?? request(path));
      } else library2.clearResult("optimizer");
      await updated;
      if (job !== currentJob) return;
      if (busy) poll = setTimeout(refresh, 800);
    } catch (failure) {
      onError(failure);
      if (busy) poll = setTimeout(refresh, 1500);
    }
  }
  controls.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    onError();
    get("optimizer-preview")?.remove();
    const input = controls.read();
    const capture = library2.capture("optimizer", input);
    setBusy(true);
    status2.textContent = "\u63A2\u7D22\u6761\u4EF6\u3092\u78BA\u8A8D\u4E2D\u2026";
    try {
      const { jobId } = await request(endpoint2 + "/jobs", post(input));
      job = endpoint2 + "/jobs/" + jobId;
      run = capture;
      library2.clearResult("optimizer");
      results2.reset(job);
      settings2.showPage(true);
      await refresh();
    } catch (failure) {
      setBusy(false);
      status2.textContent = "";
      onError(failure);
    }
  });
}

// ../production/backend/library-record.mjs
var folders = { conditions: "conditions", profile: "profiles", scope: "scopes", run: "runs" };
var maxBytes = 32 * 1024 * 1024;
var uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
var options2 = getOptions();
var joiners3 = new Set(options2.joiners.map((hero) => hero.id));
var heroes3 = new Map(options2.heroes.map((hero) => [hero.id, hero]));
var optimizerJoiners = new Set(optimizerOptions.joiners.map((hero) => hero.id));
var isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var tuple2 = (list4, length, valid) => Array.isArray(list4) && list4.length === length && list4.every(valid);
var list2 = (values, max, valid) => Array.isArray(values) && values.length <= max && values.every(valid);
var count = (value) => Number.isSafeInteger(value) && value >= 0;
var validBonuses = (values) => tuple2(values, 4, (n) => Number.isFinite(n) && n > -100 && n <= 1e5);
var label2 = (value) => typeof value === "string" && value.length <= 512;
var ratios = (values) => tuple2(values, 3, (n) => Number.isFinite(n) && n >= 0 && n <= 100) && Math.abs(values.reduce((a, b) => a + b) - 100) < 1e-6;
var validDate = (value) => typeof value === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(value) && Number.isFinite(Date.parse(value));
function sameJSON(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && sameJSON(a[key], b[key]));
}
function check(ok, message = "\u4FDD\u5B58\u30C7\u30FC\u30BF\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002") {
  if (!ok) throw new InputError(message);
}
function checkTree(value, depth = 0) {
  check(depth <= 32, "\u4FDD\u5B58\u30C7\u30FC\u30BF\u306E\u968E\u5C64\u304C\u6DF1\u3059\u304E\u307E\u3059\u3002");
  if (typeof value === "number") check(Number.isFinite(value));
  if (Array.isArray(value)) {
    check(value.length <= 1e4, "\u4FDD\u5B58\u30C7\u30FC\u30BF\u306E\u914D\u5217\u304C\u9577\u3059\u304E\u307E\u3059\u3002");
    for (const item of value) checkTree(item, depth + 1);
  } else if (isObject(value)) {
    for (const key of Object.keys(value)) {
      check(!["__proto__", "constructor", "prototype"].includes(key));
      checkTree(value[key], depth + 1);
    }
  }
}
function checkUnits(units, editor) {
  check(
    tuple2(units, 3, (row, i) => count(row?.count) && row.count <= 1e7 && options2.profiles[i].some((profile) => profile.id === row.profile) && validBonuses(row.bonuses)),
    "\u5175\u6570\u30FB\u30C6\u30A3\u30A2\u30FB\u706B\u6676\u30FB\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  );
  if (editor === void 0) return;
  const total2 = units.reduce((sum2, row) => sum2 + row.count, 0);
  check(["direct", "ratio"].includes(editor?.mode) && editor.total === total2 && ratios(editor.ratios), "\u5175\u6570\u306E\u5165\u529B\u65B9\u6CD5\u30FB\u7DCF\u6570\u30FB\u6BD4\u7387\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  if (editor.mode === "ratio") {
    const counts = allocateTroops(total2, editor.ratios);
    check(counts?.every((n, i) => n === units[i].count), "\u7DCF\u6570\u30FB\u6BD4\u7387\u3068\u5175\u7A2E\u5225\u306E\u4EBA\u6570\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002");
  }
}
function checkSimulation(input, editor) {
  check(typeof input.seed === "string" && Number.isInteger(input.trials), "\u8A66\u884C\u56DE\u6570\u3068\u30B7\u30FC\u30C9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  for (const side of sides) {
    checkUnits(input[side], editor?.[side]);
    const army = input[side + "Heroes"];
    check(
      typeof army?.addHeroStats === "boolean" && list2(army.leaders, 3, isObject) && list2(army.joiners, 20, (slot) => joiners3.has(slot?.id) && [void 0, 5].includes(slot.level)),
      "\u4E3B\u82F1\u96C4\u30FB\u4E57\u308A\u82F1\u96C4\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    );
    for (const slot of army.leaders) {
      if (slot?.weapon === void 0 && slot?.weaponStats === void 0) continue;
      check(
        input.mode === "rally" && Number.isInteger(slot?.weapon) && slot.weapon >= 1 && ["included", "separate"].includes(slot.weaponStats) && !(slot.weaponStats === "included" && heroes3.get(slot.id)?.weapon?.stat === null),
        "\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306E\u6BB5\u968E\u3068\u53CD\u6620\u65B9\u6CD5\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
      );
    }
  }
  prepareSimulation(input);
}
function checkOptimizer(input, editor) {
  check(input.version === 3, "\u63A2\u7D22\u6761\u4EF6\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002");
  for (const key of sides) {
    check(
      list2(input[key]?.heroes, optimizerOptions.leaders.length, (row) => heroes3.has(row?.id)),
      "\u63A2\u7D22\u3059\u308B\u82F1\u96C4\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    );
  }
  const normalized = normalize(input).input;
  check(sameJSON(normalized[input.own].units, input[input.own].units) && (!editor?.[input.own] || editor[input.own].mode === "ratio" && sameJSON(editor[input.own].ratios, defaultTroopRatio)), "\u81EA\u8ECD\u306E\u63A2\u7D22\u57FA\u6E96\u306F\u76FE50\u30FB\u69CD20\u30FB\u5F1330\u3067\u3059\u3002");
  for (const side of sides) {
    const army = input[side];
    checkUnits(army.units, editor?.[side]);
    const expected = new Set(army.original.filter(Boolean));
    if (side === input.own) {
      for (const ids of input.search.leaders) if (ids !== "fixed") ids.forEach((id) => expected.add(id));
    }
    check(army.heroes.every((hero) => expected.has(hero.id)), "\u9078\u629E\u7BC4\u56F2\u5916\u306E\u82F1\u96C4\u304C\u542B\u307E\u308C\u3066\u3044\u307E\u3059\u3002");
    check(army.joiners.every((id) => optimizerJoiners.has(id)), "\u4E57\u308A\u82F1\u96C4\u306E\u5019\u88DC\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    check(!army.city.input.includes(null) && !army.city.enemyDown.input.includes(null), "\u30D0\u30D5\u4F7F\u7528\u306E\u5165\u529B\u5024\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
}
function checkPartial(record) {
  const { mode, own, side, input, editor, kind, workspace } = record;
  if (workspace === "simulator") {
    const simulation = { ...options2.defaults, mode, seed: "1", trials: 1 };
    for (const key of sides) simulation[key + "Heroes"] = { addHeroStats: false, leaders: [], joiners: [] };
    simulation[side] = input.units;
    simulation[side + "Heroes"] = input.heroes;
    checkSimulation(simulation, editor);
    return;
  }
  const job = {
    mode,
    own,
    version: 3,
    seed: "1",
    quality: "standard",
    search: { leaders: ["fixed", "fixed", "fixed"], joiners: "fixed", ratios: true }
  };
  for (const key of sides) {
    job[key] = {
      units: options2.defaults[key],
      original: [null, null, null],
      heroes: [],
      joiners: [],
      baseSource: "included",
      skillSource: "separate",
      city: {
        input: [0, 0, 0, 0],
        target: Array(4).fill("same"),
        enemyDown: { input: [0, 0], target: ["same", "same"] }
      }
    };
  }
  if (kind === "scope") {
    job.search = input.search;
    job[own].heroes = input.heroes;
  } else {
    job[side] = input;
  }
  checkOptimizer(job, editor);
}
var rate = (n) => Number.isFinite(n) && n >= 0 && n <= 1;
var troop = (n) => count(n) && n <= 1e7;
var median = (entry) => Number.isFinite(entry?.median) && entry.median >= 0 && entry.median <= 3e7;
function validSkill(skill) {
  return heroes3.has(skill?.heroId) && label2(skill.heroName) && label2(skill.skillName) && label2(skill.phase) && count(skill.skillNumber) && count(skill.every) && count(skill.actorMask) && Number.isFinite(skill.chancePct) && (skill.openingUses === null || count(skill.openingUses)) && [null, 1, 2, 3, 4].includes(skill.joinerSlot) && median(skill.opportunities) && median(skill.checks) && median(skill.activations);
}
function checkBattleResult(result, input) {
  const { trials } = input;
  const summary = result?.summary;
  check(
    summary?.trials === trials && sides.every((side) => rate(summary.outcomes?.[side]?.rate)) && tuple2(summary.sides, 2, (army, side) => tuple2(army?.initial, 3, (n, i) => n === input[sides[side]][i].count) && ["troopKills", "troopLoss", "troopSurvivors"].every((key) => tuple2(army[key], 3, median)) && tuple2(army.skillActivations, 2, median) && tuple2(army.crystalActivations, 4, median) && list2(army.heroSkillActivations, 20, validSkill)) && tuple2(result.joiners, 2, (slots) => list2(slots, 4, (slot) => joiners3.has(slot?.id) && label2(slot.name) && label2(slot.effect))),
    "\u8A66\u7B97\u7D50\u679C\u306E\u96C6\u8A08\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  );
  const distribution = summary.survivorDistribution;
  check(
    count(distribution?.trials) && distribution.trials <= trials && (!distribution.trials ? distribution.sideBins === void 0 : tuple2(distribution.sides, 2, median) && tuple2(distribution.sideBins, 2, (data) => count(data?.zero) && list2(data.bins, 48, (bin, i) => count(bin?.count) && count(bin.min) && count(bin.max) && bin.min <= bin.max && bin.max <= 31e6 && (!i || data.bins[i - 1].max < bin.min)) && data.bins.reduce((sum2, bin) => sum2 + bin.count, data.zero) === distribution.trials)),
    "\u6B8B\u5B58\u5175\u6570\u306E\u5206\u5E03\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  );
}
function validDefense(defense, rounds) {
  return tuple2(defense?.winsByRound, rounds, count) && count(defense.validTrials) && count(defense.clears) && count(defense.failures) && [defense.score, defense.meanRepelled, defense.enemyRemainingRate, defense.defenseRemainingRate].every((value) => value === null || Number.isFinite(value)) && (defense.medianSurvivorsByRound === void 0 || tuple2(defense.medianSurvivorsByRound, rounds, (row) => row === null || tuple2(row, 3, troop)));
}
function checkSearchResult(result, input) {
  const { snapshot, groups, details, maps } = result;
  const { own, maxRallies } = input;
  const validRow = (row) => count(row?.key) && tuple2(row.leaderIds, 3, (id, i) => id === null || heroes3.get(id)?.type === types2[i]) && list2(row.joinerIds, 4, (id) => optimizerJoiners.has(id)) && ratios(row.ratio) && tuple2(row.counts, 3, troop) && count(row.totalTrials) && count(row.evaluationTrials) && row.evaluationTrials <= 1e5 && [row.medianSelf, row.medianEnemy].every((value) => value === null || Number.isFinite(value)) && (maxRallies ? validDefense(row.defense, maxRallies) : !row.defense && rate(row.winRate));
  check(
    snapshot?.state === "completed" && snapshot.maxRallies === maxRallies && list2(snapshot.notes, 32, label2) && label2(snapshot.phase) && label2(snapshot.model) && count(snapshot.candidateCount) && count(snapshot.battleCount) && count(snapshot.limitedCount) && (!snapshot.baseline || validRow(snapshot.baseline)) && list2(snapshot.top, 10, validRow) && list2(groups, 4096, (group) => list2(group, 5, validRow) && group.length && (group[0].battleBonuses === void 0 || tuple2(group[0].battleBonuses, 2, (side) => tuple2(side, 3, validBonuses)))) && isObject(details) && Object.keys(details).length <= 192 && isObject(maps) && Object.keys(maps).length <= 10,
    "\u63A2\u7D22\u306E\u5B8C\u4E86\u72B6\u614B\u3068\u9806\u4F4D\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  );
  for (const row of snapshot.top) {
    const archived = details[row.key]?.row;
    check(
      archived && maps[row.key] && sameJSON(archived.leaderIds, row.leaderIds) && sameJSON(archived.joinerIds, row.joinerIds) && sameJSON(archived.counts, row.counts),
      "\u4E0A\u4F4D\u5019\u88DC\u306E\u8A73\u7D30\u307E\u305F\u306F\u6BD4\u7387\u30DE\u30C3\u30D7\u304C\u4E0D\u8DB3\u3057\u3066\u3044\u307E\u3059\u3002"
    );
  }
  for (const [key, detail] of Object.entries(details)) {
    check(
      validRow(detail?.row) && key === String(detail.row.key) && detail.simulation?.mode === input.mode && detail.simulation.trials === detail.row.evaluationTrials && detail.applied?.version === 1 && detail.applied.own === own && detail.applied.mode === input.mode && sameJSON(detail.applied.search, input.search) && tuple2(detail.breakdown, 2, (item) => tuple2(item?.city, 4, (city) => ["c", "d", "t", "u"].every((k) => Number.isFinite(city?.[k])))),
      "\u63A2\u7D22\u5019\u88DC\u306E\u8A73\u7D30\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    );
    const { simulation, applied, breakdown, row } = detail;
    checkSimulation(simulation);
    normalize({ ...applied, search: { leaders: ["fixed", "fixed", "fixed"], ratios: true, joiners: "fixed" } });
    for (const [index, side] of sides.entries()) {
      check(
        sameJSON(applied[side].units, simulation[side]) && sameJSON(breakdown[index].after, simulation[side]) && sameJSON(breakdown[index].before, input[side].units) && sameJSON(applied[side].original, side === own ? row.leaderIds : input[side].original) && sameJSON(applied[side].joiners, simulation[side + "Heroes"].joiners.map((slot) => slot.id)) && sameJSON(applied[side].original.filter(Boolean), simulation[side + "Heroes"].leaders.map((slot) => slot.id)),
        "\u63A2\u7D22\u5019\u88DC\u3068\u53CD\u6620\u5148\u306E\u6761\u4EF6\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002"
      );
    }
    if (maxRallies) check(detail.result === null);
    else checkBattleResult(detail.result, simulation);
  }
  for (const [key, map] of Object.entries(maps)) {
    check(
      count(map?.key) && key === String(map.key) && map.maxRallies === maxRallies && [1, 5].includes(map.step) && count(map.missing) && list2(map.points, 5151, (point) => ratios(point?.ratio) && (point.counts === null || tuple2(point.counts, 3, troop)) && (point.key === null || count(point.key)) && (point.trials === void 0 || count(point.trials) && count(point.limit) && (maxRallies ? point.score === null || Number.isFinite(point.score) : rate(point.winRate)))) && map.points.length,
      "\u6BD4\u7387\u30DE\u30C3\u30D7\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
    );
  }
}
function validateRecord(record) {
  check(
    record?.format === "wos-battle" && record.schemaVersion === 1,
    "\u30DB\u30EF\u30B5\u30D0\u306E\u4FDD\u5B58\u5F62\u5F0F\u307E\u305F\u306F\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u7570\u306A\u308A\u307E\u3059\u3002"
  );
  checkTree(record);
  const { kind, workspace, name, mode, own, side, input, editor, result } = record;
  check(typeof kind === "string" && Object.hasOwn(folders, kind) && ["simulator", "optimizer"].includes(workspace) && ["expedition", "rally"].includes(mode) && isObject(input));
  check(workspace === "simulator" && own === void 0 || sides.includes(own));
  check(typeof name === "string" && name.trim().length > 0 && name.length <= 120, "\u540D\u524D\u306F1\u301C120\u6587\u5B57\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  check(kind === "profile" ? sides.includes(side) : side === void 0);
  check(record.executedAt === void 0 || validDate(record.executedAt), "\u5B9F\u884C\u65E5\u6642\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  check(record.versions === void 0 || isObject(record.versions) && Object.keys(record.versions).length <= 16 && Object.entries(record.versions).every(([key, value]) => label2(key) && label2(value)));
  check(editor === void 0 || isObject(editor) && Object.keys(editor).every((key) => sides.includes(key) && kind !== "scope" && (kind !== "profile" || key === side)));
  check(
    kind === "run" ? validDate(record.executedAt) && isObject(result) : result === void 0,
    "\u5B9F\u884C\u65E5\u6642\u3068\u7D50\u679C\u306E\u7D44\u307F\u5408\u308F\u305B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  );
  if (kind === "scope" || kind === "profile") {
    check(kind !== "scope" || workspace === "optimizer");
    checkPartial(record);
    return;
  }
  check(input.mode === mode, "\u6226\u95D8\u5F62\u5F0F\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002");
  if (workspace === "simulator") {
    checkSimulation(input, editor);
    if (kind === "run") checkBattleResult(result, input);
  } else {
    check(input.own === own, "\u81EA\u8ECD\u306E\u5F79\u5272\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002");
    checkOptimizer(input, editor);
    if (kind === "run") checkSearchResult(result, input);
  }
}
function metadata(record) {
  const fields = ["id", "savedAt", "executedAt", "versions", "format", "schemaVersion", "kind", "workspace", "mode", "own", "side", "name"];
  return Object.fromEntries(fields.filter((key) => record[key] !== void 0).map((key) => [key, record[key]]));
}
function prepareRecord(record, id) {
  validateRecord(record);
  const saved = { ...record, name: record.name.trim(), id, savedAt: (/* @__PURE__ */ new Date()).toISOString() };
  const body = JSON.stringify(saved);
  check(new TextEncoder().encode(body).byteLength <= maxBytes, "\u4FDD\u5B58\u30C7\u30FC\u30BF\u304C32 MiB\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002");
  return { saved, body };
}
function readRecord(body, id) {
  const record = JSON.parse(body);
  check(record?.id === id && validDate(record.savedAt));
  validateRecord(record);
  return record;
}

// ../mobile/library-api.js
var supportsBackup = true;
function openLibrary() {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open("wos-battle-library", 1);
    opening.onupgradeneeded = () => {
      opening.result.createObjectStore("records");
      opening.result.createObjectStore("summaries");
    };
    opening.onsuccess = () => resolve(opening.result);
    opening.onerror = () => reject(opening.error);
  });
}
async function transact(mode, operation) {
  const db = await openLibrary();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(["records", "summaries"], mode);
      tx.onabort = () => reject(tx.error);
      try {
        const request3 = operation(tx.objectStore("records"), tx.objectStore("summaries"));
        tx.oncomplete = () => resolve(request3.result);
      } catch (error2) {
        tx.abort();
        reject(error2);
      }
    });
  } finally {
    db.close();
  }
}
async function handle(path, method, record) {
  if (path === "/backup" && method === "GET") {
    const bodies = await transact("readonly", (records) => records.getAll());
    return { format: "wos-battle-backup", schemaVersion: 1, records: bodies.map((body) => JSON.parse(body)) };
  }
  if (path === "/backup" && method === "POST") {
    const entries2 = prepareBackup(record);
    return transact("readwrite", (records, summaries) => {
      const keys = records.getAllKeys();
      const result = { result: { restored: 0, skipped: 0 } };
      keys.onsuccess = () => {
        const existing = new Set(keys.result);
        for (const { saved, body } of entries2) {
          if (existing.has(saved.id)) {
            result.result.skipped++;
            continue;
          }
          records.add(body, saved.id);
          summaries.add(metadata(saved), saved.id);
          result.result.restored++;
        }
      };
      return result;
    });
  }
  if (!path && method === "GET") {
    const items = await transact("readonly", (_, summaries) => summaries.getAll());
    return { items: items.sort((a, b) => b.savedAt.localeCompare(a.savedAt)) };
  }
  if (method === "POST" && (!path || path === "/validate")) {
    const json = JSON.stringify(record);
    if (new TextEncoder().encode(json).byteLength > maxBytes) throw new InputError("\u5165\u529B\u304C\u5927\u304D\u3059\u304E\u307E\u3059\u3002");
    const input = JSON.parse(json);
    if (path === "/validate") {
      validateRecord(input);
      return { ok: true };
    }
    const { saved, body } = prepareRecord(input, newId());
    await transact("readwrite", (records, summaries) => {
      records.add(body, saved.id);
      return summaries.add(metadata(saved), saved.id);
    });
    return saved;
  }
  const id = path.slice(1);
  if (path.startsWith("/") && uuid.test(id)) {
    if (method === "GET") {
      const body = await transact("readonly", (records) => records.get(id));
      if (body !== void 0) return readRecord(body, id);
    }
    if (method === "DELETE") {
      const existing = await transact("readwrite", (records, summaries) => {
        const key = records.getKey(id);
        records.delete(id);
        summaries.delete(id);
        return key;
      });
      if (existing !== void 0) return { ok: true };
    }
  }
  throw new InputError("\u4FDD\u5B58\u30C7\u30FC\u30BF\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002");
}
function prepareBackup(backup) {
  if (backup?.format !== "wos-battle-backup" || backup.schemaVersion !== 1 || !Array.isArray(backup.records)) {
    throw new InputError("\u5C65\u6B74\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  }
  const ids = /* @__PURE__ */ new Set();
  return backup.records.map((record) => {
    const id = record?.id;
    if (typeof id !== "string" || !uuid.test(id) || ids.has(id)) {
      throw new InputError("\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306E\u5C65\u6B74ID\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    ids.add(id);
    const body = JSON.stringify(record);
    if (new TextEncoder().encode(body).byteLength > maxBytes) {
      throw new InputError("\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306B32 MiB\u3092\u8D85\u3048\u308B\u4FDD\u5B58\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u3059\u3002");
    }
    return { body, saved: readRecord(body, id) };
  });
}
async function request2(path = "", method = "GET", record) {
  try {
    return await handle(path, method, record);
  } catch (error2) {
    if (error2 instanceof InputError) throw error2;
    if (error2 instanceof SyntaxError) throw new Error("\u4FDD\u5B58\u30D5\u30A1\u30A4\u30EB\u304C\u7834\u640D\u3057\u3066\u3044\u307E\u3059\u3002");
    if (error2?.name === "QuotaExceededError") throw new Error("\u7AEF\u672B\u306E\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    throw new Error("\u7AEF\u672B\u5185\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u51E6\u7406\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002", { cause: error2 });
  }
}

// ../production/frontend/restore.js
var sides3 = ["attack", "defense"];
function candidateIds(search) {
  return search.leaders.flatMap((ids) => ids === "fixed" ? [] : ids);
}
function growthFor(ids, heroes4) {
  const byId = new Map(heroes4.map((hero) => [hero.id, hero]));
  return [...new Set(ids.filter(Boolean))].map((id) => {
    const hero = byId.get(id);
    if (!hero) throw new Error("\u9078\u629E\u3057\u305F\u82F1\u96C4\u306E\u661F\u6BB5\u968E\u3068\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002");
    return hero;
  });
}
function withCandidates(army, search, candidateGrowth) {
  const originals = growthFor(army.original, army.heroes);
  const candidates = growthFor(candidateIds(search), candidateGrowth);
  return [...originals, ...candidates.filter((hero) => !army.original.includes(hero.id))];
}
function extractPart(workspace, input, editor, kind, side) {
  if (kind === "conditions" || kind === "run") return structuredClone({ input, editor });
  if (kind === "scope" && workspace === "optimizer") {
    const heroes4 = growthFor(candidateIds(input.search), input[input.own].heroes);
    return structuredClone({ input: { search: input.search, heroes: heroes4 }, editor: {} });
  }
  if (kind !== "profile" || !sides3.includes(side)) throw new Error("\u4FDD\u5B58\u3059\u308B\u90E8\u968A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  const army = input[side];
  const profile = workspace === "simulator" ? { units: army, heroes: input[side + "Heroes"] } : { ...army, heroes: growthFor(army.original, army.heroes) };
  return structuredClone({ input: profile, editor: editor?.[side] ? { [side]: editor[side] } : {} });
}
function profileTarget(workspace, input, record) {
  if (workspace === "simulator") return record.side;
  return record.side === record.own ? input.own : sides3.find((side) => side !== input.own);
}
function mergePart(workspace, input, editor, record, targetSide) {
  if (record.workspace !== workspace) throw new Error("\u4FDD\u5B58\u3057\u305F\u6A5F\u80FD\u3068\u8AAD\u307F\u8FBC\u307F\u5148\u304C\u7570\u306A\u308A\u307E\u3059\u3002");
  if (record.kind === "conditions" || record.kind === "run") {
    return structuredClone({ input: record.input, editor: record.editor ?? {} });
  }
  if (record.mode !== input.mode) throw new Error("\u4FDD\u5B58\u6642\u3068\u540C\u3058\u6226\u95D8\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  const next = structuredClone({ input, editor: editor ?? {} });
  const part2 = structuredClone(record.input);
  if (record.kind === "scope" && workspace === "optimizer") {
    const player = next.input[input.own];
    player.heroes = withCandidates(player, part2.search, part2.heroes);
    next.input.search = part2.search;
    return next;
  }
  if (record.kind !== "profile" || !sides3.includes(record.side)) throw new Error("\u90E8\u968A\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
  const side = profileTarget(workspace, input, record);
  if (targetSide !== void 0 && targetSide !== side) throw new Error("\u4FDD\u5B58\u3057\u305F\u90E8\u968A\u3068\u8AAD\u307F\u8FBC\u307F\u5148\u304C\u7570\u306A\u308A\u307E\u3059\u3002");
  if (workspace === "simulator") {
    next.input[side] = part2.units;
    next.input[side + "Heroes"] = part2.heroes;
  } else {
    if (side === input.own) {
      part2.heroes = withCandidates(part2, input.search, next.input[side].heroes);
    }
    next.input[side] = part2;
  }
  if (record.editor?.[record.side]) next.editor[side] = structuredClone(record.editor[record.side]);
  else delete next.editor[side];
  return next;
}

// ../production/frontend/history.js
var features = { simulator: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC", optimizer: "\u63A2\u7D22" };
var modes = { expedition: "\u5358\u9A0E", rally: "\u96C6\u7D50", attack: "\u96C6\u7D50\u653B\u6483", defense: "\u96C6\u7D50\u9632\u885B" };
var dateFormat = new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" });
var timeFormat = new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
var modeOf = (run) => run.workspace === "optimizer" && run.mode === "rally" ? run.own : run.mode;
var savedModeLabel = (run) => modes[modeOf(run)];
function executionTime(run) {
  const date2 = new Date(run.executedAt);
  const time = node2("time", dateFormat.format(date2) + " " + timeFormat.format(date2));
  time.dateTime = run.executedAt;
  return time;
}
function tags(run) {
  const list4 = node2("span", "", "history-tags");
  const mode = modeOf(run);
  list4.append(
    node2("span", features[run.workspace], "history-tag history-" + run.workspace),
    node2("span", modes[mode], "history-tag history-" + mode)
  );
  return list4;
}
function buffSummary(city) {
  const names = [...stats, "\u6575\u653B\u6483\u4F4E\u4E0B", "\u6575\u9632\u5FA1\u4F4E\u4E0B"];
  const input = [...city.input, ...city.enemyDown.input];
  const target2 = [...city.target, ...city.enemyDown.target];
  const describe2 = (values) => values.flatMap((value, index) => value ? [names[index] + " " + value + "%"] : []).join("\u3001") || "\u306A\u3057";
  return describe2(input) + " \u2192 " + describe2(target2.map((value, index) => value === "same" ? input[index] : value));
}
function conditions(run, heroes4) {
  const { input, own } = run;
  const search = run.workspace === "optimizer";
  const rally = run.mode === "rally";
  const name = (id) => heroes4.get(id)?.name ?? id ?? "\u306A\u3057";
  const panel = disclosure("\u5B9F\u884C\u6642\u306E\u6761\u4EF6");
  panel.className = "conditions history-conditions";
  const teams = node2("div", "", "summary-teams");
  const order = search && own === "defense" ? [1, 0] : [0, 1];
  order.forEach((index, position) => {
    const side = sides2[index];
    const army = search ? input[side] : input[side + "Heroes"];
    const extra = [];
    let leaders2;
    if (search) {
      const describe2 = (id) => {
        const growth = army.heroes.find((hero) => hero.id === id);
        return growth ? name(id) + "\uFF08\u661F" + growth.star + "\u30FB\u5C02\u7528\u88C5\u5099\u30EC\u30D9\u30EB" + growth.gearLevel + "\uFF09" : name(id);
      };
      leaders2 = army.original.map(describe2);
      extra.push(
        ["\u82F1\u96C4\u653B\u9632", army.baseSource === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97"],
        ["\u30D0\u30D5\u4F7F\u7528", buffSummary(army.city)]
      );
      if (rally) extra.push(["\u5C02\u7528\u30B9\u30AD\u30EB", army.skillSource === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97"]);
      if (!position) {
        input.search.leaders.forEach((ids, i) => extra.push([
          troopNames2[i] + "\u306E\u5019\u88DC",
          ids === "fixed" ? "\u56FA\u5B9A" : ids.map(describe2).join("\u3001")
        ]));
        if (rally) extra.push(["\u4E57\u308A\u5019\u88DC", input.search.joiners === "fixed" ? "\u56FA\u5B9A" : input.search.joiners.ids.map(name).join("\u3001")]);
      }
    } else {
      leaders2 = types4.map((type) => name(army.leaders.find((slot) => heroes4.get(slot.id)?.type === type)?.id));
      extra.push(["\u82F1\u96C4\u653B\u9632", army.addHeroStats ? "\u6700\u5927\u5024\u3092\u52A0\u7B97" : "\u52A0\u7B97\u306A\u3057"]);
      const gear = army.leaders.filter((slot) => slot.weapon).map((slot) => name(slot.id) + " \u6BB5\u968E" + slot.weapon + (slot.weaponStats === "included" ? "\uFF08\u53CD\u6620\u6E08\u307F\uFF09" : "\uFF08\u5225\u8A08\u7B97\uFF09"));
      if (gear.length) extra.push(["\u5C02\u7528\u30B9\u30AD\u30EB", gear.join("\u3001")]);
    }
    const joins = army.joiners.map((slot) => name(search ? slot : slot.id));
    const title = search ? position ? "\u4EEE\u60F3\u6575" : "\u81EA\u8ECD" : sideNames2[index];
    teams.append(teamCard(
      title,
      search ? sideNames2[index] : "",
      { units: search ? army.units : input[side], heroes: leaders2, joins, rally },
      extra,
      null,
      null,
      true
    ));
  });
  const settings2 = [search ? input.quality === "high" ? "\u9AD8\u7CBE\u5EA6" : "\u6A19\u6E96" : format(input.trials) + "\u6226"];
  if (input.maxRallies) settings2.push("\u9023\u7D9A\u9632\u885B\u30FB\u6700\u5927" + input.maxRallies + "\u56DE");
  settings2.push("\u30B7\u30FC\u30C9 " + input.seed);
  panel.append(teams, node2("p", settings2.join("\u3000"), "summary-trials"));
  return panel;
}
async function renderSavedResults(panel, record, options4, actions, onError) {
  const { result, mode } = record;
  if (record.workspace === "simulator") {
    const results2 = node2("section", "", "workspace-panel results");
    const teams = node2("div", "", "result-sides");
    teams.id = "history-simulator-sides";
    results2.append(node2("h2", "\u8A66\u7B97\u7D50\u679C", "panel-title"), node2("p", format(result.summary.trials) + "\u6226", "note"), teams);
    panel.append(results2);
    actions.renderBattle(result, mode, teams);
    return;
  }
  const archive = {
    details: result.details,
    maps: result.maps,
    hasGroups: result.groups.length > 0,
    filterGroups(filters, offset, size) {
      const matches = result.groups.filter((rows) => filters.every((id, i) => !id || rows[0].leaderIds[i] === id));
      return { groups: matches.slice(offset, offset + size), total: matches.length };
    }
  };
  const view = makeResults(panel, options4, { archive, renderBattle: actions.renderBattle, apply: actions.apply, onError });
  view.reset();
  await view.update(result.snapshot);
}
function makeHistory(container, options4, actions) {
  const heroes4 = new Map(options4.heroes.map((hero) => [hero.id, hero]));
  const layout = node2("div", "", "workflow history-layout");
  const rail = node2("aside", "", "workflow-sidebar history-sidebar");
  const content = node2("div", "", "workflow-content");
  const error2 = node2("p", "", "history-error");
  error2.setAttribute("role", "alert");
  layout.append(rail, content);
  container.append(error2, layout);
  const search = node2("input");
  search.type = "search";
  const feature = select3([["", "\u3059\u3079\u3066"], ...Object.entries(features)]);
  const mode = select3([["", "\u3059\u3079\u3066"], ...Object.entries(modes)]);
  const date2 = node2("input");
  date2.type = "date";
  const count2 = node2("output");
  const entries2 = node2("div", "", "history-list");
  const controls = node2("div", "", "history-filters");
  controls.append(
    node2("h3", "\u7D5E\u308A\u8FBC\u307F"),
    label("\u5C65\u6B74\u540D", search),
    label("\u6A5F\u80FD", feature),
    label("\u6226\u95D8\u5F62\u5F0F", mode),
    label("\u5B9F\u884C\u65E5", date2),
    button("\u7D5E\u308A\u8FBC\u307F\u3092\u89E3\u9664", () => {
      for (const field of [search, feature, mode, date2]) field.value = "";
      filter();
    })
  );
  controls.addEventListener("input", filter);
  let runs = [];
  let revision = 0;
  function filter() {
    for (const option of mode.options) {
      const key = option.value;
      option.hidden = option.disabled = feature.value === "simulator" ? ["attack", "defense"].includes(key) : feature.value === "optimizer" && key === "rally";
      if (option.disabled && option.selected) mode.value = "";
    }
    const query = search.value.trim().toLocaleLowerCase();
    entries2.replaceChildren();
    for (const run of runs) {
      if (feature.value && run.workspace !== feature.value) continue;
      if (mode.value && modeOf(run) !== mode.value) continue;
      if (date2.value && dateFormat.format(new Date(run.executedAt)).replaceAll("/", "-") !== date2.value) continue;
      if (query && !run.name.toLocaleLowerCase().includes(query)) continue;
      const item = button("", () => open(run.id), "history-row");
      item.dataset.id = run.id;
      const arrow = node2("span", "\u203A", "history-arrow");
      arrow.setAttribute("aria-hidden", "true");
      item.append(executionTime(run), node2("span", run.name, "history-name"), tags(run), arrow);
      entries2.append(item);
    }
    count2.textContent = format(entries2.childElementCount) + "\u4EF6";
    if (!entries2.childElementCount) entries2.append(node2(
      "p",
      runs.length ? "\u6761\u4EF6\u306B\u5408\u3046\u5C65\u6B74\u306F\u3042\u308A\u307E\u305B\u3093\u3002" : "\u4FDD\u5B58\u3057\u305F\u8A66\u7B97\u3068\u63A2\u7D22\u306E\u7D50\u679C\u304C\u3053\u3053\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
      "history-empty"
    ));
  }
  function showList() {
    revision++;
    error2.textContent = "";
    rail.replaceChildren(controls);
    const heading2 = node2("header", "", "workflow-head");
    const title = node2("h2", "\u5B9F\u884C\u5C65\u6B74");
    title.append(count2);
    const tools = node2("div", "", "workflow-actions");
    tools.append(button("JSON\u3092\u30A4\u30F3\u30DD\u30FC\u30C8", () => actions.importJSON()));
    if (actions.backup) tools.append(button("\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7", actions.backup));
    heading2.append(title, tools);
    const list4 = node2("section", "", "conditions");
    const header = node2("div", "", "history-row history-list-head");
    header.append(node2("span", "\u5B9F\u884C\u65E5\u6642"), node2("span", "\u5C65\u6B74\u540D"), node2("span", "\u6A5F\u80FD\u30FB\u6226\u95D8\u5F62\u5F0F"));
    list4.append(header, entries2);
    content.replaceChildren(heading2, list4);
    filter();
  }
  function showError(message) {
    error2.textContent = message;
    error2.scrollIntoView({ block: "nearest" });
  }
  async function open(id) {
    const current = ++revision;
    const scroll = window.scrollY;
    error2.textContent = "";
    try {
      const record = await actions.load(id);
      if (current !== revision) return;
      const back = button("\u2039\u3000\u5C65\u6B74\u4E00\u89A7\u306B\u623B\u308B", () => {
        showList();
        window.scrollTo(0, scroll);
        Array.from(entries2.children).find((entry) => entry.dataset.id === id)?.focus({ preventScroll: true });
      });
      const remove2 = button("\u5C65\u6B74\u3092\u524A\u9664", async () => {
        if (!window.confirm("\u300C" + record.name + "\u300D\u306E\u5B9F\u884C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F")) return;
        remove2.disabled = true;
        try {
          await actions.remove(id);
          if (revision === current) await refresh();
        } catch (failure) {
          if (revision === current) showError(failure.message);
          remove2.disabled = false;
        }
      }, "secondary history-delete");
      rail.replaceChildren(back, executionTime(record), tags(record), remove2);
      const heading2 = node2("header", "", "workflow-head");
      const title = node2("h2", record.name);
      title.tabIndex = -1;
      const toolbar = node2("div", "", "workflow-actions");
      if (actions.exportJSON) toolbar.append(button("JSON\u3092\u66F8\u304D\u51FA\u3059", () => actions.exportJSON(record)));
      toolbar.append(button("\u6761\u4EF6\u3092\u8AAD\u307F\u8FBC\u3080", () => actions.restore(record)));
      heading2.append(title, toolbar);
      content.replaceChildren(heading2);
      if (!container.hidden) {
        window.scrollTo(0, 0);
        title.focus({ preventScroll: true });
      }
      content.append(conditions(record, heroes4));
      const panel = node2("div");
      content.append(panel);
      await renderSavedResults(panel, record, options4, actions, () => {
        if (revision === current) showError("\u4FDD\u5B58\u3055\u308C\u305F\u5019\u88DC\u306E\u8A73\u7D30\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002");
      });
    } catch (failure) {
      if (revision === current) showError(failure instanceof TypeError || failure instanceof RangeError ? "\u5C65\u6B74\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u7D50\u679C\u306E\u4E00\u90E8\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002" : failure.message);
    }
  }
  async function refresh(id) {
    const current = ++revision;
    error2.textContent = "";
    try {
      const items = await actions.list();
      if (revision !== current) return;
      runs = items.filter((item) => item.kind === "run").sort((a, b) => Date.parse(b.executedAt) - Date.parse(a.executedAt));
      showList();
      if (id && runs.some((item) => item.id === id)) await open(id);
    } catch (failure) {
      if (revision === current) showError(failure.message);
    }
  }
  return { refresh };
}

// ../production/frontend/library.js
var roles = { attack: "\u653B\u6483\u5074", defense: "\u9632\u885B\u5074" };
var date = (value) => new Date(value).toLocaleString("ja-JP", { hour12: false });
function part({ kind, workspace, own, side }) {
  if (kind !== "profile") return { conditions: "\u6761\u4EF6\u4E00\u5F0F", scope: "\u63A2\u7D22\u7BC4\u56F2", run: "\u5B9F\u884C\u5C65\u6B74" }[kind];
  if (workspace === "simulator") return roles[side];
  return (own === side ? "\u81EA\u8ECD" : "\u4EEE\u60F3\u6575") + "\uFF08" + roles[side] + "\uFF09";
}
var description = (record) => [features[record.workspace], savedModeLabel(record), part(record)].join("\u3000");
function defaultName(record) {
  const at = new Date(record.executedAt);
  const two = (n) => String(n).padStart(2, "0");
  const day = at.getFullYear() + two(at.getMonth() + 1) + two(at.getDate());
  const minute = two(at.getHours()) + two(at.getMinutes());
  return features[record.workspace] + "_" + savedModeLabel(record) + "_" + day + "-" + minute;
}
function conditionParts({ workspace, own }) {
  const sides5 = workspace === "optimizer" && own === "defense" ? ["defense", "attack"] : ["attack", "defense"];
  return [
    { kind: "conditions" },
    ...sides5.map((side) => ({ kind: "profile", side })),
    ...workspace === "optimizer" ? [{ kind: "scope" }] : []
  ];
}
var list3 = async () => (await request2()).items;
var load = (id) => request2("/" + id);
var remove = (id) => request2("/" + id, "DELETE");
var validate = (record) => request2("/validate", "POST", record);
var save = (record) => request2("", "POST", record);
var backupMaxBytes = 128 * 1024 * 1024;
function downloadJSON(file, name) {
  const url = URL.createObjectURL(file);
  const link = element("a");
  link.href = url;
  link.download = name + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
function exportJSON(record) {
  const file = new Blob([JSON.stringify(record)], { type: "application/json" });
  downloadJSON(file, record.name.replace(/[\\/:*?"<>|]/g, "-"));
}
function makeLibrary(options4, { allowExport = true } = {}) {
  const views = {};
  let history, show;
  const dialog = element("dialog", "", "library-dialog");
  dialog.setAttribute("aria-labelledby", "library-title");
  const title = element("h2");
  title.id = "library-title";
  const body = element("div", "", "library-content");
  const alert = element("p", "", "library-error");
  alert.setAttribute("role", "alert");
  const actions = element("footer");
  dialog.append(title, body, alert, actions);
  const notice = element("div", "", "library-notice");
  notice.setAttribute("role", "status");
  document.body.append(dialog, notice);
  let timer;
  function notify(text) {
    notice.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => notice.textContent = "", 4e3);
  }
  let locked = false;
  dialog.addEventListener("cancel", (event) => {
    if (locked) event.preventDefault();
  });
  async function perform(task) {
    if (locked) return;
    locked = true;
    alert.textContent = "";
    actions.inert = body.inert = true;
    try {
      await task();
    } catch (error2) {
      if (dialog.open) alert.textContent = error2.message;
      else notify(error2.message);
    } finally {
      locked = false;
      actions.inert = body.inert = false;
    }
  }
  const button2 = (text, task, style) => action(text, () => perform(task), style);
  function open(heading2, ...buttons) {
    title.textContent = heading2;
    body.replaceChildren();
    alert.textContent = "";
    actions.replaceChildren(action("\u9589\u3058\u308B", () => dialog.close()), ...buttons);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function field(label3, input) {
    const wrap = element("label", label3);
    wrap.append(input);
    return wrap;
  }
  function capture(workspace, input, editor) {
    const view = views[workspace];
    return {
      format: "wos-battle",
      schemaVersion: 1,
      workspace,
      mode: input.mode,
      ...workspace === "optimizer" ? { own: input.own } : {},
      versions: options4.versions,
      executedAt: (/* @__PURE__ */ new Date()).toISOString(),
      ...extractPart(workspace, input, editor ?? view.editor(), "run")
    };
  }
  function saveDialog(data, readResult) {
    const { executedAt, input, editor, ...meta } = data;
    const name = element("input");
    name.maxLength = 120;
    name.required = true;
    const scope = element("select");
    const parts = readResult ? [{ kind: "run" }] : conditionParts(meta);
    for (const choice of parts) scope.add(new Option(part({ ...meta, ...choice })));
    scope.selectedIndex = 0;
    name.value = defaultName(data);
    async function submit(download) {
      if (!name.value.trim()) throw new Error("\u4FDD\u5B58\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      const choice = parts[scope.selectedIndex];
      const record = {
        ...meta,
        ...choice,
        name: name.value.trim(),
        ...extractPart(meta.workspace, input, editor, choice.kind, choice.side)
      };
      if (readResult) {
        record.executedAt = executedAt;
        record.result = await readResult();
      }
      if (download) {
        await validate(record);
        exportJSON(record);
      } else {
        await save(record);
        notify(readResult ? "\u5B9F\u884C\u5C65\u6B74\u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002" : "\u6761\u4EF6\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002");
      }
      dialog.close();
    }
    open(
      readResult ? "\u7D50\u679C\u3092\u4FDD\u5B58" : "\u6761\u4EF6\u3092\u4FDD\u5B58",
      ...allowExport ? [button2("JSON\u3092\u66F8\u304D\u51FA\u3059", () => submit(true))] : [],
      button2("\u4FDD\u5B58", () => submit(false), "primary")
    );
    body.append(readResult ? element("p", date(executedAt) + " \u306B\u5B9F\u884C\u3057\u305F\u6761\u4EF6\u3068\u7D50\u679C\u3092\u4E00\u7DD2\u306B\u4FDD\u5B58\u3057\u307E\u3059\u3002") : field("\u4FDD\u5B58\u3059\u308B\u6761\u4EF6", scope), field("\u4FDD\u5B58\u540D", name));
    name.focus();
    name.select();
  }
  function restore(record) {
    const view = views[record.workspace];
    const partial = ["profile", "scope"].includes(record.kind);
    open("\u6761\u4EF6\u3092\u8AAD\u307F\u8FBC\u3080", button2("\u8AAD\u307F\u8FBC\u3080", async () => {
      if (view.flow.editing) throw new Error(features[record.workspace] + "\u306E\u5165\u529B\u3092\u78BA\u5B9A\u3059\u308B\u304B\u9589\u3058\u3066\u304F\u3060\u3055\u3044\u3002");
      if (view.busy()) throw new Error("\u5B9F\u884C\u304C\u7D42\u308F\u3063\u3066\u304B\u3089\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002");
      const current = view.read();
      const { input, editor } = mergePart(record.workspace, current, view.editor(), record);
      await validate({
        format: "wos-battle",
        schemaVersion: 1,
        workspace: record.workspace,
        kind: "conditions",
        name: record.name,
        mode: input.mode,
        own: input.own,
        input,
        editor
      });
      view.apply(input, editor, record);
      dialog.close();
      show(record.workspace === "optimizer" ? 1 : 0);
      window.scrollTo(0, 0);
      notify("\u6761\u4EF6\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\u3002\u8A2D\u5B9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }, "primary"));
    const target2 = partial ? record.workspace === "simulator" ? roles[record.side] : part(record).split("\uFF08")[0] : "\u6761\u4EF6\u4E00\u5F0F";
    body.append(
      element("strong", record.name),
      element("p", description(record)),
      element("p", "\u73FE\u5728\u306E" + target2 + "\u3092\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002" + (record.kind === "profile" && record.workspace === "simulator" ? "\u524D\u56DE\u306E\u8A66\u7B97\u306F\u6B8B\u308A\u307E\u3059\u3002" : "\u753B\u9762\u306B\u3042\u308B\u672A\u4FDD\u5B58\u306E\u7D50\u679C\u306F\u5931\u308F\u308C\u307E\u3059\u3002"))
    );
    if (record.versions && Object.keys(record.versions).some((key) => record.versions[key] !== options4.versions?.[key])) {
      body.append(element("p", "\u4FDD\u5B58\u6642\u3068\u8A08\u7B97\u30E2\u30C7\u30EB\u307E\u305F\u306F\u30C7\u30FC\u30BF\u304C\u7570\u306A\u308A\u307E\u3059\u3002\u518D\u5B9F\u884C\u3059\u308B\u3068\u7D50\u679C\u304C\u5909\u308F\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002"));
    }
  }
  function importJSON() {
    const file = element("input");
    file.type = "file";
    file.accept = ".json,application/json";
    file.addEventListener("change", () => perform(async () => {
      const source2 = file.files[0];
      if (!source2) return;
      open("JSON\u3092\u30A4\u30F3\u30DD\u30FC\u30C8");
      const maxBytes2 = supportsBackup && allowExport ? backupMaxBytes : 32 * 1024 * 1024;
      if (source2.size > maxBytes2) throw new Error(maxBytes2 / (1024 * 1024) + " MiB\u4EE5\u4E0B\u306EJSON\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      let record;
      try {
        record = JSON.parse(await source2.text());
      } catch {
        throw new Error("JSON\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      }
      if (supportsBackup && allowExport && record?.format === "wos-battle-backup") {
        if (record.schemaVersion !== 1 || !Array.isArray(record.records)) {
          throw new Error("\u5C65\u6B74\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306E\u5F62\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
        }
        open("\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u304B\u3089\u5FA9\u5143", button2("\u5FA9\u5143\u3059\u308B", async () => {
          const { restored, skipped } = await request2("/backup", "POST", record);
          dialog.close();
          await history.refresh();
          notify(restored + "\u4EF6\u3092\u5FA9\u5143\u3057\u307E\u3057\u305F\u3002" + (skipped ? "\u4FDD\u5B58\u6E08\u307F " + skipped + "\u4EF6\u306F\u305D\u306E\u307E\u307E\u6B8B\u3057\u307E\u3057\u305F\u3002" : ""));
        }, "primary"));
        body.append(element("p", record.records.length + "\u4EF6\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8FFD\u52A0\u3057\u307E\u3059\u3002\u4FDD\u5B58\u6E08\u307F\u306E\u30C7\u30FC\u30BF\u306F\u4E0A\u66F8\u304D\u3057\u307E\u305B\u3093\u3002"));
        return;
      }
      if (source2.size > 32 * 1024 * 1024) throw new Error("\u500B\u5225\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u306F32 MiB\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      await validate(record);
      open("JSON\u3092\u30A4\u30F3\u30DD\u30FC\u30C8", button2("\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u3066\u4FDD\u5B58", async () => {
        const saved = await save(record);
        if (saved.kind === "run") {
          dialog.close();
          show(2, saved.id);
        } else {
          notify("\u6761\u4EF6\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002");
          restore(saved);
        }
      }, "primary"));
      body.append(
        element("strong", record.name),
        element("p", description(record)),
        element("p", "\u540C\u540D\u306E\u30C7\u30FC\u30BF\u304C\u3042\u3063\u3066\u3082\u3001\u65B0\u3057\u3044\u30C7\u30FC\u30BF\u3068\u3057\u3066\u4FDD\u5B58\u3057\u307E\u3059\u3002")
      );
    }));
    file.click();
  }
  async function openBackup() {
    open("\u5C65\u6B74\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7");
    const backup = await request2("/backup");
    if (!backup.records.length) {
      body.append(element("p", "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3059\u308B\u8A66\u7B97\u7D50\u679C\u3084\u6761\u4EF6\u304C\u3042\u308A\u307E\u305B\u3093\u3002"));
      return;
    }
    const file = new Blob([JSON.stringify(backup)], { type: "application/json" });
    if (file.size > backupMaxBytes) throw new Error("\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u304C128 MiB\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u5FC5\u8981\u306A\u5C65\u6B74\u3092\u500B\u5225\u306B\u66F8\u304D\u51FA\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    open("\u5C65\u6B74\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7", action("JSON\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9", () => {
      downloadJSON(file, "WOS-history-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
      dialog.close();
    }, "primary"));
    body.append(element("p", "\u4FDD\u5B58\u3057\u305F\u8A66\u7B97\u7D50\u679C\u3068\u6761\u4EF6\u3092\u307E\u3068\u3081\u3066\u66F8\u304D\u51FA\u3057\u307E\u3059\u3002\u30D5\u30A1\u30A4\u30EB\u306B\u4FDD\u5B58\u3057\u3001\u300CJSON\u3092\u30A4\u30F3\u30DD\u30FC\u30C8\u300D\u3067\u5FA9\u5143\u3067\u304D\u307E\u3059\u3002"));
  }
  async function browse(workspace) {
    open("\u4FDD\u5B58\u3057\u305F\u6761\u4EF6", action("JSON\u3092\u30A4\u30F3\u30DD\u30FC\u30C8", importJSON));
    const rows = (await list3()).filter((row) => row.workspace === workspace && row.kind !== "run");
    if (!rows.length) body.append(element("p", "\u3053\u306E\u6A5F\u80FD\u3067\u4FDD\u5B58\u3057\u305F\u6761\u4EF6\u306F\u3042\u308A\u307E\u305B\u3093\u3002"));
    for (const row of rows) {
      const line = element("div", "", "library-row");
      const select5 = button2("", async () => restore(await load(row.id)), "library-item");
      select5.append(element("strong", row.name), element("small", part(row) + "\u3000" + savedModeLabel(row) + "\u3000" + date(row.savedAt)));
      line.append(select5);
      if (allowExport) line.append(button2("JSON", async () => exportJSON(await load(row.id))));
      line.append(button2("\u524A\u9664", async () => {
        if (!window.confirm("\u300C" + row.name + "\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F")) return;
        await remove(row.id);
        await browse(workspace);
      }, "secondary library-delete"));
      body.append(line);
    }
  }
  return {
    register(workspace, view) {
      views[workspace] = view;
      const tools = element("div", "", "workflow-actions library-tools");
      tools.append(
        button2("\u8AAD\u307F\u8FBC\u3080", () => browse(workspace)),
        action("\u6761\u4EF6\u3092\u4FDD\u5B58", () => saveDialog(capture(workspace, view.read())))
      );
      view.flow.setMainAction(tools);
      view.bar = element("div", "", "workflow-actions library-results");
      const heading2 = view.results.querySelector(".panel-title");
      const header = element("header", "", "library-result-head");
      heading2.before(header);
      header.append(heading2, view.bar);
    },
    capture,
    notify,
    clearResult(workspace) {
      views[workspace].bar.replaceChildren();
    },
    result(run, readResult) {
      const bar = views[run.workspace].bar;
      bar.replaceChildren(action("\u7D50\u679C\u3092\u4FDD\u5B58", () => saveDialog(run, readResult)));
    },
    connectHistory(actions2) {
      show = actions2.show;
      history = makeHistory(document.getElementById("history-workspace"), options4, {
        ...actions2,
        list: list3,
        load,
        remove,
        exportJSON: allowExport ? exportJSON : null,
        importJSON,
        restore,
        backup: supportsBackup && allowExport ? () => perform(openBackup) : null,
        apply(...args) {
          if (views.simulator.flow.editing) return notify("\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306E\u5165\u529B\u3092\u78BA\u5B9A\u3059\u308B\u304B\u9589\u3058\u3066\u304F\u3060\u3055\u3044\u3002");
          if (views.simulator.busy()) return notify("\u8A66\u7B97\u306E\u7D42\u4E86\u5F8C\u306B\u5F15\u304D\u7D99\u3044\u3067\u304F\u3060\u3055\u3044\u3002");
          actions2.apply(...args);
        }
      });
    },
    refreshHistory(id) {
      return history.refresh(id);
    }
  };
}

// ../production/backend/versions.mjs
var versions = { "engine": "462ae68194396645", "data": "47c3ab2f98807c9e", "optimizer": "fa76b21e3f780aa4" };

// battle-api.js
var isNative = false;
function getBattleOptions() {
  return { ...getOptions(), versions, optimizer: optimizerOptions };
}
var engine;
async function simulateBattle(input) {
  const { args, decorate } = prepareSimulation(input);
  engine ??= new BattleProcess();
  try {
    return decorate(await engine.run(args));
  } catch (error2) {
    engine.close();
    engine = void 0;
    throw error2;
  }
}

// ../production/frontend/battle-view.js
var sides4 = ["attack", "defense"];
var labels = ["\u653B\u6483\u5074", "\u9632\u885B\u5074"];
var ratiosText = (ratios2) => ratios2.map((v, i) => troops2[i][0] + format(v) + "%").join(" ");
var status = (state) => state === "confirmed" ? "\u78BA\u8A8D\u6E08\u307F" : "\u8981\u78BA\u8A8D";
function describe(input, editor, options4) {
  const catalog = new Map([...options4.heroes, ...options4.joiners].map((hero) => [hero.id, hero]));
  return sides4.map((side) => {
    const units = input[side];
    const { leaders: leaders2, joiners: joiners4, addHeroStats } = input[side + "Heroes"];
    const heroes4 = ["infantry", "lancer", "marksman"].map((type) => catalog.get(leaders2.find((slot) => catalog.get(slot.id)?.type === type)?.id)?.name ?? "\u306A\u3057");
    const profiles2 = units.map((unit) => unit.profile.replace("-", " / "));
    const weapons = leaders2.filter((slot) => slot.weapon).map((slot) => catalog.get(slot.id).name + " " + slot.weapon + "\uFF08" + (slot.weaponStats === "included" ? "\u53CD\u6620\u6E08\u307F" : "\u5225\u8A08\u7B97") + "\uFF09");
    return {
      units,
      heroes: heroes4,
      addHeroStats,
      profiles: profiles2,
      weapons,
      joins: joiners4.map((slot) => catalog.get(slot.id).name),
      rally: input.mode === "rally",
      ...editor[side]
    };
  });
}
function compareTable(names, label3) {
  const table3 = element("table", "", "versus");
  table3.setAttribute("aria-label", label3);
  const head = table3.createTHead().insertRow();
  [names[0], "\u9805\u76EE", names[1]].forEach((value) => {
    const th = element("th");
    th.scope = "col";
    th.append(value);
    head.append(th);
  });
  const body = table3.createTBody();
  function row(title, pair, className = "") {
    const line = body.insertRow();
    line.className = className;
    const name = element("th");
    name.scope = "row";
    name.append(title);
    line.insertCell().append(pair[0]);
    line.append(name);
    line.insertCell().append(pair[1]);
    return line;
  }
  return { table: table3, row };
}
function switcher(names, update, initial = 0) {
  const group = element("div", "", "switcher");
  const buttons = names.map((name, i) => action(name, () => select5(i)));
  function select5(index) {
    buttons.forEach((button2, i) => button2.setAttribute("aria-pressed", index === i));
    update(index);
  }
  group.append(...buttons);
  select5(initial);
  return group;
}
function comparison(teams, { current, sources: sources2, editStat, expanded = /* @__PURE__ */ new Set(), stat = 0, onStat } = {}) {
  const wrap = element("div", "", "comparison");
  function edit(text, key, open) {
    const button2 = action(text, (event) => open(event.currentTarget));
    button2.dataset.openKey = key;
    return button2;
  }
  const names = current ? labels.map((name, i) => {
    const button2 = edit(name, sides4[i], (anchor) => current.open(sides4[i], anchor));
    const state = element("small", status(current.state(sides4[i])), "workflow-state");
    state.dataset.state = current.state(sides4[i]);
    button2.append(state);
    button2.setAttribute("aria-label", name + "\u3092\u7DE8\u96C6\u3000" + status(current.state(sides4[i])));
    return button2;
  }) : labels;
  const { table: table3, row } = compareTable(names, "\u90E8\u968A\u6761\u4EF6\u306E\u6BD4\u8F03");
  row("\u7DCF\u5175\u58EB\u6570", teams.map((team) => format(team.total)), "total-line");
  function expandable(title, pair, contents) {
    const button2 = action(title, () => {
      if (expanded.has(title)) expanded.delete(title);
      else expanded.add(title);
      toggle();
    }, "expand-line");
    const line = row(button2, pair);
    const details = contents.map(([title2, values2]) => row(title2, values2, "breakdown"));
    function toggle() {
      const open = expanded.has(title);
      button2.setAttribute("aria-expanded", open);
      details.forEach((line2) => {
        line2.hidden = !open;
      });
    }
    line.addEventListener("click", (event) => {
      if (!button2.contains(event.target)) button2.click();
    });
    toggle();
  }
  troops2.forEach((title, i) => {
    expandable(title, teams.map((team) => {
      const block = element("div", format(team.ratios[i]) + "%", "weight");
      const bar = element("span");
      bar.style.width = team.ratios[i] + "%";
      block.append(bar);
      return block;
    }), [
      ["\u5B9F\u4EBA\u6570", teams.map((t) => format(t.units[i].count) + "\u4EBA")],
      ["\u4E3B\u82F1\u96C4", teams.map((t) => t.heroes[i])],
      ["\u5175\u58EB", teams.map((t) => t.profiles[i])]
    ]);
  });
  const level2 = element("span", "\u30C6\u30A3\u30A2");
  level2.append(element("wbr"), "\u30FB\u706B\u6676");
  row(level2, teams.map((t) => new Set(t.profiles).size === 1 ? t.profiles[0] : "\u5175\u7A2E\u5225"));
  expandable("\u4E3B\u82F1\u96C4", teams.map((t) => t.heroes.filter((name) => name !== "\u306A\u3057").length + "\u4EBA"), [
    ...troops2.map((name, i) => [name, teams.map((t) => t.heroes[i])]),
    ["\u80FD\u529B\u52A0\u7B97", teams.map((t) => t.addHeroStats ? "\u3042\u308A" : "\u306A\u3057")]
  ]);
  if (teams[0].rally) {
    expandable("\u4E57\u308A\u82F1\u96C4", teams.map((t) => t.joins.length + "\u4EBA"), [
      ["\u53C2\u52A0\u9806", teams.map((t) => t.joins.join(" \u2192 ") || "\u306A\u3057")]
    ]);
    expandable("\u5C02\u7528\u88C5\u5099", teams.map((t) => t.weapons.length + "\u4EF6"), [
      ["\u30B9\u30AD\u30EB", teams.map((t) => t.weapons.join("\u3001") || "\u6307\u5B9A\u306A\u3057")]
    ]);
  }
  const stats2 = fold("\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9");
  if (sources2) stats2.querySelector("small").textContent = sources2.map((s, i) => labels[i][0] + " " + s + (s === "\u753B\u50CF" && current.state(sides4[i]) === "review" ? "\u30FB\u8981\u78BA\u8A8D" : "")).join(" \uFF0F ");
  stats2.open = expanded.has("stats");
  stats2.addEventListener("toggle", () => {
    if (!stats2.isConnected) return;
    if (stats2.open) expanded.add("stats");
    else expanded.delete("stats");
  });
  const values = element("div");
  stats2.append(switcher(troops2, (i) => {
    onStat?.(i);
    const { table: table4, row: row2 } = compareTable(editStat ? labels.map((name, index) => edit(name + "\u3092\u7DE8\u96C6", "stats-" + index, (anchor) => editStat(index, i, anchor))) : labels, troops2[i] + "\u306E\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9");
    attributes.forEach((name, j) => row2(name, teams.map((t) => format(t.units[i].bonuses[j]) + "%")));
    values.replaceChildren(table4);
  }, stat), values);
  wrap.append(table3, stats2);
  return wrap;
}
function conditionView(options4, sources2, editStat) {
  const expanded = /* @__PURE__ */ new Set();
  let stat = 0;
  let comparing = false;
  return (summary, current, input, editor, reason2) => {
    const teams = describe(input, editor, options4);
    const panel = element("section", "", "conditions");
    const head = element("header", "", "conditions-head");
    const toggle = action("", () => {
      comparing = !comparing;
      updateLayout();
    }, "compare-toggle narrow-only");
    const mode = action(battleModeLabel(input.mode), () => current.open("mode", mode), "mode-link");
    mode.dataset.openKey = "mode";
    mode.setAttribute("aria-label", "\u6226\u95D8\u5F62\u5F0F\u3092\u5909\u66F4\u3000" + battleModeLabel(input.mode));
    head.append(element("h3", "\u90E8\u968A\u6761\u4EF6"), toggle, mode);
    const cards = element("div", "", "summary-teams");
    teams.forEach((team, i) => {
      const card = teamCard(
        labels[i],
        "",
        team,
        team.weapons.length ? [["\u5C02\u7528\u30B9\u30AD\u30EB", team.weapons.join("\u3001")]] : [],
        current.state(sides4[i]),
        (event) => current.open(sides4[i], event.currentTarget),
        true
      );
      const edit = card.querySelector("button");
      edit.dataset.openKey = "card-" + i;
      edit.setAttribute("aria-label", labels[i] + "\u306E" + edit.textContent);
      if (sources2[i] !== "\u521D\u671F\u5024") card.querySelector("caption").append(element("small", "\u3000" + sources2[i]));
      cards.append(card);
    });
    const run = action("", () => current.open("trials", run), "summary-trials");
    run.dataset.openKey = "trials";
    run.append(element("strong", "\u8A66\u884C\u8A2D\u5B9A"), element("span", format(input.trials) + "\u6226\u3000\u30B7\u30FC\u30C9 " + input.seed));
    const table3 = comparison(teams, { current, sources: sources2, editStat, expanded, stat, onStat: (i) => stat = i });
    function updateLayout() {
      toggle.textContent = comparing ? "\u90E8\u968A\u5225\u306B\u8868\u793A" : "\u4E21\u8ECD\u3092\u6BD4\u8F03";
      cards.classList.toggle("wide-only", comparing);
      table3.classList.toggle("narrow-only", comparing);
      table3.hidden = !comparing;
    }
    updateLayout();
    panel.append(head, cards, table3, run);
    summary.replaceChildren(panel);
    if (reason2) summary.prepend(element("p", reason2, "notice"));
  };
}

// ../production/frontend/battle-report.js
var outcomeLabels = ["\u653B\u6483\u52DD\u3061", "\u9632\u885B\u52DD\u3061", "\u76F8\u8A0E\u3061", "\u30BF\u30FC\u30F3\u4E0A\u9650"];
var points2 = (delta) => (delta > 0 ? "+" : "") + format(delta) + "\u30DD\u30A4\u30F3\u30C8";
var rate2 = (result, side) => 100 * result.summary.outcomes[side].count / result.summary.trials;
function redistribute(run, side, ratios2) {
  const { input, editor } = structuredClone({ input: run.input, editor: run.editor });
  const counts = allocateTroops(editor[side].total, ratios2);
  if (!counts || counts.some((n) => n > 1e7)) return { error: "1\u5175\u7A2E\u306E\u5175\u6570\u30921,000\u4E07\u4EBA\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002" };
  if (counts.every((n, i) => n === input[side][i].count)) return { error: "\u5175\u6570\u306B\u5909\u5316\u304C\u3042\u308A\u307E\u305B\u3093\u3002" };
  counts.forEach((count2, i) => {
    input[side][i].count = count2;
  });
  editor[side] = { ...editor[side], mode: "ratio", ratios: [...ratios2] };
  return { input, editor };
}
function differences(previous, run, options4) {
  if (!previous || previous.input.mode !== run.input.mode || previous.result.model !== run.result.model) return null;
  const changes = [];
  const before = describe(previous.input, previous.editor, options4);
  const after = describe(run.input, run.editor, options4);
  function add(label3, a, b, unit = "") {
    if (a === b) return;
    changes.push(label3 + "\u3000" + a + unit + " \u2192 " + b + unit + (unit === "%" ? "\uFF08" + points2(b - a) + "\uFF09" : ""));
  }
  add("\u8A66\u884C\u56DE\u6570", previous.input.trials, run.input.trials, "\u6226");
  add("\u30B7\u30FC\u30C9", previous.input.seed, run.input.seed);
  before.forEach((old, i) => {
    const team = after[i], name = labels[i] + " ";
    add(name + "\u7DCF\u5175\u58EB\u6570", old.total, team.total, "\u4EBA");
    troops2.forEach((type, j) => {
      add(name + type, old.ratios[j], team.ratios[j], "%");
      add(name + type + "\u306E\u5175\u58EB", old.profiles[j], team.profiles[j]);
      add(name + type + "\u306E\u82F1\u96C4", old.heroes[j], team.heroes[j]);
      attributes.forEach((attr, k) => add(name + type + attr, old.units[j].bonuses[k], team.units[j].bonuses[k], "%"));
    });
    add(name + "\u82F1\u96C4\u306E\u80FD\u529B\u52A0\u7B97", old.addHeroStats ? "\u3042\u308A" : "\u306A\u3057", team.addHeroStats ? "\u3042\u308A" : "\u306A\u3057");
    for (const [key, label3] of [["joins", "\u4E57\u308A\u82F1\u96C4"], ["weapons", "\u5C02\u7528\u88C5\u5099"]]) {
      add(name + label3, old[key].join("\u3001") || "\u306A\u3057", team[key].join("\u3001") || "\u306A\u3057");
    }
  });
  return { changes, deltas: sides4.map((side) => rate2(run.result, side) - rate2(previous.result, side)) };
}
function troopSummary(summary, sections) {
  const panel = fold("\u5175\u7A2E\u5225\u6226\u679C");
  panel.classList.add("narrow-only");
  const values = element("div");
  panel.append(switcher(["\u521D\u671F\u5175\u6570", "\u30AD\u30EB", "\u640D\u5931", "\u751F\u5B58"], (index) => {
    const { table: table3, row } = compareTable(labels, "\u5175\u7A2E\u5225\u6226\u679C");
    troops2.forEach((name, i) => row(name, summary.sides.map((side) => format(index === 0 ? side.initial[i] : [side.troopKills, side.troopLoss, side.troopSurvivors][index - 1][i].median))));
    values.replaceChildren(table3, element("p", index ? "\u5168\u8A66\u884C\u306E\u4E2D\u592E\u5024\u3067\u3059\u3002\u5404\u884C\u306E\u548C\u306F\u7DCF\u6570\u306E\u4E2D\u592E\u5024\u3068\u306F\u9650\u308A\u307E\u305B\u3093\u3002" : "\u8A66\u7B97\u6642\u306E\u5165\u529B\u5024\u3067\u3059\u3002", "note"));
  }, 1), values);
  const chart = element("div", "", "narrow-only chart-picker");
  chart.append(element("h3", "\u6B8B\u5B58\u5175\u6570\u306E\u5206\u5E03"), switcher(labels, (index) => {
    sections.forEach((section, i) => section.classList.toggle("selected-side", index === i));
  }));
  return [panel, chart];
}
function renderReport(run, previous, options4, sections, change, back) {
  const root = document.getElementById("battle-report");
  const { result, input, editor } = run;
  const teams = describe(input, editor, options4);
  const diff = differences(previous, run, options4);
  const wins = element("div", "", "wins");
  const buttons = sides4.map((side, i) => {
    const block = element("section", "", side);
    block.append(element("h3", labels[i] + "\u52DD\u7387"), element("strong", format(rate2(result, side)) + "%"));
    if (diff) block.append(element("p", "\u524D\u56DE\u6BD4 " + points2(diff.deltas[i]), "delta"));
    const weights = element("p", "", "note");
    teams[i].ratios.forEach((ratio, type) => weights.append(element("span", troops2[type][0] + format(ratio) + "%")));
    block.append(weights);
    const button2 = action("\u6BD4\u7387\u3092\u5909\u66F4", () => change(i));
    button2.setAttribute("aria-label", labels[i] + "\u306E\u6BD4\u7387\u3092\u5909\u66F4");
    block.append(button2);
    wins.append(block);
    return button2;
  });
  const outcomes = element("div", "", "outcomes");
  const bar = element("div", "", "win-bar");
  bar.setAttribute("aria-hidden", "true");
  ["attack", "defense", "draw", "limit"].forEach((key, i) => {
    const value = result.summary.outcomes[key];
    const part2 = element("span", "", key);
    part2.style.width = rate2(result, key) + "%";
    bar.append(part2);
    outcomes.append(element("span", outcomeLabels[i] + " " + format(value.count) + "\u6226\uFF08" + format(rate2(result, key)) + "%\uFF09"));
  });
  const snapshot = fold("\u5B9F\u884C\u6642\u306E\u6761\u4EF6", comparison(teams));
  snapshot.append(element("p", "\u8A08\u7B97\u30E2\u30C7\u30EB " + result.model, "note"));
  const more = action("\u305D\u306E\u4ED6\u306E\u6761\u4EF6", back, "secondary other-settings");
  root.replaceChildren(wins, bar, outcomes);
  if (diff?.changes.length) {
    const changes = fold("\u5909\u66F4\u70B9", ...diff.changes.map((text) => element("p", text)));
    changes.open = diff.changes.length <= 3;
    changes.querySelector("small").textContent = diff.changes.length + "\u9805\u76EE";
    root.append(changes);
  }
  const notes = element("div", "", "model-notes");
  notes.append(element("p", "\u52DD\u7387\u306F\u5168\u8A66\u884C\u3092\u5206\u6BCD\u306B\u3057\u305F\u63A8\u5B9A\u5024\u3067\u3059\u3002\u7DE8\u6210\u3092\u6BD4\u8F03\u3059\u308B\u76EE\u5B89\u3068\u3057\u3066\u304A\u4F7F\u3044\u304F\u3060\u3055\u3044\u3002"));
  for (const text of new Set(result.notes)) notes.append(element("p", text));
  root.append(more, snapshot, notes, ...troopSummary(result.summary, sections));
  return (stale) => {
    buttons.forEach((button2) => button2.hidden = stale);
    more.textContent = stale ? "\u73FE\u5728\u306E\u6761\u4EF6\u3092\u78BA\u8A8D" : "\u305D\u306E\u4ED6\u306E\u6761\u4EF6";
    document.getElementById("results-title").textContent = stale ? "\u524D\u56DE\u306E\u8A66\u7B97" : "\u8A66\u7B97\u7D50\u679C";
  };
}
function openRatioPanel(run, index, submit, edit) {
  const side = sides4[index], label3 = labels[index];
  const original = run.editor[side];
  let ratios2 = original.ratios;
  let pending = false;
  const dialog = element("dialog", "", "ratio-sheet");
  dialog.setAttribute("aria-label", label3 + "\u306E\u6BD4\u7387\u3092\u5909\u66F4");
  const heading2 = element("header");
  const close = action("\u9589\u3058\u308B", dismiss);
  swipeDown(heading2, dismiss);
  heading2.append(element("h2", label3 + "\u306E\u6BD4\u7387\u3092\u5909\u66F4"), close);
  const body = element("div", "", "sheet-body");
  const context = element("strong", "\u524D\u56DE\u306E\u52DD\u7387 " + format(rate2(run.result, side)) + "%");
  body.append(
    element("p", "\u5909\u66F4\u524D\u3000" + ratiosText(original.ratios)),
    element("p", labels[1 - index] + "\u3000" + ratiosText(run.editor[sides4[1 - index]].ratios)),
    element("p", "\u7DCF\u5175\u58EB\u6570 " + format(original.total) + "\u4EBA\uFF08\u56FA\u5B9A\uFF09", "note")
  );
  const fields = troops2.map(() => {
    const wrap = element("label");
    const input = element("input");
    input.type = "number";
    input.className = "ratio";
    input.required = true;
    input.step = "any";
    wrap.append(input);
    body.append(wrap);
    return input;
  });
  const stepper = ratioFields(fields, label3, adjustRatios, (values) => {
    ratios2 = values;
    update();
  });
  const message = element("p", "", "note");
  message.setAttribute("role", "status");
  const footer = element("footer");
  const start = action("\u3053\u306E\u6BD4\u7387\u3067\u518D\u8A66\u7B97", async () => {
    if (pending || !stepper.valid()) return;
    const next = redistribute(run, side, ratios2);
    if (next.error) return update();
    pending = start.disabled = body.inert = close.disabled = true;
    start.textContent = format(run.input.trials) + "\u6226\u3092\u8A66\u7B97\u4E2D\u2026";
    const error2 = await submit(next, index);
    if (!error2) return;
    pending = start.disabled = body.inert = close.disabled = false;
    start.textContent = "\u518D\u8A66\u884C";
    message.textContent = "\u8A66\u7B97\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u524D\u56DE\u306E\u7D50\u679C\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059\u3002" + error2;
    message.className = "workflow-pending";
  }, "primary");
  function update() {
    const error2 = stepper.valid() ? redistribute(run, side, ratios2).error : "\u6BD4\u7387\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
    start.disabled = Boolean(error2);
    start.textContent = "\u3053\u306E\u6BD4\u7387\u3067\u518D\u8A66\u7B97";
    message.textContent = error2 ?? "";
    message.className = "note";
  }
  function reset() {
    ratios2 = original.ratios;
    stepper.reset(ratios2, original.total);
    update();
  }
  function dismiss() {
    if (pending) return;
    if (!stepper.valid() || ratios2.some((v, i) => v !== original.ratios[i])) {
      askDiscard(label3, () => dialog.close());
    } else dialog.close();
  }
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && event.clientY < dialog.getBoundingClientRect().top) dismiss();
  });
  body.addEventListener("input", update);
  const actions = element("div", "", "sheet-actions");
  actions.append(action("\u5143\u306B\u623B\u3059", reset), action("\u305D\u306E\u4ED6\u306E\u6761\u4EF6", () => {
    if (!fields.every((field) => field.reportValidity())) return;
    dialog.close();
    edit(index, ratios2, (committed) => {
      if (!committed) dialog.showModal();
    });
  }));
  body.append(actions);
  footer.append(message, start);
  dialog.append(heading2, context, body, footer);
  document.body.append(dialog);
  reset();
  dialog.showModal();
  return dialog;
}

// ../production/frontend/survivor-chart.js
var integer2 = new Intl.NumberFormat("ja-JP");
var percent2 = new Intl.NumberFormat("ja-JP", { style: "percent", maximumFractionDigits: 2 });
function survivorSeries({ bins, zero }, trials, initial) {
  const first = bins[0]?.min ?? 0;
  const last = Math.min(bins.at(-1)?.max ?? 0, initial);
  if (last - first < 4) {
    const points4 = bins.length ? bins.filter((bin) => bin.count).map((bin) => ({
      people: bin.min,
      rate: bin.count / trials
    })) : [{ people: 0, rate: zero / trials }];
    return { points: points4, first, last, intervalWidth: 0 };
  }
  const intervalWidth = bins[0].max - first + 1;
  const bandwidth = 1.6 * intervalWidth;
  const from = Math.max(1, first - 3 * bandwidth);
  const to = Math.min(initial, last + 3 * bandwidth);
  const occupied = bins.filter((bin) => bin.count).map((bin) => ({
    center: (bin.min + Math.min(bin.max, initial)) / 2,
    weight: bin.count / trials * intervalWidth / (bandwidth * Math.sqrt(2 * Math.PI))
  }));
  const kernel = (offset) => Math.exp(-0.5 * (offset / bandwidth) ** 2);
  const points3 = Array.from({ length: 241 }, (_, i) => {
    const people = from + (to - from) * i / 240;
    const rate3 = occupied.reduce((sum2, { center, weight }) => sum2 + weight * (kernel(people - center) + kernel(people + center - 1) + kernel(2 * initial + 1 - people - center)), 0);
    return { people, rate: rate3 };
  });
  return { points: points3, first: from, last: to, intervalWidth };
}
function survivorAxis(first, last, mode, width) {
  const base = mode === "rally" ? 1e5 : 1e4;
  const span = last - first;
  const maxIntervals = Math.max(2, Math.floor(width / 60));
  let step = base;
  if (span > 0 && span < base) {
    const target2 = Math.max(1, span / Math.min(maxIntervals, 4));
    const scale = 10 ** Math.floor(Math.log10(target2));
    step = [1, 2, 5, 10].map((n) => n * scale).find((n) => n >= target2);
  } else if (span >= base) {
    step *= Math.ceil(span / (maxIntervals * base));
  }
  const from = Math.max(0, Math.floor(first / step) * step);
  const to = Math.max(from + step, Math.ceil(last / step) * step);
  const ticks = Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);
  return { from, to, step, ticks };
}
function drawSurvivorChart(canvas, { series, median: median2, mode, side }) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const chart = canvas.getContext("2d");
  chart.scale(dpr, dpr);
  chart.font = "11px system-ui, sans-serif";
  const styles = getComputedStyle(canvas);
  const color = styles.getPropertyValue(side === 0 ? "--accent" : "--chart-defense").trim();
  const muted = styles.getPropertyValue("--muted").trim();
  const grid = styles.getPropertyValue("--line").trim();
  const medianColor = "#b22127";
  const left = 49;
  const right = width - 20;
  const top = 37;
  const bottom = height - 39;
  const { points: points3, first, last, intervalWidth } = series;
  const axis = survivorAxis(first, last, mode, right - left);
  const separateZero = median2 === 0 && axis.from > 0;
  const plotLeft = separateZero ? left + 28 : left;
  const x = (people) => plotLeft + (right - plotLeft) * (people - axis.from) / (axis.to - axis.from);
  const peak = Math.max(...points3.map((point) => point.rate));
  const tickRate = [25e-4, 5e-3, 0.01, 0.025, 0.05, 0.1, 0.25].find((tick) => tick * 4 >= peak) ?? 0.25;
  const y = (rate3) => bottom - (bottom - top) * rate3 / (tickRate * 4);
  chart.fillStyle = muted;
  chart.textAlign = "left";
  chart.textBaseline = "top";
  chart.textAlign = "right";
  chart.textBaseline = "middle";
  chart.strokeStyle = grid;
  for (let tick = 0; tick <= 4; tick++) {
    const level2 = y(tickRate * tick);
    chart.fillText(percent2.format(tickRate * tick), left - 6, level2);
    chart.beginPath();
    chart.moveTo(plotLeft, level2 + 0.5);
    chart.lineTo(right, level2 + 0.5);
    chart.stroke();
  }
  chart.strokeStyle = color;
  chart.fillStyle = color;
  chart.lineWidth = 1.5;
  if (intervalWidth) {
    chart.beginPath();
    chart.moveTo(x(points3[0].people), y(points3[0].rate));
    for (const point of points3.slice(1)) chart.lineTo(x(point.people), y(point.rate));
    chart.stroke();
    chart.lineTo(x(points3.at(-1).people), bottom);
    chart.lineTo(x(points3[0].people), bottom);
    chart.closePath();
    chart.globalAlpha = 0.16;
    chart.fill();
    chart.globalAlpha = 1;
  } else {
    for (const point of points3) {
      chart.beginPath();
      chart.moveTo(x(point.people), bottom);
      chart.lineTo(x(point.people), y(point.rate));
      chart.stroke();
      chart.beginPath();
      chart.arc(x(point.people), y(point.rate), 3, 0, 2 * Math.PI);
      chart.fill();
    }
  }
  chart.textAlign = "center";
  chart.textBaseline = "top";
  chart.fillStyle = muted;
  for (const tick of axis.ticks) {
    const label4 = axis.step >= 1e4 && tick ? `${tick / 1e4}\u4E07` : integer2.format(tick);
    const half2 = chart.measureText(label4).width / 2;
    chart.fillText(label4, Math.min(width - half2, x(tick)), bottom + 6);
  }
  if (separateZero) {
    chart.fillText("0", left, bottom + 6);
    chart.strokeStyle = muted;
    chart.lineWidth = 1;
    chart.beginPath();
    for (const offset of [0, 4]) {
      chart.moveTo(left + 11 + offset, bottom + 3);
      chart.lineTo(left + 15 + offset, bottom - 3);
    }
    chart.stroke();
  }
  chart.fillText("\u6B8B\u5B58\u5175\u6570\uFF08\u4EBA\uFF09", (left + right) / 2, height - 15);
  const mark = separateZero ? left : x(median2);
  chart.strokeStyle = medianColor;
  chart.lineWidth = 1.5;
  chart.setLineDash([2, 3]);
  chart.beginPath();
  chart.moveTo(mark, top - 3);
  chart.lineTo(mark, bottom);
  chart.stroke();
  chart.setLineDash([]);
  chart.fillStyle = medianColor;
  chart.font = "600 11px system-ui, sans-serif";
  const label3 = `\u4E2D\u592E\u5024 ${integer2.format(median2)}\u4EBA`;
  const half = chart.measureText(label3).width / 2;
  const labelX = Math.max(left + half, Math.min(width - half - 1, mark));
  chart.fillText(label3, labelX, top - 20);
}

// ../production/frontend/app.js
var select4 = (id) => document.getElementById(id);
var form = select4("battle-form");
var fieldset = select4("battle-inputs");
var results = select4("results");
var sources = ["\u521D\u671F\u5024", "\u521D\u671F\u5024"];
var latest;
var updateReport;
var options3;
var sheet;
var reason = "";
var editorState = () => Object.fromEntries(sides4.map((side, i) => [side, armies[i].editor()]));
var equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var troopNames3 = ["\u76FE\u5175", "\u69CD\u5175", "\u5F13\u5175"];
var skillNames = ["\u5947\u8972", "\u9023\u5C04", "\u70C8\u6676\u306E\u76FE", "\u708E\u6676\u306E\u6226\u77DB", "\u71BE\u70C8\u306A\u9818\u57DF", "\u71C3\u6676\u306E\u706B\u85AC"];
var number2 = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 2 });
var percent3 = new Intl.NumberFormat("ja-JP", { style: "percent", maximumFractionDigits: 2 });
var integer3 = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });
var armies;
var battleFlow;
var library;
var survivorCharts = /* @__PURE__ */ new WeakMap();
function drawSurvivors(canvas) {
  const data = survivorCharts.get(canvas);
  if (data) drawSurvivorChart(canvas, data);
}
var chartResize = new ResizeObserver((entries2) => {
  for (const { target: target2 } of entries2) drawSurvivors(target2);
});
function error(message = "") {
  const target2 = select4("error");
  target2.textContent = message;
  target2.hidden = !message;
}
function inputFromForm() {
  const input = { mode: select4("mode").value, trials: Number(select4("trials").value), seed: select4("seed").value };
  for (const [index, side] of sides4.entries()) {
    input[`${side}Heroes`] = heroInput(index, input.mode);
    input[side] = armies[index].read();
  }
  return input;
}
function table2(element2, caption, headings, rows) {
  element2.replaceChildren();
  if (caption) element2.createCaption().textContent = caption;
  const header = element2.createTHead().insertRow();
  for (const name of headings) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = name;
    header.append(cell);
  }
  const body = element2.createTBody();
  for (const [title, ...values] of rows) {
    const row = body.insertRow();
    const heading2 = document.createElement("th");
    heading2.scope = "row";
    heading2.textContent = title;
    row.append(heading2);
    for (const value of values) row.insertCell().textContent = typeof value === "number" ? number2.format(value) : value;
  }
}
function makeResultSide(key, name, parent = select4("result-sides")) {
  const section = select4("result-side-template").content.firstElementChild.cloneNode(true);
  section.dataset.side = key;
  const title = section.querySelector(".result-side-title");
  title.id = `${parent.id || "optimizer-result"}-${key}-title`;
  title.textContent = name;
  section.setAttribute("aria-labelledby", title.id);
  const troopScroll = section.querySelector(".result-troop-scroll");
  troopScroll.setAttribute("role", "region");
  troopScroll.setAttribute("aria-label", `${name}\u306E\u5175\u7A2E\u5225\u7D50\u679C`);
  parent.append(section);
  chartResize.observe(section.querySelector(".survivor-canvas"));
  return section;
}
var resultSides = sides4.map((side, i) => makeResultSide(side, labels[i]));
function renderSurvivors(section, distribution, initial, mode, side) {
  const { trials } = distribution;
  const canvas = section.querySelector(".survivor-canvas");
  section.querySelector(".survivor-chart").hidden = !trials;
  section.querySelector(".survivor-empty").hidden = Boolean(trials);
  if (!trials) {
    survivorCharts.delete(canvas);
    return;
  }
  const { zero, bins } = distribution.sideBins[side];
  const median2 = distribution.sides[side].median;
  section.querySelector(".survivor-zero").textContent = "\u4E2D\u592E\u5024 " + integer3.format(median2) + "\u4EBA\u3000\u5168\u6EC5 " + percent3.format(zero / trials) + "\u3000\u5BFE\u8C61 " + integer3.format(trials) + "\u6226\uFF08\u4E0A\u9650\u3092\u9664\u304F\uFF09";
  canvas.setAttribute("aria-label", `${labels[side]}\u306E\u6B8B\u5B58\u5175\u6570\u5206\u5E03\u3002\u4E2D\u592E\u5024 ${integer3.format(median2)}\u4EBA\u3002`);
  survivorCharts.set(canvas, { series: survivorSeries({ zero, bins }, trials, initial), median: median2, mode, side });
  section.querySelector(".survivor-chart details").open = false;
  table2(
    section.querySelector(".survivor-bins"),
    "",
    ["\u6B8B\u5B58\u5175\u6570", "\u8A66\u884C\u6570", "\u5272\u5408"],
    [{ min: 0, max: 0, count: zero }, ...bins].map(({ min, max, count: count2 }) => [
      min === max ? integer3.format(min) : `${integer3.format(min)}\u301C${integer3.format(max)}`,
      count2,
      percent3.format(count2 / trials)
    ])
  );
}
function skillTiming(skill) {
  const actor = { 1: "\u76FE\u5175", 2: "\u69CD\u5175", 4: "\u5F13\u5175" }[skill.actorMask];
  const period = skill.every;
  const turn = period === 1 ? "\u6BCE\u30BF\u30FC\u30F3" : period + "\u30BF\u30FC\u30F3\u3054\u3068";
  let timing;
  switch (skill.phase) {
    case "start":
      return skill.openingUses ? "\u958B\u6226\u6642\u30FB\u653B\u6483" + skill.openingUses + "\u56DE\u307E\u3067" : "\u958B\u6226\u6642\u30FB\u5E38\u6642";
    case "turn":
      timing = actor ? actor + "\u30FB" + turn : turn;
      break;
    case "roundAttack":
      timing = actor + "\u306E\u653B\u6483\u6642\u30FB" + turn;
      break;
    case "incoming":
      timing = "\u901A\u5E38\u653B\u6483\u3092\u53D7\u3051\u305F\u6642";
      break;
    case "attack":
      timing = (actor ?? "\u5404\u5175\u7A2E") + "\u306E\u653B\u6483" + (period === 1 ? "\u6642" : period + "\u56DE\u3054\u3068");
      break;
    default:
      timing = "\u4EA4\u6226\u6642";
  }
  if (skill.chancePct < 100) timing += "\u30FB" + skill.chancePct + "%";
  return timing;
}
function renderHeroSkills(section, skills) {
  const group = section.querySelector(".result-hero-group");
  const grid = group.querySelector("table");
  const note = group.querySelector(".note");
  grid.hidden = !skills.length;
  if (!skills.length) {
    note.textContent = "\u96C6\u8A08\u5BFE\u8C61\u306E\u9060\u5F81\u30B9\u30AD\u30EB\u306F\u3042\u308A\u307E\u305B\u3093\u3002";
    grid.replaceChildren();
    return;
  }
  note.textContent = "\u5404\u5217\u306F1\u6226\u3042\u305F\u308A\u306E\u4E2D\u592E\u5024\u3067\u3059\u3002\u300C\u6A5F\u4F1A\u300D\u306F\u5BFE\u8C61\u306E\u653B\u6483\u3084\u30BF\u30FC\u30F3\u306E\u6570\u3001\u300C\u5224\u5B9A\u300D\u306F\u5468\u671F\u3092\u6E80\u305F\u3057\u305F\u56DE\u6570\u3001\u300C\u767A\u52D5\u300D\u306F\u5224\u5B9A\u306B\u6210\u529F\u3057\u305F\u56DE\u6570\u3067\u3059\u3002";
  table2(grid, "", ["\u82F1\u96C4", "\u9060\u5F81\u30B9\u30AD\u30EB", "\u6A5F\u4F1A", "\u5224\u5B9A", "\u767A\u52D5"], skills.map((skill) => [
    skill.heroName,
    skill.skillName,
    integer3.format(skill.opportunities.median),
    integer3.format(skill.checks.median),
    integer3.format(skill.activations.median)
  ]));
  skills.forEach((skill, index) => {
    const row = grid.tBodies[0].rows[index];
    if (skill.joinerSlot) row.cells[0].append(element("small", "\u4E57\u308A " + skill.joinerSlot));
    const label3 = "\u7B2C" + skill.skillNumber + " \xB7 " + skillTiming(skill) + (skill.status === "partial" ? "\uFF08\u4E00\u90E8\u53CD\u6620\uFF09" : "");
    row.cells[1].prepend(element("small", label3));
  });
}
function renderJoiners(section, items, mode) {
  const panel = section.querySelector(".result-joiners");
  panel.hidden = mode !== "rally";
  const effects2 = panel.querySelector("table");
  effects2.hidden = !items.length;
  panel.querySelector(".note").hidden = Boolean(items.length);
  if (items.length) {
    table2(
      effects2,
      "",
      ["\u5DE6\u82F1\u96C4", "\u7B2C1\u9060\u5F81\u30B9\u30AD\u30EB\u306E\u52B9\u679C"],
      items.map((item) => [item.name, item.effect])
    );
  } else effects2.replaceChildren();
}
function render(result, mode, parent, own, seed) {
  const { summary } = result;
  const order = own === "defense" ? [1, 0] : [0, 1];
  const sections = parent ? order.map((i) => makeResultSide(sides4[i], own ? labels[i] + (sides4[i] === own ? "\uFF08\u81EA\u8ECD\uFF09" : "\uFF08\u4EEE\u60F3\u6575\uFF09") : labels[i], parent)) : resultSides;
  if (!parent) {
    const modeName = battleModeLabel(mode);
    select4("result-trials").textContent = modeName + "\u3000" + integer3.format(summary.trials) + "\u6226\u3000\u30B7\u30FC\u30C9 " + seed;
  }
  for (const [position, section] of sections.entries()) {
    const i = order[position];
    const side = summary.sides[i];
    const outcome = summary.outcomes[sides4[i]];
    const win = section.querySelector(".result-win dd");
    win.textContent = percent3.format(outcome.rate);
    renderSurvivors(section, summary.survivorDistribution, side.initial.reduce((sum2, count2) => sum2 + count2, 0), mode, i);
    table2(
      section.querySelector(".result-troops"),
      "\u5175\u7A2E\u5225\u7D50\u679C\uFF08\u4E2D\u592E\u5024\uFF09",
      ["\u5175\u7A2E", "\u521D\u671F\u5175\u6570", "\u30AD\u30EB", "\u640D\u5931", "\u751F\u5B58"],
      troopNames3.map((name, type) => [
        name,
        side.initial[type],
        ...[side.troopKills, side.troopLoss, side.troopSurvivors].map((stats2) => integer3.format(stats2[type].median))
      ])
    );
    const activations = [...side.skillActivations, ...side.crystalActivations];
    table2(
      section.querySelector(".result-skills"),
      "",
      ["\u30B9\u30AD\u30EB", "\u4E2D\u592E\u5024"],
      skillNames.map((name, skill) => [name, activations[skill].median])
    );
    renderHeroSkills(section, side.heroSkillActivations);
    renderJoiners(section, result.joiners?.[i] ?? [], mode);
  }
  if (!parent) results.hidden = false;
  for (const section of sections) drawSurvivors(section.querySelector(".survivor-canvas"));
}
function setupBattleWorkflow() {
  const heroBoxes = [...select4("hero-sides").children];
  const armySections = [...form.querySelector(":scope > fieldset > .armies").children];
  const settings2 = form.querySelector(".settings");
  const mode = select4("mode");
  const trials = form.querySelector(".actions");
  trials.className = "editor-pair";
  const rounds = select4("trials"), seed = select4("seed");
  rounds.inputMode = "numeric";
  const editors = [];
  const mailButton = action("\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u5165\u529B\u65B9\u6CD5", () => battleFlow.open("mail", mailButton));
  function editStat(i, type = 0, anchor = mailButton) {
    battleFlow.open(sides4[i], anchor, true, { field: editors[i].fields[4 * type] });
  }
  const mail = makeBattleMail((bonuses) => {
    bonuses.forEach((values, i) => {
      if (!values) return;
      armies[i].setBonuses(values);
      sources[i] = "\u753B\u50CF";
    });
    battleFlow.review(sides4.filter((_, i) => bonuses[i]));
    editStat(bonuses.findIndex(Boolean));
  }, (index) => editStat(index), () => armies.map((army) => army.read().flatMap((unit) => unit.bonuses)));
  const modeNote = element("p", "", "note");
  function explainMode() {
    modeNote.textContent = mode.value === "rally" ? "\u653B\u6483\u5074\u306F\u96C6\u7D50\u3001\u9632\u885B\u5074\u306F\u99D0\u5C6F\u3067\u3059\u3002\u53C2\u52A0\u5F8C\u306E\u5408\u8A08\u5175\u6570\u3092\u4F7F\u3044\u307E\u3059\u3002" : "\u5404\u8ECD\u306E\u4E3B\u82F1\u96C4\u3068\u5175\u58EB\u3067\u8A66\u7B97\u3057\u307E\u3059\u3002";
  }
  mode.addEventListener("input", explainMode);
  const steps = [{
    id: "mode",
    label: "\u6226\u95D8\u5F62\u5F0F",
    nodes: [settings2, modeNote],
    value: (input) => input.mode,
    save: () => mode.value,
    restore: (value) => mode.value = value,
    enter: explainMode,
    commit(old) {
      if (mode.value === old) return;
      for (const army of armies) army.setDefaultTotal(defaultArmyTotal(mode.value));
      syncHeroMode();
      reason = battleModeLabel(mode.value) + "\u306B\u5909\u66F4\u3057\u305F\u305F\u3081\u3001\u4E21\u8ECD\u306E\u5175\u6570\u3068\u82F1\u96C4\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      battleFlow.review(sides4);
    }
  }];
  sides4.forEach((side, i) => {
    const section = armySections[i];
    section.querySelector(".army-title h2").textContent = "\u5175\u58EB\u30B9\u30C6\u30FC\u30BF\u30B9";
    const editor = arrangeArmy(section, labels[i], armies[i]);
    editors.push(editor);
    const hero = heroBoxes[i];
    hero.querySelector("h3").textContent = "\u82F1\u96C4\u7DE8\u6210";
    const switches = element("div", "", "switcher");
    labels.forEach((name, j) => {
      const button2 = action(name, () => {
        if (i !== j) battleFlow.open(sides4[j]);
      });
      button2.setAttribute("aria-pressed", i === j);
      switches.append(button2);
    });
    const opponent = element("p", "", "note opponent");
    section.querySelector(".ratios").prepend(opponent);
    steps.push({
      id: side,
      label: labels[i],
      army: true,
      nodes: [hero, section, switches],
      value: (input) => ({ units: input[side], heroes: input[side + "Heroes"], mode: input.mode }),
      save: () => ({ army: armies[i].draft(), heroes: heroDraft(i) }),
      restore(saved) {
        armies[i].restore(saved.army);
        restoreHeroDraft(i, saved.heroes);
      },
      enter({ ratios: ratios2 }, state) {
        switches.hidden = Boolean(ratios2);
        if (ratios2) {
          const army = armies[i];
          army.write(army.read(), { mode: "ratio", ratios: ratios2 }, army.customTotal);
        }
        const other = armies[1 - i].editor();
        opponent.textContent = labels[1 - i] + " " + format(other.total) + "\u4EBA\u3000" + ratiosText(other.ratios) + (state(sides4[1 - i]) === "review" ? "\uFF08\u8981\u78BA\u8A8D\uFF09" : "");
        editor.enter(mode.value, i ? "\u99D0\u5C6F" : "\u96C6\u7D50");
      },
      validate(input) {
        const rank = hero.querySelector(".weapon-rank:invalid");
        if (rank) return { field: rank, message: "\u5C02\u7528\u88C5\u5099\u30B9\u30AD\u30EB\u306E\u6BB5\u968E\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002" };
        const problem = editor.validate();
        if (problem) return problem;
        if (!input[side].some((unit) => unit.count > 0)) {
          return { message: labels[i] + "\u306E\u7DCF\u5175\u58EB\u6570\u30921\u4EBA\u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002", field: section.querySelector(".count") };
        }
      },
      commit(saved) {
        if (!equal(saved.army.units.map((u) => u.bonuses), armies[i].read().map((u) => u.bonuses))) sources[i] = "\u624B\u5165\u529B";
      }
    });
  });
  steps.push(
    {
      id: "trials",
      label: "\u8A66\u884C\u8A2D\u5B9A",
      nodes: [trials],
      value: (input) => [input.trials, input.seed],
      save: () => [rounds.value, seed.value],
      restore(saved) {
        [rounds.value, seed.value] = saved;
      },
      validate() {
        if (!rounds.validity.valid) return { field: rounds, message: "\u8A66\u884C\u56DE\u6570\u306F1\u301C100,000\u306E\u6574\u6570\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002" };
        if (!seed.validity.valid || BigInt(seed.value) > 18446744073709551615n) {
          return { field: seed, message: "\u30B7\u30FC\u30C9\u306F0\u301C18446744073709551615\u306E\u6574\u6570\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002" };
        }
      }
    },
    { id: "mail", label: "\u8FFD\u52A0\u30B9\u30C6\u30FC\u30BF\u30B9\u306E\u5165\u529B\u65B9\u6CD5", nodes: [mail.section], shortcut: true, enter: mail.refresh }
  );
  const view = conditionView(options3, sources, editStat);
  form.noValidate = true;
  battleFlow = workflow(form, fieldset, {
    title: "\u8A66\u7B97\u6761\u4EF6",
    steps,
    read: inputFromForm,
    editor: editorState,
    start: select4("submit"),
    mainAction: mailButton,
    busyLabel: (input) => format(input.trials) + "\u6226\u3092\u8A66\u7B97\u4E2D\u2026",
    render(summary, current) {
      if (sides4.every((side) => current.state(side) === "confirmed")) reason = "";
      view(summary, current, inputFromForm(), editorState(), reason);
    },
    onRefresh(input, ready, busy) {
      if (!busy && latest && !equal(input, latest.input)) delete results.dataset.scrollPending;
      if (!latest) return;
      const stale = !ready || !equal(input, latest.input) || !equal(editorState(), latest.editor);
      updateReport(stale);
      results.inert = busy;
    }
  });
  battleFlow.feedback.append(select4("status"), select4("error"));
  mail.connect();
  select4("inputs-title").hidden = true;
  form.querySelector(".required-key").hidden = true;
  select4("hero-config").hidden = true;
  fieldset.querySelector(":scope > .armies").hidden = true;
}
function changeRatio(i) {
  sheet?.remove();
  sheet = openRatioPanel(latest, i, runBattle, (index, ratios2, resume) => {
    battleFlow.open(sides4[index], void 0, true, { ratios: ratios2, exit(committed) {
      if (committed) battleFlow.showPage(false);
      resume(committed);
    } });
  });
}
async function runBattle({ input, editor }, changedIndex) {
  if (fieldset.disabled) return "\u8A66\u7B97\u4E2D\u3067\u3059\u3002";
  const quick = changedIndex !== void 0;
  const run = structuredClone({ input, editor });
  const record = library.capture("simulator", run.input, run.editor);
  error();
  battleFlow.setBusy(true);
  fieldset.disabled = true;
  let failure;
  try {
    run.result = await simulateBattle(run.input);
    if (quick) {
      const side = sides4[changedIndex];
      const army = armies[changedIndex];
      army.write(run.input[side], run.editor[side], army.customTotal);
      battleFlow.accept(side);
    }
    render(run.result, run.input.mode, null, null, run.input.seed);
    updateReport = renderReport(run, latest, options3, resultSides, changeRatio, () => battleFlow.showPage(false));
    latest = run;
    battleFlow.completed();
    library.result(record, () => run.result);
  } catch (err) {
    failure = err.message || "\u8A66\u7B97\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002";
    if (!quick) {
      error("\u8A66\u7B97\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002" + (latest ? "\u524D\u56DE\u306E\u7D50\u679C\u3092\u4FDD\u6301\u3057\u3066\u3044\u307E\u3059\u3002" : "") + failure);
      select4("error").append(action("\u518D\u8A66\u884C", () => form.requestSubmit()));
      select4("error").scrollIntoView({ block: "center" });
    }
  } finally {
    fieldset.disabled = false;
    battleFlow.setBusy(false);
  }
  if (!failure) {
    if (quick) sheet.close();
    battleFlow.showPage(true);
  }
  return failure;
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  runBattle({ input: inputFromForm(), editor: editorState() });
});
function connectWorkspaces(options4) {
  library = makeLibrary(options4, { allowExport: !isNative });
  function applySimulation(input, editor = {}, record) {
    select4("mode").value = input.mode;
    select4("seed").value = input.seed;
    select4("trials").value = input.trials;
    sides4.forEach((side, i) => {
      if (record?.kind === "profile" && record.side !== side) return;
      sources[i] = "\u8AAD\u8FBC\u6E08\u307F";
      armies[i].write(input[side], editor[side]);
      setHeroInput(i, input[side + "Heroes"], options4.heroes);
    });
    syncHeroMode();
    reason = "";
    if (record?.kind !== "profile") {
      latest = null;
      updateReport = null;
      sheet?.remove();
      sheet = null;
      results.hidden = true;
      library.clearResult("simulator");
      delete results.dataset.scrollPending;
    }
    battleFlow.showPage(false);
    error();
    battleFlow.review(record?.kind === "profile" ? [record.side] : ["mode", ...sides4, "trials"]);
  }
  library.register("simulator", {
    flow: battleFlow,
    results,
    read: inputFromForm,
    editor: editorState,
    busy: () => fieldset.disabled,
    apply: applySimulation
  });
  connectOptimizer(options4, {
    readSimulation: inputFromForm,
    library,
    applySimulation,
    renderBattle: render,
    battleFlow
  });
}
try {
  options3 = await getBattleOptions();
  armies = sides4.map((side, i) => makeArmy(side, labels[i], options3.profiles, options3.defaults[side], () => {
  }));
  select4("mode").value = options3.defaults.mode;
  makeHeroSettings(options3.heroes, options3.joiners, options3.presets);
  setupBattleWorkflow();
  if (isNative) document.documentElement.dataset.native = "";
  connectWorkspaces(options3);
  syncHeroMode();
  fieldset.disabled = false;
  select4("status").textContent = "";
} catch (err) {
  select4("status").textContent = "";
  error("\u7DE8\u6210\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002" + err.message);
  select4("error").append(action("\u518D\u8AAD\u307F\u8FBC\u307F", () => location.reload()));
  fieldset.hidden = true;
  form.append(select4("error"));
}
function fitKeyboard() {
  const view = window.visualViewport;
  if (!view || view.scale !== 1) return;
  const root = document.documentElement;
  root.style.setProperty("--view-height", view.height + "px");
  root.style.setProperty("--view-top", view.offsetTop + "px");
  if (document.activeElement?.matches("input")) document.activeElement.scrollIntoView({ block: "nearest" });
}
window.visualViewport?.addEventListener("resize", fitKeyboard);
window.visualViewport?.addEventListener("scroll", fitKeyboard);
fitKeyboard();

// app.js
navigator.serviceWorker?.register(new URL("./sw.js", import.meta.url)).catch((error2) => {
  console.warn("\u30AA\u30D5\u30E9\u30A4\u30F3\u7528\u30D5\u30A1\u30A4\u30EB\u3092\u6E96\u5099\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002", error2);
});
