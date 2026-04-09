/* =========================================================
   Tainted Grail Companion — Data
   All items sourced from https://taintedgrail.wiki.gg/
   ========================================================= */

const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard',           sub: null,                    navGroup: null },
  { id: 'act1',      label: 'Act 1',               sub: 'Horns of the South',    navGroup: 'Acts' },
  { id: 'act2',      label: 'Act 2',               sub: 'Cuanacht',              navGroup: 'Acts' },
  { id: 'act3',      label: 'Act 3',               sub: 'Forlorn Swords',        navGroup: 'Acts' },
  { id: 'dlc1',      label: 'DLC 1',               sub: 'Bonus Content #1',      navGroup: 'DLCs' },
  { id: 'dlc2',      label: 'DLC 2',               sub: 'Bonus Content #2',      navGroup: 'DLCs' },
  { id: 'dlc3',      label: 'DLC 3',               sub: "Merlin's Tomb",         navGroup: 'DLCs' },
  { id: 'dlc4',      label: 'DLC 4',               sub: 'Sanctuary of Sarras',   navGroup: 'DLCs' },
  { id: 'spells',    label: 'Spells & Skills',      sub: 'All acts',             navGroup: 'Build' },
];

const CATEGORIES = {
  quest:    { label: 'Side Quest', color: 'var(--c-quest)'    },
  location: { label: 'Location',   color: 'var(--c-location)' },
  armor:    { label: 'Armor',      color: 'var(--c-armor)'    },
  weapon:   { label: 'Weapon',     color: 'var(--c-weapon)'   },
  ring:     { label: 'Ring',       color: 'var(--c-ring)'     },
  cape:     { label: 'Cape',       color: 'var(--c-cape)'     },
  amulet:   { label: 'Amulet',     color: 'var(--c-amulet)'   },
  spell:    { label: 'Spell',      color: 'var(--c-spell)'    },
  skill:    { label: 'Skill',      color: 'var(--c-skill)'    },
};

