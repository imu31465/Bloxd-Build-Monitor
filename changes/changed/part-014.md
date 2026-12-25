# Changed — Bundle Modifications Report (Part 014 / 134)

- **Updated at**: `2026-12-26T05:07 JST`
- **Part**: `14 / 134` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2891 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1086. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13698-L13721` → after: `L13698-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13698-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13698-L13721) · [Before (L13698-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13698-L13721)

```diff
-           return ui
-         }
- 
-         function aQ(ii) {
-           const ui = ii.toLowerCase();
-           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(ui) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(ui) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(ui) ? "explosion" : ui.length > 3 && ui.endsWith("s") && !ui.end … [truncated]
-         }
-         const AQ = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
-           MQ = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
-           bQ = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
-           JQ = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
-           wQ = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
-           BQ = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${kQ}`, "gi"),
-           pQ = /^\s*\((?:Place\s+)?P\d+\)/,
-           LQ = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
- 
- ... (8 more removed lines; see GitHub link above)
+           return rt
+         }
+ 
+         function IW(tt) {
+           const rt = tt.toLowerCase();
+           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(rt) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(rt) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(rt) ? "explosion" : rt.length > 3 && rt.endsWith("s") && !rt.end … [truncated]
+         }
+         const GW = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
+           RW = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
+           EW = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
+           tf = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
+           rf = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
+           Bf = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${sW}`, "gi"),
+           kf = /^\s*\((?:Place\s+)?P\d+\)/,
+           Sf = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 1087. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13723-L13732` → after: `L13723-L13732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13723-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13723-L13732) · [Before (L13723-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13723-L13732)

```diff
-           for (const Ri of ii.matchAll(BQ)) {
-             var Ui, ei;
-             const ii = null !== (Ui = Ri[1]) && void 0 !== Ui ? Ui : Ri[3],
-               Wi = null !== (ei = Ri[2]) && void 0 !== ei ? ei : Ri[4],
-               mi = Ri.index + Ri[0].search(/[(\-\d]/);
-             ui.some((ii => mi < ii.end && Ri.index + Ri[0].length > ii.start)) || ui.push({
-               x: Number(ii),
-               z: Number(Wi),
-               start: mi,
-               end: Ri.index + Ri[0].length,
+           for (const St of tt.matchAll(Bf)) {
+             var Bt, kt;
+             const tt = null !== (Bt = St[1]) && void 0 !== Bt ? Bt : St[3],
+               Nt = null !== (kt = St[2]) && void 0 !== kt ? kt : St[4],
+               gt = St.index + St[0].search(/[(\-\d]/);
+             rt.some((tt => gt < tt.end && St.index + St[0].length > tt.start)) || rt.push({
+               x: Number(tt),
+               z: Number(Nt),
+               start: gt,
+               end: St.index + St[0].length,
```

#### 1088. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13736` → after: `L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13736) · [Before (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13736)

```diff
-           return ui.sort(((ii, ui) => ii.start - ui.start))
+           return rt.sort(((tt, rt) => tt.start - rt.start))
```

#### 1089. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13739-L13740` → after: `L13739-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13739-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13739-L13740) · [Before (L13739-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13739-L13740)

```diff
-         function iz(ii, ui, Ui) {
-           return ii >= Ui.x && ii < Ui.x + rD && ui >= Ui.z && ui < Ui.z + rD
+         function gf(tt, rt, Bt) {
+           return tt >= Bt.x && tt < Bt.x + FU && rt >= Bt.z && rt < Bt.z + FU
```

#### 1090. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13743-L13744` → after: `L13743-L13744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13743-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13743-L13744) · [Before (L13743-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13743-L13744)

```diff
-         function uz(ii) {
-           return new Set(ii.toLowerCase().split(/[^a-z\d]+/).filter((ii => "" !== ii)).map(aQ))
+         function Lf(tt) {
+           return new Set(tt.toLowerCase().split(/[^a-z\d]+/).filter((tt => "" !== tt)).map(IW))
```

#### 1091. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13747-L13748` → after: `L13747-L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13747-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13747-L13748) · [Before (L13747-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13747-L13748)

```diff
-         function Uz(ii, ui) {
-           return ui.words.some((ui => ui.length >= 3 && !bQ.has(ui) && ii.has(ui)))
+         function Yf(tt, rt) {
+           return rt.words.some((rt => rt.length >= 3 && !EW.has(rt) && tt.has(rt)))
```

#### 1092. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13751-L13753` → after: `L13751-L13753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13751-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13751-L13753) · [Before (L13751-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13751-L13753)

```diff
-         function ez(ii, ui) {
-           const Ui = new Set(ui.flatMap((ui => "" !== ui.category && ii.has(aQ(ui.category)) ? [ui.category] : [])));
-           return 1 === Ui.size ? [...Ui][0] : null
+         function Df(tt, rt) {
+           const Bt = new Set(rt.flatMap((rt => "" !== rt.category && tt.has(IW(rt.category)) ? [rt.category] : [])));
+           return 1 === Bt.size ? [...Bt][0] : null
```

#### 1093. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13756-L13758` → after: `L13756-L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13756-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13756-L13758) · [Before (L13756-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13756-L13758)

```diff
-         function Rz(ii) {
-           const ui = "" === ii.category ? "" : ` in ${ii.category}`;
-           return null === ii.event ? `players spend time${ui}` : `\`${ii.event}\` events${ui} happen`
+         function df(tt) {
+           const rt = "" === tt.category ? "" : ` in ${tt.category}`;
+           return null === tt.event ? `players spend time${rt}` : `\`${tt.event}\` events${rt} happen`
```

#### 1094. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13761-L13762` → after: `L13761-L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13761-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13761-L13762) · [Before (L13761-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13761-L13762)

```diff
-         function Wz(ii) {
-           return `x ${ii.x} to ${ii.x+rD-1}, z ${ii.z} to ${ii.z+rD-1}`
+         function xf(tt) {
+           return `x ${tt.x} to ${tt.x+FU-1}, z ${tt.z} to ${tt.z+FU-1}`
```

#### 1095. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13764` → after: `L13764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13764) · [Before (L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13764)

```diff
-         const mz = 4e3;
+         const nf = 4e3;
```

#### 1096. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13766-L13774` → after: `L13766-L13774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13766-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13766-L13774) · [Before (L13766-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13766-L13774)

```diff
-         function lz(ii) {
-           const ui = [];
-           let Ui = 0;
-           for (const ei of ii.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
-             const Ri = ei.index + 1;
-             ui.push({
-               sentence: ii.slice(Ui, Ri),
-               start: Ui
-             }), Ui = Ri
+         function Uf(tt) {
+           const rt = [];
+           let Bt = 0;
+           for (const kt of tt.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
+             const St = kt.index + 1;
+             rt.push({
+               sentence: tt.slice(Bt, St),
+               start: Bt
+             }), Bt = St
```

#### 1097. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13776-L13779` → after: `L13776-L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13776-L13779) · [Before (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13776-L13779)

```diff
-           return Ui < ii.length && ui.push({
-             sentence: ii.slice(Ui),
-             start: Ui
-           }), ui
+           return Bt < tt.length && rt.push({
+             sentence: tt.slice(Bt),
+             start: Bt
+           }), rt
```

#### 1098. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13782-L13785` → after: `L13782-L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13782-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13782-L13785) · [Before (L13782-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13782-L13785)

```diff
-         function Gz(ii, ui, Ui) {
-           if (ii.length > mz || 0 === ui.length) return [];
-           const ei = [...ii.matchAll(/`[^`\n]*`/g)].map((ii => [ii.index, ii.index + ii[0].length])),
-             Ri = [];
+         function Mf(tt, rt, Bt) {
+           if (tt.length > nf || 0 === rt.length) return [];
+           const kt = [...tt.matchAll(/`[^`\n]*`/g)].map((tt => [tt.index, tt.index + tt[0].length])),
+             St = [];
```

#### 1099. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13787-L13788` → after: `L13787-L13788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13787-L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13787-L13788) · [Before (L13787-L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13787-L13788)

```diff
-               sentence: Wi,
-               start: mi
+               sentence: Nt,
+               start: gt
```

#### 1100. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13790-L13801` → after: `L13790-L13801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13790-L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13790-L13801) · [Before (L13790-L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13790-L13801)

```diff
-             of lz(ii)) {
-             const ii = CQ(Wi);
-             if (0 === ii.length) continue;
-             const li = uz(Wi.replace(/\[\[[^\]\n]*\]\]/g, " ")),
-               Gi = AQ.test(Wi),
-               Ii = ez(li, ui),
-               vi = mi + Wi.replace(/[\s*_]+$/, "").length;
-             for (const Si of ii) {
-               const ii = mi + Si.start;
-               if (ei.some((ui => {
-                   let [Ui, ei] = ui;
-                   return ii >= Ui && ii < ei
+             of Uf(tt)) {
+             const tt = Nf(Nt);
+             if (0 === tt.length) continue;
+             const Lt = Lf(Nt.replace(/\[\[[^\]\n]*\]\]/g, " ")),
+               Yt = GW.test(Nt),
+               Dt = Df(Lt, rt),
+               dt = gt + Nt.replace(/[\s*_]+$/, "").length;
+             for (const xt of tt) {
+               const tt = gt + xt.start;
+               if (kt.some((rt => {
+                   let [Bt, kt] = rt;
+                   return tt >= Bt && tt < kt
```

#### 1101. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13803-L13808` → after: `L13803-L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13803-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13803-L13808) · [Before (L13803-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13803-L13808)

```diff
-               const Pi = vz(Si, li, Gi && !Iz(Wi.slice(0, Si.start)), Ii, ui, Ui);
-               null !== Pi && Ri.push({
-                 claim: Pi,
-                 start: ii,
-                 end: mi + Si.end,
-                 at: vi
+               const nt = ff(xt, Lt, Yt && !Wf(Nt.slice(0, xt.start)), Dt, rt, Bt);
+               null !== nt && St.push({
+                 claim: nt,
+                 start: tt,
+                 end: gt + xt.end,
+                 at: dt
```

#### 1102. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13812` → after: `L13812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13812) · [Before (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13812)

```diff
-           return Ri
+           return St
```

#### 1103. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13815-L13817` → after: `L13815-L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13815-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13815-L13817) · [Before (L13815-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13815-L13817)

```diff
-         function Iz(ii) {
-           const ui = MQ.exec(ii);
-           return null !== ui && !AQ.test(ui[0].replace(/^\S+/, ""))
+         function Wf(tt) {
+           const rt = RW.exec(tt);
+           return null !== rt && !GW.test(rt[0].replace(/^\S+/, ""))
```

#### 1104. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13820` → after: `L13820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13820) · [Before (L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13820)

```diff
-         function vz(ii, ui, Ui, ei, Ri, Wi) {
+         function ff(tt, rt, Bt, kt, St, Nt) {
```

#### 1105. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13822-L13829` → after: `L13822-L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13822-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13822-L13829) · [Before (L13822-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13822-L13829)

```diff
-             x: mi,
-             z: li
-           } = ii, Gi = function(ii, ui, Ui) {
-             return Ui.flatMap((Ui => {
-               const ei = Ui.spots.find((Ui => iz(ii, ui, Ui)));
-               return void 0 === ei ? [] : [{
-                 layer: Ui,
-                 share: ei.share
+             x: gt,
+             z: Lt
+           } = tt, Yt = function(tt, rt, Bt) {
+             return Bt.flatMap((Bt => {
+               const kt = Bt.spots.find((Bt => gf(tt, rt, Bt)));
+               return void 0 === kt ? [] : [{
+                 layer: Bt,
+                 share: kt.share
```

#### 1106. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13831-L13833` → after: `L13831-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13831-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13831-L13833) · [Before (L13831-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13831-L13833)

```diff
-             })).sort(((ii, ui) => ui.share - ii.share))
-           }(mi, li, Ri);
-           if (0 === Gi.length) return null === Wi || KQ(mi, li, Wi) ? null : {
+             })).sort(((tt, rt) => rt.share - tt.share))
+           }(gt, Lt, St);
+           if (0 === Yt.length) return null === Nt || lW(gt, Lt, Nt) ? null : {
```

#### 1107. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13836` → after: `L13836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13836) · [Before (L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13836)

```diff
-           const Ii = Gi.filter((ii => {
+           const Dt = Yt.filter((tt => {
```

#### 1108. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13838-L13840` → after: `L13838-L13840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13838-L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13838-L13840) · [Before (L13838-L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13838-L13840)

```diff
-               layer: ui
-             } = ii;
-             return !ui.isLoggingOnly
+               layer: rt
+             } = tt;
+             return !rt.isLoggingOnly
```

#### 1109. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13842` → after: `L13842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13842) · [Before (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13842)

```diff
-           if (0 === Ii.length) return {
+           if (0 === Dt.length) return {
```

#### 1110. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13844` → after: `L13844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13844) · [Before (L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13844)

```diff
-             event: Gi[0].layer.event
+             event: Yt[0].layer.event
```

#### 1111. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13846-L13847` → after: `L13846-L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13846-L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13846-L13847) · [Before (L13846-L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13846-L13847)

```diff
-           if (!Ui) return null;
-           if (Ii.some((ii => {
+           if (!Bt) return null;
+           if (Dt.some((tt => {
```

#### 1112. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13849-L13851` → after: `L13849-L13851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13849-L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13849-L13851) · [Before (L13849-L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13849-L13851)

```diff
-                 layer: Ui
-               } = ii;
-               return null !== Ui.event && Uz(ui, Ui)
+                 layer: Bt
+               } = tt;
+               return null !== Bt.event && Yf(rt, Bt)
```

#### 1113. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13853-L13856` → after: `L13853-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13853-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13853-L13856) · [Before (L13853-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13853-L13856)

```diff
-           const vi = Ri.filter((ii => ii.isDeath && !ii.isLoggingOnly)),
-             Si = vi.filter((ii => Uz(ui, ii))),
-             Pi = Si.length > 0 ? Si : vi;
-           if (Ii.some((ii => {
+           const dt = St.filter((tt => tt.isDeath && !tt.isLoggingOnly)),
+             xt = dt.filter((tt => Yf(rt, tt))),
+             nt = xt.length > 0 ? xt : dt;
+           if (Dt.some((tt => {
```

#### 1114. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13858-L13860` → after: `L13858-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13858-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13858-L13860) · [Before (L13858-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13858-L13860)

```diff
-                 layer: ui
-               } = ii;
-               return Pi.includes(ui)
+                 layer: rt
+               } = tt;
+               return nt.includes(rt)
```

#### 1115. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13862-L13865` → after: `L13862-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13862-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13862-L13865) · [Before (L13862-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13862-L13865)

```diff
-           const Di = Ii[0].layer,
-             Zi = (ii, ui) => null === ui ? [] : ii.filter((ii => ii.category === ui)),
-             Xi = [Zi(Pi, ei), Zi(Pi, Di.category), Pi].find((ii => ii.length > 0)),
-             Qi = void 0 === Xi ? null : Xi.reduce(((ii, ui) => ui.total > ii.total ? ui : ii));
+           const Ut = Dt[0].layer,
+             Mt = (tt, rt) => null === rt ? [] : tt.filter((tt => tt.category === rt)),
+             it = [Mt(nt, kt), Mt(nt, Ut.category), nt].find((tt => tt.length > 0)),
+             Wt = void 0 === it ? null : it.reduce(((tt, rt) => rt.total > tt.total ? rt : tt));
```

#### 1116. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13868-L13872` → after: `L13868-L13872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13868-L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13868-L13872) · [Before (L13868-L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13868-L13872)

```diff
-             other: Rz(Di),
-             subject: null === Qi ? null : {
-               event: Qi.event,
-               category: Qi.category,
-               text: (zi = Qi.spots[0], Yi = ii.isRange, Yi ? Wz(zi) : `x ${zi.x}, z ${zi.z}`),
+             other: df(Ut),
+             subject: null === Wt ? null : {
+               event: Wt.event,
+               category: Wt.category,
+               text: (ft = Wt.spots[0], Kt = tt.isRange, Kt ? xf(ft) : `x ${ft.x}, z ${ft.z}`),
```

#### 1117. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13874-L13875` → after: `L13874-L13875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13874-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13874-L13875) · [Before (L13874-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13874-L13875)

```diff
-                 x: Qi.spots[0].x,
-                 z: Qi.spots[0].z
+                 x: Wt.spots[0].x,
+                 z: Wt.spots[0].z
```

#### 1118. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13879` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13879) · [Before (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13879)

```diff
-           var zi, Yi
+           var ft, Kt
```

#### 1119. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13882-L13885` → after: `L13882-L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13882-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13882-L13885) · [Before (L13882-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13882-L13885)

```diff
-         function Sz(ii) {
-           var ui, Ui, ei;
-           const Ri = null === (ui = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(ii)) || void 0 === ui ? void 0 : ui[1];
-           return null !== (Ui = null !== Ri && void 0 !== Ri ? Ri : null === (ei = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(ii)) || void 0 === ei ? void 0 : ei[0]) && void 0 !== Ui ? Ui : nul … [truncated]
+         function Kf(tt) {
+           var rt, Bt, kt;
+           const St = null === (rt = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(tt)) || void 0 === rt ? void 0 : rt[1];
+           return null !== (Bt = null !== St && void 0 !== St ? St : null === (kt = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(tt)) || void 0 === kt ? void 0 : kt[0]) && void 0 !== Bt ? Bt : nul … [truncated]
```

#### 1120. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13888-L13890` → after: `L13888-L13890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13888-L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13888-L13890) · [Before (L13888-L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13888-L13890)

```diff
-         function Pz(ii, ui, Ui, ei) {
-           if (0 === ui.length) return {
-             markdown: ii,
+         function Zf(tt, rt, Bt, kt) {
+           if (0 === rt.length) return {
+             markdown: tt,
```

#### 1121. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13893-L13903` → after: `L13893-L13903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13893-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13893-L13903) · [Before (L13893-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13893-L13903)

```diff
-           const Ri = [],
-             Wi = WQ(ii, (ii => function(ii, ui, Ui, ei, Ri) {
-               const Wi = Gz(ii, ui, Ui);
-               if (0 === Wi.length) return ii;
-               let mi = ii;
-               const li = [],
-                 Gi = (ii, ui, Ui) => {
-                   li.push({
-                     start: ii,
-                     shift: Ui.length - (ui - ii)
-                   }), mi = mi.slice(0, ii) + Ui + mi.slice(ui)
+           const St = [],
+             Nt = xW(tt, (tt => function(tt, rt, Bt, kt, St) {
+               const Nt = Mf(tt, rt, Bt);
+               if (0 === Nt.length) return tt;
+               let gt = tt;
+               const Lt = [],
+                 Yt = (tt, rt, Bt) => {
+                   Lt.push({
+                     start: tt,
+                     shift: Bt.length - (rt - tt)
+                   }), gt = gt.slice(0, tt) + Bt + gt.slice(rt)
```

#### 1122. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13905-L13906` → after: `L13905-L13906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13905-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13905-L13906) · [Before (L13905-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13905-L13906)

```diff
-               for (const Di of [...Wi].reverse()) {
-                 var Ii, vi, Si;
+               for (const Ut of [...Nt].reverse()) {
+                 var Dt, dt, xt;
```

#### 1123. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13908-L13913` → after: `L13908-L13913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13908-L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13908-L13913) · [Before (L13908-L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13908-L13913)

```diff
-                   claim: ii
-                 } = Di, ui = mi.slice(Di.end), Ui = null !== (Ii = null === (vi = pQ.exec(ui)) || void 0 === vi ? void 0 : vi[0]) && void 0 !== Ii ? Ii : "", Wi = LQ.exec(ui.slice(Ui.length)), Zi = null !== (Si = null === Wi || void 0 === Wi ? void 0 : Wi[0]) && void 0 !== Si ? S … [truncated]
-                 if ("otherLayer" === ii.kind) {
-                   var Pi;
-                   if (null === ii.subject) continue;
-                   const ui = li.reduce(((ii, ui) => {
+                   claim: tt
+                 } = Ut, rt = gt.slice(Ut.end), Bt = null !== (Dt = null === (dt = kf.exec(rt)) || void 0 === dt ? void 0 : dt[0]) && void 0 !== Dt ? Dt : "", Nt = Sf.exec(rt.slice(Bt.length)), Mt = null !== (xt = null === Nt || void 0 === Nt ? void 0 : Nt[0]) && void 0 !== xt ? x … [truncated]
+                 if ("otherLayer" === tt.kind) {
+                   var nt;
+                   if (null === tt.subject) continue;
+                   const rt = Lt.reduce(((tt, rt) => {
```

#### 1124. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13915-L13939` → after: `L13915-L13939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13915-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13915-L13939) · [Before (L13915-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13915-L13939)

```diff
-                         start: Ui,
-                         shift: ei
-                       } = ui;
-                       return Ui < Di.at ? ii + ei : ii
-                     }), Di.at),
-                     Ui = mi.slice(0, ui),
-                     ei = Ui.slice(0, Di.start) + Ui.slice(Di.end + Xi);
-                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(ei) || JQ.test(ei)) continue;
-                   const Ii = "" === ii.subject.category ? "" : ` in ${ii.subject.category}`,
-                     vi = void 0 !== (null === Wi || void 0 === Wi ? void 0 : Wi[3]),
-                     Si = null === Wi ? "" : `${null!==(Pi=Wi[1])&&void 0!==Pi?Pi:""}${vi?" (":", "}where the most \`${ii.subject.event}\` events${Ii} happen${vi&&Wi[0].endsWith(")")?")":""}`,
-                     Zi = null !== Wi && !vi && /^\s+[a-z]/i.test(mi.slice(Di.end + Xi)),
-                     Qi = ii.subject.text + Si + (Zi ? "," : "");
-                   Ri.push({
-                     from: mi.slice(Di.start, Di.end + Xi),
-                     to: Qi,
- ... (9 more removed lines; see GitHub link above)
+                         start: Bt,
+                         shift: kt
+                       } = rt;
+                       return Bt < Ut.at ? tt + kt : tt
+                     }), Ut.at),
+                     Bt = gt.slice(0, rt),
+                     kt = Bt.slice(0, Ut.start) + Bt.slice(Ut.end + it);
+                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(kt) || tf.test(kt)) continue;
+                   const Dt = "" === tt.subject.category ? "" : ` in ${tt.subject.category}`,
+                     dt = void 0 !== (null === Nt || void 0 === Nt ? void 0 : Nt[3]),
+                     xt = null === Nt ? "" : `${null!==(nt=Nt[1])&&void 0!==nt?nt:""}${dt?" (":", "}where the most \`${tt.subject.event}\` events${Dt} happen${dt&&Nt[0].endsWith(")")?")":""}`,
+                     Mt = null !== Nt && !dt && /^\s+[a-z]/i.test(gt.slice(Ut.end + it)),
+                     Wt = tt.subject.text + xt + (Mt ? "," : "");
+                   St.push({
+                     from: gt.slice(Ut.start, Ut.end + it),
+                     to: Wt,
+ ... (9 more added lines; see GitHub link above)
```

#### 1125. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13942` → after: `L13942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13942) · [Before (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13942)

```diff
-                   }), Gi(ui, Di.end + Xi + Ui, "")
+                   }), Yt(rt, Ut.end + it + Bt, "")
```

#### 1126. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13945-L13946` → after: `L13945-L13946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13945-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13945-L13946) · [Before (L13945-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13945-L13946)

```diff
-               return mi
-             }(ii, ui, Ui, ei, Ri)));
+               return gt
+             }(tt, rt, Bt, kt, St)));
```

#### 1127. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13948-L13949` → after: `L13948-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13948-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13948-L13949) · [Before (L13948-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13948-L13949)

```diff
-             markdown: 0 === Ri.length ? ii : Wi,
-             repairs: Ri
+             markdown: 0 === St.length ? tt : Nt,
+             repairs: St
```

#### 1128. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13952-L13957` → after: `L13952-L13957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13952-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13952-L13957) · [Before (L13952-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13952-L13957)

```diff
-         const Dz = "\\d{1,3}(?:,\\d{3})+|\\d+",
-           Zz = new RegExp(`\\bof (${Dz}) players(?: \\([^)]*\\))? at (.+?), (${Dz}) reached (.+?)(?: or a later one)? \\(`, "g"),
-           Xz = new RegExp(`^- (.+?) \u2192 (.+?): (${Dz}) of (${Dz}) players\\b`),
-           Qz = /\bsince logging began\b|\ball[- ]time\b/i,
-           zz = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Dz})(?= players\\b| \\(|\\s*$)`, "g"),
-           Yz = /(\d+(?:\.\d+)?) times the median\b/g;
+         const Xf = "\\d{1,3}(?:,\\d{3})+|\\d+",
+           Qf = new RegExp(`\\bof (${Xf}) players(?: \\([^)]*\\))? at (.+?), (${Xf}) reached (.+?)(?: or a later one)? \\(`, "g"),
+           wf = new RegExp(`^- (.+?) \u2192 (.+?): (${Xf}) of (${Xf}) players\\b`),
+           hf = /\bsince logging began\b|\ball[- ]time\b/i,
+           Of = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Xf})(?= players\\b| \\(|\\s*$)`, "g"),
+           jf = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1129. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13959-L13960` → after: `L13959-L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13959-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13959-L13960) · [Before (L13959-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13959-L13960)

```diff
-         function dz(ii) {
-           return Number(ii.replace(/,/g, ""))
+         function Pf(tt) {
+           return Number(tt.replace(/,/g, ""))
```

#### 1130. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13963-L13964` → after: `L13963-L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13963-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13963-L13964) · [Before (L13963-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13963-L13964)

```diff
-         function sz(ii) {
-           return (0, dG.l)(ii).trim().toLowerCase()
+         function bf(tt) {
+           return (0, KY.n)(tt).trim().toLowerCase()
```

#### 1131. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13967-L13972` → after: `L13967-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13967-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13967-L13972) · [Before (L13967-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13967-L13972)

```diff
-         function Oz(ii, ui) {
-           var Ui, ei, Ri, Wi, mi;
-           const li = null === (Ui = ii[ui.event]) || void 0 === Ui ? void 0 : Ui.trim(),
-             Gi = -1 === ui.value ? "" : null !== (ei = null === (Ri = ii[ui.value]) || void 0 === Ri ? void 0 : Ri.trim()) && void 0 !== ei ? ei : "",
-             Ii = new RegExp(`^(${Dz})\\b`).exec(null !== (Wi = null === (mi = ii[ui.players]) || void 0 === mi ? void 0 : mi.trim()) && void 0 !== Wi ? Wi : "");
-           return void 0 === li || "" === li || null === Ii ? null : [dz(Ii[1]), "" === Gi ? li : `${li}: ${Gi}`]
+         function mf(tt, rt) {
+           var Bt, kt, St, Nt, gt;
+           const Lt = null === (Bt = tt[rt.event]) || void 0 === Bt ? void 0 : Bt.trim(),
+             Yt = -1 === rt.value ? "" : null !== (kt = null === (St = tt[rt.value]) || void 0 === St ? void 0 : St.trim()) && void 0 !== kt ? kt : "",
+             Dt = new RegExp(`^(${Xf})\\b`).exec(null !== (Nt = null === (gt = tt[rt.players]) || void 0 === gt ? void 0 : gt.trim()) && void 0 !== Nt ? Nt : "");
+           return void 0 === Lt || "" === Lt || null === Dt ? null : [Pf(Dt[1]), "" === Yt ? Lt : `${Lt}: ${Yt}`]
```

#### 1132. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13975-L13982` → after: `L13975-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13975-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13975-L13982) · [Before (L13975-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13975-L13982)

```diff
-         function tz(ii) {
-           const ui = new Map,
-             Ui = new Map,
-             ei = new Set,
-             Ri = (ii, ui) => {
-               var ei;
-               const Ri = null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : [];
-               Ri.includes(ui) || Ui.set(ii, [...Ri, ui])
+         function yf(tt) {
+           const rt = new Map,
+             Bt = new Map,
+             kt = new Set,
+             St = (tt, rt) => {
+               var kt;
+               const St = null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [];
+               St.includes(rt) || Bt.set(tt, [...St, rt])
```

#### 1133. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13984-L13985` → after: `L13984-L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13984-L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13984-L13985) · [Before (L13984-L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13984-L13985)

```diff
-             Wi = ii => {
-               ui.set(`${sz(ii.from)} > ${sz(ii.to)}`, ii)
+             Nt = tt => {
+               rt.set(`${bf(tt.from)} > ${bf(tt.to)}`, tt)
```

#### 1134. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L13987-L13998` → after: `L13987-L13998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R13987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L13987-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L13987-L13998) · [Before (L13987-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L13987-L13998)

```diff
-           let mi = null;
-           for (const li of ii.split(/\r?\n/)) {
-             for (const ui of (0, aW.d)(li, Yz, aW.p)) ei.add(Number(ui[1]));
-             if (li.startsWith("|")) {
-               const ii = li.split("|"),
-                 ui = ii.findIndex((ii => Qz.test(ii))),
-                 Ui = ii.findIndex((ii => /^\s*event\s*$/i.test(ii)));
-               if (-1 !== ui && -1 !== Ui) {
-                 mi = {
-                   event: Ui,
-                   value: ii.findIndex((ii => /^\s*value\s*$/i.test(ii))),
-                   players: ui
+           let gt = null;
+           for (const Lt of tt.split(/\r?\n/)) {
+             for (const rt of (0, zN.d)(Lt, jf, zN.n)) kt.add(Number(rt[1]));
+             if (Lt.startsWith("|")) {
+               const tt = Lt.split("|"),
+                 rt = tt.findIndex((tt => hf.test(tt))),
+                 Bt = tt.findIndex((tt => /^\s*event\s*$/i.test(tt)));
+               if (-1 !== rt && -1 !== Bt) {
+                 gt = {
+                   event: Bt,
+                   value: tt.findIndex((tt => /^\s*value\s*$/i.test(tt))),
+                   players: rt
```

#### 1135. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14002-L14003` → after: `L14002-L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14002-L14003) · [Before (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14002-L14003)

```diff
-               const ei = null === mi ? null : Oz(ii, mi);
-               null !== ei && Ri(...ei);
+               const kt = null === gt ? null : mf(tt, gt);
+               null !== kt && St(...kt);
```

#### 1136. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14006-L14012` → after: `L14006-L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14006-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14006-L14012) · [Before (L14006-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14006-L14012)

```diff
-             mi = null;
-             const ii = Xz.exec(li);
-             null !== ii && Wi({
-               from: ii[1],
-               to: ii[2],
-               fromPlayers: dz(ii[4]),
-               toPlayers: dz(ii[3])
+             gt = null;
+             const tt = wf.exec(Lt);
+             null !== tt && Nt({
+               from: tt[1],
+               to: tt[2],
+               fromPlayers: Pf(tt[4]),
+               toPlayers: Pf(tt[3])
```

#### 1137. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14014-L14018` → after: `L14014-L14018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14014-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14014-L14018) · [Before (L14014-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14014-L14018)

```diff
-             for (const ui of li.matchAll(Zz)) Wi({
-               from: ui[2],
-               to: ui[4],
-               fromPlayers: dz(ui[1]),
-               toPlayers: dz(ui[3])
+             for (const rt of Lt.matchAll(Qf)) Nt({
+               from: rt[2],
+               to: rt[4],
+               fromPlayers: Pf(rt[1]),
+               toPlayers: Pf(rt[3])
```

#### 1138. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14020-L14022` → after: `L14020-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14020-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14020-L14022) · [Before (L14020-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14020-L14022)

```diff
-             for (const ui of (0, aW.y)(li, /\s+(?=[A-Z])/g, (0, aW.r)(".;")))
-               if (Qz.test(ui))
-                 for (const ii of ui.matchAll(zz)) Ri(dz(ii[2]), ii[1].trim())
+             for (const rt of (0, zN.r)(Lt, /\s+(?=[A-Z])/g, (0, zN.p)(".;")))
+               if (hf.test(rt))
+                 for (const tt of rt.matchAll(Of)) St(Pf(tt[2]), tt[1].trim())
```

#### 1139. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14025-L14056` → after: `L14025-L14056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14025-L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14025-L14056) · [Before (L14025-L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14025-L14056)

```diff
-             steps: [...ui.values()],
-             allTimeEvents: Ui,
-             ratios: ei
-           }
-         }
- 
-         function Tz(ii) {
-           const ui = (0, dG.l)(ii).trim(),
-             Ui = ui.lastIndexOf(": ");
-           if (Ui <= 0) return [ui];
-           const ei = ui.slice(0, Ui),
-             Ri = ui.slice(Ui + 2);
-           return /^-?\d+$/.test(Ri) ? [ui, ...(0, xW.Q)(ei, Ri)] : /[a-z]{3}/i.test(Ri) ? [ui, Ri] : [ui]
-         }
- 
-         function qz(ii, ui) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...rt.values()],
+             allTimeEvents: Bt,
+             ratios: kt
+           }
+         }
+ 
+         function Ff(tt) {
+           const rt = (0, KY.n)(tt).trim(),
+             Bt = rt.lastIndexOf(": ");
+           if (Bt <= 0) return [rt];
+           const kt = rt.slice(0, Bt),
+             St = rt.slice(Bt + 2);
+           return /^-?\d+$/.test(St) ? [rt, ...(0, qN.N)(kt, St)] : /[a-z]{3}/i.test(St) ? [rt, St] : [rt]
+         }
+ 
+         function pf(tt, rt) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1140. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14058-L14064` → after: `L14058-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14058-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14058-L14064) · [Before (L14058-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14058-L14064)

```diff
-               Ii = Ui.allTimeEvents.get(li);
-             if (!Gi || !ui.has(li) || void 0 === Ii) return [];
-             const vi = ii.slice(...(0, xW.T)(ii, Wi)),
-               Si = new Set((0, aW.d)(vi, hz, gz).flatMap((ii => {
-                 var ei;
-                 const Ri = dz(ii[1]);
-                 return ui.has(Ri) ? (null !== (ei = Ui.allTimeEvents.get(Ri)) && void 0 !== ei ? ei : []).map(sz) : []
+               Dt = Bt.allTimeEvents.get(Lt);
+             if (!Yt || !rt.has(Lt) || void 0 === Dt) return [];
+             const dt = tt.slice(...(0, qN.Q)(tt, Nt)),
+               xt = new Set((0, zN.d)(dt, af, sf).flatMap((tt => {
+                 var kt;
+                 const St = Pf(tt[1]);
+                 return rt.has(St) ? (null !== (kt = Bt.allTimeEvents.get(St)) && void 0 !== kt ? kt : []).map(bf) : []
```

#### 1141. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14066-L14069` → after: `L14066-L14069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14066-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14066-L14069) · [Before (L14066-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14066-L14069)

```diff
-               Pi = new Set(Ii.map(sz)),
-               Di = Ui.steps.find((ii => {
-                 const ui = qz(vi, ii.to) && !Si.has(sz(ii.to));
-                 return Pi.has(sz(ii.from)) && (ui || (0, aW.d)(vi, new RegExp(`${ii.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, aW.j)("\\d,")).length > 0)
+               nt = new Set(Dt.map(bf)),
+               Ut = Bt.steps.find((tt => {
+                 const rt = pf(dt, tt.to) && !xt.has(bf(tt.to));
+                 return nt.has(bf(tt.from)) && (rt || (0, zN.d)(dt, new RegExp(`${tt.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, zN.l)("\\d,")).length > 0)
```

#### 1142. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14071-L14074` → after: `L14071-L14074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14071-L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14071-L14074) · [Before (L14071-L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14071-L14074)

```diff
-             if (void 0 !== Di) return Di.fromPlayers === li ? [] : [{
-               start: Wi,
-               end: mi,
-               text: Di.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== Ut) return Ut.fromPlayers === Lt ? [] : [{
+               start: Nt,
+               end: gt,
+               text: Ut.fromPlayers.toLocaleString("en-US")
```

#### 1143. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14076-L14088` → after: `L14076-L14088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14076-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14076-L14088) · [Before (L14076-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14076-L14088)

```diff
-             const Zi = Ui.steps.some((ii => [ii.from, ii.to].some((ii => function(ii, ui) {
-                 return Tz(ui).some((ui => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,xW.I)(ui)}(?![\\w]|\\.\\d)`, "i").test(ii)))
-               }(vi, ii))))),
-               Xi = Ui.steps.some((ii => [ii.from, ii.to].some((ii => Si.has(sz(ii)) && qz(vi, ii)))));
-             if (!Zi || Xi || /\bthan\b/i.test(vi)) return [];
-             const Qi = function(ii, ui, Ui) {
-               const ei = ii.lastIndexOf("(", ui),
-                 Ri = ii.indexOf(")", Ui);
-               if (-1 !== ei && -1 !== Ri && !ii.slice(ei, Ri).includes(")")) {
-                 const ui = rz.exec(ii.slice(0, Ri + 1));
-                 if (null !== ui && ui.index <= ei && ui.index + ui[0].length === Ri + 1) return {
-                   start: ui.index,
-                   end: Ri + 1,
+             const Mt = Bt.steps.some((tt => [tt.from, tt.to].some((tt => function(tt, rt) {
+                 return Ff(rt).some((rt => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,qN.G)(rt)}(?![\\w]|\\.\\d)`, "i").test(tt)))
+               }(dt, tt))))),
+               it = Bt.steps.some((tt => [tt.from, tt.to].some((tt => xt.has(bf(tt)) && pf(dt, tt)))));
+             if (!Mt || it || /\bthan\b/i.test(dt)) return [];
+             const Wt = function(tt, rt, Bt) {
+               const kt = tt.lastIndexOf("(", rt),
+                 St = tt.indexOf(")", Bt);
+               if (-1 !== kt && -1 !== St && !tt.slice(kt, St).includes(")")) {
+                 const rt = Cf.exec(tt.slice(0, St + 1));
+                 if (null !== rt && rt.index <= kt && rt.index + rt[0].length === St + 1) return {
+                   start: rt.index,
+                   end: St + 1,
```

#### 1144. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14092-L14101` → after: `L14092-L14101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14092-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14092-L14101) · [Before (L14092-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14092-L14101)

```diff
-               if (!kz.test(ii.slice(Ui))) return null;
-               const Wi = jz.exec(ii.slice(0, ui)),
-                 mi = null === Wi ? ui : Wi.index,
-                 li = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(ii.slice(0, mi)),
-                 Gi = ii.slice(Ui).replace(/^\s+(?:of\s+)?/i, ""),
-                 Ii = ii.length - Gi.length;
-               return li ? {
-                 start: mi,
-                 end: Ii + 1,
-                 text: Gi.charAt(0).toUpperCase()
+               if (!Vf.test(tt.slice(Bt))) return null;
+               const Nt = Tf.exec(tt.slice(0, rt)),
+                 gt = null === Nt ? rt : Nt.index,
+                 Lt = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(tt.slice(0, gt)),
+                 Yt = tt.slice(Bt).replace(/^\s+(?:of\s+)?/i, ""),
+                 Dt = tt.length - Yt.length;
+               return Lt ? {
+                 start: gt,
+                 end: Dt + 1,
+                 text: Yt.charAt(0).toUpperCase()
```

#### 1145. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14103-L14104` → after: `L14103-L14104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14103-L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14103-L14104) · [Before (L14103-L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14103-L14104)

```diff
-                 start: mi,
-                 end: Ii,
+                 start: gt,
+                 end: Dt,
```

#### 1146. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14107-L14108` → after: `L14107-L14108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14107-L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14107-L14108) · [Before (L14107-L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14107-L14108)

```diff
-             }(ii, Wi, mi);
-             return null === Qi ? [] : [Qi]
+             }(tt, Nt, gt);
+             return null === Wt ? [] : [Wt]
```

#### 1147. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14111-L14121` → after: `L14111-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14111-L14121) · [Before (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14111-L14121)

```diff
-         const Vz = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           Hz = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function Ez(ii, ui, Ui) {
-           return 0 === ui.ratios.size ? [] : (0, aW.d)(ii, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, aW.p).flatMap((ei => {
-             var Ri;
-             const Wi = ei.index + ei[0].length,
-               mi = Vz.exec(ii.slice(Wi)),
-               li = Ui.every((ii => {
-                 let [ui, Ui] = ii;
-                 return Ui <= ei.index || ui >= Wi
+         const Jf = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           Af = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function qf(tt, rt, Bt) {
+           return 0 === rt.ratios.size ? [] : (0, zN.d)(tt, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, zN.n).flatMap((kt => {
+             var St;
+             const Nt = kt.index + kt[0].length,
+               gt = Jf.exec(tt.slice(Nt)),
+               Lt = Bt.every((tt => {
+                 let [rt, Bt] = tt;
+                 return Bt <= kt.index || rt >= Nt
```

#### 1148. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14123-L14128` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14123-L14128) · [Before (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14123-L14128)

```diff
-             if (null === mi || !li || !ui.ratios.has(Number(ei[1]))) return [];
-             const Gi = null !== (Ri = mi[2]) && void 0 !== Ri ? Ri : "";
-             return ("" === Gi || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Gi)) && ("" !== Gi || Hz.test(ii.slice(Math.max(0, ei.index - 80), ei.index))) ? [{
-               start: Wi,
-               end: Wi + mi[0].length,
-               text: `${mi[1]}as many${Gi} as`
+             if (null === gt || !Lt || !rt.ratios.has(Number(kt[1]))) return [];
+             const Yt = null !== (St = gt[2]) && void 0 !== St ? St : "";
+             return ("" === Yt || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Yt)) && ("" !== Yt || Af.test(tt.slice(Math.max(0, kt.index - 80), kt.index))) ? [{
+               start: Nt,
+               end: Nt + gt[0].length,
+               text: `${gt[1]}as many${Yt} as`
```

#### 1149. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14132-L14158` → after: `L14132-L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14132-L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14132-L14158) · [Before (L14132-L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14132-L14158)

```diff
-         const fz = 50,
-           Nz = sG,
-           yz = 3,
-           Kz = .1,
-           cz = .05,
-           oz = 2,
-           Fz = 7,
-           xz = 7,
-           az = 14,
-           Az = 7,
-           Mz = 2;
- 
-         function bz(ii) {
-           var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi;
-           const Di = sD(ii),
-             Zi = ii.stats,
- ... (11 more removed lines; see GitHub link above)
+         const zf = 50,
+           lf = ZY,
+           of = 3,
+           ef = .1,
+           Hf = .05,
+           vf = 2,
+           If = 7,
+           Gf = 7,
+           Rf = 14,
+           Ef = 7,
+           tK = 2;
+ 
+         function rK(tt) {
+           var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt;
+           const Ut = OU(tt),
+             Mt = tt.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1150. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14160-L14161` → after: `L14160-L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14160-L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14160-L14161) · [Before (L14160-L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14160-L14161)

```diff
-               isBranch: !ii.isChain,
-               isOrLater: ii.isOrLater,
+               isBranch: !tt.isChain,
+               isOrLater: tt.isOrLater,
```

#### 1151. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14164-L14172` → after: `L14164-L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14164-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14164-L14172) · [Before (L14164-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14164-L14172)

```diff
-             Oi = Di.progressions.flatMap((ii => {
-               const ui = ui => (0, dG.k)(ii.eventType, ui);
-               return ii.steps.flatMap((Ui => Ui.reached !== Ui.to.players ? [] : [{
-                 from: ui(Ui.from.value),
-                 to: ui(Ui.to.value),
-                 fromPlayers: Ui.from.players,
-                 toPlayers: Ui.to.players,
-                 share: 100 * Ui.share,
-                 group: `${ii.gameCategory}/${ii.eventType}`,
+             Qt = Ut.progressions.flatMap((tt => {
+               const rt = rt => (0, KY.j)(tt.eventType, rt);
+               return tt.steps.flatMap((Bt => Bt.reached !== Bt.to.players ? [] : [{
+                 from: rt(Bt.from.value),
+                 to: rt(Bt.to.value),
+                 fromPlayers: Bt.from.players,
+                 toPlayers: Bt.to.players,
+                 share: 100 * Bt.share,
+                 group: `${tt.gameCategory}/${tt.eventType}`,
```

#### 1152. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14176-L14177` → after: `L14176-L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14176-L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14176-L14177) · [Before (L14176-L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14176-L14177)

```diff
-                   gameCategory: ii.gameCategory,
-                   eventType: ii.eventType,
+                   gameCategory: tt.gameCategory,
+                   eventType: tt.eventType,
```

#### 1153. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14182-L14183` → after: `L14182-L14183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14182-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14182-L14183) · [Before (L14182-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14182-L14183)

```diff
-           let ti = null;
-           if ("dropoff" === (null === di || void 0 === di ? void 0 : di.kind)) ti = {
+           let wt = null;
+           if ("dropoff" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind)) wt = {
```

#### 1154. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14185) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14185)

```diff
-             minute: di.minute.minute
+             minute: Zt.minute.minute
```

#### 1155. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14187` → after: `L14187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14187) · [Before (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14187)

```diff
-           else if ("flowStep" === (null === di || void 0 === di ? void 0 : di.kind)) ti = {
+           else if ("flowStep" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind)) wt = {
```

#### 1156. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14189-L14190` → after: `L14189-L14190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14189-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14189-L14190) · [Before (L14189-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14189-L14190)

```diff
-             from: (0, dG.l)(di.step.from),
-             to: (0, dG.l)(di.step.to)
+             from: (0, KY.n)(Zt.step.from),
+             to: (0, KY.n)(Zt.step.to)
```

#### 1157. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14192` → after: `L14192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14192) · [Before (L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14192)

```diff
-           else if ("progressStep" === (null === di || void 0 === di ? void 0 : di.kind)) {
+           else if ("progressStep" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind)) {
```

#### 1158. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14194-L14196` → after: `L14194-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14194-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14194-L14196) · [Before (L14194-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14194-L14196)

```diff
-               eventType: ii
-             } = di.progression;
-             ti = {
+               eventType: tt
+             } = Zt.progression;
+             wt = {
```

#### 1159. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14198-L14199` → after: `L14198-L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14198-L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14198-L14199) · [Before (L14198-L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14198-L14199)

```diff
-               from: (0, dG.k)(ii, di.step.from.value),
-               to: (0, dG.k)(ii, di.step.to.value)
+               from: (0, KY.j)(tt, Zt.step.from.value),
+               to: (0, KY.j)(tt, Zt.step.to.value)
```

#### 1160. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14201` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14201) · [Before (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14201)

```diff
-           } else "playsFalling" === (null === di || void 0 === di ? void 0 : di.kind) && (ti = {
+           } else "playsFalling" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (wt = {
```

#### 1161. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14204-L14207` → after: `L14204-L14207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14204-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14204-L14207) · [Before (L14204-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14204-L14207)

```diff
-           const Ti = null === Zi ? [] : (0, lu.U)(Zi).slice(-az),
-             qi = null !== (mi = null === Xi || void 0 === Xi ? void 0 : Xi.avgSessionMs) && void 0 !== mi ? mi : null,
-             gi = null !== (li = null === Xi || void 0 === Xi ? void 0 : Xi.sessionsPerPlayer) && void 0 !== li ? li : null,
-             ri = null !== (Gi = null === Xi || void 0 === Xi ? void 0 : Xi.avgDailyPlays) && void 0 !== Gi ? Gi : null;
+           const ht = null === Mt ? [] : (0, gr.O)(Mt).slice(-Rf),
+             Ot = null !== (gt = null === it || void 0 === it ? void 0 : it.avgSessionMs) && void 0 !== gt ? gt : null,
+             jt = null !== (Lt = null === it || void 0 === it ? void 0 : it.sessionsPerPlayer) && void 0 !== Lt ? Lt : null,
+             Pt = null !== (Yt = null === it || void 0 === it ? void 0 : it.avgDailyPlays) && void 0 !== Yt ? Yt : null;
```

#### 1162. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14209-L14214` → after: `L14209-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14209-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14209-L14214) · [Before (L14209-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14209-L14214)

```diff
-             dailyPlays: ri,
-             weeklyPlayers: null === Zi || Zi.rankingWindow.days !== xz ? null : Zi.rankingWindow.uniquePlayers,
-             sessions: null === zi || null === Yi ? null : {
-               days: zi.days,
-               percents: Yi.points.map((ii => ii.percent)),
-               typicalPercents: null !== (Ii = null === (vi = ii.baseline) || void 0 === vi ? void 0 : vi.dropoffCurve.survivalPercents.map((ii => ii.p50))) && void 0 !== Ii ? Ii : []
+             dailyPlays: Pt,
+             weeklyPlayers: null === Mt || Mt.rankingWindow.days !== Gf ? null : Mt.rankingWindow.uniquePlayers,
+             sessions: null === ft || null === Kt ? null : {
+               days: ft.days,
+               percents: Kt.points.map((tt => tt.percent)),
+               typicalPercents: null !== (Dt = null === (dt = tt.baseline) || void 0 === dt ? void 0 : dt.dropoffCurve.survivalPercents.map((tt => tt.p50))) && void 0 !== Dt ? Dt : []
```

#### 1163. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14216-L14218` → after: `L14216-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14216-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14216-L14218) · [Before (L14216-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14216-L14218)

```diff
-             averageSessionMinutes: null === qi ? null : {
-               now: qi / 6e4,
-               typical: null === Qi ? null : Qi.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === Ot ? null : {
+               now: Ot / 6e4,
+               typical: null === Wt ? null : Wt.sessionMs.p50 / 6e4
```

#### 1164. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14220-L14223` → after: `L14220-L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14220-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14220-L14223) · [Before (L14220-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14220-L14223)

```diff
-             sessionsPerPlayer: null === gi || null === Zi ? null : {
-               now: gi,
-               typical: null !== (Si = null === Qi || void 0 === Qi ? void 0 : Qi.sessionsPerPlayer.p50) && void 0 !== Si ? Si : null,
-               days: Zi.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === jt || null === Mt ? null : {
+               now: jt,
+               typical: null !== (xt = null === Wt || void 0 === Wt ? void 0 : Wt.sessionsPerPlayer.p50) && void 0 !== xt ? xt : null,
+               days: Mt.sessionsPerPlayerWindowDays
```

#### 1165. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14225-L14227` → after: `L14225-L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14225-L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14225-L14227) · [Before (L14225-L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14225-L14227)

```diff
-             playsPerDay: null === ri ? null : {
-               now: ri,
-               typical: "playsFalling" === (null === di || void 0 === di ? void 0 : di.kind) ? di.previous : null !== (Pi = null === Qi || void 0 === Qi ? void 0 : Qi.dailyPlays.p50) && void 0 !== Pi ? Pi : null
+             playsPerDay: null === Pt ? null : {
+               now: Pt,
+               typical: "playsFalling" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) ? Zt.previous : null !== (nt = null === Wt || void 0 === Wt ? void 0 : Wt.dailyPlays.p50) && void 0 !== nt ? nt : null
```

#### 1166. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14230-L14231` → after: `L14230-L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14230-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14230-L14231) · [Before (L14230-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14230-L14231)

```diff
-               plays: Ti.flatMap((ii => null === ii.plays ? [] : [ii.plays])),
-               sessionMinutes: Ti.flatMap((ii => null === ii.avgSessionMs ? [] : [ii.avgSessionMs / 6e4]))
+               plays: ht.flatMap((tt => null === tt.plays ? [] : [tt.plays])),
+               sessionMinutes: ht.flatMap((tt => null === tt.avgSessionMs ? [] : [tt.avgSessionMs / 6e4]))
```

#### 1167. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14233-L14239` → after: `L14233-L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14233-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14233-L14239) · [Before (L14233-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14233-L14239)

```diff
-             flowSteps: si,
-             progressSteps: Oi,
-             problem: ti,
-             deaths: kP(ii),
-             heatmapEvents: ii.heatmaps.map((ii => ({
-               gameCategory: ii.gameCategoryId,
-               eventTypes: [...new Set(ii.events.map((ii => ii.eventType)))]
+             flowSteps: Xt,
+             progressSteps: Qt,
+             problem: wt,
+             deaths: yn(tt),
+             heatmapEvents: tt.heatmaps.map((tt => ({
+               gameCategory: tt.gameCategoryId,
+               eventTypes: [...new Set(tt.events.map((tt => tt.eventType)))]
```

#### 1168. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14241-L14242` → after: `L14241-L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14241-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14241-L14242) · [Before (L14241-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14241-L14242)

```diff
-             places: xQ(ii),
-             loggedValues: MW(ii)
+             places: vW(tt),
+             loggedValues: oN(tt)
```

#### 1169. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14246-L14249` → after: `L14246-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14246-L14249) · [Before (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14246-L14249)

```diff
-         function Jz(ii) {
-           return [...ii.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ii => {
-             const ui = nU(ii[1]);
-             return null === ui ? [] : [ui.key]
+         function BK(tt) {
+           return [...tt.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((tt => {
+             const rt = mB(tt[1]);
+             return null === rt ? [] : [rt.key]
```

#### 1170. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14253-L14255` → after: `L14253-L14255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14253-L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14253-L14255) · [Before (L14253-L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14253-L14255)

```diff
-         function wz(ii) {
-           const ui = ii => ii.flatMap((ii => [ii.text, ...ui(ii.children)]));
-           return ii.blocks.flatMap((ii => "paragraph" === ii.kind ? [ii.text] : "list" === ii.kind ? ui(ii.items) : []))
+         function kK(tt) {
+           const rt = tt => tt.flatMap((tt => [tt.text, ...rt(tt.children)]));
+           return tt.blocks.flatMap((tt => "paragraph" === tt.kind ? [tt.text] : "list" === tt.kind ? rt(tt.items) : []))
```

#### 1171. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14258-L14260` → after: `L14258-L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14258-L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14258-L14260) · [Before (L14258-L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14258-L14260)

```diff
-         function Bz(ii, ui) {
-           const Ui = (0, xW.f)(ui.toLowerCase());
-           return (0, aW.d)(ii.toLowerCase(), new RegExp(`${Ui}(?![\\w])`), (0, aW.j)("\\w")).length > 0
+         function SK(tt, rt) {
+           const Bt = (0, qN.i)(rt.toLowerCase());
+           return (0, zN.d)(tt.toLowerCase(), new RegExp(`${Bt}(?![\\w])`), (0, zN.l)("\\w")).length > 0
```

#### 1172. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14263-L14267` → after: `L14263-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14263-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14263-L14267) · [Before (L14263-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14263-L14267)

```diff
-         function pz(ii, ui, Ui) {
-           var ei;
-           const Ri = ii.filter((ii => Bz(ui, ii.from) && Bz(ui, ii.to))).sort(((ii, ui) => ui.fromPlayers - ii.fromPlayers)),
-             Wi = null === Ui || "flowStep" !== Ui.kind && "progressStep" !== Ui.kind ? void 0 : ii.find((ii => ii.from === Ui.from && ii.to === Ui.to));
-           return void 0 === Wi || 0 !== Ri.length && !Ri.includes(Wi) ? null !== (ei = Ri[0]) && void 0 !== ei ? ei : null : Wi
+         function NK(tt, rt, Bt) {
+           var kt;
+           const St = tt.filter((tt => SK(rt, tt.from) && SK(rt, tt.to))).sort(((tt, rt) => rt.fromPlayers - tt.fromPlayers)),
+             Nt = null === Bt || "flowStep" !== Bt.kind && "progressStep" !== Bt.kind ? void 0 : tt.find((tt => tt.from === Bt.from && tt.to === Bt.to));
+           return void 0 === Nt || 0 !== St.length && !St.includes(Nt) ? null !== (kt = St[0]) && void 0 !== kt ? kt : null : Nt
```

#### 1173. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14270-L14271` → after: `L14270-L14271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14270-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14270-L14271) · [Before (L14270-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14270-L14271)

```diff
-         function Lz(ii) {
-           return ii < 100 ? Math.max(10, 10 * Math.round(ii / 10)) : Number(ii.toPrecision(2))
+         function gK(tt) {
+           return tt < 100 ? Math.max(10, 10 * Math.round(tt / 10)) : Number(tt.toPrecision(2))
```

#### 1174. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14274-L14275` → after: `L14274-L14275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14274-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14274-L14275) · [Before (L14274-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14274-L14275)

```diff
-         function Cz(ii) {
-           return ii < 1e3 ? Math.round(ii) : Number(ii.toPrecision(2))
+         function LK(tt) {
+           return tt < 1e3 ? Math.round(tt) : Number(tt.toPrecision(2))
```

#### 1175. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14278-L14280` → after: `L14278-L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14278-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14278-L14280) · [Before (L14278-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14278-L14280)

```diff
-         function iY(ii, ui) {
-           const Ui = Math.max(yz, null === ui ? 0 : (ui - ii) * Kz);
-           return Math.min(99, Math.round(ii + Ui))
+         function YK(tt, rt) {
+           const Bt = Math.max(of, null === rt ? 0 : (rt - tt) * ef);
+           return Math.min(99, Math.round(tt + Bt))
```

#### 1176. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14283-L14284` → after: `L14283-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14283-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14283-L14284) · [Before (L14283-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14283-L14284)

```diff
-         function uY(ii, ui, Ui) {
-           return ii + Math.max(ii * cz, null === ui ? 0 : (ui - ii) * Kz, Ui)
+         function DK(tt, rt, Bt) {
+           return tt + Math.max(tt * Hf, null === rt ? 0 : (rt - tt) * ef, Bt)
```

#### 1177. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14286` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14286) · [Before (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14286)

```diff
-         const UY = {
+         const dK = {
```

#### 1178. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14297-L14301` → after: `L14297-L14301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14297-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14297-L14301) · [Before (L14297-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14297-L14301)

```diff
-           eY = `(\\d{1,2}|${Object.keys(UY).join("|")})`,
-           RY = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${eY}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           WY = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b|\\b${eY}[\\s-]*minute mark\\b`, "i"),
-           mY = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           lY = [2, 5, 10, 20, 30];
+           xK = `(\\d{1,2}|${Object.keys(dK).join("|")})`,
+           nK = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xK}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           UK = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b|\\b${xK}[\\s-]*minute mark\\b`, "i"),
+           MK = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           iK = [2, 5, 10, 20, 30];
```

#### 1179. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14303-L14305` → after: `L14303-L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14303-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14303-L14305) · [Before (L14303-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14303-L14305)

```diff
-         function GY(ii) {
-           var ui;
-           return null !== (ui = UY[ii.toLowerCase()]) && void 0 !== ui ? ui : Number(ii)
+         function WK(tt) {
+           var rt;
+           return null !== (rt = dK[tt.toLowerCase()]) && void 0 !== rt ? rt : Number(tt)
```

#### 1180. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14308-L14309` → after: `L14308-L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14308-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14308-L14309) · [Before (L14308-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14308-L14309)

```diff
-         function IY(ii, ui) {
-           return null === ui || ui * ii < fz ? null : {
+         function fK(tt, rt) {
+           return null === rt || rt * tt < zf ? null : {
```

#### 1181. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14311-L14312` → after: `L14311-L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14311-L14312) · [Before (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14311-L14312)

```diff
-             days: ii,
-             count: Lz(ui * ii),
+             days: tt,
+             count: gK(rt * tt),
```

#### 1182. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14317-L14320` → after: `L14317-L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14317-L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14317-L14320) · [Before (L14317-L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14317-L14320)

```diff
-         function vY(ii) {
-           if (ii.length < Az) return null;
-           const ui = ii.slice(1).reduce(((ui, Ui, ei) => ui + (Ui - ii[ei]) ** 2), 0) / (2 * (ii.length - 1)),
-             Ui = ii.slice(-Fz);
+         function KK(tt) {
+           if (tt.length < Ef) return null;
+           const rt = tt.slice(1).reduce(((rt, Bt, kt) => rt + (Bt - tt[kt]) ** 2), 0) / (2 * (tt.length - 1)),
+             Bt = tt.slice(-If);
```

#### 1183. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14322-L14324` → after: `L14322-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14322-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14322-L14324) · [Before (L14322-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14322-L14324)

```diff
-             low: Math.min(...Ui),
-             high: Math.max(...Ui),
-             averageMargin: Mz * Math.sqrt(ui / Fz)
+             low: Math.min(...Bt),
+             high: Math.max(...Bt),
+             averageMargin: tK * Math.sqrt(rt / If)
```

#### 1184. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14328-L14329` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14328-L14329) · [Before (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14328-L14329)

```diff
-         function SY(ii, ui) {
-           return null === ii || ii <= 0 || ii * Fz < fz ? null : null !== ui ? {
+         function ZK(tt, rt) {
+           return null === tt || tt <= 0 || tt * If < zf ? null : null !== rt ? {
```

#### 1185. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14331` → after: `L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14331) · [Before (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14331)

```diff
-             days: Fz,
+             days: If,
```

#### 1186. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14333-L14334` → after: `L14333-L14334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14333-L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14333-L14334) · [Before (L14333-L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14333-L14334)

```diff
-               low: ui.low,
-               high: ui.high
+               low: rt.low,
+               high: rt.high
```

#### 1187. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14338` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14338) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14338)

```diff
-             days: Math.min(Fz, Math.max(oz, Math.ceil(fz / ii))),
+             days: Math.min(If, Math.max(vf, Math.ceil(zf / tt))),
```

#### 1188. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14343-L14353` → after: `L14343-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14343-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14343-L14353) · [Before (L14343-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14343-L14353)

```diff
-         function PY(ii, ui) {
-           var Ui, ei;
-           const Ri = (null !== ii && void 0 !== ii ? ii : "").split("\n").filter((ii => "" !== ii.trim())),
-             Wi = 1 === Ri.length ? (0, tI.k)(Ri[0]) : null;
-           if (null === Wi || null === ui) return null;
-           let mi = Wi.path,
-             li = null !== (Ui = ui.get(mi)) && void 0 !== Ui ? Ui : null;
-           if (null === li && !mi.includes(".")) {
-             const ii = [...ui].filter((ii => {
-               let [ui] = ii;
-               return ui.endsWith(`.${Wi.path}`)
+         function XK(tt, rt) {
+           var Bt, kt;
+           const St = (null !== tt && void 0 !== tt ? tt : "").split("\n").filter((tt => "" !== tt.trim())),
+             Nt = 1 === St.length ? (0, QD.j)(St[0]) : null;
+           if (null === Nt || null === rt) return null;
+           let gt = Nt.path,
+             Lt = null !== (Bt = rt.get(gt)) && void 0 !== Bt ? Bt : null;
+           if (null === Lt && !gt.includes(".")) {
+             const tt = [...rt].filter((tt => {
+               let [rt] = tt;
+               return rt.endsWith(`.${Nt.path}`)
```

#### 1189. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14355` → after: `L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14355) · [Before (L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14355)

```diff
-             mi = 1 === ii.length ? ii[0][0] : mi, li = 1 === ii.length ? ii[0][1] : null
+             gt = 1 === tt.length ? tt[0][0] : gt, Lt = 1 === tt.length ? tt[0][1] : null
```

#### 1190. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14357-L14360` → after: `L14357-L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14357-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14357-L14360) · [Before (L14357-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14357-L14360)

```diff
-           const Gi = null === li ? null : null === (ei = (0, tI.k)(li)) || void 0 === ei ? void 0 : ei.value,
-             Ii = ii => ii.replace(/\s+/g, "");
-           if (null === li || void 0 === Gi || null === Gi || Ii(Gi) === Ii(Wi.value)) return null;
-           const vi = mi.lastIndexOf(".");
+           const Yt = null === Lt ? null : null === (kt = (0, QD.j)(Lt)) || void 0 === kt ? void 0 : kt.value,
+             Dt = tt => tt.replace(/\s+/g, "");
+           if (null === Lt || void 0 === Yt || null === Yt || Dt(Yt) === Dt(Nt.value)) return null;
+           const dt = gt.lastIndexOf(".");
```

#### 1191. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14362-L14363` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14362-L14363) · [Before (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14362-L14363)

```diff
-             line: li,
-             inside: -1 === vi ? null : mi.slice(0, vi)
+             line: Lt,
+             inside: -1 === dt ? null : gt.slice(0, dt)
```

#### 1192. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14367-L14372` → after: `L14367-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14367-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14367-L14372) · [Before (L14367-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14367-L14372)

```diff
-         function DY(ii) {
-           var ui, Ui;
-           const ei = null === ii ? null : null !== (ui = null !== (Ui = (0, aW.d)(ii, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, aW.j)("\\w.,"))[0]) && void 0 !== Ui ? Ui : (0, aW.d)(ii, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === ei ? null : {
-             now: Number(ei[1].replace(/,/g, "")),
-             target: Number(ei[2].replace(/,/g, ""))
+         function QK(tt) {
+           var rt, Bt;
+           const kt = null === tt ? null : null !== (rt = null !== (Bt = (0, zN.d)(tt, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, zN.l)("\\w.,"))[0]) && void 0 !== Bt ? Bt : (0, zN.d)(tt, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === kt ? null : {
+             now: Number(kt[1].replace(/,/g, "")),
+             target: Number(kt[2].replace(/,/g, ""))
```

#### 1193. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14376-L14377` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14376-L14377) · [Before (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14376-L14377)

```diff
-         function ZY(ii) {
-           return "playersStillPlaying" === ii ? "sessionDropoff" : ii
+         function wK(tt) {
+           return "playersStillPlaying" === tt ? "sessionDropoff" : tt
```

#### 1194. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14380-L14382` → after: `L14380-L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14380-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14380-L14382) · [Before (L14380-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14380-L14382)

```diff
-         function XY(ii, ui, Ui, ei) {
-           let Ri = null;
-           if (null !== ui) Ri = ZY(ui.statKey) === ZY(Ui) ? DY(ui.change) : null;
+         function hK(tt, rt, Bt, kt) {
+           let St = null;
+           if (null !== rt) St = wK(rt.statKey) === wK(Bt) ? QK(rt.change) : null;
```

#### 1195. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14384-L14404` → after: `L14384-L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14384-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14384-L14404) · [Before (L14384-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14384-L14404)

```diff
-             var Wi;
-             const ui = wz(ii).find((ii => /\b(check|target|aim)\b/i.test(ii) && null !== DY(ii)));
-             Ri = null !== (Wi = DY(ii.target)) && void 0 !== Wi ? Wi : DY(null !== ui && void 0 !== ui ? ui : null)
-           }
-           return null === Ri || ! function(ii, ui) {
-             return Math.abs(ii - ui) <= (ui >= 10 ? Math.max(.5, .01 * ui) : .05) + 1e-9
-           }(Ri.now, ei) || Ri.target <= ei ? null : Ri.target
-         }
- 
-         function QY(ii, ui, Ui, ei) {
-           var Ri, Wi, mi;
-           const li = function(ii, ui) {
-             const Ui = null === ii.target ? void 0 : Jz(ii.target)[0];
-             if (void 0 !== Ui) return Ui;
-             if (null !== ui) return ui.statKey;
-             const ei = wz(ii).find((ii => /\b(check|target|aim)\b/i.test(ii) && Jz(ii).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var Nt;
+             const rt = kK(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && null !== QK(tt)));
+             St = null !== (Nt = QK(tt.target)) && void 0 !== Nt ? Nt : QK(null !== rt && void 0 !== rt ? rt : null)
+           }
+           return null === St || ! function(tt, rt) {
+             return Math.abs(tt - rt) <= (rt >= 10 ? Math.max(.5, .01 * rt) : .05) + 1e-9
+           }(St.now, kt) || St.target <= kt ? null : St.target
+         }
+ 
+         function OK(tt, rt, Bt, kt) {
+           var St, Nt, gt;
+           const Lt = function(tt, rt) {
+             const Bt = null === tt.target ? void 0 : BK(tt.target)[0];
+             if (void 0 !== Bt) return Bt;
+             if (null !== rt) return rt.statKey;
+             const kt = kK(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && BK(tt).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1196. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14407-L14426` → after: `L14407-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14407-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14407-L14426) · [Before (L14407-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14407-L14426)

```diff
-                 var Ri, Wi, mi;
-                 const ii = ei.sessions;
-                 if (null === ii) return null;
-                 const Ui = function(ii) {
-                     var ui;
-                     if (null === ii) return null;
-                     if (/\bfirst minute\b/i.test(ii)) return 1;
-                     const Ui = ii.replace(/\[\[[^\]]*\]\]/g, ""),
-                       ei = null !== (ui = (0, aW.d)(Ui, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, aW.j)("\\w."))[0]) && void 0 !== ui ? ui : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Ui);
-                     return null === ei ? null : Number(ei[1])
-                   }(ui.target),
-                   li = null === Ui ? function(ii, ui) {
-                     var Ui;
-                     if (null === ii) return null;
-                     const ei = ii => ii >= 1 && void 0 !== ui[ii],
-                       Ri = mY.exec(ii);
- ... (4 more removed lines; see GitHub link above)
+                 var St, Nt, gt;
+                 const tt = kt.sessions;
+                 if (null === tt) return null;
+                 const Bt = function(tt) {
+                     var rt;
+                     if (null === tt) return null;
+                     if (/\bfirst minute\b/i.test(tt)) return 1;
+                     const Bt = tt.replace(/\[\[[^\]]*\]\]/g, ""),
+                       kt = null !== (rt = (0, zN.d)(Bt, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, zN.l)("\\w."))[0]) && void 0 !== rt ? rt : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Bt);
+                     return null === kt ? null : Number(kt[1])
+                   }(rt.target),
+                   Lt = null === Bt ? function(tt, rt) {
+                     var Bt;
+                     if (null === tt) return null;
+                     const kt = tt => tt >= 1 && void 0 !== rt[tt],
+                       St = MK.exec(tt);
+ ... (4 more added lines; see GitHub link above)
```

#### 1197. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14430-L14437` → after: `L14430-L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14430-L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14430-L14437) · [Before (L14430-L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14430-L14437)

```diff
-                     for (const li of RY) {
-                       const ui = li.exec(ii);
-                       if (null !== ui) {
-                         const ii = GY(ui[1]),
-                           Ui = lY.find((ui => ui > ii && ei(ui)));
-                         return void 0 === Ui ? null : {
-                           minutes: Ui,
-                           after: ii
+                     for (const Lt of nK) {
+                       const rt = Lt.exec(tt);
+                       if (null !== rt) {
+                         const tt = WK(rt[1]),
+                           Bt = iK.find((rt => rt > tt && kt(rt)));
+                         return void 0 === Bt ? null : {
+                           minutes: Bt,
+                           after: tt
```

#### 1198. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14441-L14444` → after: `L14441-L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14441-L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14441-L14444) · [Before (L14441-L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14441-L14444)

```diff
-                     const Wi = WY.exec(ii),
-                       mi = null === Wi ? null : GY(null !== (Ui = Wi[1]) && void 0 !== Ui ? Ui : Wi[2]);
-                     return null !== mi && ei(mi) ? {
-                       minutes: mi,
+                     const Nt = UK.exec(tt),
+                       gt = null === Nt ? null : WK(null !== (Bt = Nt[1]) && void 0 !== Bt ? Bt : Nt[2]);
+                     return null !== gt && kt(gt) ? {
+                       minutes: gt,
```

#### 1199. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14447-L14452` → after: `L14447-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14447-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14447-L14452) · [Before (L14447-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14447-L14452)

```diff
-                   }(ui.title, ii.percents) : null,
-                   Gi = null !== (Ri = null !== Ui && void 0 !== Ui ? Ui : null === li || void 0 === li ? void 0 : li.minutes) && void 0 !== Ri ? Ri : "dropoff" === (null === (Wi = ei.problem) || void 0 === Wi ? void 0 : Wi.kind) ? ei.problem.minute : lu.i,
-                   Ii = ii.percents[Gi],
-                   vi = IY(ii.days, ei.dailyPlays);
-                 return void 0 === Ii || Gi < 1 || null === vi ? null : {
-                   measure: null === li || null === li.after ? {
+                   }(rt.title, tt.percents) : null,
+                   Yt = null !== (St = null !== Bt && void 0 !== Bt ? Bt : null === Lt || void 0 === Lt ? void 0 : Lt.minutes) && void 0 !== St ? St : "dropoff" === (null === (Nt = kt.problem) || void 0 === Nt ? void 0 : Nt.kind) ? kt.problem.minute : gr.i,
+                   Dt = tt.percents[Yt],
+                   dt = fK(tt.days, kt.dailyPlays);
+                 return void 0 === Dt || Yt < 1 || null === dt ? null : {
+                   measure: null === Lt || null === Lt.after ? {
```

#### 1200. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14454` → after: `L14454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14454) · [Before (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14454)

```diff
-                     minutes: Gi
+                     minutes: Yt
```

#### 1201. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14457-L14458` → after: `L14457-L14458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14457-L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14457-L14458) · [Before (L14457-L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14457-L14458)

```diff
-                     minutes: Gi,
-                     after: li.after
+                     minutes: Yt,
+                     after: Lt.after
```

#### 1202. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14460-L14462` → after: `L14460-L14462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14460-L14462) · [Before (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14460-L14462)

```diff
-                   now: Math.round(Ii),
-                   helped: iY(Ii, null !== (mi = ii.typicalPercents[Gi]) && void 0 !== mi ? mi : null),
-                   wait: vi
+                   now: Math.round(Dt),
+                   helped: YK(Dt, null !== (gt = tt.typicalPercents[Yt]) && void 0 !== gt ? gt : null),
+                   wait: dt
```

#### 1203. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14466-L14471` → after: `L14466-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14466-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14466-L14471) · [Before (L14466-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14466-L14471)

```diff
-                 const ii = pz(ei.flowSteps, Ui, ei.problem);
-                 if (null === ii || ii.fromPlayers < Nz) return null;
-                 const ui = function(ii, ui, Ui) {
-                     const ei = Math.max(ui.fromPlayers, ...ii.filter((ii => ii.group === ui.group)).map((ii => ii.fromPlayers)));
-                     return null === Ui || Ui <= 0 || ei <= Ui ? {
-                       players: ui.fromPlayers,
+                 const tt = NK(kt.flowSteps, Bt, kt.problem);
+                 if (null === tt || tt.fromPlayers < lf) return null;
+                 const rt = function(tt, rt, Bt) {
+                     const kt = Math.max(rt.fromPlayers, ...tt.filter((tt => tt.group === rt.group)).map((tt => tt.fromPlayers)));
+                     return null === Bt || Bt <= 0 || kt <= Bt ? {
+                       players: rt.fromPlayers,
```

#### 1204. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14474` → after: `L14474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14474) · [Before (L14474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14474)

```diff
-                       players: ui.fromPlayers * Ui / ei,
+                       players: rt.fromPlayers * Bt / kt,
```

#### 1205. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14477-L14479` → after: `L14477-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14477-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14477-L14479) · [Before (L14477-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14477-L14479)

```diff
-                   }(ei.flowSteps, ii, ei.weeklyPlayers),
-                   Ri = ui.isScaled && ui.players < 100 ? Math.round(ui.players) : Lz(ui.players),
-                   Wi = {
+                   }(kt.flowSteps, tt, kt.weeklyPlayers),
+                   St = rt.isScaled && rt.players < 100 ? Math.round(rt.players) : gK(rt.players),
+                   Nt = {
```

#### 1206. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14481-L14482` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14481-L14482) · [Before (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14481-L14482)

```diff
-                     days: xz,
-                     count: Ri,
+                     days: Gf,
+                     count: St,
```

#### 1207. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14488-L14490` → after: `L14488-L14490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14488-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14488-L14490) · [Before (L14488-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14488-L14490)

```diff
-                     from: ii.from,
-                     to: ii.to,
-                     isOrLater: ii.isOrLater
+                     from: tt.from,
+                     to: tt.to,
+                     isOrLater: tt.isOrLater
```

#### 1208. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14492-L14494` → after: `L14492-L14494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14492-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14492-L14494) · [Before (L14492-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14492-L14494)

```diff
-                   now: Math.round(ii.share),
-                   helped: iY(ii.share, YY(ei.flowSteps, ii)),
-                   wait: Wi
+                   now: Math.round(tt.share),
+                   helped: YK(tt.share, PK(kt.flowSteps, tt)),
+                   wait: Nt
```

#### 1209. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14498-L14502` → after: `L14498-L14502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14498-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14498-L14502) · [Before (L14498-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14498-L14502)

```diff
-                 const ii = pz(ei.progressSteps, Ui, ei.problem);
-                 if (null === ii || ii.fromPlayers < Nz) return null;
-                 const ui = iY(ii.share, YY(ei.progressSteps, ii)),
-                   Ri = null !== ei.weeklyPlayers ? 2 * ei.weeklyPlayers / xz : null === ei.dailyPlays ? 1 / 0 : 2 * ei.dailyPlays,
-                   Wi = Lz(Math.max(fz, Math.min(.1 * ii.fromPlayers, Ri)));
+                 const tt = NK(kt.progressSteps, Bt, kt.problem);
+                 if (null === tt || tt.fromPlayers < lf) return null;
+                 const rt = YK(tt.share, PK(kt.progressSteps, tt)),
+                   St = null !== kt.weeklyPlayers ? 2 * kt.weeklyPlayers / Gf : null === kt.dailyPlays ? 1 / 0 : 2 * kt.dailyPlays,
+                   Nt = gK(Math.max(zf, Math.min(.1 * tt.fromPlayers, St)));
```

#### 1210. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14506-L14509` → after: `L14506-L14509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14506-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14506-L14509) · [Before (L14506-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14506-L14509)

```diff
-                     from: ii.from,
-                     to: ii.to,
-                     fromPlayers: ii.fromPlayers,
-                     toPlayers: ii.toPlayers
+                     from: tt.from,
+                     to: tt.to,
+                     fromPlayers: tt.fromPlayers,
+                     toPlayers: tt.toPlayers
```

#### 1211. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14511-L14513` → after: `L14511-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14511-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14511-L14513) · [Before (L14511-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14511-L14513)

```diff
-                   selection: ii.selection,
-                   now: Math.round(ii.share),
-                   helped: ui,
+                   selection: tt.selection,
+                   now: Math.round(tt.share),
+                   helped: rt,
```

#### 1212. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14516-L14520` → after: `L14516-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14516-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14516-L14520) · [Before (L14516-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14516-L14520)

```diff
-                     at: ii.from,
-                     players: ii.fromPlayers + Wi,
-                     more: Wi,
-                     helpedAt: ii.to,
-                     helpedPlayers: zY(ii.toPlayers, ui, Wi)
+                     at: tt.from,
+                     players: tt.fromPlayers + Nt,
+                     more: Nt,
+                     helpedAt: tt.to,
+                     helpedPlayers: jK(tt.toPlayers, rt, Nt)
```

#### 1213. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14525-L14530` → after: `L14525-L14530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14525-L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14525-L14530) · [Before (L14525-L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14525-L14530)

```diff
-                 var li;
-                 const ii = ei.playsPerDay,
-                   ui = vY(ei.dailySeries.plays),
-                   Ui = SY(ei.dailyPlays, ui);
-                 if (null === ii || null === Ui) return null;
-                 const Ri = Math.max(uY(ii.now, ii.typical, 1), ii.now + (null !== (li = null === ui || void 0 === ui ? void 0 : ui.averageMargin) && void 0 !== li ? li : 0));
+                 var Lt;
+                 const tt = kt.playsPerDay,
+                   rt = KK(kt.dailySeries.plays),
+                   Bt = ZK(kt.dailyPlays, rt);
+                 if (null === tt || null === Bt) return null;
+                 const St = Math.max(DK(tt.now, tt.typical, 1), tt.now + (null !== (Lt = null === rt || void 0 === rt ? void 0 : rt.averageMargin) && void 0 !== Lt ? Lt : 0));
```

#### 1214. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14535-L14538` → after: `L14535-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14535-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14535-L14538) · [Before (L14535-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14535-L14538)

```diff
-                   now: Math.round(ii.now),
-                   helped: Ri < 1e3 ? Math.round(Ri) : Number(Ri.toPrecision(3)),
-                   wait: "days" === Ui.kind && null !== Ui.swing ? {
-                     ...Ui,
+                   now: Math.round(tt.now),
+                   helped: St < 1e3 ? Math.round(St) : Number(St.toPrecision(3)),
+                   wait: "days" === Bt.kind && null !== Bt.swing ? {
+                     ...Bt,
```

#### 1215. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14540-L14541` → after: `L14540-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14540-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14540-L14541) · [Before (L14540-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14540-L14541)

```diff
-                       low: Cz(Ui.swing.low),
-                       high: Cz(Ui.swing.high)
+                       low: LK(Bt.swing.low),
+                       high: LK(Bt.swing.high)
```

#### 1216. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14543` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14543) · [Before (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14543)

```diff
-                   } : Ui
+                   } : Bt
```

#### 1217. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14547-L14552` → after: `L14547-L14552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14547-L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14547-L14552) · [Before (L14547-L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14547-L14552)

```diff
-                 var Gi;
-                 const ii = ei.averageSessionMinutes,
-                   ui = vY(ei.dailySeries.sessionMinutes),
-                   Ui = SY(ei.dailyPlays, ui);
-                 if (null === ii || null === Ui) return null;
-                 const Ri = ii => Math.round(10 * ii) / 10;
+                 var Yt;
+                 const tt = kt.averageSessionMinutes,
+                   rt = KK(kt.dailySeries.sessionMinutes),
+                   Bt = ZK(kt.dailyPlays, rt);
+                 if (null === tt || null === Bt) return null;
+                 const St = tt => Math.round(10 * tt) / 10;
```

#### 1218. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14557-L14560` → after: `L14557-L14560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14557-L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14557-L14560) · [Before (L14557-L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14557-L14560)

```diff
-                   now: Ri(ii.now),
-                   helped: Ri(Math.max(uY(ii.now, ii.typical, .1), ii.now + (null !== (Gi = null === ui || void 0 === ui ? void 0 : ui.averageMargin) && void 0 !== Gi ? Gi : 0))),
-                   wait: "days" === Ui.kind && null !== Ui.swing ? {
-                     ...Ui,
+                   now: St(tt.now),
+                   helped: St(Math.max(DK(tt.now, tt.typical, .1), tt.now + (null !== (Yt = null === rt || void 0 === rt ? void 0 : rt.averageMargin) && void 0 !== Yt ? Yt : 0))),
+                   wait: "days" === Bt.kind && null !== Bt.swing ? {
+                     ...Bt,
```

#### 1219. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14562-L14563` → after: `L14562-L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14562-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14562-L14563) · [Before (L14562-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14562-L14563)

```diff
-                       low: Ri(Ui.swing.low),
-                       high: Ri(Ui.swing.high)
+                       low: St(Bt.swing.low),
+                       high: St(Bt.swing.high)
```

#### 1220. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14565` → after: `L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14565) · [Before (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14565)

```diff
-                   } : Ui
+                   } : Bt
```

#### 1221. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14569-L14572` → after: `L14569-L14572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14569-L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14569-L14572) · [Before (L14569-L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14569-L14572)

```diff
-                 const ii = ei.sessionsPerPlayer,
-                   ui = null === ii ? null : IY(ii.days, ei.dailyPlays);
-                 if (null === ii || null === ui) return null;
-                 const Ui = ii => Math.round(100 * ii) / 100;
+                 const tt = kt.sessionsPerPlayer,
+                   rt = null === tt ? null : fK(tt.days, kt.dailyPlays);
+                 if (null === tt || null === rt) return null;
+                 const Bt = tt => Math.round(100 * tt) / 100;
```

#### 1222. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14576` → after: `L14576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14576) · [Before (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14576)

```diff
-                     days: ii.days
+                     days: tt.days
```

#### 1223. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14578-L14580` → after: `L14578-L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14578-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14578-L14580) · [Before (L14578-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14578-L14580)

```diff
-                   now: Ui(ii.now),
-                   helped: Ui(ii.now + Math.max(.05, null === ii.typical ? 0 : (ii.typical - ii.now) * Kz)),
-                   wait: ui
+                   now: Bt(tt.now),
+                   helped: Bt(tt.now + Math.max(.05, null === tt.typical ? 0 : (tt.typical - tt.now) * ef)),
+                   wait: rt
```

#### 1224. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14586-L14590` → after: `L14586-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14586-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14586-L14590) · [Before (L14586-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14586-L14590)

```diff
-           }(li, ii, [null !== (Ri = ii.title) && void 0 !== Ri ? Ri : "", ...wz(ii), null !== (Wi = ii.target) && void 0 !== Wi ? Wi : ""].join("\n"), ui);
-           if (null === Gi) return null;
-           const Ii = XY(ii, Ui, li, Gi.now);
-           let vi = null === Ii ? Gi.helped : Math.min(Gi.helped, Ii);
-           if (null !== Ii && Ii - vi < (vi - Gi.now) / 2 && (vi = Ii), vi <= Gi.now) return null;
+           }(Lt, tt, [null !== (St = tt.title) && void 0 !== St ? St : "", ...kK(tt), null !== (Nt = tt.target) && void 0 !== Nt ? Nt : ""].join("\n"), rt);
+           if (null === Yt) return null;
+           const Dt = hK(tt, Bt, Lt, Yt.now);
+           let dt = null === Dt ? Yt.helped : Math.min(Yt.helped, Dt);
+           if (null !== Dt && Dt - dt < (dt - Yt.now) / 2 && (dt = Dt), dt <= Yt.now) return null;
```

#### 1225. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14592-L14596` → after: `L14592-L14596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14592-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14592-L14596) · [Before (L14592-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14592-L14596)

```diff
-             measure: Si
-           } = Gi, Pi = "players" === Gi.wait.kind && "progressStep" === Si.kind ? {
-             ...Gi.wait,
-             helpedPlayers: zY(Si.toPlayers, vi, Gi.wait.more)
-           } : Gi.wait;
+             measure: xt
+           } = Yt, nt = "players" === Yt.wait.kind && "progressStep" === xt.kind ? {
+             ...Yt.wait,
+             helpedPlayers: jK(xt.toPlayers, dt, Yt.wait.more)
+           } : Yt.wait;
```

#### 1226. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14598-L14604` → after: `L14598-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14598-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14598-L14604) · [Before (L14598-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14598-L14604)

```diff
-             statKey: li,
-             ...Gi,
-             selection: null !== (mi = Gi.selection) && void 0 !== mi ? mi : null,
-             helped: vi,
-             goal: Ii,
-             wait: Pi,
-             undo: PY(ii.code, ei)
+             statKey: Lt,
+             ...Yt,
+             selection: null !== (gt = Yt.selection) && void 0 !== gt ? gt : null,
+             helped: dt,
+             goal: Dt,
+             wait: nt,
+             undo: XK(tt.code, kt)
```

#### 1227. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14608-L14609` → after: `L14608-L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14608-L14609) · [Before (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14608-L14609)

```diff
-         function zY(ii, ui, Ui) {
-           return Math.round(ii + ui / 100 * Ui)
+         function jK(tt, rt, Bt) {
+           return Math.round(tt + rt / 100 * Bt)
```

#### 1228. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14612-L14618` → after: `L14612-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14612-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14612-L14618) · [Before (L14612-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14612-L14618)

```diff
-         function YY(ii, ui) {
-           return function(ii) {
-             if (0 === ii.length) return null;
-             const ui = [...ii].sort(((ii, ui) => ii - ui)),
-               Ui = Math.floor(ui.length / 2);
-             return ui.length % 2 === 1 ? ui[Ui] : (ui[Ui - 1] + ui[Ui]) / 2
-           }(ii.filter((ii => ii !== ui && ii.group === ui.group && !ii.isBranch && ii.fromPlayers >= Nz)).map((ii => ii.share)))
+         function PK(tt, rt) {
+           return function(tt) {
+             if (0 === tt.length) return null;
+             const rt = [...tt].sort(((tt, rt) => tt - rt)),
+               Bt = Math.floor(rt.length / 2);
+             return rt.length % 2 === 1 ? rt[Bt] : (rt[Bt - 1] + rt[Bt]) / 2
+           }(tt.filter((tt => tt !== rt && tt.group === rt.group && !tt.isBranch && tt.fromPlayers >= lf)).map((tt => tt.share)))
```

#### 1229. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14621-L14622` → after: `L14621-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14621-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14621-L14622) · [Before (L14621-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14621-L14622)

```diff
-         function dY(ii) {
-           return ii.toLocaleString("en-US", {
+         function cK(tt) {
+           return tt.toLocaleString("en-US", {
```

#### 1230. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14627-L14628` → after: `L14627-L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14627-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14627-L14628) · [Before (L14627-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14627-L14628)

```diff
-         function sY(ii, ui) {
-           return 1 === ii ? ui("last 1 minute or more") : `${ui("last")} ${ii} ${ui("minutes or more")}`
+         function bK(tt, rt) {
+           return 1 === tt ? rt("last 1 minute or more") : `${rt("last")} ${tt} ${rt("minutes or more")}`
```

#### 1231. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14631` → after: `L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14631) · [Before (L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14631)

```diff
-         function OY(ii) {
+         function mK(tt) {
```

#### 1232. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14633-L14634` → after: `L14633-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14633-L14634) · [Before (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14633-L14634)

```diff
-             stat: ii.statKey,
-             selection: ii.selection
+             stat: tt.statKey,
+             selection: tt.selection
```

#### 1233. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14638` → after: `L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14638) · [Before (L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14638)

```diff
-         function tY(ii, ui) {
+         function yK(tt, rt) {
```

#### 1234. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14640-L14645` → after: `L14640-L14645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14640-L14645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14640-L14645) · [Before (L14640-L14645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14640-L14645)

```diff
-             measure: Ui,
-             now: ei,
-             wait: Ri
-           } = ii, Wi = "players" === Ri.kind || 7 === Ri.days ? ui("in a week") : `${ui("in")} ${Ri.days} ${ui("days")}`;
-           let mi;
-           switch (Ui.kind) {
+             measure: Bt,
+             now: kt,
+             wait: St
+           } = tt, Nt = "players" === St.kind || 7 === St.days ? rt("in a week") : `${rt("in")} ${St.days} ${rt("days")}`;
+           let gt;
+           switch (Bt.kind) {
```

#### 1235. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14647` → after: `L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14647) · [Before (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14647)

```diff
-               mi = [`${ui("if more than")} ${ei} ${ui("in 100")} ${ui("sessions")} ${sY(Ui.minutes,ui)}`];
+               gt = [`${rt("if more than")} ${kt} ${rt("in 100")} ${rt("sessions")} ${bK(Bt.minutes,rt)}`];
```

#### 1236. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14650-L14654` → after: `L14650-L14654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14650-L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14650-L14654) · [Before (L14650-L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14650-L14654)

```diff
-               mi = [`${ui("if more players at")} `, {
-                 code: Ui.from
-               }, ` ${ui("reach")} `, {
-                 code: Ui.to
-               }, Ui.isOrLater ? ` ${ui("or a later one")}` : "", ` ${ui("than now")} (${ei} ${ui("in 100")})`];
+               gt = [`${rt("if more players at")} `, {
+                 code: Bt.from
+               }, ` ${rt("reach")} `, {
+                 code: Bt.to
+               }, Bt.isOrLater ? ` ${rt("or a later one")}` : "", ` ${rt("than now")} (${kt} ${rt("in 100")})`];
```

#### 1237. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14657` → after: `L14657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14657) · [Before (L14657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14657)

```diff
-               mi = [`${ui("if more players at")} ${Ui.from} ${ui("reach")} ${Ui.to} ${ui("than now")} (${ei} ${ui("in 100")})`];
+               gt = [`${rt("if more players at")} ${Bt.from} ${rt("reach")} ${Bt.to} ${rt("than now")} (${kt} ${rt("in 100")})`];
```

#### 1238. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14660` → after: `L14660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14660) · [Before (L14660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14660)

```diff
-               mi = [ui("if most days have more plays than now")];
+               gt = [rt("if most days have more plays than now")];
```

#### 1239. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14663` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14663) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14663)

```diff
-               mi = [`${ui("if sessions last longer than now")} (${dY(ei)} ${ui("minutes")})`];
+               gt = [`${rt("if sessions last longer than now")} (${cK(kt)} ${rt("minutes")})`];
```

#### 1240. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14666-L14689` → after: `L14666-L14689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14666-L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14666-L14689) · [Before (L14666-L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14666-L14689)

```diff
-               mi = [ui("if players come back more often than now")]
-           }
-           return [`${ui("Check")} `, OY(ii), ` ${Wi}: `, ...mi, `, ${ui("it helped")}.`]
-         }
-         const TY = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           qY = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           hY = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function gY(ii) {
-           return TY.test(ii) || qY.test(ii) && !hY.test(ii)
-         }
- 
-         function rY(ii) {
-           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Ui = ii.steps.filter((ii => gY(ii.text))),
-             ei = new Set(ui ? Ui.slice(1) : Ui);
- ... (8 more removed lines; see GitHub link above)
+               gt = [rt("if players come back more often than now")]
+           }
+           return [`${rt("Check")} `, mK(tt), ` ${Nt}: `, ...gt, `, ${rt("it helped")}.`]
+         }
+         const FK = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           pK = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           aK = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function sK(tt) {
+           return FK.test(tt) || pK.test(tt) && !aK.test(tt)
+         }
+ 
+         function CK(tt) {
+           let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const Bt = tt.steps.filter((tt => sK(tt.text))),
+             kt = new Set(rt ? Bt.slice(1) : Bt);
+ ... (8 more added lines; see GitHub link above)
```

#### 1241. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14693-L14733` → after: `L14693-L14733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14693-L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14693-L14733) · [Before (L14693-L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14693-L14733)

```diff
-             ...ii,
-             blocks: Wi,
-             steps: ii.steps.filter(Ri)
-           }
-         }
-         const kY = BG,
-           jY = 10,
-           nY = 3,
-           VY = 8,
-           HY = /tutorial|onboarding/i,
-           EY = /event|flow|heatmap|order players/i,
-           fY = .15,
-           NY = .1,
-           yY = 3,
-           KY = .25,
-           cY = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...tt,
+             blocks: Nt,
+             steps: tt.steps.filter(St)
+           }
+         }
+         const VK = vY,
+           TK = 10,
+           uK = 3,
+           JK = 8,
+           AK = /tutorial|onboarding/i,
+           qK = /event|flow|heatmap|order players/i,
+           zK = .15,
+           lK = .1,
+           oK = 3,
+           eK = .25,
+           HK = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1242. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14735` → after: `L14735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14735) · [Before (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14735)

```diff
-               Ri = (ii, ui) => {
+               St = (tt, rt) => {
```

#### 1243. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14737-L14741` → after: `L14737-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14737-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14737-L14741) · [Before (L14737-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14737-L14741)

```diff
-                   from: MY(ii.from),
-                   to: MY(ii.to),
-                   isOrLater: ii.isOrLater,
-                   fromPlayers: ii.fromPlayers,
-                   lost: ii.lost,
+                   from: tZ(tt.from),
+                   to: tZ(tt.to),
+                   isOrLater: tt.isOrLater,
+                   fromPlayers: tt.fromPlayers,
+                   lost: tt.lost,
```

#### 1244. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14745-L14747` → after: `L14745-L14747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14745-L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14745-L14747) · [Before (L14745-L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14745-L14747)

```diff
-                   share: ii.share,
-                   players: (Ui = ii.fromPlayers, mi > 0 ? Math.min(Ui, mi) : Ui),
-                   later: ui
+                   share: tt.share,
+                   players: (Bt = tt.fromPlayers, gt > 0 ? Math.min(Bt, gt) : Bt),
+                   later: rt
```

#### 1245. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14749` → after: `L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14749) · [Before (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14749)

```diff
-                 var Ui
+                 var Bt
```

#### 1246. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14751-L14758` → after: `L14751-L14758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14751-L14758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14751-L14758) · [Before (L14751-L14758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14751-L14758)

```diff
-               li = [Wi.step, Wi.mostLost, ii.lowestShare].filter((ii => null !== ii && ei.includes(ii)));
-             return [...new Set(li)].map((ui => {
-               const Ui = function(ii, ui) {
-                   const Ui = new Set([ui]),
-                     ei = [ui];
-                   for (; ei.length > 0;) {
-                     const ui = ei.shift();
-                     for (const Ri of ii) Ri.from !== ui || Ui.has(Ri.to) || (Ui.add(Ri.to), ei.push(Ri.to))
+               Lt = [Nt.step, Nt.mostLost, tt.lowestShare].filter((tt => null !== tt && kt.includes(tt)));
+             return [...new Set(Lt)].map((rt => {
+               const Bt = function(tt, rt) {
+                   const Bt = new Set([rt]),
+                     kt = [rt];
+                   for (; kt.length > 0;) {
+                     const rt = kt.shift();
+                     for (const St of tt) St.from !== rt || Bt.has(St.to) || (Bt.add(St.to), kt.push(St.to))
```

#### 1247. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14760-L14763` → after: `L14760-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14760-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14760-L14763) · [Before (L14760-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14760-L14763)

```diff
-                   return Ui
-                 }(ii.steps, ui.to),
-                 Wi = ei.filter((ii => ii !== ui && Ui.has(ii.from)));
-               return Ri(ui, Wi.map((ii => Ri(ii, []))))
+                   return Bt
+                 }(tt.steps, rt.to),
+                 Nt = kt.filter((tt => tt !== rt && Bt.has(tt.from)));
+               return St(rt, Nt.map((tt => St(tt, []))))
```

#### 1248. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14766` → after: `L14766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14766) · [Before (L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14766)

```diff
-           if ("progressStep" === (null === Wi || void 0 === Wi ? void 0 : Wi.kind)) {
+           if ("progressStep" === (null === Nt || void 0 === Nt ? void 0 : Nt.kind)) {
```

#### 1249. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14768-L14774` → after: `L14768-L14774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14768-L14774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14768-L14774) · [Before (L14768-L14774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14768-L14774)

```diff
-               progression: ii
-             } = Wi, ui = ii.values[0].players, Ui = ii.steps.filter((ii => ii.from.players >= ui * NY)), ei = (Ui, ei) => ({
-               from: AY(ii.eventType, Ui.from.value),
-               to: AY(ii.eventType, Ui.to.value),
-               isOrLater: Ui.reached > Ui.to.players,
-               fromPlayers: Ui.from.players,
-               lost: Ui.lost,
+               progression: tt
+             } = Nt, rt = tt.values[0].players, Bt = tt.steps.filter((tt => tt.from.players >= rt * lK)), kt = (Bt, kt) => ({
+               from: EK(tt.eventType, Bt.from.value),
+               to: EK(tt.eventType, Bt.to.value),
+               isOrLater: Bt.reached > Bt.to.players,
+               fromPlayers: Bt.from.players,
+               lost: Bt.lost,
```

#### 1250. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14778-L14779` → after: `L14778-L14779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14778-L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14778-L14779) · [Before (L14778-L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14778-L14779)

```diff
-                 gameCategory: ii.gameCategory,
-                 eventType: ii.eventType,
+                 gameCategory: tt.gameCategory,
+                 eventType: tt.eventType,
```

#### 1251. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14782-L14786` → after: `L14782-L14786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14782-L14786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14782-L14786) · [Before (L14782-L14786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14782-L14786)

```diff
-               share: Ui.share,
-               players: Ui.from.players * Math.min(1, ui > 0 && mi > 0 ? mi / ui : 1),
-               later: ei
-             }), Ri = [Wi.step, Wi.mostLost, ii.lowestShare].filter((ii => null !== ii && Ui.includes(ii)));
-             return [...new Set(Ri)].map((ii => ei(ii, Ui.slice(Ui.indexOf(ii) + 1).map((ii => ei(ii, []))))))
+               share: Bt.share,
+               players: Bt.from.players * Math.min(1, rt > 0 && gt > 0 ? gt / rt : 1),
+               later: kt
+             }), St = [Nt.step, Nt.mostLost, tt.lowestShare].filter((tt => null !== tt && Bt.includes(tt)));
+             return [...new Set(St)].map((tt => kt(tt, Bt.slice(Bt.indexOf(tt) + 1).map((tt => kt(tt, []))))))
```

#### 1252. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14791-L14808` → after: `L14791-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14791-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14791-L14808) · [Before (L14791-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14791-L14808)

```diff
-         function JY(ii, ui) {
-           const Ui = (0, dG.l)(ii);
-           return Ui.startsWith(`${ui}: `) ? Ui.slice(ui.length + 2) : null
-         }
- 
-         function wY(ii, ui) {
-           var Ui, ei;
-           const Ri = function(ii) {
-             var ui, Ui, ei, Ri;
-             const Wi = null !== (ui = null === (Ui = ii.playerTotals) || void 0 === Ui ? void 0 : Ui.playerTotals) && void 0 !== ui ? ui : {},
-               mi = null !== (ei = null === (Ri = ii.flow) || void 0 === Ri ? void 0 : Ri.edges) && void 0 !== ei ? ei : [];
-             let li = null;
-             return (0, dG.d)(Wi, ((ui, Ui, ei) => {
-               var Ri;
-               const Wi = null === (Ri = ii.worldCode) || void 0 === Ri ? void 0 : Ri.events.find((ii => ii.isLiteralType && ii.eventType === Ui));
-               if (!HY.test(Ui) || void 0 === Wi || null !== Wi.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function BZ(tt, rt) {
+           const Bt = (0, KY.n)(tt);
+           return Bt.startsWith(`${rt}: `) ? Bt.slice(rt.length + 2) : null
+         }
+ 
+         function kZ(tt, rt) {
+           var Bt, kt;
+           const St = function(tt) {
+             var rt, Bt, kt, St;
+             const Nt = null !== (rt = null === (Bt = tt.playerTotals) || void 0 === Bt ? void 0 : Bt.playerTotals) && void 0 !== rt ? rt : {},
+               gt = null !== (kt = null === (St = tt.flow) || void 0 === St ? void 0 : St.edges) && void 0 !== kt ? kt : [];
+             let Lt = null;
+             return (0, KY.e)(Nt, ((rt, Bt, kt) => {
+               var St;
+               const Nt = null === (St = tt.worldCode) || void 0 === St ? void 0 : St.events.find((tt => tt.isLiteralType && tt.eventType === Bt));
+               if (!AK.test(Bt) || void 0 === Nt || null !== Nt.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1253. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14810-L14811` → after: `L14810-L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14810-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14810-L14811) · [Before (L14810-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14810-L14811)

```diff
-                     value: ui,
-                     players: Ui
+                     value: rt,
+                     players: Bt
```

#### 1254. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14813-L14814` → after: `L14813-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14813-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14813-L14814) · [Before (L14813-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14813-L14814)

```diff
-                 })).sort(((ii, ui) => ui.players - ii.players)),
-                 Ii = new Map(Gi.map(((ii, ui) => {
+                 })).sort(((tt, rt) => rt.players - tt.players)),
+                 Dt = new Map(Yt.map(((tt, rt) => {
```

#### 1255. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14816-L14818` → after: `L14816-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14816-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14816-L14818) · [Before (L14816-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14816-L14818)

```diff
-                     value: Ui
-                   } = ii;
-                   return [Ui, ui]
+                     value: Bt
+                   } = tt;
+                   return [Bt, rt]
```

#### 1256. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14820` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14820) · [Before (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14820)

```diff
-                 vi = Gi.every((ii => {
+                 dt = Yt.every((tt => {
```

#### 1257. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14822-L14824` → after: `L14822-L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14822-L14824) · [Before (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14822-L14824)

```diff
-                     value: ui
-                   } = ii;
-                   return Wi.values.includes(ui)
+                     value: rt
+                   } = tt;
+                   return Nt.values.includes(rt)
```

#### 1258. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14826` → after: `L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14826) · [Before (L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14826)

```diff
-                 Si = Gi.slice(1).every(((ii, ui) => {
+                 xt = Yt.slice(1).every(((tt, rt) => {
```

#### 1259. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14828-L14830` → after: `L14828-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14828-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14828-L14830) · [Before (L14828-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14828-L14830)

```diff
-                     players: Ui
-                   } = ii;
-                   return Ui < Gi[ui].players
+                     players: Bt
+                   } = tt;
+                   return Bt < Yt[rt].players
```

#### 1260. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14832-L14836` → after: `L14832-L14836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14832-L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14832-L14836) · [Before (L14832-L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14832-L14836)

```diff
-                 Pi = mi.some((ii => {
-                   var ui, ei;
-                   const Ri = Ii.get(null !== (ui = JY(ii.from, Ui)) && void 0 !== ui ? ui : ""),
-                     Wi = Ii.get(null !== (ei = JY(ii.to, Ui)) && void 0 !== ei ? ei : "");
-                   return void 0 !== Ri && void 0 !== Wi && Ri > Wi
+                 nt = gt.some((tt => {
+                   var rt, kt;
+                   const St = Dt.get(null !== (rt = BZ(tt.from, Bt)) && void 0 !== rt ? rt : ""),
+                     Nt = Dt.get(null !== (kt = BZ(tt.to, Bt)) && void 0 !== kt ? kt : "");
+                   return void 0 !== St && void 0 !== Nt && St > Nt
```

#### 1261. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14838-L14842` → after: `L14838-L14842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14838-L14842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14838-L14842) · [Before (L14838-L14842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14838-L14842)

```diff
-                 Di = null === li || Gi[0].players > li.values[0].players;
-               Gi.length >= nY && vi && Si && !Pi && Di && (li = {
-                 gameCategory: ui,
-                 eventType: Ui,
-                 values: Gi
+                 Ut = null === Lt || Yt[0].players > Lt.values[0].players;
+               Yt.length >= uK && dt && xt && !nt && Ut && (Lt = {
+                 gameCategory: rt,
+                 eventType: Bt,
+                 values: Yt
```

#### 1262. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14844-L14847` → after: `L14844-L14847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14844-L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14844-L14847) · [Before (L14844-L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14844-L14847)

```diff
-             })), li
-           }(ii);
-           if (null === Ri) return [];
-           const Wi = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0,
+             })), Lt
+           }(tt);
+           if (null === St) return [];
+           const Nt = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0,
```

#### 1263. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14849-L14855` → after: `L14849-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14849-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14849-L14855) · [Before (L14849-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14849-L14855)

```diff
-               values: mi,
-               eventType: li
-             } = Ri,
-             Gi = mi[0].players,
-             Ii = {
-               gameCategory: Ri.gameCategory,
-               eventType: li,
+               values: gt,
+               eventType: Lt
+             } = St,
+             Yt = gt[0].players,
+             Dt = {
+               gameCategory: St.gameCategory,
+               eventType: Lt,
```

#### 1264. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14858-L14863` → after: `L14858-L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14858-L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14858-L14863) · [Before (L14858-L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14858-L14863)

```diff
-             vi = mi.slice(1).flatMap(((ii, Ui) => {
-               const ei = mi[Ui];
-               return ei.players >= ui && ei.players >= Gi * NY ? [{
-                 from: ei,
-                 to: ii,
-                 lost: ei.players - ii.players
+             dt = gt.slice(1).flatMap(((tt, Bt) => {
+               const kt = gt[Bt];
+               return kt.players >= rt && kt.players >= Yt * lK ? [{
+                 from: kt,
+                 to: tt,
+                 lost: kt.players - tt.players
```

#### 1265. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14866-L14868` → after: `L14866-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14866-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14866-L14868) · [Before (L14866-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14866-L14868)

```diff
-             Si = (ii, ui) => ({
-               from: ii.from.value,
-               to: ii.to.value,
+             xt = (tt, rt) => ({
+               from: tt.from.value,
+               to: tt.to.value,
```

#### 1266. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14870-L14871` → after: `L14870-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14870-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14870-L14871) · [Before (L14870-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14870-L14871)

```diff
-               fromPlayers: ii.from.players,
-               lost: ii.lost,
+               fromPlayers: tt.from.players,
+               lost: tt.lost,
```

#### 1267. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14874-L14878` → after: `L14874-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14874-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14874-L14878) · [Before (L14874-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14874-L14878)

```diff
-               selection: Ii,
-               group: li,
-               share: ii.to.players / ii.from.players,
-               players: ii.from.players * Math.min(1, Gi > 0 && Wi > 0 ? Wi / Gi : 1),
-               later: ui
+               selection: Dt,
+               group: Lt,
+               share: tt.to.players / tt.from.players,
+               players: tt.from.players * Math.min(1, Yt > 0 && Nt > 0 ? Nt / Yt : 1),
+               later: rt
```

#### 1268. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14880-L14885` → after: `L14880-L14885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14880-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14880-L14885) · [Before (L14880-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14880-L14885)

```diff
-             Pi = [...vi].sort(((ii, ui) => ui.lost - ii.lost))[0],
-             Di = [...vi].sort(((ii, ui) => ii.to.players / ii.from.players - ui.to.players / ui.from.players))[0];
-           return [...new Set([Pi, Di])].flatMap((ii => {
-             if (void 0 === ii) return [];
-             const ui = vi.slice(vi.indexOf(ii) + 1).map((ii => Si(ii, [])));
-             return [Si(ii, ui)]
+             nt = [...dt].sort(((tt, rt) => rt.lost - tt.lost))[0],
+             Ut = [...dt].sort(((tt, rt) => tt.to.players / tt.from.players - rt.to.players / rt.from.players))[0];
+           return [...new Set([nt, Ut])].flatMap((tt => {
+             if (void 0 === tt) return [];
+             const rt = dt.slice(dt.indexOf(tt) + 1).map((tt => xt(tt, [])));
+             return [xt(tt, rt)]
```

#### 1269. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14889) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14889)

```diff
-         function BY(ii, ui) {
+         function SZ(tt, rt) {
```

#### 1270. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14891-L14897` → after: `L14891-L14897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14891-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14891-L14897) · [Before (L14891-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14891-L14897)

```diff
-             share: Ui,
-             players: ei,
-             later: Ri,
-             ...Wi
-           } = ii, mi = 1 - Ui - fY;
-           return mi > 0 && ei >= ui && Wi.fromPlayers >= ui ? {
-             ...Wi,
+             share: Bt,
+             players: kt,
+             later: St,
+             ...Nt
+           } = tt, gt = 1 - Bt - zK;
+           return gt > 0 && kt >= rt && Nt.fromPlayers >= rt ? {
+             ...Nt,
```

#### 1271. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14899` → after: `L14899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14899) · [Before (L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14899)

```diff
-             score: mi * ei
+             score: gt * kt
```

#### 1272. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14903-L14908` → after: `L14903-L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14903-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14903-L14908) · [Before (L14903-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14903-L14908)

```diff
-         function pY(ii, ui, Ui, ei, Ri, Wi) {
-           if (Ui.length < nY || Ui[0].players < ei) return null;
-           const mi = Ui.slice(1).flatMap(((ii, ui) => {
-             const Wi = Ui[ui],
-               mi = Ri > 0 ? Math.min(Wi.players, Ri) : Wi.players;
-             return Wi.players >= ei ? [(1 - Math.min(1, ii.players / Wi.players) - fY) * mi] : []
+         function NZ(tt, rt, Bt, kt, St, Nt) {
+           if (Bt.length < uK || Bt[0].players < kt) return null;
+           const gt = Bt.slice(1).flatMap(((tt, rt) => {
+             const Nt = Bt[rt],
+               gt = St > 0 ? Math.min(Nt.players, St) : Nt.players;
+             return Nt.players >= kt ? [(1 - Math.min(1, tt.players / Nt.players) - zK) * gt] : []
```

#### 1273. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14912-L14929` → after: `L14912-L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14912-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14912-L14929) · [Before (L14912-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14912-L14929)

```diff
-             eventType: ii,
-             order: ui,
-             values: Ui.slice(0, VY),
-             hasMore: Ui.length > VY,
-             selection: Wi,
-             score: (0, Gi.V)(mi, 0)
-           }
-         }
- 
-         function LY(ii, ui, Ui) {
-           var ei, Ri, Wi, mi;
-           const li = null !== (ei = null === (Ri = ii.stats) || void 0 === Ri ? void 0 : Ri.rankingWindow.uniquePlayers) && void 0 !== ei ? ei : 0,
-             Gi = null !== (Wi = null === (mi = ui.dropoff) || void 0 === mi ? void 0 : mi.mostAboveMedian) && void 0 !== Wi ? Wi : null;
-           if (null === Gi || li < Ui) return null;
-           const Ii = PP(Gi);
-           if (null === Ii.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: tt,
+             order: rt,
+             values: Bt.slice(0, JK),
+             hasMore: Bt.length > JK,
+             selection: Nt,
+             score: (0, Yt.P)(gt, 0)
+           }
+         }
+ 
+         function gZ(tt, rt, Bt) {
+           var kt, St, Nt, gt;
+           const Lt = null !== (kt = null === (St = tt.stats) || void 0 === St ? void 0 : St.rankingWindow.uniquePlayers) && void 0 !== kt ? kt : 0,
+             Yt = null !== (Nt = null === (gt = rt.dropoff) || void 0 === gt ? void 0 : gt.mostAboveMedian) && void 0 !== Nt ? Nt : null;
+           if (null === Yt || Lt < Bt) return null;
+           const Dt = Un(Yt);
+           if (null === Dt.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1274. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14931-L14934` → after: `L14931-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14931-L14934) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14931-L14934)

```diff
-             minute: Ii.minute,
-             ended: Ii.endedPercent,
-             typicalEnded: Ii.medianEndedPercent,
-             score: vi / 100 * li
+             minute: Dt.minute,
+             ended: Dt.endedPercent,
+             typicalEnded: Dt.medianEndedPercent,
+             score: dt / 100 * Lt
```

#### 1275. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14938-L14939` → after: `L14938-L14939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14938-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14938-L14939) · [Before (L14938-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14938-L14939)

```diff
-         function CY(ii, ui) {
-           const Ui = 1 === ii.events.filter((ii => ii.eventType === ui.eventType)).length;
+         function LZ(tt, rt) {
+           const Bt = 1 === tt.events.filter((tt => tt.eventType === rt.eventType)).length;
```

#### 1276. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14941-L14943` → after: `L14941-L14943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14941-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14941-L14943) · [Before (L14941-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14941-L14943)

```diff
-             gameCategory: ii.gameCategoryId,
-             eventType: ui.eventType,
-             eventValue: Ui ? null : ui.eventValue
+             gameCategory: tt.gameCategoryId,
+             eventType: rt.eventType,
+             eventValue: Bt ? null : rt.eventValue
```

#### 1277. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14947-L14951` → after: `L14947-L14951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14947-L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14947-L14951) · [Before (L14947-L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14947-L14951)

```diff
-         function ud(ii, ui) {
-           var Ui, ei;
-           const Ri = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0,
-             Wi = [...ii.heatmaps].sort(((ii, ui) => ui.players.totalCount - ii.players.totalCount))[0];
-           if (void 0 === Wi || Ri < ui) return null;
+         function YZ(tt, rt) {
+           var Bt, kt;
+           const St = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0,
+             Nt = [...tt.heatmaps].sort(((tt, rt) => rt.players.totalCount - tt.players.totalCount))[0];
+           if (void 0 === Nt || St < rt) return null;
```

#### 1278. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14953-L14960` → after: `L14953-L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14953-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14953-L14960) · [Before (L14953-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14953-L14960)

```diff
-             areas: mi,
-             total: li
-           } = VD(Wi.players), Gi = mi[0];
-           if (void 0 === Gi || li <= 0 || Gi.count / li < KY) return null;
-           const Ii = ii => ({
-               x: ii.x,
-               z: ii.z,
-               y: ii.busiestY
+             areas: gt,
+             total: Lt
+           } = CU(Nt.players), Yt = gt[0];
+           if (void 0 === Yt || Lt <= 0 || Yt.count / Lt < eK) return null;
+           const Dt = tt => ({
+               x: tt.x,
+               z: tt.z,
+               y: tt.busiestY
```

#### 1279. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14962` → after: `L14962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14962) · [Before (L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14962)

```diff
-             vi = Gi.count / li;
+             dt = Yt.count / Lt;
```

#### 1280. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14965-L14970` → after: `L14965-L14970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14965-L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14965-L14970) · [Before (L14965-L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14965-L14970)

```diff
-             category: Wi.gameCategoryId,
-             square: Ii(Gi),
-             share: vi,
-             next: mi.slice(1, 1 + oY).filter((ii => ii.count / li >= cY)).map((ii => ({
-               square: Ii(ii),
-               share: ii.count / li
+             category: Nt.gameCategoryId,
+             square: Dt(Yt),
+             share: dt,
+             next: gt.slice(1, 1 + vK).filter((tt => tt.count / Lt >= HK)).map((tt => ({
+               square: Dt(tt),
+               share: tt.count / Lt
```

#### 1281. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14973` → after: `L14973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14973) · [Before (L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14973)

```diff
-               gameCategory: Wi.gameCategoryId,
+               gameCategory: Nt.gameCategoryId,
```

#### 1282. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14977-L14993` → after: `L14977-L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14977-L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14977-L14993) · [Before (L14977-L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14977-L14993)

```diff
-             score: (vi - KY) * Ri
-           }
-         }
-         const Ud = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           ed = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Rd(ii, ui) {
-           var Ui, ei, Ri, Wi;
-           if (! function(ii) {
-               var ui, Ui, ei, Ri;
-               const Wi = ii.worldCode;
-               return [...(null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.functions) && void 0 !== ui ? ui : []).map((ii => ii.name)), ...(null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.constants) && void 0 !== Ui ? Ui : []).map((ii => ii.name)), ...(null !== … [truncated]
-             }(ii)) return null;
-           const mi = ii.heatmaps.some((ii => ii.players.totalCount > 0 || ii.events.some((ii => ii.heatmap.totalCount > 0)))),
-             li = ii.missing.some((ii => EY.test(ii)));
-           if ((null !== (Ui = null === (ei = ii.flow) || void 0 === ei ? void 0 : ei.edges.length) && void 0 !== Ui ? Ui : 0) > 0 || ui.progressions.length > 0 || mi || li) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (dt - eK) * St
+           }
+         }
+         const DZ = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           dZ = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function xZ(tt, rt) {
+           var Bt, kt, St, Nt;
+           if (! function(tt) {
+               var rt, Bt, kt, St;
+               const Nt = tt.worldCode;
+               return [...(null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.functions) && void 0 !== rt ? rt : []).map((tt => tt.name)), ...(null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.constants) && void 0 !== Bt ? Bt : []).map((tt => tt.name)), ...(null !== … [truncated]
+             }(tt)) return null;
+           const gt = tt.heatmaps.some((tt => tt.players.totalCount > 0 || tt.events.some((tt => tt.heatmap.totalCount > 0)))),
+             Lt = tt.missing.some((tt => qK.test(tt)));
+           if ((null !== (Bt = null === (kt = tt.flow) || void 0 === kt ? void 0 : kt.edges.length) && void 0 !== Bt ? Bt : 0) > 0 || rt.progressions.length > 0 || gt || Lt) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1283. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14996` → after: `L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L14996) · [Before (L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L14996)

```diff
-             line: bS(ii.worldCode, Gi),
+             line: Hx(tt.worldCode, Yt),
```

#### 1284. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15001-L15014` → after: `L15001-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15001-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15001-L15014) · [Before (L15001-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15001-L15014)

```diff
-         function Wd(ii) {
-           var ui, Ui, ei, Ri;
-           const Wi = sD(ii),
-             mi = null !== (ui = null === (Ui = ii.stats) || void 0 === Ui ? void 0 : Ui.rankingWindow.uniquePlayers) && void 0 !== ui ? ui : 0,
-             li = mi >= jY && mi < kY,
-             Gi = li ? jY : kY,
-             Ii = function(ii, ui) {
-               return ii.flatMap((ii => {
-                 const Ui = BY(ii, ui);
-                 if (null === Ui) return [];
-                 const ei = ii.later.map((ii => BY(ii, ui))).filter((ii => null !== ii && ii.lost >= Ui.lost * xY)).sort(((ii, ui) => ui.lost - ii.lost))[0];
-                 return [void 0 === ei ? Ui : {
-                   ...Ui,
-                   next: ei
+         function nZ(tt) {
+           var rt, Bt, kt, St;
+           const Nt = OU(tt),
+             gt = null !== (rt = null === (Bt = tt.stats) || void 0 === Bt ? void 0 : Bt.rankingWindow.uniquePlayers) && void 0 !== rt ? rt : 0,
+             Lt = gt >= TK && gt < VK,
+             Yt = Lt ? TK : VK,
+             Dt = function(tt, rt) {
+               return tt.flatMap((tt => {
+                 const Bt = SZ(tt, rt);
+                 if (null === Bt) return [];
+                 const kt = tt.later.map((tt => SZ(tt, rt))).filter((tt => null !== tt && tt.lost >= Bt.lost * GK)).sort(((tt, rt) => rt.lost - tt.lost))[0];
+                 return [void 0 === kt ? Bt : {
+                   ...Bt,
+                   next: kt
```

#### 1285. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15016-L15021` → after: `L15016-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15016-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15016-L15021) · [Before (L15016-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15016-L15021)

```diff
-               })).sort(((ii, ui) => ui.score - ii.score)).slice(0, FY)
-             }([...bY(ii, Wi, Gi), ...wY(ii, Gi)], Gi),
-             vi = null !== (ei = li ? function(ii, ui, Ui) {
-               var ei, Ri;
-               const Wi = SP(null !== (ei = null === (Ri = ii.playerTotals) || void 0 === Ri ? void 0 : Ri.playerTotals) && void 0 !== ei ? ei : {}, ui)[0];
-               if (void 0 === Wi) return null;
+               })).sort(((tt, rt) => rt.score - tt.score)).slice(0, IK)
+             }([...rZ(tt, Nt, Yt), ...kZ(tt, Yt)], Yt),
+             dt = null !== (kt = Lt ? function(tt, rt, Bt) {
+               var kt, St;
+               const Nt = nn(null !== (kt = null === (St = tt.playerTotals) || void 0 === St ? void 0 : St.playerTotals) && void 0 !== kt ? kt : {}, rt)[0];
+               if (void 0 === Nt) return null;
```

#### 1286. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15023-L15024` → after: `L15023-L15024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15023-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15023-L15024) · [Before (L15023-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15023-L15024)

```diff
-                 eventType: mi
-               } = Wi, li = Wi.values.map((ii => {
+                 eventType: gt
+               } = Nt, Lt = Nt.values.map((tt => {
```

#### 1287. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15026-L15028` → after: `L15026-L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15026-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15026-L15028) · [Before (L15026-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15026-L15028)

```diff
-                   value: ui,
-                   players: Ui
-                 } = ii;
+                   value: rt,
+                   players: Bt
+                 } = tt;
```

#### 1288. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15030-L15031` → after: `L15030-L15031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15030-L15031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15030-L15031) · [Before (L15030-L15031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15030-L15031)

```diff
-                   name: AY(mi, ui),
-                   players: Ui
+                   name: EK(gt, rt),
+                   players: Bt
```

#### 1289. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15033-L15035` → after: `L15033-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15033-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15033-L15035) · [Before (L15033-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15033-L15035)

```diff
-               })), Gi = {
-                 gameCategory: Wi.gameCategory,
-                 eventType: mi,
+               })), Yt = {
+                 gameCategory: Nt.gameCategory,
+                 eventType: gt,
```

#### 1290. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15037-L15039` → after: `L15037-L15039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15037-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15037-L15039) · [Before (L15037-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15037-L15039)

```diff
-               }, Ii = pY(mi, "number", li, ui, Ui, Gi), vi = Wi.steps.filter((ii => ii.from.players >= aY && 1 - ii.share > fY)).sort(((ii, ui) => ii.share - ui.share || ui.lost - ii.lost))[0];
-               return "ladder" !== (null === Ii || void 0 === Ii ? void 0 : Ii.kind) || void 0 === vi ? Ii : {
-                 ...Ii,
+               }, Dt = NZ(gt, "number", Lt, rt, Bt, Yt), dt = Nt.steps.filter((tt => tt.from.players >= RK && 1 - tt.share > zK)).sort(((tt, rt) => tt.share - rt.share || rt.lost - tt.lost))[0];
+               return "ladder" !== (null === Dt || void 0 === Dt ? void 0 : Dt.kind) || void 0 === dt ? Dt : {
+                 ...Dt,
```

#### 1291. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15041-L15045` → after: `L15041-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15041-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15041-L15045) · [Before (L15041-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15041-L15045)

```diff
-                   from: AY(mi, vi.from.value),
-                   to: AY(mi, vi.to.value),
-                   fromPlayers: vi.from.players,
-                   reached: vi.reached,
-                   isOrLater: vi.reached > vi.to.players
+                   from: EK(gt, dt.from.value),
+                   to: EK(gt, dt.to.value),
+                   fromPlayers: dt.from.players,
+                   reached: dt.reached,
+                   isOrLater: dt.reached > dt.to.players
```

#### 1292. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15048-L15055` → after: `L15048-L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15048-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15048-L15055) · [Before (L15048-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15048-L15055)

```diff
-             }(ii, Gi, mi) : null) && void 0 !== ei ? ei : 0 === Ii.length ? function(ii, ui, Ui) {
-               var ei, Ri;
-               let Wi = null;
-               const mi = null !== (ei = null === (Ri = ii.playerTotals) || void 0 === Ri ? void 0 : Ri.playerTotals) && void 0 !== ei ? ei : {};
-               return (0, dG.d)(mi, ((ii, ei, Ri) => {
-                 if (!HY.test(ei)) return;
-                 const mi = pY(ei, "players", Object.entries(Ri).map((ii => {
-                   let [ui, Ui] = ii;
+             }(tt, Yt, gt) : null) && void 0 !== kt ? kt : 0 === Dt.length ? function(tt, rt, Bt) {
+               var kt, St;
+               let Nt = null;
+               const gt = null !== (kt = null === (St = tt.playerTotals) || void 0 === St ? void 0 : St.playerTotals) && void 0 !== kt ? kt : {};
+               return (0, KY.e)(gt, ((tt, kt, St) => {
+                 if (!AK.test(kt)) return;
+                 const gt = NZ(kt, "players", Object.entries(St).map((tt => {
+                   let [rt, Bt] = tt;
```

#### 1293. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15057-L15058` → after: `L15057-L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15057-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15057-L15058) · [Before (L15057-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15057-L15058)

```diff
-                     name: ui,
-                     players: Ui
+                     name: rt,
+                     players: Bt
```

#### 1294. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15060-L15062` → after: `L15060-L15062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15060-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15060-L15062) · [Before (L15060-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15060-L15062)

```diff
-                 })).sort(((ii, ui) => ui.players - ii.players)), ui, Ui, {
-                   gameCategory: ii,
-                   eventType: ei,
+                 })).sort(((tt, rt) => rt.players - tt.players)), rt, Bt, {
+                   gameCategory: tt,
+                   eventType: kt,
```

#### 1295. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15065-L15077` → after: `L15065-L15077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15065-L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15065-L15077) · [Before (L15065-L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15065-L15077)

```diff
-                 "ladder" === (null === mi || void 0 === mi ? void 0 : mi.kind) && (null === Wi || mi.values[0].players > Wi.values[0].players) && (Wi = mi)
-               })), Wi
-             }(ii, Gi, mi) : null,
-             Si = null === vi ? Ii : [vi],
-             Pi = LY(ii, Wi, Gi),
-             Di = null !== (Ri = function(ii, ui) {
-               var Ui, ei;
-               const Ri = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0;
-               if (Ri < ui) return null;
-               let Wi = null;
-               for (const mi of ii.heatmaps)
-                 for (const Ui of mi.events) {
-                   if (!(0, Vv.f)(Ui.eventType) || null !== (0, YG.g)(Ui.eventType, Ui.eventValue, ii.worldCode)) continue;
+                 "ladder" === (null === gt || void 0 === gt ? void 0 : gt.kind) && (null === Nt || gt.values[0].players > Nt.values[0].players) && (Nt = gt)
+               })), Nt
+             }(tt, Yt, gt) : null,
+             xt = null === dt ? Dt : [dt],
+             nt = gZ(tt, Nt, Yt),
+             Ut = null !== (St = function(tt, rt) {
+               var Bt, kt;
+               const St = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0;
+               if (St < rt) return null;
+               let Nt = null;
+               for (const gt of tt.heatmaps)
+                 for (const Bt of gt.events) {
+                   if (!(0, Fd.k)(Bt.eventType) || null !== (0, fY.j)(Bt.eventType, Bt.eventValue, tt.worldCode)) continue;
```

#### 1296. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15079-L15082` → after: `L15079-L15082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15079-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15079-L15082) · [Before (L15079-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15079-L15082)

```diff
-                     areas: ei,
-                     total: Ri
-                   } = VD(Ui.heatmap), li = ei[0];
-                   void 0 === li || Ri < ui || li.count / Ri < KY || null !== Wi && li.count <= Wi.count || (Wi = {
+                     areas: kt,
+                     total: St
+                   } = CU(Bt.heatmap), Lt = kt[0];
+                   void 0 === Lt || St < rt || Lt.count / St < eK || null !== Nt && Lt.count <= Nt.count || (Nt = {
```

#### 1297. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15084` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15084) · [Before (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15084)

```diff
-                     category: mi.gameCategoryId,
+                     category: gt.gameCategoryId,
```

#### 1298. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15086-L15088)

```diff
-                       x: li.x,
-                       z: li.z,
-                       y: li.busiestY
+                       x: Lt.x,
+                       z: Lt.z,
+                       y: Lt.busiestY
```

#### 1299. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15090-L15093` → after: `L15090-L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15090-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15090-L15093) · [Before (L15090-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15090-L15093)

```diff
-                     count: li.count,
-                     total: Ri,
-                     death: "" === Ui.eventValue ? null : `${Ui.eventType}: ${Ui.eventValue}`,
-                     selection: CY(mi, Ui)
+                     count: Lt.count,
+                     total: St,
+                     death: "" === Bt.eventValue ? null : `${Bt.eventType}: ${Bt.eventValue}`,
+                     selection: LZ(gt, Bt)
```

#### 1300. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15096-L15098` → after: `L15096-L15098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15096-L15098) · [Before (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15096-L15098)

```diff
-               return null === Wi ? null : {
-                 ...Wi,
-                 score: (Wi.count / Wi.total - KY) * Ri
+               return null === Nt ? null : {
+                 ...Nt,
+                 score: (Nt.count / Nt.total - eK) * St
```

#### 1301. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15100-L15111` → after: `L15100-L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15100-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15100-L15111) · [Before (L15100-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15100-L15111)

```diff
-             }(ii, Gi)) && void 0 !== Ri ? Ri : ud(ii, Gi),
-             Zi = null !== Pi && (0 === Si.length || Pi.score > Si[0].score) ? [Pi, ...Si] : Si,
-             Xi = (null === Di ? Zi : [...Zi, Di]).map((ii => li ? {
-               ...ii,
-               fewPlayers: mi
-             } : ii)),
-             Qi = Rd(ii, Wi);
-           return null === Qi ? Xi : [...Xi, Qi]
-         }
- 
-         function md(ii) {
-           return ` ${ii.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const ld=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Gd(ii,ui){const Ui=md(ui);switch(ii.kind){case"step":{const ui=function(ii){var ui,Ui;return null!==(ui … [truncated]
+             }(tt, Yt)) && void 0 !== St ? St : YZ(tt, Yt),
+             Mt = null !== nt && (0 === xt.length || nt.score > xt[0].score) ? [nt, ...xt] : xt,
+             it = (null === Ut ? Mt : [...Mt, Ut]).map((tt => Lt ? {
+               ...tt,
+               fewPlayers: gt
+             } : tt)),
+             Wt = xZ(tt, Nt);
+           return null === Wt ? it : [...it, Wt]
+         }
+ 
+         function UZ(tt) {
+           return ` ${tt.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const MZ=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function iZ(tt,rt){const Bt=UZ(rt);switch(tt.kind){case"step":{const rt=function(tt){var rt,Bt;return null!==(rt … [truncated]
```

#### 1302. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15113` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15113) · [Before (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15113)

```diff
-             ui[1]
+             rt[1]
```

#### 1303. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15116) · [Before (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15116)

```diff
-             ui[2]
+             rt[2]
```

#### 1304. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15118) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15118)

```diff
-           `]}(ii).some((ii=>function(ii,ui){const Ui=md(ui).trim();return""!==Ui&&ii.includes(`
+           `]}(tt).some((tt=>function(tt,rt){const Bt=UZ(rt).trim();return""!==Bt&&tt.includes(`
```

#### 1305. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15120` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15120) · [Before (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15120)

```diff
-             Ui
+             Bt
```

#### 1306. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15122) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15122)

```diff
-           `)}(Ui,ii)));return ei(ii.to)||ei(ii.from)&&null!==ui&&Ui.includes(`
+           `)}(Bt,tt)));return kt(tt.to)||kt(tt.from)&&null!==rt&&Bt.includes(`
```

#### 1307. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15124` → after: `L15124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15124) · [Before (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15124)

```diff
-             ui
+             rt
```

#### 1308. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15126) · [Before (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15126)

```diff
-           `)}case"deaths":case"place":{const{square:Ui}=ii;return function(ii){return[...ii.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ii=>({x:Number(ii[1]),z:Number(ii[2])})))}(ui).some((ii=>function(ii,ui){return ii.x>=ui.x&&ii.x<ui.x+rD&&ii.z>=u … [truncated]
+           `)}case"deaths":case"place":{const{square:Bt}=tt;return function(tt){return[...tt.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((tt=>({x:Number(tt[1]),z:Number(tt[2])})))}(rt).some((tt=>function(tt,rt){return tt.x>=rt.x&&tt.x<rt.x+FU&&tt.z>=r … [truncated]
```

#### 1309. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15128` → after: `L15128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15128) · [Before (L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15128)

```diff
-             ei
+             kt
```

#### 1310. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15132` → after: `L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15132) · [Before (L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15132)

```diff
-             ei
+             kt
```

#### 1311. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15136)

```diff
-             ei
+             kt
```

#### 1312. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15140` → after: `L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15140) · [Before (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15140)

```diff
-             ei
+             kt
```

#### 1313. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15144` → after: `L15144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15144) · [Before (L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15144)

```diff
-             ii
+             tt
```

#### 1314. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15146` → after: `L15146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15146) · [Before (L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15146)

```diff
-           `)))}}}function Id(ii,ui,Ui){if("young"===Ui){var ei;const Ui=[ii.reduce(((ii,ui)=>"unseen"!==ui.kind&&(null===ii||ui.score>ii.score)?ui:ii),null),null!==(ei=ii.find((ii=>"unseen"===ii.kind)))&&void 0!==ei?ei:null].find((ii=>null!==ii&&!Gd(ii,ui)));return void 0===Ui||n … [truncated]
+           `)))}}}function WZ(tt,rt,Bt){if("young"===Bt){var kt;const Bt=[tt.reduce(((tt,rt)=>"unseen"!==rt.kind&&(null===tt||rt.score>tt.score)?rt:tt),null),null!==(kt=tt.find((tt=>"unseen"===tt.kind)))&&void 0!==kt?kt:null].find((tt=>null!==tt&&!iZ(tt,rt)));return void 0===Bt||n … [truncated]
```

#### 1315. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15148)

```diff
-             ii
+             tt
```

#### 1316. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15151` → after: `L15151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15151) · [Before (L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15151)

```diff
-             ei[2]
+             kt[2]
```

#### 1317. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15155) · [Before (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15155)

```diff
-             ii
+             tt
```

#### 1318. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15158` → after: `L15158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15158) · [Before (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15158)

```diff
-             ui
+             rt
```

#### 1319. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15162) · [Before (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15162)

```diff
-             ii.x
+             tt.x
```

#### 1320. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15165` → after: `L15165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15165) · [Before (L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15165)

```diff
-             ii.x + Ui
+             tt.x + Bt
```

#### 1321. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15167) · [Before (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15167)

```diff
-             ii.z
+             tt.z
```

#### 1322. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15170` → after: `L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15170) · [Before (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15170)

```diff
-             ii.z + Ui
+             tt.z + Bt
```

#### 1323. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15173)

```diff
-             ui ? ` (height y ${ii.y})` : ""
+             rt ? ` (height y ${tt.y})` : ""
```

#### 1324. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15177)

```diff
-             ii.x + ui
+             tt.x + rt
```

#### 1325. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15179` → after: `L15179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15179) · [Before (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15179)

```diff
-             ii.z + ui
+             tt.z + rt
```

#### 1326. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15183` → after: `L15183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15183) · [Before (L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15183)

```diff
-             ui("deaths")
+             rt("deaths")
```

#### 1327. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15185` → after: `L15185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15185) · [Before (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15185)

```diff
-           `];const Ui=ii.indexOf(": "),ei=-1===Ui?null:function(ii){const ui=ii.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ii=>""!==ii));return ui.length>0&&ui.length<=3&&ui.every((ii=>/^[A-Za-z]+$/.test(ii)&&!/^[a-z]{3,}ed$/i.test(ii)&&!Zd.test(ii.toLowerCase()) … [truncated]
+           `];const Bt=tt.indexOf(": "),kt=-1===Bt?null:function(tt){const rt=tt.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((tt=>""!==tt));return rt.length>0&&rt.length<=3&&rt.every((tt=>/^[A-Za-z]+$/.test(tt)&&!/^[a-z]{3,}ed$/i.test(tt)&&!QZ.test(tt.toLowerCase()) … [truncated]
```

#### 1328. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15187` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15187) · [Before (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15187)

```diff
-             ui("deaths logged as")
+             rt("deaths logged as")
```

#### 1329. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15191) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15191)

```diff
-             ei
+             kt
```

#### 1330. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15194` → after: `L15194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15194) · [Before (L15194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15194)

```diff
-             ui("deaths")
+             rt("deaths")
```

#### 1331. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15198` → after: `L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15198) · [Before (L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15198)

```diff
-             ii.to
+             tt.to
```

#### 1332. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15201` → after: `L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15201) · [Before (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15201)

```diff
-             Ui("or later")
+             Bt("or later")
```

#### 1333. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15205` → after: `L15205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15205) · [Before (L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15205)

```diff
-             (0, xW.d)(ii.group)
+             (0, qN.e)(tt.group)
```

#### 1334. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15207) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15207)

```diff
-             ii.from
+             tt.from
```

#### 1335. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15210) · [Before (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15210)

```diff
-             ii.to
+             tt.to
```

#### 1336. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15214` → after: `L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15214) · [Before (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15214)

```diff
-             (0, xW.j)(ii.lost)
+             (0, qN.m)(tt.lost)
```

#### 1337. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15217` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15217) · [Before (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15217)

```diff
-             Ui("of the")
+             Bt("of the")
```

#### 1338. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15220` → after: `L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15220) · [Before (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15220)

```diff
-             (0, xW.j)(ii.fromPlayers)
+             (0, qN.m)(tt.fromPlayers)
```

#### 1339. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15223` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15223) · [Before (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15223)

```diff
-             Ui("players who reached")
+             Bt("players who reached")
```

#### 1340. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15226` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15226) · [Before (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15226)

```diff
-             ii.from
+             tt.from
```

#### 1341. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15229` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15229) · [Before (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15229)

```diff
-             Ui("didn't reach")
+             Bt("didn't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15232) · [Before (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15232)

```diff
-             Ri
+             St
```

#### 1343. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15234` → after: `L15234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15234) · [Before (L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15234)

```diff
-             Gi
+             Yt
```

#### 1344. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15237` → after: `L15237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15237) · [Before (L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15237)

```diff
-             Wi
+             Nt
```

#### 1345. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15240` → after: `L15240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15240) · [Before (L15240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15240)

```diff
-             Ui("in 100 players who get to")
+             Bt("in 100 players who get to")
```

#### 1346. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15243) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15243)

```diff
-             ii.from
+             tt.from
```

#### 1347. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15246)

```diff
-             Ui("don't get to")
+             Bt("don't get to")
```

#### 1348. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15249)

```diff
-             Ri
+             St
```

#### 1349. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15253)

```diff
-             Wi
+             Nt
```

#### 1350. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15256) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15256)

```diff
-             Ui("of every 100 players who reach")
+             Bt("of every 100 players who reach")
```

#### 1351. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15259` → after: `L15259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15259) · [Before (L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15259)

```diff
-             ii.from
+             tt.from
```

#### 1352. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15261` → after: `L15261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15261) · [Before (L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15261)

```diff
-             (0, xW.j)(ii.fromPlayers)
+             (0, qN.m)(tt.fromPlayers)
```

#### 1353. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15263` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15263) · [Before (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15263)

```diff
-             Ui("don't reach")
+             Bt("don't reach")
```

#### 1354. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15266` → after: `L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15266) · [Before (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15266)

```diff
-             Ri
+             St
```

#### 1355. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15268` → after: `L15268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15268) · [Before (L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15268)

```diff
-             (0, xW.j)(ii.fromPlayers - ii.lost)
+             (0, qN.m)(tt.fromPlayers - tt.lost)
```

#### 1356. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15270)

```diff
-             Gi
+             Yt
```

#### 1357. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15274` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15274) · [Before (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15274)

```diff
-             Wi
+             Nt
```

#### 1358. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15277` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15277) · [Before (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15277)

```diff
-             Ui("of every 100 players who reach")
+             Bt("of every 100 players who reach")
```

#### 1359. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15280` → after: `L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15280) · [Before (L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15280)

```diff
-             ii.from
+             tt.from
```

#### 1360. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15283` → after: `L15283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15283) · [Before (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15283)

```diff
-             Ui("don't reach")
+             Bt("don't reach")
```

#### 1361. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15286) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15286)

```diff
-             Ri
+             St
```

#### 1362. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15288` → after: `L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15288) · [Before (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15288)

```diff
-               (0, xW.j)(ii.lost)
+               (0, qN.m)(tt.lost)
```

#### 1363. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15291` → after: `L15291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15291) · [Before (L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15291)

```diff
-               Ui("of")
+               Bt("of")
```

#### 1364. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15294` → after: `L15294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15294) · [Before (L15294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15294)

```diff
-               (0, xW.j)(ii.fromPlayers)
+               (0, qN.m)(tt.fromPlayers)
```

#### 1365. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15296) · [Before (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15296)

```diff
-               Gi
+               Yt
```

#### 1366. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15299)

```diff
-             Ui("in")
+             Bt("in")
```

#### 1367. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15302)

```diff
-             ii.category
+             tt.category
```

#### 1368. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15306)

```diff
-             (0, xW.j)(ii.count)
+             (0, qN.m)(tt.count)
```

#### 1369. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15309)

```diff
-             Ui("of")
+             Bt("of")
```

#### 1370. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15312) · [Before (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15312)

```diff
-             (0, xW.j)(ii.total)
+             (0, qN.m)(tt.total)
```

#### 1371. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15314` → after: `L15314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15314) · [Before (L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15314)

```diff
-           `:null,mi=vd(ii.count,ii.total),li=Xd(ii.death,Ui);return ui?{label:2*ii.count>ii.total?Ui("Most deaths"):Ui("Many deaths"),parts:[null!==Wi&&void 0!==Wi?Wi:`
+           `:null,gt=fZ(tt.count,tt.total),Lt=wZ(tt.death,Bt);return rt?{label:2*tt.count>tt.total?Bt("Most deaths"):Bt("Many deaths"),parts:[null!==Nt&&void 0!==Nt?Nt:`
```

#### 1372. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15316)

```diff
-             mi
+             gt
```

#### 1373. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15319)

```diff
-             Ui("in 100")
+             Bt("in 100")
```

#### 1374. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15323)

```diff
-             Ui("happen near")
+             Bt("happen near")
```

#### 1375. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15326)

```diff
-             Dd(ii.square)
+             XZ(tt.square)
```

#### 1376. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15329` → after: `L15329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15329) · [Before (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15329)

```diff
-             Ri
+             St
```

#### 1377. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15333)

```diff
-             Ui("Death hotspot")
+             Bt("Death hotspot")
```

#### 1378. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15336` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15336) · [Before (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15336)

```diff
-             Ri
+             St
```

#### 1379. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15338` → after: `L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15338) · [Before (L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15338)

```diff
-           `,parts:[null!==Wi&&void 0!==Wi?Wi:`
+           `,parts:[null!==Nt&&void 0!==Nt?Nt:`
```

#### 1380. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15340)

```diff
-             mi
+             gt
```

#### 1381. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15343)

```diff
-             Ui("of every 100")
+             Bt("of every 100")
```

#### 1382. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15347)

```diff
-             Ri
+             St
```

#### 1383. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15350)

```diff
-             Ui("in the past week happened at")
+             Bt("in the past week happened at")
```

#### 1384. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15353` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15353) · [Before (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15353)

```diff
-             Pd(ii.square)
+             ZZ(tt.square)
```

#### 1385. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15357)

```diff
-             Ui("in")
+             Bt("in")
```

#### 1386. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15360) · [Before (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15360)

```diff
-             ii.category
+             tt.category
```

#### 1387. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15364` → after: `L15364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15364) · [Before (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15364)

```diff
-             Ui("near")
+             Bt("near")
```

#### 1388. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15367` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15367) · [Before (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15367)

```diff
-             Dd(ii.square)
+             XZ(tt.square)
```

#### 1389. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15370` → after: `L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15370) · [Before (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15370)

```diff
-             ei
+             kt
```

#### 1390. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15372` → after: `L15372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15372) · [Before (L15372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15372)

```diff
-             Ri
+             St
```

#### 1391. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15375` → after: `L15375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15375) · [Before (L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15375)

```diff
-             Ui("in 100 minutes of play")
+             Bt("in 100 minutes of play")
```

#### 1392. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15379` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15379) · [Before (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15379)

```diff
-             Pd(ui, !1)
+             ZZ(rt, !1)
```

#### 1393. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15381` → after: `L15381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15381) · [Before (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15381)

```diff
-               vd(ei, 1)
+               fZ(kt, 1)
```

#### 1394. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15384) · [Before (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15384)

```diff
-               Ui("of 100")
+               Bt("of 100")
```

#### 1395. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15387` → after: `L15387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15387) · [Before (L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15387)

```diff
-             Ui("Busiest place")
+             Bt("Busiest place")
```

#### 1396. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15390` → after: `L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15390) · [Before (L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15390)

```diff
-             ei
+             kt
```

#### 1397. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15394` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15394) · [Before (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15394)

```diff
-             Pd(ii.square)
+             ZZ(tt.square)
```

#### 1398. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15396` → after: `L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15396) · [Before (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15396)

```diff
-             Ui("with")
+             Bt("with")
```

#### 1399. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15399)

```diff
-             Ri
+             St
```

#### 1400. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15402` → after: `L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15402) · [Before (L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15402)

```diff
-             Ui("of every 100 minutes played")
+             Bt("of every 100 minutes played")
```

#### 1401. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15405` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15405) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15405)

```diff
-             0 === Wi.length ? "" : `; ${Ui("next busiest")}: ${Wi.join(", ")}`
+             0 === Nt.length ? "" : `; ${Bt("next busiest")}: ${Nt.join(", ")}`
```

#### 1402. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15409` → after: `L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15409) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15409)

```diff
-             ei
+             kt
```

#### 1403. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15411)

```diff
-             (0, xW.j)(Ri)
+             (0, qN.m)(St)
```

#### 1404. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15414)

```diff
-             0 === ui ? ` ${Ui("players")}` : ""
+             0 === rt ? ` ${Bt("players")}` : ""
```

#### 1405. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15418) · [Before (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15418)

```diff
-             Ui("Players per")
+             Bt("Players per")
```

#### 1406. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15421)

```diff
-             ii.eventType
+             tt.eventType
```

#### 1407. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15424)

```diff
-             Ui("event")
+             Bt("event")
```

#### 1408. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15428)

```diff
-             Ui("Players at each")
+             Bt("Players at each")
```

#### 1409. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15431)

```diff
-             ii.eventType
+             tt.eventType
```

#### 1410. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15434` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15434) · [Before (L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15434)

```diff
-             Sd(Wi.from, Wi.to)
+             KZ(Nt.from, Nt.to)
```

#### 1411. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15437` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15437) · [Before (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15437)

```diff
-             Wi.isOrLater ? ` ${Ui("or later")}` : ""
+             Nt.isOrLater ? ` ${Bt("or later")}` : ""
```

#### 1412. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15440)

```diff
-             Ui("loses the most")
+             Bt("loses the most")
```

#### 1413. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15442) · [Before (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15442)

```diff
-             (0, xW.j)(Wi.fromPlayers)
+             (0, qN.m)(Nt.fromPlayers)
```

#### 1414. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15445` → after: `L15445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15445) · [Before (L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15445)

```diff
-             (0, xW.j)(Wi.reached)
+             (0, qN.m)(Nt.reached)
```

#### 1415. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15448` → after: `L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15448) · [Before (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15448)

```diff
-             Ui("players")
+             Bt("players")
```

#### 1416. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15452` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15452) · [Before (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15452)

```diff
-             Ri
+             St
```

#### 1417. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15454) · [Before (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15454)

```diff
-             ui.join(", ")
+             rt.join(", ")
```

#### 1418. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15457)

```diff
-             ii.hasMore ? ", \u2026" : ""
+             tt.hasMore ? ", \u2026" : ""
```

#### 1419. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15460)

```diff
-             mi
+             gt
```

#### 1420. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15464)

```diff
-             Ri
+             St
```

#### 1421. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15467` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15467) · [Before (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15467)

```diff
-             Ui("This line, first inside")
+             Bt("This line, first inside")
```

#### 1422. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15470) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15470)

```diff
-             Ui("would log it")
+             Bt("would log it")
```

#### 1423. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15473` → after: `L15473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15473) · [Before (L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15473)

```diff
-             Ui("between minute")
+             Bt("between minute")
```

#### 1424. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15476)

```diff
-             ii.minute - 1
+             tt.minute - 1
```

#### 1425. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15479)

```diff
-             Ui("and")
+             Bt("and")
```

#### 1426. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15482) · [Before (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15482)

```diff
-             ii.minute
+             tt.minute
```

#### 1427. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15486)

```diff
-             Ui("Minute")
+             Bt("Minute")
```

#### 1428. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15489)

```diff
-             ii.minute
+             tt.minute
```

#### 1429. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15493)

```diff
-             ii.ended
+             tt.ended
```

#### 1430. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15496)

```diff
-             Ui("in 100 plays end")
+             Bt("in 100 plays end")
```

#### 1431. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15499)

```diff
-             ei
+             kt
```

#### 1432. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15501` → after: `L15501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15501) · [Before (L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15501)

```diff
-             Ui("most games")
+             Bt("most games")
```

#### 1433. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15503` → after: `L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15503) · [Before (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15503)

```diff
-             ii.typicalEnded
+             tt.typicalEnded
```

#### 1434. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15506` → after: `L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15506) · [Before (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15506)

```diff
-             ii.ended
+             tt.ended
```

#### 1435. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15509` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15509) · [Before (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15509)

```diff
-             Ui("of every 100 sessions end")
+             Bt("of every 100 sessions end")
```

#### 1436. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15512` → after: `L15512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15512) · [Before (L15512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15512)

```diff
-             ei
+             kt
```

#### 1437. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15515` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15515) · [Before (L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15515)

```diff
-             Ui("in a typical Bloxd game")
+             Bt("in a typical Bloxd game")
```

#### 1438. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15517)

```diff
-             ii.typicalEnded
+             tt.typicalEnded
```

#### 1439. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15520)

```diff
-             Ui("do")
+             Bt("do")
```

#### 1440. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15524) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15524)

```diff
-             Ui("Only")
+             Bt("Only")
```

#### 1441. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15527)

```diff
-             (0, xW.j)(ii.fewPlayers)
+             (0, qN.m)(tt.fewPlayers)
```

#### 1442. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15530)

```diff
-             Ui("players this week, so this is a hint.")
+             Bt("players this week, so this is a hint.")
```

#### 1443. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15534)

```diff
-             Ui("Only")
+             Bt("Only")
```

#### 1444. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15537) · [Before (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15537)

```diff
-             (0, xW.j)(ii.fewPlayers)
+             (0, qN.m)(tt.fewPlayers)
```

#### 1445. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15540` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15540) · [Before (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15540)

```diff
-             Ui("players this week, so this is a hint:")
+             Bt("players this week, so this is a hint:")
```

#### 1446. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15544` → after: `L15544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15544) · [Before (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15544)

```diff
-             mi
+             gt
```

#### 1447. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15547)

```diff
-             Ri
+             St
```

#### 1448. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15549` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15549) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15549)

```diff
-           `,...Wi]:[mi,...ei.parts]}}function Yd(ii,ui){var Ui,ei;const Ri=null!==(Ui=null===(ei=ii.stats)||void 0===ei?void 0:ei.rankingWindow.uniquePlayers)&&void 0!==Ui?Ui:0;return ii.heatmaps.flatMap((Ui=>Ui.events.flatMap((ei=>{if(!(0,Vv.f)(ei.eventType)||null!==(0,YG.g)(ei. … [truncated]
+           `,...Nt]:[gt,...kt.parts]}}function jZ(tt,rt){var Bt,kt;const St=null!==(Bt=null===(kt=tt.stats)||void 0===kt?void 0:kt.rankingWindow.uniquePlayers)&&void 0!==Bt?Bt:0;return tt.heatmaps.flatMap((Bt=>Bt.events.flatMap((kt=>{if(!(0,Fd.k)(kt.eventType)||null!==(0,fY.j)(kt. … [truncated]
```

#### 1449. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15551` → after: `L15551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15551) · [Before (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15551)

```diff
-             ei.eventType
+             kt.eventType
```

#### 1450. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15553` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15553) · [Before (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15553)

```diff
-             ei.eventValue
+             kt.eventValue
```

#### 1451. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15555` → after: `L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15555) · [Before (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15555)

```diff
-           `,selection:CY(Ui,ei),score:(li.count/mi-KY)*Ri}]}))))}function dd(ii){var ui,Ui;if((null!==(ui=null===(Ui=ii.stats)||void 0===Ui?void 0:Ui.rankingWindow.uniquePlayers)&&void 0!==ui?ui:0)<kY)return[];const ei=LY(ii,sD(ii),kY),Ri=ud(ii,kY);return[...null===ei?[]:[ei],... … [truncated]
+           `,selection:LZ(Bt,kt),score:(Lt.count/gt-eK)*St}]}))))}function PZ(tt){var rt,Bt;if((null!==(rt=null===(Bt=tt.stats)||void 0===Bt?void 0:Bt.rankingWindow.uniquePlayers)&&void 0!==rt?rt:0)<VK)return[];const kt=gZ(tt,OU(tt),VK),St=YZ(tt,VK);return[...null===kt?[]:[kt],... … [truncated]
```

#### 1452. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15557)

```diff
-             ui[Ui - 1]
+             rt[Bt - 1]
```

#### 1453. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15560` → after: `L15560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15560) · [Before (L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15560)

```diff
-             ii
+             tt
```

#### 1454. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15562` → after: `L15562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15562) · [Before (L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15562)

```diff
-           `])).some((ii=>td.test(ii)))&&!ui.some((ii=>Td.test(ii)))}((0,dG.l)(ii.to))&&ii.players>=Od&&ii.players>=ii.fromPlayers*sd));if(1!==Ri.length)return null;const[Wi]=Ri;return{step:ui.from,fromPlayers:Wi.fromPlayers,event:(0,dG.l)(Wi.to),players:Wi.players}}function gd(ii … [truncated]
+           `])).some((tt=>mZ.test(tt)))&&!rt.some((tt=>yZ.test(tt)))}((0,KY.n)(tt.to))&&tt.players>=bZ&&tt.players>=tt.fromPlayers*cZ));if(1!==St.length)return null;const[Nt]=St;return{step:rt.from,fromPlayers:Nt.fromPlayers,event:(0,KY.n)(Nt.to),players:Nt.players}}function aZ(tt … [truncated]
```

#### 1455. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15564-L15565` → after: `L15564-L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15564-L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15564-L15565) · [Before (L15564-L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15564-L15565)

```diff
-             mi.params[Ri]
-           })`;return xS(Wi,mi.callback,mi.params[ui],Ui,li,ei)}}function od(ii){return ui=>{const Ui=bS(ui,[]);return null!==Ui&&ii.test(Ui.code)?Ui:null}}const Fd=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),xd=new Set(["e … [truncated]
+             gt.params[St]
+           })`;return zx(Nt,gt.callback,gt.params[rt],Bt,Lt,kt)}}function HZ(tt){return rt=>{const Bt=Hx(rt,[]);return null!==Bt&&tt.test(Bt.code)?Bt:null}}const vZ=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),IZ=new Set(["e … [truncated]
```

#### 1456. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15567)

```diff
-             ui("and")
+             rt("and")
```

#### 1457. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15569` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15569) · [Before (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15569)

```diff
-           `:", "],{code:Ui}]))}const is=3;const us=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Us=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,es=3,Rs=.15,Ws=5,ms=.1,ls=3,Gs=3,Is=2;function vs( … [truncated]
+           `:", "],{code:Bt}]))}const gX=3;const LX=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,YX=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,DX=3,dX=.15,xX=5,nX=.1,UX=3,MX=3,iX=2;function WX( … [truncated]
```

#### 1458. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15571` → after: `L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15571) · [Before (L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15571)

```diff
-             ii
+             tt
```

#### 1459. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15574) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15574)

```diff
-             ui
+             rt
```

#### 1460. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15576` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15576) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15576)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Ds(ii,ui){return ii.filter((ii=>ii.fromPlayers>=Math.max(Ws,ui*ms)&&1-ii.reached/ii.fromPlayers>Rs)).sort(((ii,ui)=>ii.reached/ii.fromPlayers-ui.reached/ui.fromPlayers||ui.fromPlayers-ui.reached-(ii.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ZX(tt,rt){return tt.filter((tt=>tt.fromPlayers>=Math.max(xX,rt*nX)&&1-tt.reached/tt.fromPlayers>dX)).sort(((tt,rt)=>tt.reached/tt.fromPlayers-rt.reached/rt.fromPlayers||rt.fromPlayers-rt.reached-(tt.fro … [truncated]
```

#### 1461. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15578)

```diff
-             Gi.from.split(" / ").slice(0, -1).join(" / ")
+             Yt.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1462. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15580` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15580) · [Before (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15580)

```diff
-             ii.type
+             tt.type
```

#### 1463. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15582)

```diff
-           `,ei=null!==(mi=Wi.get(Ui))&&void 0!==mi?mi:{steps:[],firstPlayers:0,lastFrom:Gi.from,lastNumber:-1/0};ei.steps.push({from:Ss(Gi.from),to:Ss(Gi.to),fromPlayers:Gi.fromPlayers,reached:Gi.players,isEnd:!1}),ei.firstPlayers=Math.max(ei.firstPlayers,Gi.fromPlayers),ui.to>ei … [truncated]
+           `,kt=null!==(gt=Nt.get(Bt))&&void 0!==gt?gt:{steps:[],firstPlayers:0,lastFrom:Yt.from,lastNumber:-1/0};kt.steps.push({from:fX(Yt.from),to:fX(Yt.to),fromPlayers:Yt.fromPlayers,reached:Yt.players,isEnd:!1}),kt.firstPlayers=Math.max(kt.firstPlayers,Yt.fromPlayers),rt.to>kt … [truncated]
```

#### 1464. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15584)

```diff
-             ui.type
+             rt.type
```

#### 1465. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15587)

```diff
-             ui.value
+             rt.value
```

#### 1466. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15589-L15590` → after: `L15589-L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15589-L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15589-L15590) · [Before (L15589-L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15589-L15590)

```diff
-           `)})),Ui=void 0===ii?Gi.steps:[...Gi.steps,{from:Ss(ii.from),to:Ss(ii.to),fromPlayers:ii.fromPlayers,reached:ii.players,isEnd:!0}];Ui.length>=es&&Gi.firstPlayers>=ui&&(null===li||Gi.firstPlayers>li.firstPlayers)&&(li={steps:Ui,firstPlayers:Gi.firstPlayers})}return li}(i … [truncated]
-             ui.toLocaleString("en-US")
+           `)})),Bt=void 0===tt?Yt.steps:[...Yt.steps,{from:fX(tt.from),to:fX(tt.to),fromPlayers:tt.fromPlayers,reached:tt.players,isEnd:!0}];Bt.length>=DX&&Yt.firstPlayers>=rt&&(null===Lt||Yt.firstPlayers>Lt.firstPlayers)&&(Lt={steps:Bt,firstPlayers:Yt.firstPlayers})}return Lt}(t … [truncated]
+             rt.toLocaleString("en-US")
```

#### 1467. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15592)

```diff
-             ui
+             rt
```

#### 1468. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15595` → after: `L15595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L15595) · [Before (L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/118.js#L15595)

```diff
-             Ui(ii.fromPlayers)
+             Bt(tt.fromPlayers)
```
