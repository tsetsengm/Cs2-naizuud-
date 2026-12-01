// ===== ТОХИРГОО: эндээс засна =====
// Season 3 эхлэх огноо (ISO). Мэдэгдэхгүй бол null.
// Жишээ: "2026-12-05T20:00:00+08:00" (Улаанбаатар = +08:00)
const SEASON_START = "2026-11-25T21:00:00+08:00";

const TEAMS = [
  { name: "USUHUU",  color: "#ffc400", poster: "assets/usuhuu.jpg",  players: ["USUHUU","ODKO","TUUGUU","BALU","SARAA"] },
  { name: "JOEY",    color: "#ff4fa3", poster: "assets/joey.jpg",    players: ["JOEY","GANBAA","BABU","ERDENEE","MISHEEL"] },
  { name: "DAVKA",   color: "#4de1ff", poster: "assets/davka.jpg",   players: ["DAVKA","TUGSUU","EEGII","BRAZIL","LIGDEN"] },
  { name: "UUGANAA", color: "#5dff7a", poster: "assets/uuganaa.jpg", players: ["UUGANAA","CHAAGII","BOOGII","GORI","TSETSEN"] }
];

// Map бүрийн зураг: assets/maps/<нэр жижиг үсгээр>.jpg
const MAPS = ["Mirage","Inferno","Nuke","Ancient","Anubis","Dust2","Cache"];

// Хуваарийн хэсэг сайтаас хасагдсан. Энэ жагсаалтаас одоо зөвхөн map veto-гийн анхны 2 баг (эхний тоглолт)
// болон дээд талын "Гранд финал" формат (format: "BO3") авагдана.
const SCHEDULE = [
  { stage: "1-р долоо хоног", date: null, matches: [
    { a: "USUHUU", b: "JOEY" },
    { a: "DAVKA",  b: "UUGANAA" }
  ]},
  { stage: "2-р долоо хоног", date: null, matches: [
    { a: "Хожсон баг",    b: "Хожсон баг" },
    { a: "Хожигдсон баг", b: "Хожигдсон баг" }
  ]},
  { stage: "Гранд финал", date: null, final: true, matches: [
    { a: "TBD", b: "TBD", format: "BO3" }
  ]}
];

// MVP. Зургаа assets хавтсанд хийгээд нэрийг нь photo-д бичнэ.
// Зураг байхгүй бол оронд нь дүрс харагдана.
const MVPS = [
  { season: "Season 01", name: "donk",   photo: "assets/mvp-odko.jpg" },
  { season: "Season 02", name: "VPN",    photo: "assets/mvp-tugsuu.jpg" }
];

// Аварга багууд. Лого/зургийг assets хавтсанд хийгээд нэрийг нь photo-д бичнэ.
// logo: true бол зургийг тайралгүй бүтнээр нь голд харуулна.
const CHAMPIONS = [
  { season: "Season 01", team: "D13",    photo: "assets/champ-d13.jpg",    logo: true },
  { season: "Season 02", team: "NONAME", photo: "assets/champ-noname.jpg", logo: true }
];

// ---- Тоглолтын статистик ----
// Тоглоом доторх нэр → лигийн тоглогч. Том/жижиг үсэг, emoji, тэмдэгт тоохгүй
// ("Tsenherayga💙" = "tsenherayga"). Нэр нь лигийн нэртэй адилхан бол бичих шаардлагагүй, өөрөө таарна.
const NICKS = {
  "BBH":                "BABU",
  "STM":                "BALU",
  "BYWOO":              "BOOGII",
  "BRAZIL":             "BRAZIL",
  ".":                  "CHAAGII",
  "911":                "DAVKA",
  "13":                 "EEGII",
  "ERDENE":             "ERDENEE",
  "Erdenee_6468":       "ERDENEE",
  "21":                 "GANBAA",
  "GORI":               "GORI",
  "JOEY":               "JOEY",
  "SHIFUU":             "LIGDEN",
  "MISHKA":             "MISHEEL",
  "MiKi19":             "MISHEEL",
  "Ocean's 13":         "EEGII",
  "InnerPeaceDinn":     "EEGII",
  "InnerPeaceDinnerPlease": "EEGII",
  "<3":                 "GORI",
  "DONK":               "ODKO",
  "SWEETYMOON":         "SARAA",
  "TSENHERAYGA":        "TSETSEN",
  "VPN":                "TUGSUU",
  "..!.. VeNoM (0)))":  "TUUGUU",
  "DEGGUI JAAL USUKKU": "USUHUU",
  "ZUGA":               "UUGANAA",
};

// Сайт дээр өөр нэрээр харуулах Steam нэр. Жишээ: "<3" гэж тоглосон ч "Gori" гэж гарна.
const SHOW_AS = {
  "<3": "Gori",
};

// Улирлын тойргийн тоо. Тойрог бүрт баг бүр бусад 3 багтай нэг удаа тоглоно → баг бүр 15 тоглолт, дараа нь финал.
const ROUNDS = 5;