/* Helper to generate stable IDs */
function mkid(prefix, name) {
  return prefix + '-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/* =========================================================
   ITEMS
   ========================================================= */
const ITEMS = [

/* ── ACT 1 — SIDE QUESTS ───────────────────────────────── */
  { section:'act1', category:'quest', name:'(Ir)Rational Hatred',                  url:'https://taintedgrail.wiki.gg/wiki/(Ir)Rational_Hatred',                 note:'Horns of the South Fortress' },
  { section:'act1', category:'quest', name:'120 Days on Herring and Cheese',       url:'https://taintedgrail.wiki.gg/wiki/120_Days_On_Herring_And_Cheese',       note:'' },
  { section:'act1', category:'quest', name:'A Crow Left of a Murder',              url:'https://taintedgrail.wiki.gg/wiki/A_Crow_Left_of_A_Murder',              note:'' },
  { section:'act1', category:'quest', name:"A Crow Left of a Murder: Part 2",      url:'https://taintedgrail.wiki.gg/wiki/A_Crow_Left_of_A_Murder:_Part_2',      note:'' },
  { section:'act1', category:'quest', name:'Acts of Kindness',                     url:'https://taintedgrail.wiki.gg/wiki/Acts_Of_Kindness',                     note:'' },
  { section:'act1', category:'quest', name:'Age of Excuse',                        url:'https://taintedgrail.wiki.gg/wiki/Age_Of_Excuse',                        note:'' },
  { section:'act1', category:'quest', name:'All Along the Watchtower',             url:'https://taintedgrail.wiki.gg/wiki/All_Along_The_Watchtower',             note:'' },
  { section:'act1', category:'quest', name:'Altars of Madness',                    url:'https://taintedgrail.wiki.gg/wiki/Altars_Of_Madness',                    note:"The All-Mother's Temple" },
  { section:'act1', category:'quest', name:'As Good as Gold',                      url:'https://taintedgrail.wiki.gg/wiki/As_Good_As_Gold',                      note:'' },
  { section:'act1', category:'quest', name:'Ascension',                            url:'https://taintedgrail.wiki.gg/wiki/Ascension',                            note:'' },
  { section:'act1', category:'quest', name:'Best Friends Forever',                 url:'https://taintedgrail.wiki.gg/wiki/Best_Friends_Forever',                 note:'' },
  { section:'act1', category:'quest', name:'Black Tar Prophecies',                 url:'https://taintedgrail.wiki.gg/wiki/Black_Tar_Prophecies',                 note:'' },
  { section:'act1', category:'quest', name:'Blade in the Shadows',                 url:'https://taintedgrail.wiki.gg/wiki/Blade_In_The_Shadows',                 note:'' },
  { section:'act1', category:'quest', name:'Blood Stains the Circle',              url:'https://taintedgrail.wiki.gg/wiki/Blood_Stains_The_Circle',              note:'' },
  { section:'act1', category:'quest', name:'Branded and Exiled',                   url:'https://taintedgrail.wiki.gg/wiki/Branded_And_Exiled',                   note:'' },
  { section:'act1', category:'quest', name:'Bribe It On',                          url:'https://taintedgrail.wiki.gg/wiki/Bribe_It_On',                          note:'' },
  { section:'act1', category:'quest', name:'Broken Strings',                       url:'https://taintedgrail.wiki.gg/wiki/Broken_Strings',                       note:'' },
  { section:'act1', category:'quest', name:'Brotherly Love',                       url:'https://taintedgrail.wiki.gg/wiki/Brotherly_Love',                       note:'' },
  { section:'act1', category:'quest', name:'Burdening Letter',                     url:'https://taintedgrail.wiki.gg/wiki/Burdening_Letter',                     note:'' },
  { section:'act1', category:'quest', name:'Change of Heart',                      url:'https://taintedgrail.wiki.gg/wiki/Change_Of_Heart',                      note:'' },
  { section:'act1', category:'quest', name:'Confrontation Looks Like Hope',        url:'https://taintedgrail.wiki.gg/wiki/Confrontation_Looks_Like_Hope',        note:'' },
  { section:'act1', category:'quest', name:'Creed',                                url:'https://taintedgrail.wiki.gg/wiki/Creed',                                note:'' },
  { section:'act1', category:'quest', name:'Dead as Dreams',                       url:'https://taintedgrail.wiki.gg/wiki/Dead_As_Dreams',                       note:'Forgotten Cemetery / Horns Fortress — spans Acts 1-2' },
  { section:'act1', category:'quest', name:'Deiform',                              url:'https://taintedgrail.wiki.gg/wiki/Deiform',                              note:'' },
  { section:'act1', category:'quest', name:'Delicate Matter',                      url:'https://taintedgrail.wiki.gg/wiki/Delicate_Matter',                      note:'' },
  { section:'act1', category:'quest', name:'Drinking Buddies',                     url:'https://taintedgrail.wiki.gg/wiki/Drinking_Buddies',                     note:'' },
  { section:'act1', category:'quest', name:'Echoes in Stone',                      url:'https://taintedgrail.wiki.gg/wiki/Echoes_In_Stone',                      note:'' },
  { section:'act1', category:'quest', name:'Eternal War',                          url:'https://taintedgrail.wiki.gg/wiki/Eternal_War',                          note:'Follows (Ir)Rational Hatred' },
  { section:'act1', category:'quest', name:'Farewell, Lady Alisa',                 url:'https://taintedgrail.wiki.gg/wiki/Farewell,_Lady_Alisa',                 note:'' },
  { section:'act1', category:'quest', name:'Fit for a Lady',                       url:'https://taintedgrail.wiki.gg/wiki/Fit_For_A_Lady',                       note:'' },
  { section:'act1', category:'quest', name:'Flesh of the Forest',                  url:'https://taintedgrail.wiki.gg/wiki/Flesh_Of_The_Forest',                  note:'' },
  { section:'act1', category:'quest', name:'Happily Ever After',                   url:'https://taintedgrail.wiki.gg/wiki/Happily_Ever_After',                   note:'' },
  { section:'act1', category:'quest', name:'Hollow Blessings',                     url:'https://taintedgrail.wiki.gg/wiki/Hollow_Blessings',                     note:'' },
  { section:'act1', category:'quest', name:'I See a Darkness',                     url:'https://taintedgrail.wiki.gg/wiki/I_See_A_Darkness',                     note:'' },
  { section:'act1', category:'quest', name:'Lingering Bonds',                      url:'https://taintedgrail.wiki.gg/wiki/Lingering_Bonds',                      note:'' },
  { section:'act1', category:'quest', name:'Lost Things',                          url:'https://taintedgrail.wiki.gg/wiki/Lost_Things',                          note:'' },
  { section:'act1', category:'quest', name:"Mom's Finest Pie",                     url:'https://taintedgrail.wiki.gg/wiki/Mom%27s_Finest_Pie',                   note:'' },
  { section:'act1', category:'quest', name:'My Fair Lady',                         url:'https://taintedgrail.wiki.gg/wiki/My_Fair_Lady',                         note:'' },
  { section:'act1', category:'quest', name:'Non Omnis Moriar',                     url:'https://taintedgrail.wiki.gg/wiki/Non_Omnis_Moriar',                     note:'' },
  { section:'act1', category:'quest', name:'Old Bones, New Fire',                  url:'https://taintedgrail.wiki.gg/wiki/Old_Bones,_New_Fire',                  note:'' },
  { section:'act1', category:'quest', name:'Over My Dead Bodies',                  url:'https://taintedgrail.wiki.gg/wiki/Over_My_Dead_Bodies',                  note:'' },
  { section:'act1', category:'quest', name:'Pain Relief',                          url:'https://taintedgrail.wiki.gg/wiki/Pain_Relief',                          note:'' },
  { section:'act1', category:'quest', name:'Petition the Lord',                    url:'https://taintedgrail.wiki.gg/wiki/Petition_The_Lord',                    note:'' },
  { section:'act1', category:'quest', name:'Pure Morning',                         url:'https://taintedgrail.wiki.gg/wiki/Pure_Morning',                         note:'' },
  { section:'act1', category:'quest', name:"Restoring Order: King's Road",         url:"https://taintedgrail.wiki.gg/wiki/Restoring_Order:_King%27s_Road",       note:'' },
  { section:'act1', category:'quest', name:'Restoring Order: Little Grove',        url:'https://taintedgrail.wiki.gg/wiki/Restoring_Order:_Little_Grove',        note:'' },
  { section:'act1', category:'quest', name:'Restoring Order: Merchant Ruins',      url:'https://taintedgrail.wiki.gg/wiki/Restoring_Order:_Merchant_Ruins',      note:'' },
  { section:'act1', category:'quest', name:'Restoring Order: The Gallows',         url:'https://taintedgrail.wiki.gg/wiki/Restoring_Order:_The_Gallows',         note:'' },
  { section:'act1', category:'quest', name:'Roots of Knowledge',                   url:'https://taintedgrail.wiki.gg/wiki/Roots_of_Knowledge',                   note:'' },
  { section:'act1', category:'quest', name:'See No Evil',                          url:'https://taintedgrail.wiki.gg/wiki/See_No_Evil',                          note:'' },
  { section:'act1', category:'quest', name:'Spread Your Wings',                    url:'https://taintedgrail.wiki.gg/wiki/Spread_Your_Wings',                    note:'Roscree, north of Abandoned Village' },
  { section:'act1', category:'quest', name:'Stitch by Stitch',                     url:'https://taintedgrail.wiki.gg/wiki/Stitch_By_Stitch',                     note:'' },
  { section:'act1', category:'quest', name:'Stone by Stone',                       url:'https://taintedgrail.wiki.gg/wiki/Stone_By_Stone',                       note:'' },
  { section:'act1', category:'quest', name:'The Abyss Beckons',                    url:'https://taintedgrail.wiki.gg/wiki/The_Abyss_Beckons',                    note:'The Pit, near Forest Gate' },
  { section:'act1', category:'quest', name:'The First Men',                        url:'https://taintedgrail.wiki.gg/wiki/The_First_Men',                        note:'' },
  { section:'act1', category:'quest', name:'The Last Voyage',                      url:'https://taintedgrail.wiki.gg/wiki/The_Last_Voyage',                      note:'' },
  { section:'act1', category:'quest', name:'The Man of the Night',                 url:'https://taintedgrail.wiki.gg/wiki/The_Man_Of_The_Night',                 note:'' },
  { section:'act1', category:'quest', name:'The One Percent',                      url:'https://taintedgrail.wiki.gg/wiki/The_One_Percent',                      note:'' },
  { section:'act1', category:'quest', name:'The Price of Forgiveness',             url:'https://taintedgrail.wiki.gg/wiki/The_Price_Of_Forgiveness',             note:'' },
  { section:'act1', category:'quest', name:'The Silk Road',                        url:'https://taintedgrail.wiki.gg/wiki/The_Silk_Road',                        note:'' },
  { section:'act1', category:'quest', name:'The Wandering Miracle',                url:'https://taintedgrail.wiki.gg/wiki/The_Wandering_Miracle',                note:'' },
  { section:'act1', category:'quest', name:'The Warmest Coat',                     url:'https://taintedgrail.wiki.gg/wiki/The_Warmest_Coat',                     note:'' },
  { section:'act1', category:'quest', name:'The Weight of Honor',                  url:'https://taintedgrail.wiki.gg/wiki/The_Weight_Of_Honor',                  note:'' },
  { section:'act1', category:'quest', name:'The Word is Silent',                   url:'https://taintedgrail.wiki.gg/wiki/The_Word_Is_Silent',                   note:'Starts on Isle of the Dead, carries over' },
  { section:'act1', category:'quest', name:'Through the Cracks',                   url:'https://taintedgrail.wiki.gg/wiki/Through_The_Cracks',                   note:'' },
  { section:'act1', category:'quest', name:'Tightening the Screws',                url:'https://taintedgrail.wiki.gg/wiki/Tightening_The_Screws',                note:'' },
  { section:'act1', category:'quest', name:'Unforgettable',                        url:'https://taintedgrail.wiki.gg/wiki/Unforgettable',                        note:'Starts Isle of the Dead, carries over' },
  { section:'act1', category:'quest', name:'Unholy Matrimony',                     url:'https://taintedgrail.wiki.gg/wiki/Unholy_Matrimony',                     note:'' },
  { section:'act1', category:'quest', name:'Whispers in the Dark',                 url:'https://taintedgrail.wiki.gg/wiki/Whispers_In_The_Dark',                 note:'' },

/* ── ACT 1 — LOCATIONS ──────────────────────────────────── */
  { section:'act1', category:'location', name:'Isle of the Dead',                  url:'https://taintedgrail.wiki.gg/wiki/Isle_Of_The_Dead',                     note:'Prologue area' },
  { section:'act1', category:'location', name:'Island Asylum',                     url:'https://taintedgrail.wiki.gg/wiki/Island_Asylum',                        note:'' },
  { section:'act1', category:'location', name:'Beyond the Menhir',                 url:'https://taintedgrail.wiki.gg/wiki/Beyond_The_Menhir',                    note:'' },
  { section:'act1', category:'location', name:'The Village (Horns)',               url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Starting town in Act 1' },
  { section:'act1', category:'location', name:'Broc Meala',                        url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Waypoint' },
  { section:'act1', category:'location', name:'Abandoned Village',                 url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Waypoint' },
  { section:'act1', category:'location', name:'Abandoned Stronghold',              url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Waypoint' },
  { section:'act1', category:'location', name:'Ancient Cave',                      url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Skull Staff found here' },
  { section:'act1', category:'location', name:'Ancient Cromlech',                  url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Waypoint' },
  { section:'act1', category:'location', name:'Archspire',                         url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Wand of Lingering Ash on rock spike' },
  { section:'act1', category:'location', name:"The All-Mother's Temple",           url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Oldtree Staff merchant; Wand of Festering Rot chest' },
  { section:'act1', category:'location', name:'The Horns Fortress',                url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Main hub of Act 1' },
  { section:'act1', category:'location', name:'Forgotten Cemetery',                url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Essence Channeler in crypt side tunnel' },
  { section:'act1', category:'location', name:'Forgotten Cemetery Crypt',          url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Hexbounce Wand (convince Yorath to leave); Skull Staff from Yorath' },
  { section:'act1', category:'location', name:"Blood Cave",                        url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Hexbounce Wand in locked chest' },
  { section:'act1', category:'location', name:"Smuggler's Bay Dungeon",            url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Staff of Othila drop; mage loot' },
  { section:'act1', category:'location', name:'Tomb of the Good Druid',            url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:"Battlemage's Hood in chest" },
  { section:'act1', category:'location', name:'Deserted Settlement',               url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Wand of Piercing Cold (Malachy)' },
  { section:'act1', category:'location', name:"Eckhart's Cave",                    url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'' },
  { section:'act1', category:'location', name:"Wreck of the Andraste",             url:'https://taintedgrail.wiki.gg/wiki/Horns_Of_The_South',                   note:'Silent Weaver found near wreck' },

/* ── ACT 1 — WEAPONS (Wands & Battlemage) ───────────────── */
  { section:'act1', category:'weapon', name:'Staff of Othila',                     url:'https://taintedgrail.wiki.gg/wiki/Staff_Of_Othila',                      note:'T1 — Drop in Smugglers Bay Dungeon' },
  { section:'act1', category:'weapon', name:'Silent Weaver',                       url:'https://taintedgrail.wiki.gg/wiki/Silent_Weaver',                        note:'T1 — Dig spot near Druidic Shrine; body near Wreck of Andraste' },
  { section:'act1', category:'weapon', name:'Skull Staff',                         url:'https://taintedgrail.wiki.gg/wiki/Skull_Staff',                          note:'T1 — Ancient Cave chest; drop from Yorath at Forgotten Cemetery Crypt' },
  { section:'act1', category:'weapon', name:'Oldtree Staff',                       url:'https://taintedgrail.wiki.gg/wiki/Oldtree_Staff',                        note:"T1 — Merchant Ughwe at All-Mother's Temple" },
  { section:'act1', category:'weapon', name:'Essence Channeler',                   url:'https://taintedgrail.wiki.gg/wiki/Essence_Channeler',                    note:'T2 — Forgotten Cemetery Crypt casket; merchant Cuinn Cinnamonsage' },
  { section:'act1', category:'weapon', name:'Hexbounce Wand',                      url:'https://taintedgrail.wiki.gg/wiki/Hexbounce_Wand',                       note:'T2 — Convince Yorath to leave Forgotten Cemetery Crypt peacefully; Blood Cave locked chest' },
  { section:'act1', category:'weapon', name:'Wand of Festering Rot',               url:'https://taintedgrail.wiki.gg/wiki/Wand_Of_Festering_Rot',                note:"T3 — Chest at All-Mother's Temple; identifies from T3 Horns loot" },
  { section:'act1', category:'weapon', name:'Wand of Lingering Ash',               url:'https://taintedgrail.wiki.gg/wiki/Wand_Of_Lingering_Ash',                note:'T3 — Dig spot near Stagfather Shrine; body atop rock spike in Archspire' },
  { section:'act1', category:'weapon', name:'Wand of Piercing Cold',               url:'https://taintedgrail.wiki.gg/wiki/Wand_Of_Piercing_Cold',                note:'T3 — Quest reward; Malachy at Deserted Settlement' },
  { section:'act1', category:'weapon', name:"Arcanist's Sword",                    url:"https://taintedgrail.wiki.gg/wiki/Arcanist%27s_Sword",                   note:'Battlemage 1H sword — +14% Spell Power; req 3 STR / 3 DEX / 7 SPI' },

/* ── ACT 1 — ARMOR ──────────────────────────────────────── */
  { section:'act1', category:'armor', name:"Battlemage's Hood",                    url:"https://taintedgrail.wiki.gg/wiki/Battlemage%27s_Hood",                  note:"+10 Max Mana, +15% Spell Power — Tomb of the Good Druid chest (req 11 SPI)" },
  { section:'act1', category:'armor', name:"Battlemage's Tunic",                   url:"https://taintedgrail.wiki.gg/wiki/Battlemage%27s_Tunic",                 note:"+3 Mana Regen, +5% Magic Crit — Battlemage's Set" },
  { section:'act1', category:'armor', name:"Battlemage's Gloves",                  url:"https://taintedgrail.wiki.gg/wiki/Battlemage%27s_Gloves",                note:"+10 Max Mana — Battlemage's Set" },
  { section:'act1', category:'armor', name:"Spellslinger's Hat",                   url:"https://taintedgrail.wiki.gg/wiki/Spellslinger%27s_Hat",                 note:"+0.5 Mana Regen" },
  { section:'act1', category:'armor', name:"Spellslinger's Jacket",                url:"https://taintedgrail.wiki.gg/wiki/Spellslinger%27s_Jacket",              note:'+30% Spell Power (req 6 SPI) — Bandit camp near Abandoned Stronghold' },
  { section:'act1', category:'armor', name:"Spellslinger's Gauntlets",             url:"https://taintedgrail.wiki.gg/wiki/Spellslinger%27s_Gauntlets",           note:'+15% Spell Power — Spellslinger Set' },
  { section:'act1', category:'armor', name:'Faded Hood',                           url:'https://taintedgrail.wiki.gg/wiki/Faded_Hood',                           note:'+10% Spell Power' },
  { section:'act1', category:'armor', name:"Necromancer's Mask",                   url:"https://taintedgrail.wiki.gg/wiki/Necromancer%27s_Mask",                 note:'+10 Max Mana' },
  { section:'act1', category:'armor', name:"Necromancer's Robe",                   url:"https://taintedgrail.wiki.gg/wiki/Necromancer%27s_Robe",                 note:'+2.5 Mana Regen' },
  { section:'act1', category:'armor', name:'Broc Meala Headwear',                  url:'https://taintedgrail.wiki.gg/wiki/Broc_Meala_Headwear',                  note:'+10 Max Mana' },
  { section:'act1', category:'armor', name:'Broc Meala Robe',                      url:'https://taintedgrail.wiki.gg/wiki/Broc_Meala_Robe',                      note:'+10 Max Mana' },
  { section:'act1', category:'armor', name:"Arcanist's Gauntlets",                 url:"https://taintedgrail.wiki.gg/wiki/Arcanist%27s_Gauntlets",               note:'+10% Mana Shield, +0.5 Mana Regen' },

/* ── ACT 1 — RINGS & AMULETS ────────────────────────────── */
  { section:'act1', category:'ring', name:'Lesser Mana Ring',                      url:'https://taintedgrail.wiki.gg/wiki/Lesser_Mana_Ring',                     note:'+10 Max Mana' },
  { section:'act1', category:'ring', name:'Novice Ring',                           url:'https://taintedgrail.wiki.gg/wiki/Novice_Ring',                          note:'+1 Mana Regen' },
  { section:'act1', category:'ring', name:'Bug-Shaped Ring',                       url:'https://taintedgrail.wiki.gg/wiki/Bug-Shaped_Ring',                      note:'+3% Mana Regen' },
  { section:'act1', category:'ring', name:"Confessor's Ring",                      url:"https://taintedgrail.wiki.gg/wiki/Confessor%27s_Ring",                   note:'+2 Spirituality' },
  { section:'act1', category:'amulet', name:'Novice Amulet',                       url:'https://taintedgrail.wiki.gg/wiki/Novice_Amulet',                        note:'+5% Spell Power' },
  { section:'act1', category:'amulet', name:"Arcane Weaver's Prism",               url:"https://taintedgrail.wiki.gg/wiki/Arcane_Weaver%27s_Prism",              note:'+1 Mana Regen' },
  { section:'act1', category:'amulet', name:"Arcane Weaver's Prism +1",            url:"https://taintedgrail.wiki.gg/wiki/Arcane_Weaver%27s_Prism_%2B1",        note:'+2 Mana Regen' },
  { section:'act1', category:'amulet', name:"Arcane Weaver's Prism +2",            url:"https://taintedgrail.wiki.gg/wiki/Arcane_Weaver%27s_Prism_%2B2",        note:'+3 Mana Regen' },
  { section:'act1', category:'amulet', name:"Druid's Talisman",                    url:"https://taintedgrail.wiki.gg/wiki/Druid%27s_Talisman",                   note:'-5% Mana Cost' },
  { section:'act1', category:'amulet', name:"Druid's Wishgem",                     url:"https://taintedgrail.wiki.gg/wiki/Druid%27s_Wishgem",                    note:'+15 Max Mana' },
  { section:'act1', category:'amulet', name:"Druid's Wishgem +1",                  url:"https://taintedgrail.wiki.gg/wiki/Druid%27s_Wishgem_%2B1",               note:'+30 Max Mana' },
  { section:'act1', category:'amulet', name:"Druid's Wishgem +2",                  url:"https://taintedgrail.wiki.gg/wiki/Druid%27s_Wishgem_%2B2",               note:'+50 Max Mana' },
  { section:'act1', category:'amulet', name:'Amulet of Inspiration',               url:'https://taintedgrail.wiki.gg/wiki/Amulet_Of_Inspiration',                note:'Restores 50 Mana on kill' },
  { section:'act1', category:'amulet', name:"Soul-Draining Talisman",              url:'https://taintedgrail.wiki.gg/wiki/Soul-Draining_Talisman',               note:'Mana restoration on enemy death' },

/* ── ACT 2 — SIDE QUESTS ───────────────────────────────── */
  { section:'act2', category:'quest', name:'A Carnation to Remember',              url:'https://taintedgrail.wiki.gg/wiki/A_Carnation_To_Remember',              note:'' },
  { section:'act2', category:'quest', name:'A Pebble in a Pit',                    url:'https://taintedgrail.wiki.gg/wiki/A_Pebble_In_A_Pit',                    note:'Crystal Cave — requires Forging Ties first' },
  { section:'act2', category:'quest', name:'Behind the Curtain Waits a Darker World', url:'https://taintedgrail.wiki.gg/wiki/Behind_The_Curtain_Waits_A_Darker_World', note:'' },
  { section:'act2', category:'quest', name:'Call of the Wintermoon',               url:'https://taintedgrail.wiki.gg/wiki/Call_Of_The_Wintermoon',               note:'Follows A Pebble in a Pit' },
  { section:'act2', category:'quest', name:'Forging a Path',                       url:'https://taintedgrail.wiki.gg/wiki/Forging_A_Path',                       note:'Cuanacht city hospital' },
  { section:'act2', category:'quest', name:'Forging Ties',                         url:'https://taintedgrail.wiki.gg/wiki/Forging_Ties',                         note:'Required prereq for A Pebble in a Pit' },
  { section:'act2', category:'quest', name:'Harrowing of Hearts',                  url:'https://taintedgrail.wiki.gg/wiki/Harrowing_Of_Hearts',                  note:'Follows Throne of the Depths' },
  { section:'act2', category:'quest', name:'Lost for Words',                       url:'https://taintedgrail.wiki.gg/wiki/Lost_For_Words',                       note:'' },
  { section:'act2', category:'quest', name:'Lost in the Liminal',                  url:'https://taintedgrail.wiki.gg/wiki/Lost_In_The_Liminal',                  note:'Follows Throne of the Depths' },
  { section:'act2', category:'quest', name:'Perinde Ac Cadaver',                   url:'https://taintedgrail.wiki.gg/wiki/Perinde_Ac_Cadaver',                   note:'Unlocks Red Death skill tree' },
  { section:'act2', category:'quest', name:'Pumpkin Peril',                        url:'https://taintedgrail.wiki.gg/wiki/Pumpkin_Peril',                        note:'' },
  { section:'act2', category:'quest', name:'Sepulchral Path',                      url:'https://taintedgrail.wiki.gg/wiki/Sepulchral_Path',                      note:'' },
  { section:'act2', category:'quest', name:'Sigi Always Wins',                     url:'https://taintedgrail.wiki.gg/wiki/Sigi_Always_Wins',                     note:'' },
  { section:'act2', category:'quest', name:'Stuck in the Cycle',                   url:'https://taintedgrail.wiki.gg/wiki/Stuck_In_The_Cycle',                   note:'' },
  { section:'act2', category:'quest', name:'The Broken Hourglass',                 url:'https://taintedgrail.wiki.gg/wiki/The_Broken_Hourglass',                 note:'' },
  { section:'act2', category:'quest', name:'The Crooked Trail',                    url:'https://taintedgrail.wiki.gg/wiki/The_Crooked_Trail',                    note:'' },
  { section:'act2', category:'quest', name:'The Crumble',                          url:'https://taintedgrail.wiki.gg/wiki/The_Crumble',                          note:'Quest giver: Heiko' },
  { section:'act2', category:'quest', name:'The Heart that Defies',                url:'https://taintedgrail.wiki.gg/wiki/The_Heart_That_Defies',                note:'' },
  { section:'act2', category:'quest', name:'The Lenses and Eye of the Sage',       url:'https://taintedgrail.wiki.gg/wiki/The_Lenses_And_Eye_Of_The_Sage',       note:'' },
  { section:'act2', category:'quest', name:'The Price of Healing',                 url:'https://taintedgrail.wiki.gg/wiki/The_Price_Of_Healing',                 note:'' },
  { section:'act2', category:'quest', name:'Throne of the Depths',                 url:'https://taintedgrail.wiki.gg/wiki/Throne_Of_The_Depths',                 note:'Abyss of Sagremor / Sagremor Castle' },

/* ── ACT 2 — LOCATIONS ─────────────────────────────────── */
  { section:'act2', category:'location', name:'Cuanacht Main Square',              url:'https://taintedgrail.wiki.gg/wiki/Cuanacht_Main_Square',                 note:'Main hub city of Act 2' },
  { section:'act2', category:'location', name:'Farmlands',                         url:'https://taintedgrail.wiki.gg/wiki/Farmlands',                            note:'' },
  { section:'act2', category:'location', name:'Abyss of Sagremor',                 url:'https://taintedgrail.wiki.gg/wiki/Abyss_of_Sagremor',                   note:'Major dungeon — Throne of the Depths quest' },
  { section:'act2', category:'location', name:'Sagremor Castle',                   url:'https://taintedgrail.wiki.gg/wiki/Sagremor_Castle',                      note:"Queen Sagremor boss — Royal Gown drop" },
  { section:'act2', category:'location', name:'Derelict Amphitheater',             url:'https://taintedgrail.wiki.gg/wiki/Derelict_Amphitheater',                note:'' },
  { section:'act2', category:'location', name:"Corrupted Temple Ruins",            url:'https://taintedgrail.wiki.gg/wiki/Corrupted_Temple_Ruins',               note:'Spellgorger wand on altar; Wings of the Oracle in boss room' },
  { section:'act2', category:'location', name:"Gates of Knowledge / Orrin's Tower",url:'https://taintedgrail.wiki.gg/wiki/Cuanacht',                            note:"Crucible Wand in basement chest; Servant's Rod drop from Orrin's Servant" },
  { section:'act2', category:'location', name:'Haunted Well',                      url:'https://taintedgrail.wiki.gg/wiki/Cuanacht',                             note:'Unstable Conduit in Nuckelavee room (north wall pouch)' },
  { section:'act2', category:'location', name:"Cuanacht — Delia's Workshop",       url:"https://taintedgrail.wiki.gg/wiki/Cuanacht_-_Delia%27s_Workshop",        note:'Crafting/upgrade NPC' },
  { section:'act2', category:'location', name:"Vrell's Bookstore",                 url:"https://taintedgrail.wiki.gg/wiki/Vrell%27s_Bookstore",                  note:'Spell tomes merchant' },
  { section:'act2', category:'location', name:"Maggot's Hut",                      url:"https://taintedgrail.wiki.gg/wiki/Maggot%27s_Hut",                       note:'' },
  { section:'act2', category:'location', name:'Cuanacht — Druidic Shrines',        url:'https://taintedgrail.wiki.gg/wiki/Cuanacht_-_Druidic_Shrines',           note:'' },

/* ── ACT 2 — WEAPONS ───────────────────────────────────── */
  { section:'act2', category:'weapon', name:'Unstable Conduit',                    url:'https://taintedgrail.wiki.gg/wiki/Unstable_Conduit',                     note:'T4 — Haunted Well: pouch on north wall of Nuckelavee room (req 5 SPI)' },
  { section:'act2', category:'weapon', name:'Wand of Chain Lightning',             url:'https://taintedgrail.wiki.gg/wiki/Wand_Of_Chain_Lightning',              note:'T4 — Quest reward from Stink and Burn (side with Karla); req 6 SPI — Stun effect' },
  { section:'act2', category:'weapon', name:"Servant's Rod",                       url:"https://taintedgrail.wiki.gg/wiki/Servant%27s_Rod",                      note:"Drop from Orrin's Servant at Gates of Knowledge (req 8 SPI / 8 Practicality)" },
  { section:'act2', category:'weapon', name:'Spellgorger',                         url:'https://taintedgrail.wiki.gg/wiki/Spellgorger',                          note:'T4 — Corrupted Temple Ruins: ground in front of altar atop highest tower (elevator); merchant Cuinn Cinnamonsage (req 8 SPI)' },
  { section:'act2', category:'weapon', name:"Claire's Pen",                        url:"https://taintedgrail.wiki.gg/wiki/Claire%27s_Pen",                       note:'Looted from Claire in Sagremor Castle during Throne of the Depths (kill King branch or Rumpolt\'s Revenge on Claire). Req 15 SPI.' },
  { section:'act2', category:'weapon', name:'Crucible Wand',                       url:'https://taintedgrail.wiki.gg/wiki/Crucible_Wand',                        note:"Orrin's Tower basement chest; chest after 3rd Giant in King's Threat (transforms permanently on first kill). Req 10 SPI / 5 END." },
  { section:'act2', category:'weapon', name:'Crucible Wand (Transformed)',         url:'https://taintedgrail.wiki.gg/wiki/Crucible_Wand_(Transformed)',          note:'Upgraded form of Crucible Wand after first kill' },
  { section:'act2', category:'weapon', name:'Sunfire Shortsword',                  url:'https://taintedgrail.wiki.gg/wiki/Sunfire_Shortsword',                   note:'Battlemage 1H sword — Heavy Attacks cost 20 Mana and shoot a piercing wave (req 4 STR / 3 DEX / 4 SPI / 3 PER)' },

/* ── ACT 2 — ARMOR ──────────────────────────────────────── */
  { section:'act2', category:'armor', name:'Royal Gown',                           url:'https://taintedgrail.wiki.gg/wiki/Royal_Gown',                           note:'+20% Spell Power, +5% Magic Crit — Drop from Queen Sagremor at Sagremor Castle (req 15 SPI / 5 END)' },
  { section:'act2', category:'armor', name:"The Queen's Crown",                    url:"https://taintedgrail.wiki.gg/wiki/The_Queen%27s_Crown",                  note:'+15% Spell Power, +7% Magic Crit — Royal Queen Set' },
  { section:'act2', category:'armor', name:"Paladin's Helmet",                     url:"https://taintedgrail.wiki.gg/wiki/Paladin%27s_Helmet",                   note:'+1 Mana Regen' },
  { section:'act2', category:'armor', name:"Paladin's Breastplate",                url:"https://taintedgrail.wiki.gg/wiki/Paladin%27s_Breastplate",              note:'+20% Mana Shield' },
  { section:'act2', category:'armor', name:"Paladin's Gauntlets",                  url:"https://taintedgrail.wiki.gg/wiki/Paladin%27s_Gauntlets",                note:'+7 Max Mana' },
  { section:'act2', category:'cape', name:'Wings of the Oracle',                   url:'https://taintedgrail.wiki.gg/wiki/Wings_Of_The_Oracle',                  note:'Ash pile of Frithir in Singworm boss room, Corrupted Temple Ruins (req 11 SPI / 5 PER) — Corrupted Oracle Set' },

/* ── ACT 2 — RINGS & AMULETS ────────────────────────────── */
  { section:'act2', category:'ring', name:'Mana Ring',                             url:'https://taintedgrail.wiki.gg/wiki/Mana_Ring',                            note:'+25 Max Mana' },
  { section:'act2', category:'ring', name:'Driftglass',                            url:'https://taintedgrail.wiki.gg/wiki/Driftglass',                           note:'Mana increases progressively during combat, up to +50%' },
  { section:'act2', category:'ring', name:'Spellrush Ring',                        url:'https://taintedgrail.wiki.gg/wiki/Spellrush_Ring',                       note:'Consecutive hit Mana regen scaling' },
  { section:'act2', category:'ring', name:'Tempest Alliance',                      url:'https://taintedgrail.wiki.gg/wiki/Tempest_Alliance',                     note:'Mana Shield scales with Perception' },
  { section:'act2', category:'amulet', name:"Amulet of the Waning Moon",           url:'https://taintedgrail.wiki.gg/wiki/Amulet_Of_The_Waning_Moon',           note:'Spell power, critical damage and mana boost' },
  { section:'act2', category:'amulet', name:"Drowned Lantern",                     url:'https://taintedgrail.wiki.gg/wiki/Drowned_Lantern',                      note:'+25% Spell Power' },
  { section:'act2', category:'amulet', name:"Pendant of Endless Study",            url:'https://taintedgrail.wiki.gg/wiki/Pendant_Of_Endless_Study',             note:'Scaling spell power boost' },
  { section:'act2', category:'amulet', name:"The Horned Warden's Amulet",          url:"https://taintedgrail.wiki.gg/wiki/The_Horned_Warden%27s_Amulet",        note:'Spell power, critical and mana enhancement' },

/* ── ACT 3 — SIDE QUESTS ───────────────────────────────── */
  { section:'act3', category:'quest', name:'A Crow Left of a Murder: Part 3',      url:'https://taintedgrailfoa.wiki.fextralife.com/A+Crow+Left+of+A+Murder+Part+3', note:'' },
  { section:'act3', category:'quest', name:'Ascension',                            url:'https://taintedgrailfoa.wiki.fextralife.com/Ascension',                      note:'' },
  { section:'act3', category:'quest', name:'Bring Home My Heart',                  url:'https://taintedgrailfoa.wiki.fextralife.com/Bring+Home+My+Heart',            note:'' },
  { section:'act3', category:'quest', name:'Conquered Scars',                      url:'https://taintedgrailfoa.wiki.fextralife.com/Conquered+Scars',                note:'' },
  { section:'act3', category:'quest', name:'Condolences',                          url:'https://taintedgrailfoa.wiki.fextralife.com/Condolences',                    note:'Misc quest — Volker Village' },
  { section:'act3', category:'quest', name:'Doubt is a Lonely Place',              url:'https://taintedgrailfoa.wiki.fextralife.com/Doubt+is+a+Lonely+Place',        note:'' },
  { section:'act3', category:'quest', name:'Easy Prey',                            url:'https://taintedgrailfoa.wiki.fextralife.com/Easy+Prey',                      note:'' },
  { section:'act3', category:'quest', name:'Enter the Void',                       url:'https://taintedgrailfoa.wiki.fextralife.com/Enter+the+Void',                 note:'' },
  { section:'act3', category:'quest', name:'Extinction of the Weak',               url:'https://taintedgrailfoa.wiki.fextralife.com/Extinction+of+the+Weak',         note:'' },
  { section:'act3', category:'quest', name:'Flight Delayed',                       url:'https://taintedgrailfoa.wiki.fextralife.com/Flight+Delayed',                 note:"Reward: Defiler's Spark wand" },
  { section:'act3', category:'quest', name:'Follow Her Path',                      url:'https://taintedgrailfoa.wiki.fextralife.com/Follow+Her+Path',                note:'' },
  { section:'act3', category:'quest', name:'Forge Extinguished',                   url:'https://taintedgrailfoa.wiki.fextralife.com/Forge+Extinguished',             note:'' },
  { section:'act3', category:'quest', name:"God's Cure",                           url:'https://taintedgrailfoa.wiki.fextralife.com/God%27s+Cure',                   note:'' },
  { section:'act3', category:'quest', name:'Heart Turns to Stone',                 url:'https://taintedgrailfoa.wiki.fextralife.com/Heart+Turns+to+Stone',           note:'' },
  { section:'act3', category:'quest', name:'Immoral and Divine',                   url:'https://taintedgrailfoa.wiki.fextralife.com/Immoral+and+Divine',             note:'' },
  { section:'act3', category:'quest', name:'Light Reading',                        url:'https://taintedgrailfoa.wiki.fextralife.com/Light+Reading',                  note:'' },
  { section:'act3', category:'quest', name:'Mad Men',                              url:'https://taintedgrailfoa.wiki.fextralife.com/Mad+Men',                        note:'Misc quest — Volker Village' },
  { section:'act3', category:'quest', name:'Misgivings',                           url:'https://taintedgrailfoa.wiki.fextralife.com/Misgivings',                     note:'' },
  { section:'act3', category:'quest', name:'Omen in Flesh',                        url:'https://taintedgrailfoa.wiki.fextralife.com/Omen+in+Flesh',                  note:'' },
  { section:'act3', category:'quest', name:'People Are Strange',                   url:'https://taintedgrailfoa.wiki.fextralife.com/People+Are+Strange',             note:'' },
  { section:'act3', category:'quest', name:'Rise the Mountain Face the Storm',     url:'https://taintedgrailfoa.wiki.fextralife.com/Rise+the+Mountain+Face+the+Storm', note:'' },
  { section:'act3', category:'quest', name:'Shattered Pride',                      url:'https://taintedgrailfoa.wiki.fextralife.com/Shattered+Pride',                note:'' },
  { section:'act3', category:'quest', name:'The Baneful Choir',                    url:'https://taintedgrailfoa.wiki.fextralife.com/The+Baneful+Choir',              note:'' },
  { section:'act3', category:'quest', name:'The Breach',                           url:'https://taintedgrailfoa.wiki.fextralife.com/The+Breach',                     note:'' },
  { section:'act3', category:'quest', name:'The First Step of Many',               url:'https://taintedgrailfoa.wiki.fextralife.com/The+First+Step+of+Many',         note:'' },
  { section:'act3', category:'quest', name:'The Forked Path',                      url:'https://taintedgrailfoa.wiki.fextralife.com/The+Forked+Path',                note:'' },
  { section:'act3', category:'quest', name:'The Sleep that Never Comes',           url:'https://taintedgrailfoa.wiki.fextralife.com/The+Sleep+that+Never+Comes',     note:'' },
  { section:'act3', category:'quest', name:'The Trial',                            url:'https://taintedgrailfoa.wiki.fextralife.com/The+Trial',                      note:'' },
  { section:'act3', category:'quest', name:'When Gods Speak',                      url:'https://taintedgrailfoa.wiki.fextralife.com/When+Gods+Speak',                note:'' },

/* ── ACT 3 — LOCATIONS ─────────────────────────────────── */
  { section:'act3', category:'location', name:'Forlorn Swords (region)',           url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                       note:'Act 3 main region' },
  { section:'act3', category:'location', name:'The Capital',                       url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'Major city in Act 3' },
  { section:'act3', category:'location', name:'Forlorn Swords Northern Gate',      url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Gunnvaldr Stronghold',              url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Gunnvaldr Village',                 url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Lake of the Primordial Beast',      url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Mountain Stronghold',               url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:"Rul'okull",                         url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Seat of the Elders',                url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                       note:'Ylvren the Awakened boss — Twincast Twig wand drop' },
  { section:'act3', category:'location', name:'Sveinn Village',                    url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Theud Village',                     url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                       note:'Main hub of Act 3; Spellslinger\'s Jacket body nearby' },
  { section:'act3', category:'location', name:'Tomb of Sir Galahad',               url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                       note:'Font of Recovery in final fight room' },
  { section:'act3', category:'location', name:'Ulfr Village',                      url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'' },
  { section:'act3', category:'location', name:'Volker Village',                    url:'https://taintedgrailfoa.wiki.fextralife.com/Forlorn+Swords',             note:'Misc quests: Condolences, Mad Men' },
  { section:'act3', category:'location', name:'Forlorn Swords — Druidic Shrines',  url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                       note:"4th interaction gives Archdruid's Amulet" },
  { section:'act3', category:'location', name:'Forlorn Swords — Stagfather Shrines',url:'https://taintedgrail.wiki.gg/wiki/Forlorn_Swords',                     note:'' },

/* ── ACT 3 — WEAPONS ───────────────────────────────────── */
  { section:'act3', category:'weapon', name:'Cinderheart',                         url:'https://taintedgrail.wiki.gg/wiki/Cinderheart',                          note:'Burn effect — Dropped by Ulloriaq after The Empty House quest (req 11 SPI)' },
  { section:'act3', category:'weapon', name:"Defiler's Spark",                     url:"https://taintedgrail.wiki.gg/wiki/Defiler%27s_Spark",                    note:'T5 Immaculate — Quest reward Flight Delayed (The Dreaming); enemy loot from Fallow (req 10 SPI)' },
  { section:'act3', category:'weapon', name:'Font of Recovery',                    url:'https://taintedgrail.wiki.gg/wiki/Font_Of_Recovery',                     note:'Chest in final fight room at Tomb of Sir Galahad (req 10 SPI)' },
  { section:'act3', category:'weapon', name:'Twincast Twig',                       url:'https://taintedgrail.wiki.gg/wiki/Twincast_Twig',                        note:'T5 Immaculate — Drop from Ylvren the Awakened at Seat of the Elders (req 10 SPI)' },
  { section:'act3', category:'weapon', name:"Remor Shaman's Staff",                url:"https://taintedgrail.wiki.gg/wiki/Remor_Shaman%27s_Staff",               note:'req 6 DEX / 12 SPI / 3 Practicality — location WIP on wiki' },

/* ── ACT 3 — ARMOR ──────────────────────────────────────── */
  { section:'act3', category:'armor', name:"Spellslinger's Jacket (Act 3)",        url:"https://taintedgrail.wiki.gg/wiki/Spellslinger%27s_Jacket",              note:'+30% Spell Power — Body near Theud Village' },
  { section:'act3', category:'cape', name:"Theud Mystic's Totem",                  url:"https://taintedgrail.wiki.gg/wiki/Theud_Mystic%27s_Totem",               note:'Drop from Ylvren the Awakened (Seat of the Elders) or Fallow (Forlorn Swords)' },

/* ── ACT 3 — RINGS & AMULETS ────────────────────────────── */
  { section:'act3', category:'ring', name:'Theud Clan Ring',                       url:'https://taintedgrail.wiki.gg/wiki/Theud_Clan_Ring',                      note:'+7% Spell Power' },
  { section:'act3', category:'ring', name:"Tide's Rest",                           url:"https://taintedgrail.wiki.gg/wiki/Tide%27s_Rest",                        note:'Conditional mana regen boost (high mana)' },
  { section:'act3', category:'ring', name:"Tide's Rise",                           url:"https://taintedgrail.wiki.gg/wiki/Tide%27s_Rise",                        note:'Conditional mana regen enhancement (low mana)' },
  { section:'act3', category:'amulet', name:"Archdruid's Amulet",                  url:"https://taintedgrail.wiki.gg/wiki/Archdruid%27s_Amulet",                 note:'Spell power, critical damage, mana enhancement — Forlorn Swords Druidic Shrines (4th interaction)' },

/* ── DLC 1: Bonus Content #1 — Armor Sets ─────────────── */
/* Each set is unlocked by completing a specific in-game achievement/quest */
  { section:'dlc1', category:'armor', name:'Fore-Dweller Set',                     url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Unlock: Complete the "I See A Darkness" side quest (Act 1)' },
  { section:'dlc1', category:'armor', name:'Champion Set',                          url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Unlock: Defeat the Wyrdstalker boss' },
  { section:'dlc1', category:'armor', name:'Harbinger Set',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Unlock: Complete the "Thing On The Doorstep" quest' },
  { section:'dlc1', category:'armor', name:'Weaver Set',                            url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Unlock: Resolve the mysterious encounters with the Weaver' },
  { section:'dlc1', category:'armor', name:'Unhallowed Divinity Set',               url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Unlock: Complete the "Menhir Rites" quest (Act 2 main quest)' },

/* ── DLC 2: Bonus Content #2 — Blacksmith Weapons ─────── */
/* 21 new weapons sold by 4 blacksmiths, or found as Unidentified loot during Wyrdnight */

/* Beor — Cuanacht, Act 2 (also sells Exquisite Unidentified Items) */
  { section:'dlc2', category:'weapon', name:'Crooked Scythe',                       url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — 10% chance to deal 500% damage per hit; Critical Hits deal no Bonus Damage' },
  { section:'dlc2', category:'weapon', name:'Steel Dagger',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — +10% Critical Damage; deals 50% of your Crit Damage as bonus damage; never Critically Hits' },
  { section:'dlc2', category:'weapon', name:'Crownbreaker',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — Heavy and Critical Hits have 20% chance to Stun' },
  { section:'dlc2', category:'weapon', name:'Briar Star',                           url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — Attacks have 10% chance to Break Armor for 10s' },
  { section:'dlc2', category:'weapon', name:'Star Catcher',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — Critical Hits have 50% chance to call a fallen star: 200% damage in 5m radius after 3s delay' },
  { section:'dlc2', category:'weapon', name:'Vanguard Shield',                      url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Beor (Cuanacht) — +10% Physical Damage, +10 Max Stamina' },

/* H\'jarn — Forlorn Swords, Act 3 (also sells Immaculate Unidentified Items) */
  { section:'dlc2', category:'weapon', name:'Wayward Edge',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"H'jarn (Forlorn Swords) — Each enemy within 20m increases Attack Speed by 10%" },
  { section:'dlc2', category:'weapon', name:'The Final Cut',                        url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"H'jarn (Forlorn Swords) — 33% chance to instantly kill an enemy below 33% Health" },
  { section:'dlc2', category:'weapon', name:'Flesh-Ripper',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"H'jarn (Forlorn Swords) — Inflicts a large amount of Poison on hit" },
  { section:'dlc2', category:'weapon', name:'Shield of the White Wyrm',             url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"H'jarn (Forlorn Swords) — Burns the enemy when successfully parried" },
  { section:'dlc2', category:'weapon', name:'Radiant Shield',                       url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"H'jarn (Forlorn Swords) — First Parry every 15s: +0.5s Parry Window. Successful Parries: +30% Crit Damage for 5s" },

/* Flaithri — Forlorn Swords, Act 3 (also sells Immaculate Unidentified Items) */
  { section:'dlc2', category:'weapon', name:'The Cold Sun',                         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — Dealing damage gives Frenzy stacks (up to 50, 10s): each stack +2% Atk Speed, +1% Crit Chance, -2% Incoming Healing. Losing Frenzy = Overexerted 6s.' },
  { section:'dlc2', category:'weapon', name:'Culling Blade',                        url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — 33% chance to instantly kill an enemy below 33% Health' },
  { section:'dlc2', category:'weapon', name:'Penance',                              url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — +100% Critical Damage, -33% Max Health' },
  { section:'dlc2', category:'weapon', name:'Thornreach',                           url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — Inflicts a large amount of Bleed on hit' },
  { section:'dlc2', category:'weapon', name:'Veinpiercer',                          url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — Critical Hits apply 3 Stacks of Bleed; -50% enemy Stamina Regen for 4s' },
  { section:'dlc2', category:'weapon', name:"Paragon's Guard",                      url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:'Flaithri (Forlorn Swords) — Blocking regenerates 50% of blocked damage as Mana [MAGE]' },

/* Stron\'ner — Forlorn Swords, Act 3 (also sells Immaculate Unidentified Items) */
  { section:'dlc2', category:'weapon', name:'Winged Battle Axe',                    url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Stron'ner (Forlorn Swords) — Critical Hits restore 50 Stamina; +5% Critical Chance" },
  { section:'dlc2', category:'weapon', name:'Moonring Staff',                       url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Stron'ner (Forlorn Swords) — +20% Stamina Regen; +3% Physical Damage per Spirituality point [MAGE/BATTLEMAGE]" },
  { section:'dlc2', category:'weapon', name:'Isleward Spear',                       url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Stron'ner (Forlorn Swords) — Each successful Parry inflicts 50% of this weapon's damage" },
  { section:'dlc2', category:'weapon', name:'Crescent Halberd',                     url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Stron'ner (Forlorn Swords) — Critical Hits have 50% chance to call a fallen star: 400% damage in 5m radius after 5s delay" },

/* ── DLC 3: Merlin's Tomb ──────────────────────────────── */
/* Endgame dungeon in Forlorn Swords — for level ~75 characters */
/* Released April 2, 2026. Wiki coverage is still being written. */
  { section:'dlc3', category:'location', name:"Merlin's Tomb (dungeon)",            url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Endgame dungeon in Forlorn Swords. Access requires collecting all fragments of the King's Soul (complete all Tombs of the Knights of the Round Table)." },
  { section:'dlc3', category:'quest',    name:'Keeper of the Barrow',               url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Mini-boss guarding the entrance to Merlin's Tomb — a power-check fight" },
  { section:'dlc3', category:'quest',    name:'Tainted Merlin (final boss)',         url:'https://taintedgrailfoa.wiki.fextralife.com/DLC',                        note:"Final boss of Merlin's Tomb — Avalon's greatest mage, now corrupted by Wyrdness. Drops unique Tainted epic items." },

/* ── DLC 4: Sanctuary of Sarras ────────────────────────── */
  { section:'dlc4', category:'location', name:'Sanctuary of Sarras (region)',      url:'https://taintedgrail.wiki.gg/wiki/Sanctuary_Of_Sarras',                  note:'Accessed through Mysterious Chapel — The Descent quest' },
  { section:'dlc4', category:'location', name:'Sir Lohengrin (NPC)',               url:'https://taintedgrail.wiki.gg/wiki/Sir_Lohengrin',                        note:'Key NPC in Sanctuary of Sarras' },
  { section:'dlc4', category:'location', name:'Salt-Jaw (Merchant)',               url:'https://taintedgrail.wiki.gg/wiki/Salt-Jaw',                             note:'DLC merchant' },
  { section:'dlc4', category:'weapon', name:'Abyssal Pact',                        url:'https://taintedgrail.wiki.gg/wiki/Abyssal_Pact',                         note:'DLC wand (req 9 SPI)' },
  { section:'dlc4', category:'weapon', name:'Censer of the Deep',                  url:'https://taintedgrail.wiki.gg/wiki/Censer_Of_The_Deep',                   note:'DLC wand (req 9 SPI)' },
  { section:'dlc4', category:'weapon', name:'Chorus of the Deep',                  url:'https://taintedgrail.wiki.gg/wiki/Chorus_Of_The_Deep',                   note:'DLC wand — Looted from NPC Josephus at end of SoS questline (choose not to break the seal). Req 10 SPI.' },
  { section:'dlc4', category:'cape', name:'Eldritch Liturgy Veil',                 url:'https://taintedgrail.wiki.gg/wiki/Eldritch_Liturgy_Veil',                note:'DLC back slot — Critical Hit bonus' },

/* ── SPELLS — Projectile ───────────────────────────────── */
  { section:'spells', category:'spell', name:'Blazing Orb',                        url:'https://taintedgrail.wiki.gg/wiki/Blazing_Orb',                          note:'Medium Burning projectile' },
  { section:'spells', category:'spell', name:'Burning Ember',                      url:'https://taintedgrail.wiki.gg/wiki/Burning_Ember',                        note:'Small Burning projectile' },
  { section:'spells', category:'spell', name:'Caustic Wrath',                      url:'https://taintedgrail.wiki.gg/wiki/Caustic_Wrath',                        note:'Large Poison projectile' },
  { section:'spells', category:'spell', name:'Crashing Wave',                      url:'https://taintedgrail.wiki.gg/wiki/Crashing_Wave',                        note:'Large Wet projectile' },
  { section:'spells', category:'spell', name:'Frost Needle',                       url:'https://taintedgrail.wiki.gg/wiki/Frost_Needle',                         note:'Medium Chilling projectile' },
  { section:'spells', category:'spell', name:'Hailstone',                          url:'https://taintedgrail.wiki.gg/wiki/Hailstone',                            note:'Small Chilling projectile' },
  { section:'spells', category:'spell', name:'Hailstorm',                          url:'https://taintedgrail.wiki.gg/wiki/Hailstorm',                            note:'Large Chilling projectile' },
  { section:'spells', category:'spell', name:"Merlin's Thorn",                     url:"https://taintedgrail.wiki.gg/wiki/Merlin%27s_Thorn",                    note:'Single homing projectile; HC charges multiple shots' },
  { section:'spells', category:'spell', name:'Poison Spray',                       url:'https://taintedgrail.wiki.gg/wiki/Poison_Spray',                         note:'Shoots 3 Poisoning projectiles' },
  { section:'spells', category:'spell', name:'Scorching Blaze',                    url:'https://taintedgrail.wiki.gg/wiki/Scorching_Blaze',                      note:'Large Burning projectile that explodes; HC becomes homing' },
  { section:'spells', category:'spell', name:'Searing Cinder',                     url:'https://taintedgrail.wiki.gg/wiki/Searing_Cinder',                       note:'Massive Burning ball of fire' },
  { section:'spells', category:'spell', name:'Toxic Dart',                         url:'https://taintedgrail.wiki.gg/wiki/Toxic_Dart',                           note:'Medium Poison projectile' },
  { section:'spells', category:'spell', name:'Venom Flick',                        url:'https://taintedgrail.wiki.gg/wiki/Venom_Flick',                          note:'Small Poison projectile' },
  { section:'spells', category:'spell', name:'Water Droplet',                      url:'https://taintedgrail.wiki.gg/wiki/Water_Droplet',                        note:'Medium Wet projectile' },
  { section:'spells', category:'spell', name:"Winter's Crone's Wrath",             url:"https://taintedgrail.wiki.gg/wiki/Winter%27s_Crone%27s_Wrath",           note:'Spread of 5 Chilling projectiles' },

/* ── SPELLS — Ray ──────────────────────────────────────── */
  { section:'spells', category:'spell', name:'Crippling Bolt',                     url:'https://taintedgrail.wiki.gg/wiki/Crippling_Bolt',                       note:'-20% enemy damage for 30s' },
  { section:'spells', category:'spell', name:'Flickerbolt',                        url:'https://taintedgrail.wiki.gg/wiki/Flickerbolt',                          note:'Small lightning shock' },
  { section:'spells', category:'spell', name:'Severing Ray',                       url:'https://taintedgrail.wiki.gg/wiki/Severing_Ray',                         note:'Single powerful ray' },
  { section:'spells', category:'spell', name:'Soul Salvage',                       url:'https://taintedgrail.wiki.gg/wiki/Soul_Salvage',                         note:'Removes targeted Summon; restores health based on its HP' },
  { section:'spells', category:'spell', name:'Stormpiercer',                       url:'https://taintedgrail.wiki.gg/wiki/Stormpiercer',                         note:'Massive lightning shock — chains to up to 6 enemies' },
  { section:'spells', category:'spell', name:'Thunder Lash',                       url:'https://taintedgrail.wiki.gg/wiki/Thunder_Lash',                         note:'Medium lightning shock' },
  { section:'spells', category:'spell', name:'Volatile Summon',                    url:'https://taintedgrail.wiki.gg/wiki/Volatile_Summon',                      note:'Explodes targeted Summon for up to 80% of its Max HP as damage' },
  { section:'spells', category:'spell', name:'Weightbound',                        url:'https://taintedgrail.wiki.gg/wiki/Weightbound',                          note:'Increases enemy gravity for 3s, Slowing it' },

/* ── SPELLS — Area of Effect ───────────────────────────── */
  { section:'spells', category:'spell', name:"Abhartach's Calling",                url:"https://taintedgrail.wiki.gg/wiki/Abhartach%27s_Calling",                note:'Explodes a random nearby corpse — deals Damage and applies Bleed' },
  { section:'spells', category:'spell', name:'Flame Torrent',                      url:'https://taintedgrail.wiki.gg/wiki/Flame_Torrent',                        note:'Blasts all enemies in melee range' },
  { section:'spells', category:'spell', name:'Petrify',                            url:'https://taintedgrail.wiki.gg/wiki/Petrify',                              note:'Large wave of stones; consumes critical hits' },
  { section:'spells', category:'spell', name:'Scorching Pathway',                  url:'https://taintedgrail.wiki.gg/wiki/Scorching_Pathway',                    note:'Horizontal Burning wave of fire' },
  { section:'spells', category:'spell', name:'Thunderstorm',                       url:'https://taintedgrail.wiki.gg/wiki/Thunderstorm',                         note:'Calls down lightning strikes on designated areas' },
  { section:'spells', category:'spell', name:'Thunderstrike',                      url:'https://taintedgrail.wiki.gg/wiki/Thunderstrike',                        note:'Zaps enemies in close range' },
  { section:'spells', category:'spell', name:'Vinelash',                           url:'https://taintedgrail.wiki.gg/wiki/Vinelash',                             note:'Poisonous vines — root/immobilize' },

/* ── SPELLS — Trap ─────────────────────────────────────── */
  { section:'spells', category:'spell', name:'Fire Rune',                          url:'https://taintedgrail.wiki.gg/wiki/Fire_Rune',                            note:'Creates a small Rune that explodes with Burning fire' },

/* ── SPELLS — Healing ──────────────────────────────────── */
  { section:'spells', category:'spell', name:'Blood Transfusion',                  url:'https://taintedgrail.wiki.gg/wiki/Blood_Transfusion',                    note:'Continuously drains health from target, healing you' },
  { section:'spells', category:'spell', name:'Divine Grace',                       url:'https://taintedgrail.wiki.gg/wiki/Divine_Grace',                         note:'Slow heal over time; prolonged channeling increases healing up to 250% over 4s' },
  { section:'spells', category:'spell', name:'Life Transfusion',                   url:'https://taintedgrail.wiki.gg/wiki/Life_Transfusion',                     note:'Continuously drains health from target, healing you' },
  { section:'spells', category:'spell', name:"Mother's Embrace",                   url:"https://taintedgrail.wiki.gg/wiki/Mother%27s_Embrace",                   note:'Slow heal over time; channeled' },
  { section:'spells', category:'spell', name:"Nature's Caress",                    url:"https://taintedgrail.wiki.gg/wiki/Nature%27s_Caress",                    note:'Low-cost slow heal; 150% scaling potential' },

/* ── SPELLS — Buff / Protective ────────────────────────── */
  { section:'spells', category:'spell', name:'Absorption',                         url:'https://taintedgrail.wiki.gg/wiki/Absorption',                           note:'Grants 25% Mana Shield for 20s' },
  { section:'spells', category:'spell', name:'Arcane Aegis',                       url:'https://taintedgrail.wiki.gg/wiki/Arcane_Aegis',                         note:'Magical shield for 120s — fully negates next damage received' },
  { section:'spells', category:'spell', name:'Calm Animals',                       url:'https://taintedgrail.wiki.gg/wiki/Calm_Animals',                         note:'Calms a targeted animal, making it neutral to you' },
  { section:'spells', category:'spell', name:'Impenetrable Shield',                url:'https://taintedgrail.wiki.gg/wiki/Impenetrable_Shield',                  note:'Magical shield — fully negates next damage' },
  { section:'spells', category:'spell', name:'Mystic Ward',                        url:'https://taintedgrail.wiki.gg/wiki/Mystic_Ward',                          note:'Magical shield for 120s — fully negates next damage' },
  { section:'spells', category:'spell', name:'Stone Skin',                         url:'https://taintedgrail.wiki.gg/wiki/Stone_Skin',                           note:'Barrier negating 35% incoming damage for 30s' },

/* ── SPELLS — Summoning ────────────────────────────────── */
  { section:'spells', category:'spell', name:'Call of the Depths',                 url:'https://taintedgrail.wiki.gg/wiki/Call_Of_The_Depths',                   note:'Summons a drowned sailor' },
  { section:'spells', category:'spell', name:'Ghost of Broc Meala',                url:'https://taintedgrail.wiki.gg/wiki/Ghost_Of_Broc_Meala',                  note:'Summons the Ghost of Broc Meala' },
  { section:'spells', category:'spell', name:"Rumpolt's Revenge",                  url:"https://taintedgrail.wiki.gg/wiki/Rumpolt%27s_Revenge",                  note:'Channeled — slowly turns target into cheese' },
  { section:'spells', category:'spell', name:'Sea Bite',                           url:'https://taintedgrail.wiki.gg/wiki/Sea_Bite',                             note:'Summons a tadpole (Sanctuary of Sarras DLC)' },
  { section:'spells', category:'spell', name:'Shoal Lancer',                       url:'https://taintedgrail.wiki.gg/wiki/Shoal_Lancer',                         note:'Summons a finbled (Sanctuary of Sarras DLC)' },
  { section:'spells', category:'spell', name:'Skeleton Army',                      url:'https://taintedgrail.wiki.gg/wiki/Skeleton_Army',                        note:'Summons a skeleton' },
  { section:'spells', category:'spell', name:'Skeleton Knight',                    url:'https://taintedgrail.wiki.gg/wiki/Skeleton_Knight',                      note:'Summons a Skeleton Knight' },
  { section:'spells', category:'spell', name:'Summon Battlemage',                  url:'https://taintedgrail.wiki.gg/wiki/Summon_Battlemage',                    note:'Summons a Battlemage' },
  { section:'spells', category:'spell', name:'Summon Corpse Eater',                url:'https://taintedgrail.wiki.gg/wiki/Summon_Corpse_Eater',                  note:'Summons a corpse eater' },
  { section:'spells', category:'spell', name:'Summon Crystal Crawler',             url:'https://taintedgrail.wiki.gg/wiki/Summon_Crystal_Crawler',               note:'Summons a crystal crawler' },
  { section:'spells', category:'spell', name:'Summon Grindylow',                   url:'https://taintedgrail.wiki.gg/wiki/Summon_Grindylow',                     note:'Summons a grindylow' },
  { section:'spells', category:'spell', name:'Summon Kamelot Spearman',            url:'https://taintedgrail.wiki.gg/wiki/Summon_Kamelot_Spearman',              note:'Summons a Kamelot Spearman' },
  { section:'spells', category:'spell', name:'Summon Keeper',                      url:'https://taintedgrail.wiki.gg/wiki/Summon_Keeper',                        note:'Summons a Keeper' },
  { section:'spells', category:'spell', name:'Summon Master Assassin',             url:'https://taintedgrail.wiki.gg/wiki/Summon_Master_Assassin',               note:'Summons a Master Assassin' },
  { section:'spells', category:'spell', name:'Summon Redcap',                      url:'https://taintedgrail.wiki.gg/wiki/Summon_Redcap',                        note:'Summons a redcap' },
  { section:'spells', category:'spell', name:'Summon Remor Archer',                url:'https://taintedgrail.wiki.gg/wiki/Summon_Remor_Archer',                  note:'Summons a Remor Archer' },
  { section:'spells', category:'spell', name:'Summon Remor Warrior',               url:'https://taintedgrail.wiki.gg/wiki/Summon_Remor_Warrior',                 note:'Summons a Remor Warrior' },
  { section:'spells', category:'spell', name:'Summon Sir Bertilak',                url:'https://taintedgrail.wiki.gg/wiki/Summon_Sir_Bertilak',                  note:'Summons Sir Bertilak (req 13-15 Spirituality)' },
  { section:'spells', category:'spell', name:'Summon Sir Galahad',                 url:'https://taintedgrail.wiki.gg/wiki/Summon_Sir_Galahad',                   note:'Summons Sir Galahad (req 13-15 Spirituality)' },
  { section:'spells', category:'spell', name:'Summon Sir Gawain',                  url:'https://taintedgrail.wiki.gg/wiki/Summon_Sir_Gawain',                    note:'Summons Sir Gawain (req 13-15 Spirituality)' },
  { section:'spells', category:'spell', name:'Summon Sir Vast',                    url:'https://taintedgrail.wiki.gg/wiki/Summon_Sir_Vast',                      note:'Summons Sir Vast' },
  { section:'spells', category:'spell', name:"Wolf's Call",                        url:"https://taintedgrail.wiki.gg/wiki/Wolf%27s_Call",                        note:'Summons a wolf' },

/* ── SPELLS — Cubes & Magic Items ──────────────────────── */
  { section:'spells', category:'spell', name:"Captain Lir's Revenge",              url:"https://taintedgrail.wiki.gg/wiki/Captain_Lir%27s_Revenge",              note:'Cube (req 10 END) — Shoots massive energy ball; Damage + Stun' },
  { section:'spells', category:'spell', name:'Mana Battery',                       url:'https://taintedgrail.wiki.gg/wiki/Mana_Battery',                         note:'Cube (req 5 SPI) — Consume stored Mana; +100% Mana Regen for 10s' },
  { section:'spells', category:'spell', name:'Prism of the Maelstrom',             url:'https://taintedgrail.wiki.gg/wiki/Prism_Of_The_Maelstrom',               note:'Cube (req 5 SPI) — Explosion; random elemental statuses' },
  { section:'spells', category:'spell', name:'The Arcane Reservoir',               url:'https://taintedgrail.wiki.gg/wiki/The_Arcane_Reservoir',                 note:'Cube (req 5 SPI) — Consume Mana; spells are free for 5s' },
  { section:'spells', category:'spell', name:'The Arcane Shepherd',                url:'https://taintedgrail.wiki.gg/wiki/The_Arcane_Shepherd',                  note:'Cube (req 5 SPI) — Fully heal Summons; +50% Summon Damage for 10s' },
  { section:'spells', category:'spell', name:'The Bloodseeker',                    url:'https://taintedgrail.wiki.gg/wiki/The_Bloodseeker',                      note:'Cube (req 5 SPI) — Homing high-damage projectile to single enemy' },
  { section:'spells', category:'spell', name:'The Crippling Core',                 url:'https://taintedgrail.wiki.gg/wiki/The_Crippling_Core',                   note:'Cube (req 5 SPI) — Instantly Stagger enemy 8s; +33% damage taken' },
  { section:'spells', category:'spell', name:'The Hollow Core',                    url:'https://taintedgrail.wiki.gg/wiki/The_Hollow_Core',                      note:'Cube (req 5 SPI) — Release stored Mana as damage to single enemy' },
  { section:'spells', category:'spell', name:'The Hollow Reprieve',                url:'https://taintedgrail.wiki.gg/wiki/The_Hollow_Reprieve',                  note:'Cube (req 8 SPI) — Incoming Damage -50% of your Critical Chance for 30s' },
  { section:'spells', category:'spell', name:'The Killing Stroke',                 url:'https://taintedgrail.wiki.gg/wiki/The_Killing_Stroke',                   note:'Cube (req 5 SPI) — Next attack deals +100% Damage' },
  { section:'spells', category:'spell', name:'The Pyroclast Core',                 url:'https://taintedgrail.wiki.gg/wiki/The_Pyroclast_Core',                   note:'Cube (req 5 SPI) — Burning rain of fire in an area for 12s' },
  { section:'spells', category:'spell', name:"The Reaper's Shroud",                url:"https://taintedgrail.wiki.gg/wiki/The_Reaper%27s_Shroud",                note:'Cube (req 3 SPI) — Stuns and pushes back all nearby enemies' },
  { section:'spells', category:'spell', name:'The Undying Watch',                  url:'https://taintedgrail.wiki.gg/wiki/The_Undying_Watch',                    note:'Cube (req 20 SPI) — Summon undead Kamelot Defender for 90s' },
  { section:'spells', category:'spell', name:'The Wailing Gale',                   url:'https://taintedgrail.wiki.gg/wiki/The_Wailing_Gale',                     note:'Cube (req 5 SPI) — Tornado sucking up enemies within 5m' },
  { section:'spells', category:'spell', name:'The Winter Prism',                   url:'https://taintedgrail.wiki.gg/wiki/The_Winter_Prism',                     note:'Cube (req 5 SPI) — Chilling ice spikes in area for 12s' },

/* ── SKILLS ────────────────────────────────────────────── */
  { section:'spells', category:'skill', name:'Spirituality Tree — Wands & Cubes',  url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Core mage skill subcategory — increases wand effectiveness and cube power' },
  { section:'spells', category:'skill', name:'Spirituality Tree — Summoning',      url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Summon damage, health, and duration improvements' },
  { section:'spells', category:'skill', name:'Spirituality Tree — Combat',         url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Mana management, spell combos, and combat passives' },
  { section:'spells', category:'skill', name:'Spirituality Tree — General & Buffs',url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Mana pool, regen, and general utility for mage builds' },
  { section:'spells', category:'skill', name:'Red Death Tree — Combat',            url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Unlock: complete Perinde Ac Cadaver quest (Act 2)' },
  { section:'spells', category:'skill', name:'Red Death Tree — Survival',          url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Unlock: complete Perinde Ac Cadaver quest (Act 2)' },
  { section:'spells', category:'skill', name:'Practicality Tree — Healing',        url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'Relevant for hybrid battlemage survivability' },
  { section:'spells', category:'skill', name:'Strength Tree — Last Stand',         url:'https://taintedgrail.wiki.gg/wiki/Skills',                               note:'+30% Melee Damage when below 30% Health — useful for battlemage' },

/* ── RINGS available across all acts (listed in Spells section for reference) ─── */
  { section:'spells', category:'ring', name:'Ring of Arcane Transmutation',        url:'https://taintedgrail.wiki.gg/wiki/Ring_Of_Arcane_Transmutation',         note:'Health increase with mana penalty' },
  { section:'spells', category:'ring', name:'Ring of Reduced Conjuration',         url:'https://taintedgrail.wiki.gg/wiki/Ring_Of_Reduced_Conjuration',          note:'Summon mana-blocking reduction' },

];

/* ── Assign stable IDs to all items ──────────────────────── */
(function assignIds() {
  const seen = {};
  ITEMS.forEach(item => {
    let base = item.section + '-' + item.category + '-' + item.name
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
    let id = base;
    let n = 2;
    while (seen[id]) { id = base + '-' + n++; }
    seen[id] = true;
    item.id = id;
  });
})();
