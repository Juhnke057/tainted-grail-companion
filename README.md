# Tainted Grail Companion

A locally-hosted checklist companion app for **Tainted Grail: The Fall of Avalon**, focused on a mage/battlemage build.

> **Disclaimer:** This app was vibecoded — entirely AI-generated using [Claude Code](https://claude.ai/code) by Anthropic. The content was sourced from community wikis and may be incomplete or inaccurate. No human wrote the code.

---

## Features

- Track side quests, locations, and mage-focused loot across all acts and DLCs
- Per-section progress bars with dashboard overview
- Check off items — state persists in your browser (localStorage)
- Add your own custom items to any section
- Wiki links on every pre-populated item
- Dark Arthurian theme inspired by the game's aesthetic
- Runs fully offline — no server, no build step, no dependencies

## Coverage

| Section | Contents |
|---|---|
| Act 1 – Horns of the South | 69 side quests, 20 locations, mage loot |
| Act 2 – Cuanacht | 21 side quests, 12 locations, mage loot |
| Act 3 – Forlorn Swords | 29 side quests, locations, loot |
| DLC 1 – Bonus Content #1 | 5 armor sets with unlock conditions |
| DLC 2 – Bonus Content #2 | 21 craftable weapons across 4 blacksmiths |
| DLC 3 – Merlin's Tomb | Dungeon entry, Keeper of the Barrow, Tainted Merlin boss |
| DLC 4 – Sanctuary of Sarras | Locations + wands |
| Spells & Skills | 64+ spells by type, skill tree nodes, cross-act rings |

**Note:** Main story quests are intentionally excluded.

## Usage

1. Clone or download this repository
2. Open `index.html` directly in your browser — no server required
3. Navigate sections via the left sidebar
4. Check off items as you complete them — progress is saved automatically
5. Use the **+ Add Item** button to add your own entries to any section

## Data Sources

Content was researched from:
- [taintedgrail.wiki.gg](https://taintedgrail.wiki.gg/) — official community wiki
- [taintedgrailfoa.wiki.fextralife.com](https://taintedgrailfoa.wiki.fextralife.com/) — Fextralife wiki

Some sections (Act 3, Merlin's Tomb) have limited wiki coverage as the game and DLCs are still receiving updates. Contributions and corrections are welcome.

## Resetting Progress

Click the **Reset** button in the sidebar footer to clear all checked items. Custom items you've added will also be removed.

## File Structure

```
tainted-grail-companion/
├── index.html   — app shell, modals, sidebar
├── style.css    — dark Arthurian theme
├── data.js      — all pre-populated items and section definitions
└── app.js       — SPA logic, routing, localStorage state
```

## License

Do whatever you want with it. It's vibecoded anyway.