// Тоглолт (map) бүр. Тойрог автоматаар бодогдоно: хоёр баг хоорондоо n дахь удаагаа тоглож байвал n-р тойрог.
// Нэг шөнө дараалан тоглосон map-ууд нэг тулаан (BO3) гэж тооцогдоно. Финалд round: "final" гэж бичнэ. a/b = багийн нэр, sa/sb = оноо, side: "a" эсвэл "b".
// Нэг талын 3+ тоглогч нэг багийнх бол a/b-ийн оронд "Team <багийн нэр>" өөрөө гарна.
// Баганын дараалал: нэр, side, K, D, A, DMG (нийт damage), Rating (HLTV 2.1), KAST %, Open kill, Trade kill,
//                   Util (гранатын damage), Flash (сохолсон дайсан). ADR = DMG ÷ раунд (өөрөө бодогдоно).
// Мэдэгдэхгүй тоог null гэж бичнэ.
const MATCHES = [
  { date: "2026-11-25T22:18:47+08:00", map: "Nuke", a: "Team USUHUU", b: "Team UUGANAA", sa: 13, sb: 10, halves: "6:6 · 7:4", source: "xplay.gg",
    players: [
      ["donk",               "a", 24, 15, 4, 2524, 1.48, 86, 1, 4, 302,  1],
      ["deggui jaal usukku", "a", 21, 19, 5, 2425, 1.44, 73, 6, 4,   0,  4],
      ["STM",                "a", 20, 11, 5, 1962, 1.39, 86, 1, 3,  97,  3],
      ["..!.. VeNoM (0)))",  "a", 16, 15, 4, 1766, 1.02, 65, 2, 2,  10,  8],
      ["Sweetymoon",         "a", 12, 17, 5, 1254, 0.85, 69, 3, 1,  26,  2],
      [".",                  "b", 22, 18, 2, 2149, 1.21, 56, 2, 6,   7,  3],
      ["ZUGA♠️♥️♣️♦",        "b", 17, 18, 7, 2059, 1.08, 69, 2, 5,  82, 11],
      ["BYWOO",              "b", 16, 17, 1, 1564, 1.00, 65, 4, 1,  25,  4],
      ["Gori",               "b", 14, 20, 4, 1430, 0.75, 60, 2, 6,  16,  0],
      ["Tsenherayga💙",      "b",  8, 21, 6, 1145, 0.57, 78, 0, 2,  68,  2]
    ] },
  { date: "2026-11-25T21:39:39+08:00", map: "Ancient", a: "Team USUHUU", b: "Team UUGANAA", sa: 13, sb: 10, halves: "8:3 · 5:7", source: "xplay.gg",
    players: [
      ["..!.. VeNoM (0)))",  "a", 26, 13, 1, 2318, 1.55, 78, 2, 2,  76,  7],
      ["deggui jaal usukku", "a", 20, 17, 1, 2174, 1.26, 65, 4, 1,   3,  2],
      ["STM",                "a", 12, 13, 1, 1285, 0.89, 69, 1, 1,  68,  9],
      ["donk",               "a", 11, 17, 8, 1665, 0.89, 73, 2, 2, 129,  4],
      ["Sweetymoon",         "a",  9, 18, 6, 1231, 0.70, 69, 0, 2,   9,  2],
      [".",                  "b", 27, 18, 4, 2641, 1.66, 73, 7, 3,  44,  4],
      ["ZUGA♠️♥️♣️♦",        "b", 17, 13, 3, 1607, 1.20, 73, 3, 3,  48,  4],
      ["Tsenherayga💙",      "b", 12, 16, 4, 1558, 0.87, 69, 1, 0, 163,  2],
      ["Gori",               "b", 11, 16, 3, 1414, 0.79, 52, 3, 0,  24, 19],
      ["BYWOO",              "b", 11, 15, 3, 1226, 0.78, 60, 0, 2,   0,  3]
    ] },
  { date: "2026-11-26T21:15:00+08:00", map: "Mirage", a: "Team JOEY", b: "Team UUGANAA", sa: 13, sb: 9, source: "xplay.gg",
    players: [
      ["Joey!",              "a", 21, 14, 2, 1976, 1.49, 86, 6, 5,   2,  1],
      ["21",                 "a", 21, 12, 2, 2362, 1.48, 81, 2, 5,  60,  5],
      ["BBH",                "a", 17, 14, 4, 2178, 1.40, 81, 5, 3, 149,  3],
      ["Erdenee_6468",       "a", 10, 15, 4, 1306, 0.82, 68, 2, 1,  46,  6],
      ["MiKi19",             "a", 10, 17, 2,  960, 0.68, 72, 0, 3,  75,  1],
      [".",                  "b", 24, 17, 4, 2633, 1.46, 81, 0, 6,  16, 15],
      ["ZUGA♠️♥️♣️♦",        "b", 18, 16, 4, 1932, 1.24, 81, 1, 5,  52,  1],
      ["BYWOO",              "b", 16, 17, 3, 1726, 1.08, 63, 4, 1,  83,  2],
      ["<3",                 "b", 10, 17, 2, 1390, 0.74, 59, 1, 0,  96,  3],
      ["Tsenherayga💙",      "b",  4, 16, 2,  486, 0.41, 54, 1, 1,   6,  4]
    ] },
  { date: "2026-11-26T21:58:00+08:00", map: "Ancient", a: "Team JOEY", b: "Team UUGANAA", sa: 13, sb: 6, source: "xplay.gg",
    players: [
      ["21",                 "a", 22, 12, 9, 2602, 1.74, 94, 2, 5, 148,  8],
      ["BBH",                "a", 15, 12, 8, 1891, 1.34, 84, 2, 2, 323,  2],
      ["Joey!",              "a", 16, 10, 3, 1168, 1.18, 78, 1, 6,  98,  7],
      ["Erdenee_6468",       "a", 12, 13, 6, 1492, 1.11, 78, 4, 2, 148,  5],
      ["MiKi19",             "a", 14, 13, 2, 1168, 1.11, 84, 2, 0,  11,  0],
      [".",                  "b", 22, 14, 4, 2338, 1.61, 75, 2, 3,   0, 12],
      ["BYWOO",              "b", 10, 14, 3,  985, 0.82, 72, 1, 2,  13,  3],
      ["<3",                 "b", 10, 18, 5, 1147, 0.77, 63, 2, 1,   0,  3],
      ["ZUGA♠️♥️♣️♦",        "b", 10, 18, 2, 1220, 0.69, 52, 3, 1,  14, 10],
      ["Tsenherayga💙",      "b",  7, 16, 4,  931, 0.46, 47, 0, 3,  79,  2]
    ] },
  { date: "2026-11-26T23:50:00+08:00", map: "Nuke", a: "Team USUHUU", b: "Team JOEY", sa: 13, sb: 3, source: "xplay.gg",
    players: [
      ["donk",               "a", 20,  9, 0, 1994, 1.85, 81, 3, 2,  15,  0],
      ["STM",                "a", 15,  7, 4, 1520, 1.44, 81, 0, 5,   4,  0],
      ["deggui jaal usukku", "a", 15, 10, 2, 1379, 1.42, 75, 3, 2,   0,  1],
      ["Sweetymoon",         "a", 11,  6, 2, 1072, 1.30, 93, 0, 2,   0,  1],
      ["..!.. VeNoM (0)))",  "a", 10, 10, 5, 1184, 1.11, 75, 0, 1,  78,  6],
      ["Joey!",              "b", 17, 14, 1, 1717, 1.45, 56, 5, 5,   0,  0],
      ["21",                 "b", 12, 15, 3, 1439, 1.07, 75, 3, 2,   0,  0],
      ["BBH",                "b",  8, 15, 2,  826, 0.59, 50, 1, 2,  45,  3],
      ["Erdenee_6468",       "b",  4, 14, 1,  482, 0.28, 37, 1, 1,   0,  0],
      ["MiKi19",             "b",  1, 13, 2,  342, 0.20, 43, 0, 0,   0,  2]
    ] },
  { date: "2026-11-27T00:18:34+08:00", map: "Dust2", a: "Team DAVKA", b: "Team UUGANAA", sa: 13, sb: 8, halves: "4:5 · 9:3", source: "xplay.gg",
    players: [
      ["VPN<<>",             "a", 24, 16, 8, 2455, 1.62, 76, 7, 2,  36,  3],
      ["Ocean's 13",         "a", 17, 13, 7, 1902, 1.32, 76, 4, 1,   8, 16],
      ["911",                "a", 18, 11, 4, 1868, 1.26, 66, 1, 1,  66,  7],
      ["BRAZIL",             "a", 10, 12, 2,  958, 0.90, 61, 3, 1,   0,  7],
      ["SHIFUU",             "a",  8, 10, 4, 1031, 0.87, 76, 1, 1,  57,  6],
      ["BYWOO",              "b", 17, 14, 3, 1722, 1.21, 66, 2, 4, 160, 13],
      ["ZUGA♠️♥️♣️♦",        "b", 13, 14, 6, 1930, 1.09, 71, 2, 2, 134, 12],
      [".",                  "b", 18, 15, 3, 1859, 1.06, 57, 0, 3,  32,  2],
      ["<3",                 "b",  7, 18, 5,  996, 0.50, 57, 1, 1,   0, 21],
      ["Tsenherayga💙",      "b",  7, 16, 3,  883, 0.50, 52, 0, 2,  50,  1]
    ] },
  { date: "2026-11-27T00:49:01+08:00", map: "Ancient", a: "Team DAVKA", b: "Team UUGANAA", sa: 7, sb: 13, halves: "2:6 · 5:7", source: "xplay.gg",
    players: [
      ["VPN<<>",             "a", 17, 17, 5, 2102, 1.31, 69, 4, 2,  23,  5],
      ["Ocean's 13",         "a", 15, 15, 1, 1473, 0.94, 69, 0, 4,  77,  4],
      ["911",                "a", 10, 18, 3, 1480, 0.69, 55, 2, 0, 111, 10],
      ["SHIFUU",             "a",  8, 16, 1, 1104, 0.55, 50, 0, 0,   0,  2],
      ["BRAZIL",             "a",  5, 18, 2,  757, 0.25, 40, 0, 2,  39,  1],
      [".",                  "b", 25, 12, 6, 2645, 1.76, 80, 2, 2, 135,  5],
      ["<3",                 "b", 17, 15, 5, 1904, 1.46, 80, 5, 0,  52, 13],
      ["BYWOO",              "b", 16,  7, 2, 1560, 1.34, 69, 1, 1,  37,  4],
      ["ZUGA♠️♥️♣️♦",        "b", 17, 11, 5, 1442, 1.25, 75, 2, 3, 127,  6],
      ["Tsenherayga💙",      "b",  8, 11, 4, 1218, 0.97, 69, 4, 0,  65,  0]
    ] },
  { date: "2026-11-27T01:28:39+08:00", map: "Mirage", a: "Team DAVKA", b: "Team UUGANAA", sa: 11, sb: 13, halves: "5:7 · 6:6", source: "xplay.gg",
    players: [
      ["VPN<<>",             "a", 25, 15, 5, 2476, 1.56, 79, 5, 5,  71,  0],
      ["911",                "a", 22, 17, 3, 2057, 1.21, 70, 1, 3,  26, 12],
      ["Ocean's 13",         "a", 19, 17, 2, 1577, 0.96, 58, 1, 4,  55,  8],
      ["BRAZIL",             "a", 10, 19, 8, 1635, 0.82, 79, 2, 3, 101,  0],
      ["SHIFUU",             "a",  3, 19, 5,  756, 0.30, 50, 0, 1,  67,  0],
      [".",                  "b", 28, 18, 5, 2800, 1.67, 83, 6, 3, 133, 13],
      ["ZUGA♠️♥️♣️♦",        "b", 23, 15, 4, 2665, 1.48, 87, 2, 5, 160,  7],
      ["BYWOO",              "b", 14, 18, 4, 1667, 1.03, 70, 5, 1,   0,  3],
      ["Tsenherayga💙",      "b", 11, 16, 3, 1216, 0.87, 70, 2, 2,  63,  5],
      ["<3",                 "b", 11, 14, 1, 1114, 0.85, 66, 0, 1,   7, 13]
    ] },
  { date: "2026-11-29T15:59:00+08:00", map: "Cache", a: "Team DAVKA", b: "Team UUGANAA", sa: 13, sb: 9, source: "xplay.gg",
    players: [
      ["911",                "a", 23, 12, 4, 2200, 1.68, 81, 5, 4,  98, 16],
      ["VPN<<>",             "a", 21, 17, 4, 2266, 1.37, 63, 5, 2,  55,  6],
      ["InnerPeaceDinn",     "a", 19, 13,10, 2302, 1.36, 81, 2, 5, 128,  7],
      ["BRAZIL",             "a", 13, 17, 5, 1362, 0.87, 77, 1, 4,   0,  6],
      ["SHIFUU",             "a",  9, 17, 2,  811, 0.61, 68, 1, 1,  20,  1],
      ["ZUGA♠️♥️♣️♦",        "b", 23, 19, 8, 2592, 1.35, 81, 0, 5, 183, 14],
      [".",                  "b", 17, 19, 7, 1984, 1.14, 63, 6, 2,  14,  7],
      ["BYWOO",              "b", 15, 15, 7, 1736, 1.11, 81, 2, 1,  33,  3],
      ["Gori",               "b", 12, 17, 5, 1465, 0.78, 68, 0, 2,  42,  8],
      ["Tsenherayga💙",      "b",  9, 15, 0,  748, 0.63, 63, 0, 3,  33,  0]
    ] },
  { date: "2026-11-29T16:38:00+08:00", map: "Nuke", a: "Team DAVKA", b: "Team UUGANAA", sa: 13, sb: 9, source: "xplay.gg",
    players: [
      ["911",                "a", 20, 12, 2, 1640, 1.31, 54, 3, 4,  26,  7],
      ["SHIFUU",             "a", 16, 12, 3, 1972, 1.25, 77, 1, 1,   3,  1],
      ["VPN<<>",             "a", 19, 17, 6, 2269, 1.20, 63, 1, 1, 117,  2],
      ["InnerPeaceDinn",     "a", 13, 16, 7, 1648, 1.02, 72, 4, 1,  88,  5],
      ["BRAZIL",             "a", 12, 14, 4, 1301, 0.87, 72, 0, 4,   6,  0],
      ["BYWOO",              "b", 25, 16, 1, 2354, 1.54, 72, 4, 2,  34,  0],
      [".",                  "b", 14, 16, 3, 1657, 0.95, 63, 2, 2,  14,  0],
      ["Tsenherayga💙",      "b", 12, 16, 6, 1713, 0.88, 63, 1, 1,  55,  0],
      ["ZUGA♠️♥️♣️♦",        "b", 11, 15, 2, 1296, 0.87, 59, 4, 1, 110,  1],
      ["Gori",               "b",  7, 17, 5,  971, 0.57, 50, 2, 1,   9,  2]
    ] },
  { date: "2026-11-29T17:56:00+08:00", map: "Inferno", a: "Team UUGANAA", b: "Team JOEY", sa: 13, sb: 11, source: "xplay.gg",
    players: [
      ["ZUGA♠️♥️♣️♦",        "a", 29, 14, 4, 2426, 1.67, 79, 4, 3, 161, 10],
      ["BYWOO",              "a", 24, 17,10, 2606, 1.47, 91, 3, 5, 292,  1],
      [".",                  "a", 17, 16, 9, 1987, 1.17, 79, 2, 6, 348,  9],
      ["Gori",               "a", 16, 16, 8, 1985, 1.16, 75, 4, 1, 182, 12],
      ["Tsenherayga💙",      "a", 11, 17, 5, 1233, 0.75, 66, 1, 5, 242,  7],
      ["Joey!",              "b", 20, 19, 5, 2224, 1.29, 83, 6, 4, 165, 12],
      ["21",                 "b", 20, 22, 5, 2151, 1.12, 75, 3, 4, 133, 11],
      ["Erdenee_6468",       "b", 18, 17, 3, 1665, 1.01, 58, 0, 4, 111,  4],
      ["BBH",                "b", 11, 19, 6, 1283, 0.60, 54, 0, 3,  67,  6],
      ["MiKi19",             "b", 11, 22, 6, 1467, 0.59, 58, 1, 3, 110,  2]
    ] },
  { date: "2026-11-29T18:37:00+08:00", map: "Nuke", a: "Team UUGANAA", b: "Team JOEY", sa: 16, sb: 14, source: "xplay.gg",
    players: [
      ["ZUGA♠️♥️♣️♦",        "a", 27, 20, 5, 2701, 1.28, 73, 3, 2,  87,  9],
      [".",                  "a", 28, 21, 3, 2736, 1.23, 73, 2, 4,  56,  8],
      ["Gori",               "a", 25, 20, 7, 2655, 1.18, 69, 2, 3, 161,  2],
      ["BYWOO",              "a", 21, 19, 4, 2201, 1.12, 66, 6, 0,  54,  3],
      ["Tsenherayga💙",      "a", 12, 21, 8, 1625, 0.72, 60, 0, 2,   0,  5],
      ["21",                 "b", 36, 20, 3, 3504, 1.73, 69, 7, 7,  75,  2],
      ["BBH",                "b", 23, 25, 7, 2987, 1.01, 63, 0, 4, 112,  2],
      ["Joey!",              "b", 15, 25, 5, 1577, 0.83, 63, 7, 0,  50,  5],
      ["Erdenee_6468",       "b", 15, 23, 7, 1924, 0.79, 69, 2, 4, 212,  3],
      ["MiKi19",             "b", 11, 23, 5, 1391, 0.66, 69, 1, 2,  13,  1]
    ] },
  { round: 2, date: null, map: "Ancient", a: "Team USUHUU", b: "Team JOEY", sa: 13, sb: 11, source: "xplay.gg",
    players: [
      ["STM"                 , "a",   26,  17,   5,2684,1.59,  79,   7,   2, 253,  18],
      ["donk"                , "a",   17,  18,   8,2062,1.17,  79,   3,   4,   1,   5],
      ["..!.. VeNoM (0)))"   , "a",   18,  19,   7,2034,1.07,  75,   3,   4,   6,   9],
      ["Donkooriii"          , "a",   18,  19,   4,1635,0.95,  62,   1,   5,   2,   0],
      ["Sweetymoon"          , "a",   12,  18,   8,1463,0.83,  70,   2,   2,  87,   8],
      ["21"                  , "b",   30,  17,   8,3121,1.79,  79,   5,   7, 128,  13],
      ["Joey!"               , "b",   19,  18,   4,2043,1.18,  75,   2,   4,  39,  11],
      ["BBH"                 , "b",   19,  18,   4,1753,0.99,  66,   0,   2,  86,   1],
      ["Erdenee_6468"        , "b",   10,  18,   8,1898,0.77,  62,   1,   1, 129,   2],
      ["MiKi19"              , "b",   13,  20,   6,1239,0.75,  79,   0,   6,  91,   2]
    ] },
  { round: 2, date: null, map: "Inferno", a: "Team USUHUU", b: "Team JOEY", sa: 12, sb: 16, source: "xplay.gg",
    players: [
      ["donk"                , "a",   35,  20,   3,3369,1.62,  78,   1,   5,  53,   2],
      ["..!.. VeNoM (0)))"   , "a",   24,  17,   6,2682,1.38,  64,   6,   3, 186,  12],
      ["STM"                 , "a",   17,  20,   4,2150,1.01,  64,   5,   0, 119,   2],
      ["Sweetymoon"          , "a",    6,  18,   8,1287, 0.6,  67,   0,   1,   7,  10],
      ["Donkooriii"          , "a",   11,  20,   5,1310,0.59,  57,   0,   4,  41,   0],
      ["21"                  , "b",   33,  16,   5,3576,1.81,  85,   6,   4, 318,  12],
      ["Joey!"               , "b",   19,  23,  10,2490,1.11,  67,   7,   1, 137,   4],
      ["Erdenee_6468"        , "b",   21,  17,   3,2125,1.07,  75,   0,   2, 135,   1],
      ["BBH"                 , "b",   13,  22,   5,1377,0.63,  42,   3,   2, 250,   6],
      ["MiKi19"              , "b",    8,  15,   2, 878,0.61,  64,   0,   1,  50,   4]
    ] },
  { round: 2, date: null, map: "Dust2", a: "Team USUHUU", b: "Team JOEY", sa: 13, sb: 6, source: "xplay.gg",
    players: [
      ["donk"                , "a",   21,   7,   5,2044,1.84,  84,   3,   0, 103,   2],
      ["STM"                 , "a",   20,  13,   5,2226,1.59,  68,   5,   3, 138,   6],
      ["Sweetymoon"          , "a",   12,  12,   3,1101,1.01,  68,   2,   3,  60,   3],
      ["Donkooriii"          , "a",   11,   9,   4,1239,   1,  78,   0,   3,  35,   0],
      ["..!.. VeNoM (0)))"   , "a",   11,  10,   3,1370,0.97,  73,   0,   3,  93,   7],
      ["21"                  , "b",   13,  17,   8,1803,1.04,  78,   2,   1, 141,   3],
      ["Joey!"               , "b",   14,  15,   0,1408,0.99,  57,   4,   2,   0,   5],
      ["Erdenee_6468"        , "b",   10,  15,   2,1185,0.77,  57,   2,   1, 139,   2],
      ["BBH"                 , "b",   10,  15,   0,1088,0.65,  47,   1,   2,   7,   0],
      ["MiKi19"              , "b",    4,  13,   4, 759, 0.5,  57,   0,   0,  30,   1]
    ] },
  { round: 1, date: null, map: "Inferno", a: "Team USUHUU", b: "Team DAVKA", sa: 16, sb: 13, source: "xplay.gg",
    players: [
      ["donk"                , "a",   29,  20,   6,2972,1.55,  79,   8,   3, 203,   1],
      ["STM"                 , "a",   24,  20,   7,2579,1.15,  72,   1,   6, 292,  15],
      ["..!.. VeNoM (0)))"   , "a",   22,  19,   8,2381,1.13,  75,   2,   0, 362,  36],
      ["deggui jaal usukku"  , "a",   18,  22,   6,2266,1.09,  68,   7,   1,   3,   8],
      ["Sweetymoon"          , "a",   11,  13,   6,1298,0.87,  78,   0,   1,  39,   2],
      ["VPN<<>"              , "b",   29,  21,   6,2999,1.35,  58,   5,   4,  10,   1],
      ["InnerPeaceDinn"      , "b",   16,  23,  17,2658,0.95,  79,   1,   2, 334,  14],
      ["911"                 , "b",   19,  23,   3,1877,0.92,  62,   3,   5,  86,  14],
      ["BRAZIL"              , "b",   16,  18,   3,1548,0.79,  58,   1,   4,  96,   3],
      ["SHIFUU"              , "b",   13,  21,   0,1340,0.63,  58,   1,   3,  88,   0]
    ] },
  { round: 1, date: null, map: "Nuke", a: "Team USUHUU", b: "Team DAVKA", sa: 13, sb: 5, source: "xplay.gg",
    players: [
      ["donk"                , "a",   22,   8,   2,2298,1.89,  72,   4,   1, 145,   1],
      ["..!.. VeNoM (0)))"   , "a",   20,  10,   1,1714,1.51,  66,   1,   3,  83,   8],
      ["deggui jaal usukku"  , "a",   15,  15,   5,1514,1.19,  77,   3,   3,   0,   0],
      ["STM"                 , "a",   12,  12,   6,1457,1.09,  77,   2,   2,   9,   3],
      ["Sweetymoon"          , "a",    4,  15,   6,1168,0.65,  72,   1,   2,   0,   0],
      ["VPN<<>"              , "b",   13,  15,   3,1497,1.07,  77,   3,   0,   0,   0],
      ["InnerPeaceDinn"      , "b",   14,  13,   1,1686,1.01,  61,   0,   3,  55,   4],
      ["SHIFUU"              , "b",   11,  14,   2,1081,0.78,  66,   0,   4,  17,   0],
      ["911"                 , "b",   10,  17,   4,1216,0.64,  50,   1,   2,   0,   9],
      ["BRAZIL"              , "b",    9,  14,   0, 788,0.62,  50,   3,   1,   0,   1]
    ] },
  { round: 2, date: null, map: "Ancient", a: "Team DAVKA", b: "Team USUHUU", sa: 16, sb: 14, source: "xplay.gg",
    players: [
      ["911"                 , "a",   30,  21,  10,3481,1.59,  80,  10,   4, 116,  13],
      ["VPN<<>"              , "a",   32,  19,   7,2860,1.43,  76,   1,   3,   6,   0],
      ["InnerPeaceDinn"      , "a",   18,  18,   7,2290,   1,  63,   2,   1,  51,   6],
      ["BRAZIL"              , "a",   13,  18,   5,1457,0.76,  63,   1,   0,  79,   5],
      ["SHIFUU"              , "a",   11,  21,   7,1371,0.64,  63,   1,   2,  73,   2],
      ["deggui jaal usukku"  , "b",   26,  25,  10,3037,1.32,  63,   9,   3,  39,   1],
      ["STM"                 , "b",   26,  18,   4,2564,1.27,  73,   2,   2, 219,   6],
      ["donk"                , "b",   23,  19,   6,2819, 1.2,  69,   2,   1, 154,   1],
      ["..!.. VeNoM (0)))"   , "b",   13,  22,   7,1235, 0.7,  66,   2,   2, 214,  14],
      ["Sweetymoon"          , "b",    9,  22,   6,1515,0.59,  56,   0,   2, 302,   7]
    ] },
  { round: 2, date: null, map: "Inferno", a: "Team USUHUU", b: "Team DAVKA", sa: 16, sb: 14, source: "xplay.gg",
    players: [
      ["STM"                 , "a",   30,  16,   5,2899,1.54,  86,   4,   3,  49,   5],
      ["donk"                , "a",   24,  18,   5,2518,1.26,  73,   5,   2, 163,   2],
      ["deggui jaal usukku"  , "a",   25,  26,   3,2890,1.24,  66,   9,   4,  57,   2],
      ["..!.. VeNoM (0)))"   , "a",   26,  20,   2,2880,1.23,  66,   2,   4,  98,  19],
      ["Sweetymoon"          , "a",    9,  17,   5,1257,0.69,  60,   0,   1,  56,   5],
      ["911"                 , "b",   30,  23,   5,3001,1.34,  69,   4,   4,  40,  12],
      ["VPN<<>"              , "b",   23,  22,   4,2199,1.05,  66,   3,   5,  32,   1],
      ["InnerPeaceDinn"      , "b",   20,  22,   5,2446,0.97,  69,   2,   2, 113,  11],
      ["BRAZIL"              , "b",   15,  24,   5,1840,0.68,  53,   0,   3, 146,   3],
      ["SHIFUU"              , "b",    9,  23,   7,1311, 0.5,  53,   1,   2,  25,   0]
    ] },
  { round: 2, date: null, map: "Cache", a: "Team DAVKA", b: "Team USUHUU", sa: 13, sb: 7, source: "xplay.gg",
    players: [
      ["VPN<<>"              , "a",   29,  12,   8,3142,2.23,  94,   6,   1, 105,   2],
      ["911"                 , "a",   15,  12,   9,1772,1.19,  75,   1,   1,  46,  10],
      ["InnerPeaceDinn"      , "a",   13,  13,   3,1371,0.95,  64,   1,   1,  51,   4],
      ["BRAZIL"              , "a",    9,  13,   5,1144,0.87,  64,   4,   2, 134,   1],
      ["SHIFUU"              , "a",   12,  14,   2, 853,0.78,  64,   1,   3,   6,   0],
      ["deggui jaal usukku"  , "b",   17,  16,   1,1677,1.22,  64,   4,   4,   0,   4],
      ["STM"                 , "b",   16,  17,   4,2031,1.02,  69,   0,   3,  58,   1],
      ["donk"                , "b",   13,  15,   2,1437,0.91,  60,   1,   4,   1,   2],
      ["..!.. VeNoM (0)))"   , "b",    8,  15,   1,1097,0.69,  60,   1,   0,  79,   7],
      ["Sweetymoon"          , "b",   10,  16,   2,1259,0.69,  50,   1,   2,  68,   4]
    ] }
];
// ===================================

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const findTeam = (n) => TEAMS.find((t) => t.name === n);

