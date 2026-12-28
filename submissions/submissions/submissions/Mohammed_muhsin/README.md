# 🎄 Codemas Tree — Sleigh-the-code 3.0

**Codemas Tree** is an interactive community virtual Christmas tree web application built for **Sleigh-the-code 3.0**. Creators can code festive ornaments using standalone HTML, CSS keyframes, and inline SVG, preview them safely in an isolated sandbox, hang them directly on the shared virtual tree, inspect source code, and export/import entries as JSON.

This repository also serves as the submissions hub (`muhsin4647/sleigh-the-code-submissions`) for community 2D (`.png`) and 3D (`.glb`) tree assets.

---

## ✨ Features

### Interactive Virtual Tree (`#tree`)
- **Twilight Living Room Stage**: Full-bleed winter window backdrop with hearth glow and toggleable snowfall overlay (`SnowfallOverlay`).
- **Lighting Modes**: Cycle fairy lights between **Twinkle**, **Steady**, and **Off**.
- **Creator Labels**: Toggle on-tree creator attribution tags.
- **Rearrange Mode**: Pick up any ornament and click anywhere on the tree stage to reposition it (clamped safely to `x: 18–82%`, `y: 15–80%`).
- **Three Placement Zones**:
  - `topper` — Crown of the tree (adding a new topper moves the previous topper down to the upper boughs).
  - `tree` — Branches of the tree.
  - `ground` — Animated characters or parcels placed along the base.

### Ornament Code Studio (`SubmitStudioModal`)
- **4 Starter Templates**: *Twinkling Bauble*, *Ringing Bell*, *Bouncing Gift*, and *Blank Canvas*.
- **Live Sandboxed Preview**: Renders your HTML/CSS/SVG immediately as you edit.
- **Placement Picker**: Choose between `tree`, `topper`, or `ground`, and pick branch coordinates visually when placing on the tree.
- **Export Entry JSON**: Download your ornament as a portable `.json` file ready for sharing or Pull Requests.

### Community Gallery (`#gallery`)
- **14 Curated Seed Ornaments** across built-in vector art (`north-star`, `running-santa`, `brass-bells`, `cranberry-bauble`, `fractal-snowflake`, `nordic-sweater`, `hearth-lantern`, `candy-cane`, `striped-gift`, `gingerbread`, `snowglobe-cabin`, `origami-reindeer`, `robin-bird`, `holly-wreath`).
- **Filter, Search & Sort**: Filter by category (`All`, `Ornaments`, `Bells`, `Gifts`, `Sweaters`, `Snowflakes`, `Animations`), search by title/creator/description, and sort by **Popular** or **Newest**.
- **Likes**: Like/unlike creations with counts persisted locally.
- **JSON Import**: Import a single ornament object or an array of ornament objects directly from `.json` files via **Import JSON**.

### Ornament Inspector (`OrnamentModal`)
- Switch between **Preview** and **Code** views.
- Copy source code to clipboard.
- Download the ornament as JSON.
- Like, reposition on the tree, or delete an ornament.

### Local Persistence
- Ornaments and likes persist automatically in browser `localStorage`:
  - `codemas-tree-ornaments-v1`
  - `codemas-tree-likes-v1`
- Use **Reset Default Tree** in the footer to restore the original 14 seed ornaments.

---

## 🔒 Sandbox & Security

All custom ornament code (from the Studio or imported JSON) runs inside an isolated `<iframe sandbox="allow-scripts">` with a strict Content Security Policy:

```text
default-src 'none';
style-src 'unsafe-inline';
script-src 'unsafe-inline';
img-src data:;
font-src data:;
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.



## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