// ---- Hero: оч + parallax ----
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  $("#sparks").innerHTML = Array.from({ length: 28 }, () => {
    const l = Math.random() * 100, d = 6 + Math.random() * 8, dl = -Math.random() * d, dx = Math.round(Math.random() * 80 - 40);
    return `<i style="left:${l.toFixed(1)}%;animation-duration:${d.toFixed(1)}s;animation-delay:${dl.toFixed(1)}s;--dx:${dx}px"></i>`;
  }).join("");
  if (matchMedia("(pointer: fine)").matches) {
    const hero = $(".hero"), ct = $(".op-ct"), tt = $(".op-t");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      ct.style.setProperty("--px", (x * -22).toFixed(1) + "px"); ct.style.setProperty("--py", (y * -10).toFixed(1) + "px");
      tt.style.setProperty("--px", (x * -30).toFixed(1) + "px"); tt.style.setProperty("--py", (y * -12).toFixed(1) + "px");
    });
    hero.addEventListener("pointerleave", () => [ct, tt].forEach((el) => { el.style.setProperty("--px", "0px"); el.style.setProperty("--py", "0px"); }));
  }
}

// ---- Гүйдэг мөр ----
const tick = ["Season 03", "5v5", ...TEAMS.map((t) => "Team " + t.name), "GL HF"];
$("#ticker").innerHTML = [...tick, ...tick].map((t) => `<span>${esc(t)}</span>`).join("");

// ---- Багууд ----
// Дарахад тоглогчид багийн нэрийг тойрон эгнээ үүсгэнэ (Gestalt):
//  ойрын зарчим – нэг багийнхан нэг дор бөөгнөрнө; ижил төстэй – багийн өнгөөр нэгдэнэ;
//  нийтлэг хувь заяа – хамт хөдөлнө; битүүмжлэл – шугам нь хүрээ үүсгэнэ; дүрс/фон – бусад баг бүдгэрнэ.
const ring = (n) => Array.from({ length: n }, (_, k) => {
  const a = (-90 + (k * 360) / n) * Math.PI / 180;
  return [+(50 + 36 * Math.cos(a)).toFixed(2), +(50 + 38 * Math.sin(a)).toFixed(2)];
});
$("#team-grid").innerHTML = TEAMS.map((t, i) => {
  const pts = ring(t.players.length);
  return `
<article class="team" style="--col:${t.color}">
  <div class="team-img">
    <img src="${esc(t.poster)}" alt="TEAM ${esc(t.name)} постер" loading="lazy" width="1536" height="1024">
    <span class="seed">TEAM ${String(i + 1).padStart(2, "0")}</span>
  </div>
  <div class="team-body">
    <div class="team-top"><h3>${esc(t.name)}</h3><a class="poster-link" href="${esc(t.poster)}" target="_blank" rel="noopener">Постер ↗</a></div>
    <div class="formation">
      <div class="orbit">
        <svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${pts.map((p) => p.join(",")).join(" ")}" pathLength="100"/></svg>
        <div class="core" aria-hidden="true"><small>TEAM</small><b>${esc(t.name)}</b></div>
        <ul class="roster">${t.players.map((p, k) => `<li data-k="${k}" style="--x:${pts[k][0]}%;--y:${pts[k][1]}%">${esc(p)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="team-rec" data-team="${esc(t.name)}"></div>
    <div class="team-games" data-team="${esc(t.name)}"></div>
    <button class="team-toggle" type="button" aria-expanded="false">Тоглогч, map ▸</button>
  </div>
</article>`;
}).join("");

const teamGrid = $("#team-grid");
function setActiveTeam(card) {
  const lis = [...teamGrid.querySelectorAll(".roster li")];
  const first = new Map(lis.map((li) => [li, li.getBoundingClientRect()]));
  teamGrid.querySelectorAll(".team").forEach((c) => {
    const on = c === card, btn = c.querySelector(".team-toggle");
    c.classList.toggle("active", on);
    btn.setAttribute("aria-expanded", on);
    btn.textContent = on ? "Хаах ✕" : "Тоглогч, map ▸";
  });
  teamGrid.classList.toggle("focus", !!card);
  if (calm) return;
  // FLIP: хуучин байрлалаас шинэ рүү бүгд нэг хэмнэлээр гулсана
  lis.forEach((li) => {
    const f = first.get(li), l = li.getBoundingClientRect();
    const dx = f.left - l.left, dy = f.top - l.top;
    if (Math.abs(dx) + Math.abs(dy) < 1) return;
    li.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "translate(0,0)" }],
      { duration: 800, delay: +li.dataset.k * 45, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
  });
}
teamGrid.addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  const card = e.target.closest(".team");
  if (card) setActiveTeam(card.classList.contains("active") ? null : card);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && teamGrid.classList.contains("focus")) setActiveTeam(null); });

// ---- Алдрын картууд (MVP + Аваргууд) ----
const silhouette = `<svg viewBox="0 0 200 240" aria-hidden="true"><circle cx="100" cy="86" r="44" fill="currentColor"/><path d="M14 240c0-58 38-96 86-96s86 38 86 96Z" fill="currentColor"/></svg>`;
const cupShape = `<svg viewBox="0 0 200 240" aria-hidden="true"><path d="M52 24h96v62a48 48 0 0 1-96 0Z" fill="currentColor"/><path d="M52 40H26v16a30 30 0 0 0 30 30M148 40h26v16a30 30 0 0 1-30 30" fill="none" stroke="currentColor" stroke-width="12"/><path d="M88 132h24v46H88z" fill="currentColor"/><path d="M60 178h80l8 30H52Z" fill="currentColor"/><path d="M40 208h120v32H40z" fill="currentColor"/></svg>`;
const crown = `<svg class="crown" viewBox="0 0 24 16" aria-hidden="true"><path d="M3 12.5 1.5 3l6 4.5L12 1l4.5 6.5 6-4.5-1.5 9.5Zm0 2h18" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const cup = `<svg class="crown" viewBox="0 0 24 20" aria-hidden="true"><path d="M6 1h12v5.5a6 6 0 0 1-12 0Z" fill="currentColor"/><path d="M6 3H2.5v1.5A3.5 3.5 0 0 0 6.3 8M18 3h3.5v1.5A3.5 3.5 0 0 1 17.7 8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 12h3v3.5h-3zM7 15.5h10V19H7z" fill="currentColor"/></svg>`;

function gloryCard({ no, ribbon, name, sub, photo, alt, icon, shape, logo }) {
  return `
<article class="mvp">
  <div class="mvp-frame"><div class="mvp-in">
    <div class="mvp-photo${logo ? " logo" : " tone"}">
      ${logo ? `<img class="bg" src="${esc(photo)}" alt="" aria-hidden="true">` : ""}<img class="fg" src="${esc(photo)}" alt="${esc(alt)}">${logo ? "" : `<img class="color" src="${esc(photo)}" alt="" aria-hidden="true">`}
      <div class="ph">${shape}<small>Зураг: ${esc(photo)}</small></div>
    </div>
    <span class="big-no" aria-hidden="true">${String(no).padStart(2, "0")}</span>
    <span class="ribbon">${esc(ribbon)}</span>
    <div class="mvp-info">${icon}<div class="mvp-name">${esc(name)}</div><div class="mvp-sub">${esc(sub)}</div></div>
  </div></div>
</article>`;
}
function mysteryCard({ ribbon, sub, icon, shape, names }) {
  return `
<article class="mvp next">
  <div class="mvp-frame"><div class="mvp-in">
    <div class="mvp-photo nophoto"><div class="ph">${shape}</div></div>
    <span class="q" aria-hidden="true">?</span>
    <span class="ribbon">${esc(ribbon)}</span>
    <div class="mvp-info">${icon}<div class="mvp-name"><span class="slot" data-names="${esc(names.join("|"))}">???</span></div><div class="mvp-sub">${esc(sub)}</div></div>
  </div></div>
</article>`;
}

$("#mvp-grid").innerHTML = MVPS.map((m, i) => gloryCard({
  no: i + 1, ribbon: m.season + " · MVP", name: m.name, sub: "Most valuable player",
  photo: m.photo, alt: m.season + " MVP " + m.name, icon: crown, shape: silhouette
})).join("") + mysteryCard({ ribbon: "Season 03 · MVP", sub: "Хэн болох вэ?", icon: crown, shape: silhouette,
  names: TEAMS.flatMap((t) => t.players).map((p) => Object.keys(NICKS).find((k) => NICKS[k] === p) || p) });

$("#hof").innerHTML = CHAMPIONS.map((c, i) => gloryCard({
  no: i + 1, ribbon: c.season + " · Аварга", name: c.team, sub: "Champions",
  photo: c.photo, alt: c.team + " лого", icon: cup, shape: cupShape, logo: c.logo
})).join("") + mysteryCard({ ribbon: "Season 03 · Аварга", sub: "Аварга хэн болох вэ?", icon: cup, shape: cupShape, names: TEAMS.map((t) => t.name) });

// Зураг байхгүй бол дүрс харуулна
document.querySelectorAll(".mvp-photo .fg").forEach((img) => {
  img.addEventListener("error", () => {
    const box = img.parentNode;
    box.classList.remove("tone"); box.classList.add("nophoto"); box.querySelectorAll("img").forEach((el) => el.remove());
  });
});
// Season 3 картууд дээр нэрс ээлжилнэ
if (!calm) {
  document.querySelectorAll(".slot").forEach((slot, n) => {
    const pool = slot.dataset.names.split("|").sort(() => Math.random() - 0.5);
    let k = 0;
    setTimeout(() => setInterval(() => {
      slot.textContent = pool[k++ % pool.length];
      slot.classList.remove("tick"); void slot.offsetWidth; slot.classList.add("tick");
    }, 1200), n * 600);
  });
}

// ---- Map veto ----
const MAP_BG = {
  Mirage: ["#c9a26b", "#5b3f22"], Inferno: ["#b8562f", "#3a160d"], Nuke: ["#5f8496", "#16232b"],
  Ancient: ["#56804c", "#14240f"], Anubis: ["#3b918c", "#2b2410"], Dust2: ["#d6b47a", "#4f391f"],
  Cache: ["#8a9aa6", "#1e262c"]
};
const selA = $("#veto-a"), selB = $("#veto-b");
const opts = TEAMS.map((t) => `<option>${esc(t.name)}</option>`).join("");
selA.innerHTML = opts; selB.innerHTML = opts;
selA.value = SCHEDULE[0].matches[0].a; selB.value = SCHEDULE[0].matches[0].b;
let vetoLog = [];

function renderVeto() {
  const banned = new Set(vetoLog.map((v) => v.map));
  const left = MAPS.filter((m) => !banned.has(m));
  const done = left.length === 1;
  const turn = vetoLog.length % 2 === 0 ? selA.value : selB.value;

  $("#veto-turn").innerHTML = done
    ? `Тоглох map: <b>${esc(left[0])}</b>`
    : `<b>${esc(turn)}</b> хасах ээлж · ${left.length} үлдсэн`;

  $("#map-grid").innerHTML = MAPS.map((m) => {
    const ban = vetoLog.find((v) => v.map === m);
    const pick = done && !ban;
    const [c1, c2] = MAP_BG[m] || ["#555", "#111"];
    const st = ban ? "BAN · " + ban.by : pick ? "DECIDER" : "";
    return `<button type="button" class="map${ban ? " ban" : ""}${pick ? " pick" : ""}" data-map="${esc(m)}"
      style="--c1:${c1};--c2:${c2};--img:url(assets/maps/${esc(m.toLowerCase())}.jpg)" ${ban || done ? "disabled" : ""} aria-label="${esc(m)}${st ? ", " + esc(st) : ""}">
      ${st ? `<span class="st">${esc(st)}</span>` : ""}
      <span class="code">de_${esc(m.toLowerCase())}</span>
      <span class="nm">${esc(m)}</span>
    </button>`;
  }).join("");

  $("#veto-log").innerHTML = vetoLog.map((v, i) => `<li>${i + 1}. ${esc(v.by)} <b>хассан</b> ${esc(v.map)}</li>`).join("")
    + (done ? `<li class="dec">Үлдсэн: <b>${esc(left[0])}</b></li>` : "");
  $("#veto-undo").disabled = vetoLog.length === 0;
}
$("#map-grid").addEventListener("click", (e) => {
  const b = e.target.closest(".map");
  if (!b || b.disabled) return;
  vetoLog.push({ map: b.dataset.map, by: vetoLog.length % 2 === 0 ? selA.value : selB.value });
  renderVeto();
});
$("#veto-undo").onclick = () => { vetoLog.pop(); renderVeto(); };
$("#veto-reset").onclick = () => { vetoLog = []; renderVeto(); };
function onTeamChange(changed, other) {
  if (changed.value === other.value) other.value = TEAMS.find((t) => t.name !== changed.value).name;
  vetoLog = []; renderVeto();
}
selA.onchange = () => onTeamChange(selA, selB);
selB.onchange = () => onTeamChange(selB, selA);
renderVeto();

// ---- Тоолуур / LIVE самбар ----
// Эхлэхээс өмнө: LCD тоолуур буцаж тоолно. Эхэлсний дараа: LIVE самбар — эхэлснээс хойших хугацаа,
// тоглолтын тоо, тэргүүлэгч, сүүлийн тоглолт. (Файлын төгсгөлд, статистик бодогдсоны дараа дуудагдана.)
const p2 = (n) => String(n).padStart(2, "0");
const lcdHtml = () => `<div class="lcd">${["Өдөр", "Цаг", "Мин", "Сек"].map((l, i) =>
  `${i ? '<b class="colon">:</b>' : ""}<div class="seg"><span class="ghost">88</span><span class="dig">--</span><small>${l}</small></div>`).join("")}</div>`;
const setDigs = (vals) => $("#cd").querySelectorAll(".dig").forEach((d, i) => (d.textContent = vals[i]));
const split = (ms) => { const x = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(x / 86400), Math.floor(x / 3600) % 24, Math.floor(x / 60) % 60, x % 60]; };

function liveBoard(start) {
  const last = games[0];
  const kills = games.reduce((n, g) => n + g.ps.reduce((m, p) => m + (p.k || 0), 0), 0);
  const lead = board.filter((s) => s.rating != null).sort((a, b) => b.rating - a.rating)[0];
  const wl = (a, b) => (a > b ? "w" : a < b ? "l" : "");
  $("#cd").innerHTML = `<div class="soon live">
    <div class="soon-top"><i class="led"></i><span><b class="live-tag">LIVE</b>Season 03 явагдаж байна</span><i class="led"></i></div>
    ${lcdHtml()}
    <div class="lcd-cap">⏱️ Улирал эхэлснээс хойш</div>
    <div class="live-chips">
      <span>🎮 <b>${games.length}</b> тоглолт</span>
      <span>🔫 <b>${kills}</b> kill</span>
      ${lead ? `<span>⭐ Тэргүүлэгч <b>${esc(lead.name)}</b> ${lead.rating.toFixed(2)}</span>` : ""}
    </div>
    ${last ? `<a class="live-last" href="#${last.id}" style="--img:url(assets/maps/${esc(last.map.toLowerCase())}.jpg)">
      <small>Сүүлийн тоглолт · ${ubTime(last.time)}</small>
      <span class="ll-map">🗺️ ${esc(last.map)}</span>
      <span class="ll-sc"><em>${esc(last.na)}</em><b class="${wl(last.sa, last.sb)}">${last.sa}</b>:<b class="${wl(last.sb, last.sa)}">${last.sb}</b><em>${esc(last.nb)}</em></span>
      <span class="ll-go">Scoreboard →</span>
    </a>` : `<div class="soon-note">Эхэллээ! GL HF</div>`}
    <div class="soon-bar"><i></i></div>
  </div>`;
  $("#status").classList.add("live");
  const tick = () => {
    const t = split(Date.now() - start);
    setDigs(t.map(p2));
    $("#status-t").textContent = `LIVE · ${t[0] + 1}-Р ӨДӨР`;
  };
  tick();
  if (!calm) setInterval(tick, 1000);
}

function countdown() {
  if (!SEASON_START) {
    $("#cd").innerHTML = `<div class="soon tba">
      <div class="soon-top"><i class="led"></i><span>Season 03 · Coming soon</span><i class="led"></i></div>
      ${lcdHtml()}<div class="soon-bar"><i></i></div><div class="soon-note">Эхлэх огноо удахгүй зарлагдана</div></div>`;
    $("#status-t").textContent = "COMING SOON";
    if (calm) return setDigs(["--", "--", "--", "--"]);
    const rnd = () => p2(Math.floor(Math.random() * 100));
    setInterval(() => setDigs(Date.now() % 4000 < 1600 ? [1, 2, 3, 4].map(rnd) : ["--", "--", "--", "--"]), 70);
    return;
  }
  const start = new Date(SEASON_START);
  if (Date.now() >= start) return liveBoard(start);
  const ub = new Date(start.getTime() + 8 * 3600e3); // Улаанбаатарын цаг
  $("#cd").innerHTML = `<div class="soon">
    <div class="soon-top"><i class="led"></i><span>Season 03 · Тоолол эхэллээ</span><i class="led"></i></div>
    ${lcdHtml()}<div class="soon-bar"><i></i></div>
    <div class="soon-note">Эхлэх: ${ub.getUTCMonth() + 1} сарын ${ub.getUTCDate()} · ${p2(ub.getUTCHours())}:${p2(ub.getUTCMinutes())}</div></div>`;
  const tick = () => {
    const diff = start - Date.now();
    if (diff <= 0) return liveBoard(start);
    const t = split(diff);
    setDigs(t.map(p2));
    $("#status-t").textContent = t[0] + " ӨДӨР ҮЛДЛЭЭ";
    setTimeout(tick, 1000);
  };
  tick();
}

// ===== Тоглолтын статистик =====
// Өгөгдөл: дээрх MATCHES. Энд юу ч засах шаардлагагүй.
const STAT = {
  rating: ["⭐", "Rating", "HLTV 2.1 rating — тоглолтод үзүүлсэн нийт нөлөө. 1.00 дундаж · 1.10+ сайн · 1.30+ од"],
  adr:    ["💥", "ADR", "Раунд бүрт дунджаар өгсөн damage. 70 дундаж · 85+ сайн · 100+ гайхалтай"],
  kd:     ["⚖️", "K/D", "Kill ÷ Death. 1.00-аас дээш бол үхсэнээсээ олон алсан"],
  k:      ["🔫", "Kill", "Хэдэн дайсан алсан"],
  d:      ["💀", "Death", "Хэдэн удаа үхсэн (бага байх тусам сайн)"],
  a:      ["🤝", "Assist", "Дайсныг гэмтээж, багийнханд нь алуулахад тусалсан"],
  pm:     ["±", "+/−", "Kill − Death. Нэмэх бол алснаасаа цөөн үхсэн"],
  dmg:    ["🩸", "DMG", "Тоглолтын турш өгсөн нийт damage"],
  kast:   ["🛡️", "KAST", "Раундын хэдэн хувьд нь Kill, Assist хийсэн, амьд үлдсэн (Survive) эсвэл Trade хийлгэсэн"],
  ok:     ["🚪", "Open", "Opening kill — раундын хамгийн эхний kill"],
  tk:     ["🔁", "Trade", "Trade kill — нөхрөө алсан дайсныг тэр дор нь буцааж алсан"],
  ud:     ["💣", "Util", "Гранатаар (HE, molotov) өгсөн damage"],
  ef:     ["😵", "Flash", "Flash-аар сохолсон дайсны тоо"],
  mp:     ["🎮", "Тоглолт", "Тоглосон тоглолтын тоо"],
  wr:     ["🏆", "Хожил", "Хожсон тоглолтын хувь"]
};
const LOW_BETTER = new Set(["d"]);
const TONES = { rating: [1.1, 0.95], adr: [85, 70], kd: [1.1, 0.95], kast: [72, 65], pm: [1, 0], wr: [55, 45] };
const tone = (k, v) => {
  const t = TONES[k];
  return !t || v == null ? "" : v >= t[0] ? "c-g" : v >= t[1] ? "c-y" : "c-r";
};
const fmt = (k, v) => {
  if (v == null || Number.isNaN(v)) return "—";
  if (k === "rating" || k === "kd") return v.toFixed(2);
  if (k === "kast" || k === "wr") return Math.round(v) + "%";
  if (k === "pm") return (v > 0 ? "+" : "") + v;
  if (k === "adr") return v.toFixed(1);
  return String(Math.round(v));
};

// Тоглоом доторх нэрийг лигийн тоглогчтой холбоно
const ROSTER = new Map(TEAMS.flatMap((t) => t.players.map((p) => [p.toLowerCase(), { name: p, team: t }])));
// Зөвхөн үсэг, тоог үлдээнэ. "." шиг зөвхөн тэмдэгттэй нэр бол тэр чигээр нь хэрэглэнэ.
const normNick = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") || String(s).trim().toLowerCase();
const NICK_MAP = new Map(Object.entries(NICKS).map(([k, v]) => [normNick(k), v]));
function who(nick) {
  const n = normNick(nick);
  const r = ROSTER.get(String(NICK_MAP.get(n) || "").toLowerCase()) || ROSTER.get(n);
  if (!r) return { key: "~" + nick, name: nick, team: null, nick: "" };
  // Сайт дээр Steam нэрээр нь харуулна; лигийн нэр нь зөвхөн тоог нэгтгэх, багийн өнгөнд хэрэглэгдэнэ
  return { key: r.name, name: SHOW_AS[nick] || nick, team: r.team, nick: "" };
}

const FIELDS = ["nick", "side", "k", "d", "a", "dmg", "rating", "kast", "ok", "tk", "ud", "ef"];
const games = MATCHES.map((m) => {
  const rounds = m.sa + m.sb;
  const ps = m.players.map((row) => {
    const p = Object.fromEntries(FIELDS.map((f, j) => [f, row[j] ?? null]));
    const won = p.side === "a" ? m.sa > m.sb : m.sb > m.sa;
    return { ...p, ...who(p.nick), pm: p.k - p.d, adr: p.dmg != null && rounds ? p.dmg / rounds : null, won };
  });
  // Нэг талын 3+ тоглогч нэг багийнх бол тэр багийн тоглолт гэж үзнэ
  const sideTeam = (side) => {
    const n = new Map();
    ps.forEach((p) => { if (p.side === side && p.team) n.set(p.team, (n.get(p.team) || 0) + 1); });
    const [t, c] = [...n].sort((x, y) => y[1] - x[1])[0] || [];
    return c >= 3 ? t : null;
  };
  const ta = sideTeam("a"), tb = sideTeam("b");
  return { ...m, rounds, ps, time: m.date ? new Date(m.date) : null, ta, tb, na: ta ? "Team " + ta.name : m.a, nb: tb ? "Team " + tb.name : m.b };
}).sort((x, y) => (y.time || 0) - (x.time || 0)).map((g, i) => ({ ...g, id: "game-" + (MATCHES.length - i) }));

// Тойрог: хоёр баг хоорондоо хэд дэх удаагаа тоглож байгаагаар. 6 цагаас бага зайтай map-ууд = нэг тулаан.
// MATCHES-д round: N гэж бичсэн бол тэрийг шууд хэрэглэнэ (огноогүй тоглолтод).
const SERIES_GAP = 6 * 3600e3;
{
  const pairKey = (g) => [g.ta.name, g.tb.name].sort().join(" vs ");
  const taken = new Map(); // хос → гараар өгсөн тойргууд
  games.forEach((g) => {
    if (g.round === "final") { g.rd = "final"; g.sid = "final"; }
    else if (!g.ta || !g.tb) { g.rd = 0; g.sid = g.id; }
    else if (g.round) {
      g.rd = +g.round; g.sid = pairKey(g) + " #" + g.rd;
      taken.set(pairKey(g), (taken.get(pairKey(g)) || new Set()).add(g.rd));
    }
  });
  const state = new Map();
  games.filter((g) => g.rd === undefined).sort((x, y) => (x.time || 0) - (y.time || 0)).forEach((g) => {
    const key = pairKey(g), used = taken.get(key) || new Set();
    const st = state.get(key) || { rd: 0, end: null };
    if (st.end && g.time && g.time - st.end < SERIES_GAP) st.end = g.time;
    else { do st.rd++; while (used.has(st.rd)); st.end = g.time; }
    state.set(key, st);
    g.rd = st.rd; g.sid = key + " #" + st.rd;
  });
}

function aggregate() {
  const by = new Map();
  const add = (s, k, v) => { if (v != null) s[k] += v; };
  games.forEach((g) => g.ps.forEach((p) => {
    const s = by.get(p.key) || { key: p.key, name: p.name, team: p.team, nicks: new Set(), mp: 0, w: 0, k: 0, d: 0, a: 0,
      dmg: 0, dr: 0, rs: 0, rr: 0, ks: 0, kr: 0, ok: 0, tk: 0, ud: 0, ef: 0 };
    if (p.nick) s.nicks.add(p.nick);
    s.mp++; s.w += p.won ? 1 : 0;
    ["k", "d", "a", "ok", "tk", "ud", "ef"].forEach((k) => add(s, k, p[k]));
    if (p.dmg != null) { s.dmg += p.dmg; s.dr += g.rounds; }
    if (p.rating != null) { s.rs += p.rating * g.rounds; s.rr += g.rounds; }
    if (p.kast != null) { s.ks += p.kast * g.rounds; s.kr += g.rounds; }
    by.set(p.key, s);
  }));
  return [...by.values()].map((s) => ({
    ...s, nick: [...s.nicks].join(", "),
    adr: s.dr ? s.dmg / s.dr : null, kd: s.d ? s.k / s.d : s.k, rating: s.rr ? s.rs / s.rr : null,
    kast: s.kr ? s.ks / s.kr : null, wr: (s.w / s.mp) * 100
  }));
}
const board = aggregate();

// ---- Хүснэгтийн хэсгүүд ----
let sortK = "rating", sortDir = -1;
function headTh(k, sortable) {
  const [e, l, t] = STAT[k];
  const inner = `<span class="e" aria-hidden="true">${e}</span><span class="l">${esc(l)}</span>`;
  const title = esc(l + " — " + t);
  if (!sortable) return `<th scope="col" title="${title}">${inner}</th>`;
  const on = sortK === k;
  return `<th scope="col" title="${title}" class="${on ? "sorted" : ""}" aria-sort="${on ? (sortDir < 0 ? "descending" : "ascending") : "none"}"><button type="button" data-k="${k}">${inner}</button></th>`;
}
function cell(k, v, { star = false, txt, on = false } = {}) {
  const cls = [tone(k, v), on && "sorted"].filter(Boolean).join(" ");
  const bar = k === "rating" && v != null ? `<i class="rt-bar"><i style="--w:${(Math.min(v / 1.6, 1) * 100).toFixed(0)}%"></i></i>` : "";
  return `<td${cls ? ` class="${cls}"` : ""}>${txt ?? fmt(k, v)}${star ? `<span class="best" aria-label="шилдэг">★</span>` : ""}${bar}</td>`;
}
function whoCell(p, pre = "") {
  const tip = p.team ? "TEAM " + p.team.name : "Лигийн тоглогчтой холбогдоогүй нэр";
  return `<th scope="row" class="pc">${pre}<span class="who" style="--col:${p.team ? p.team.color : "#5c5c66"}" title="${esc(tip)}"><i class="dot"></i><span><b>${esc(p.name)}</b>${p.nick ? `<small>${esc(p.nick)}</small>` : ""}</span></span></th>`;
}

// ---- Шилдэгүүд ----
function renderHighlights() {
  const pick = (k) => board.filter((s) => s[k] != null).sort((x, y) => y[k] - x[k])[0];
  $("#hl").innerHTML = [["rating", "Хамгийн өндөр rating"], ["adr", "Хамгийн өндөр ADR"], ["k", "Хамгийн олон kill"], ["kast", "Хамгийн өндөр KAST"]]
    .map(([k, label]) => {
      const s = pick(k);
      if (!s) return "";
      return `<div class="hl-card" style="--col:${s.team ? s.team.color : "var(--y)"}"><span class="e" aria-hidden="true">${STAT[k][0]}</span>
        <small>${label}</small><b>${esc(s.name)}</b><span>${fmt(k, s[k])}</span></div>`;
    }).join("");
}

// ---- Эрэмбэ ----
const LB_COLS = ["rating", "adr", "kd", "k", "d", "a", "kast", "ok", "tk", "ud", "ef", "mp", "wr"];
const MEDAL = ["🥇", "🥈", "🥉"];
function renderBoard() {
  if (!board.length) { $("#lb").innerHTML = `<caption class="lb-empty">Одоогоор тоглолт алга</caption>`; return; }
  const list = [...board].sort((x, y) => {
    const a = x[sortK], b = y[sortK];
    if (a == null || b == null) return (a == null) - (b == null);
    return (a - b) * sortDir || x.name.localeCompare(y.name);
  });
  $("#lb").innerHTML = `<thead><tr><th scope="col" class="pc">Тоглогч</th>${LB_COLS.map((k) => headTh(k, true)).join("")}</tr></thead>
    <tbody>${list.map((s, i) => `<tr>${whoCell(s, `<span class="rk2">${i < 3 ? MEDAL[i] : i + 1}</span>`)}${LB_COLS.map((k) => cell(k, s[k], { on: k === sortK })).join("")}</tr>`).join("")}</tbody>`;
}
$("#lb").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-k]");
  if (!b) return;
  const k = b.dataset.k;
  if (k === sortK) sortDir = -sortDir; else { sortK = k; sortDir = LOW_BETTER.has(k) ? 1 : -1; }
  renderBoard();
  $(`#lb button[data-k="${k}"]`).focus();
});

// ---- Тоглолтууд ----
const G_COLS = ["k", "d", "a", "pm", "dmg", "adr", "rating", "kast", "ok", "tk", "ud", "ef"];
const ubTime = (d) => {
  if (!d) return "Огноо —";
  const u = new Date(d.getTime() + 8 * 3600e3), p2 = (n) => String(n).padStart(2, "0");
  return `${u.getUTCFullYear()}.${p2(u.getUTCMonth() + 1)}.${p2(u.getUTCDate())} · ${p2(u.getUTCHours())}:${p2(u.getUTCMinutes())}`;
};
// Формат: тойрог бүрт баг бүр бусад 3 багтай нэг нэг удаа тоглоно (6 тоглолт).
// 5 тойрог → баг бүр 15 тоглолт, дараа нь финал.
const PER_ROUND = (TEAMS.length * (TEAMS.length - 1)) / 2;
let gameFilter = ""; // багийн нэр, эсвэл "" = бүгд

function gameBody(g) {
  const best = {};
  G_COLS.filter((k) => k !== "pm").forEach((k) => {
    const vals = g.ps.map((p) => p[k]).filter((v) => v != null);
    if (vals.length) best[k] = LOW_BETTER.has(k) ? Math.min(...vals) : Math.max(...vals);
  });
  const draw = g.sa === g.sb;
  const team = (side) => {
    const name = side === "a" ? g.na : g.nb, t = side === "a" ? g.ta : g.tb, won = side === "a" ? g.sa > g.sb : g.sb > g.sa;
    const rows = g.ps.filter((p) => p.side === side).sort((x, y) => (y.rating ?? 0) - (x.rating ?? 0) || y.k - x.k);
    return `<div class="g-team"><h4${t ? ` style="--col:${t.color}"` : ""}>${esc(name)} <span class="res ${draw ? "" : won ? "win" : "lose"}">${draw ? "🤝 Тэнцсэн" : won ? "✅ Хожсон" : "❌ Хожигдсон"}</span></h4>
      <div class="tbl-wrap"><table class="sb"><thead><tr><th scope="col" class="pc">Тоглогч</th>${G_COLS.map((k) => headTh(k)).join("")}</tr></thead>
      <tbody>${rows.map((p) => `<tr>${whoCell(p)}${G_COLS.map((k) => cell(k, p[k], {
        star: k !== "pm" && best[k] > 0 && p[k] === best[k],
        txt: k === "adr" && p.adr != null ? String(Math.round(p.adr)) : undefined
      })).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  };
  const meta = [g.halves && "⏱️ Хагас " + esc(g.halves), "🔢 " + g.rounds + " раунд", g.source && "Эх сурвалж: " + esc(g.source), "★ = тоглолтын шилдэг тоо"];
  return `${team("a")}${team("b")}<p class="g-foot">${meta.filter(Boolean).join(" · ")}</p>`;
}

function gameRow(g) {
  const mvp = [...g.ps].sort((x, y) => (y.rating ?? 0) - (x.rating ?? 0))[0];
  const wl = (s, o) => (s > o ? "win" : s < o ? "lose" : "");
  const side = (t, name, s, o) => `<span class="gm-t ${wl(s, o)}"${t ? ` style="--col:${t.color}"` : ""}><i class="dot"></i><span>${esc(name)}</span></span>`;
  return `<details class="gm" id="${g.id}">
    <summary>
      <span class="gm-map" style="--img:url(assets/maps/${esc(g.map.toLowerCase())}.jpg)"><b>${esc(g.map)}</b><small>${ubTime(g.time)}</small></span>
      <span class="gm-score">${side(g.ta, g.na, g.sa, g.sb)}<b class="${wl(g.sa, g.sb)}">${g.sa}</b><i>:</i><b class="${wl(g.sb, g.sa)}">${g.sb}</b>${side(g.tb, g.nb, g.sb, g.sa)}</span>
      ${mvp && mvp.rating != null ? `<span class="gm-mvp" title="Тоглолтын MVP (хамгийн өндөр rating)">👑 ${esc(mvp.name)}<em>${mvp.rating.toFixed(2)}</em></span>` : "<span></span>"}
      <span class="gm-chev" aria-hidden="true">▾</span>
    </summary>
    <div class="gm-body">${gameBody(g)}</div>
  </details>`;
}

const roundOf = (g) => g.rd;
// Тойрогт хэдэн тулаан (хоёр багийн уулзалт) болсон
const roundCount = (r) => new Set(games.filter((g) => roundOf(g) === r).map((g) => g.sid)).size;

function renderTrack() {
  const steps = Array.from({ length: ROUNDS }, (_, i) => i + 1);
  const cur = steps.find((r) => roundCount(r) < PER_ROUND) ?? "final";
  const finalDone = roundCount("final") > 0;
  $("#track").innerHTML = `<ol class="track">${steps.map((r) => {
    const n = roundCount(r), done = n >= PER_ROUND;
    return `<li class="${done ? "done" : ""}${r === cur ? " cur" : ""}" style="--p:${Math.min(n / PER_ROUND, 1) * 100}%">
      <b>${r}-р тойрог</b><small>${done ? "✓ Дууссан" : `${n} / ${PER_ROUND}`}</small></li>`;
  }).join("")}<li class="fin${cur === "final" ? " cur" : ""}${finalDone ? " done" : ""}" style="--p:${finalDone ? 100 : 0}%"><b>🏆 Финал</b><small>${finalDone ? "✓ Дууссан" : "Тойргуудын дараа"}</small></li></ol>
    <p class="track-note">Нийт <b>${new Set(games.filter((g) => roundOf(g) && roundOf(g) !== "final").map((g) => g.sid)).size} / ${PER_ROUND * ROUNDS}</b> тулаан (${games.length} map) · тойрог бүрт баг бүр бусад ${TEAMS.length - 1} багтай нэг удаа · ${ROUNDS} тойрог → финал</p>`;
}

function renderFilter() {
  const n = (t) => games.filter((g) => g.ta === t || g.tb === t).length;
  $("#gm-filter").innerHTML = `<button type="button" data-t="" aria-pressed="${!gameFilter}">Бүгд<small>${games.length}</small></button>`
    + TEAMS.map((t) => `<button type="button" data-t="${esc(t.name)}" aria-pressed="${gameFilter === t.name}" style="--col:${t.color}">${esc(t.name)}<small>${n(t)}</small></button>`).join("");
}
$("#gm-filter").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-t]");
  if (!b) return;
  gameFilter = b.dataset.t;
  renderFilter(); renderGames();
});

function renderGames() {
  const list = games.filter((g) => !gameFilter || (g.ta && g.ta.name === gameFilter) || (g.tb && g.tb.name === gameFilter));
  const keys = [...new Set(list.map(roundOf))].sort((a, b) => (a === "final" ? -1 : b === "final" ? 1 : (b || 99) - (a || 99)));
  $("#games").innerHTML = keys.map((r) => {
    const rows = list.filter((g) => roundOf(g) === r);
    const label = r === "final" ? "🏆 Финал" : r ? `${r}-р тойрог` : "Бусад тоглолт";
    const count = r && r !== "final" ? `${roundCount(r)} / ${PER_ROUND} тулаан · ${rows.length} map` : `${rows.length} map`;
    return `<section class="rd"><h4 class="rd-head"><span>${label}</span><span class="rd-n">${count}</span></h4>${rows.map(gameRow).join("")}</section>`;
  }).join("") || `<p class="lb-empty">${gameFilter ? "Энэ баг одоогоор тоглоогүй" : "Одоогоор тоглолт алга"}</p>`;
}

// #game-N руу очих холбоос дарахад тэр тоглолтыг задалж харуулна
function openGame(id) {
  if (!document.getElementById(id)) { gameFilter = ""; renderFilter(); renderGames(); }
  const d = document.getElementById(id);
  if (d) d.open = true;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#game-"]');
  if (a) openGame(a.getAttribute("href").slice(1));
});

// ---- Тайлбар ----
$("#legend").innerHTML = ["rating", "adr", "kd", "k", "d", "a", "pm", "kast", "ok", "tk", "ud", "ef"]
  .map((k) => `<div><span class="e" aria-hidden="true">${STAT[k][0]}</span><b>${esc(STAT[k][1])}</b><p>${esc(STAT[k][2])}</p></div>`).join("");

const steamName = new Map([...Object.entries(NICKS)].reverse().map(([nick, p]) => [p, nick]));
const idle = TEAMS.flatMap((t) => t.players).filter((p) => !board.some((s) => s.key === p)).map((p) => steamName.get(p) || p);
$("#st-sum").textContent = `${games.length} тоглолт · ${board.length} тоглогч`;
$("#idle").textContent = idle.length ? `⏳ Одоогоор статистикгүй: ${idle.join(", ")}` : "";
renderHighlights(); renderBoard(); renderTrack(); renderFilter(); renderGames();
if (location.hash.startsWith("#game-")) openGame(location.hash.slice(1));

// ---- Багийн карт: тоглосон map-ууд ----
TEAMS.forEach((t) => {
  const mine = games.filter((g) => g.ta === t || g.tb === t).map((g) => {
    const isA = g.ta === t, us = isA ? g.sa : g.sb, them = isA ? g.sb : g.sa;
    return { g, us, them, opp: isA ? g.nb : g.na, r: us > them ? "win" : us < them ? "lose" : "draw" };
  });
  const w = mine.filter((x) => x.r === "win").length, l = mine.filter((x) => x.r === "lose").length;
  const sel = `[data-team="${CSS.escape(t.name)}"]`;
  $(".team-rec" + sel).innerHTML = mine.length
    ? `🗺️ ${mine.length} map · <b class="c-g">${w}W</b> – <b class="c-r">${l}L</b>`
    : "🗺️ Одоогоор тоглоогүй";
  $(".team-games" + sel).innerHTML = mine.length
    ? `<h4>Тоглосон map</h4><ul>${mine.map((x, i) => `<li style="--i:${i}">
        <a class="tg ${x.r}" href="#${x.g.id}" style="--img:url(assets/maps/${esc(x.g.map.toLowerCase())}.jpg)" aria-label="${esc(x.g.map)}, ${esc(x.opp)}-тай ${x.us}:${x.them}, scoreboard харах">
          <span class="tg-map">${esc(x.g.map)}</span>
          <span class="tg-vs">vs ${esc(x.opp)} · ${ubTime(x.g.time).split(" · ")[0]}</span>
          <span class="tg-sc"><b>${x.us}:${x.them}</b><small>${x.r === "win" ? "✅ Хожсон" : x.r === "lose" ? "❌ Хожигдсон" : "🤝 Тэнцсэн"}</small></span>
        </a></li>`).join("")}</ul>`
    : `<p class="tg-none">Тоглолт нэмэгдэхээр энд map-ууд гарна.</p>`;
});

countdown();

// ---- Хэсгийн гарчиг: арын том дугаар (дүрс/фон) ----
document.querySelectorAll(".sec-head > div").forEach((d) => {
  d.dataset.n = ((d.querySelector(".eyebrow") || {}).textContent || "").match(/\d+/)?.[0] || "";
});

// ---- Scroll-оор гарч ирэх (нийтлэг хувь заяа: нэг бүлгийнхэн дараалан хамт гарна) ----
if (!calm && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  [".sec-head", "#team-grid > .team", "#hl > .hl-card", ".st-box .tones", "#lb", ".track li", "#games .gm",
   ".veto-bar", "#map-grid > .map", "#hof > .mvp", "#mvp-grid > .mvp"].forEach((sel) =>
    document.querySelectorAll(sel).forEach((el, i) => {
      el.dataset.rv = "";
      el.style.setProperty("--d", i % 8);
      io.observe(el);
    }));
}

// ---- Цэс: одоо байгаа хэсгийг тодруулна + дээд талын scroll явцын шар зураас ----
const navLinks = [...document.querySelectorAll(".links a")];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
}
let spTick = false;
const setProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".nav").style.setProperty("--sp", max > 0 ? (scrollY / max).toFixed(4) : 0);
  spTick = false;
};
addEventListener("scroll", () => { if (!spTick) { spTick = true; requestAnimationFrame(setProgress); } }, { passive: true });
setProgress();
